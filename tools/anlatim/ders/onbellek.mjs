// 77. ders: önbellek. Cevabı sakla, süresi dolunca yenile ya da bilgi değişince at. Sahne: kabak tarlasını sayan script, fırıncının tahtası. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
const ic = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'], DEG = (l, a, b) => l.map((x) => x.replace(a, () => b));
// ---- 1. adım: süreli önbellek ----
const SART = 'if (!liste || Date.now() - zaman >= SURE)', DOLDUR = ['liste = hesapla(c);', 'zaman = Date.now();'], BLOK = (sart, ...s) => [sart, '{', ...ic(s), '}'];
const K1 = (...s) => ['var SURE = 5000,', '    liste = null,', '    zaman = 0;', '', ...F('hesapla(c)', 'var l = c.getServer().getAllPlayers(),', '    sonuc = [];', '', 'for (var i = 0; i < l.length; i++)', '{', '    sonuc.push({ ad: l[i].getName(), puan: l[i].getStates().getNumber("puan") });', '}', '', 'sonuc.sort(function (a, b) { return b.puan - a.puan; });', '', 'return sonuc;'), '',
  ...F('siralama(c)', ...s), '', ...F('main(c)', 'var p = c.getSubject();', '', 'if (String(c.getValue("message")) !== "!top") return;', '', 'c.cancel();', '', 'var s = siralama(c);', '', 'for (var i = 0; i < s.length && i < 3; i++)', '{', '    p.send("§6" + (i + 1) + ". §f" + s[i].ad + " §7" + s[i].puan);', '}')];
const B1 = K1('return hesapla(c);'), C1 = K1(...BLOK(SART, ...DOLDUR), '', 'return liste;'), O1 = {ad: 'Oyuncu', tetik: 'sohbet', mesaj: '!top', oyuncular: ['Ece', 'Can', 'Naz'], defter: {puan: 12}};
// ---- 3. adım: değişince at ----
const K3 = (guc, ver = [], bas = '{}') => [`var hazir = ${bas},`, '    hesapSayisi = 0;', '', ...F('gucHesapla(p)', 'hesapSayisi++;', '', 'return 10 + p.getStates().getNumber("seviye") * 5;'), '', ...F('guc(p)', ...guc), '', ...F('seviyeVer(p)', 'p.getStates().add("seviye", 1);', ...ver), '',
  ...F('main(c)', 'var p = c.getSubject();', '', 'guc(p);', 'guc(p);', 'p.send("Güç: " + guc(p));', 'seviyeVer(p);', 'p.send("Yeni güç: " + guc(p) + ", hesap: " + hesapSayisi);')];
const G3 = ['var ad = p.getName();', '', 'if (hazir[ad] === undefined) hazir[ad] = gucHesapla(p);', '', 'return hazir[ad];'], SIL = 'delete hazir[p.getName()];', B3 = K3(['return gucHesapla(p);']), C3 = K3(G3, [SIL]), O3 = {defter: {seviye: 3}, defterGoster: true};
// ---- Gösteri: kabak tarlası. Script sayarken tarla parlar ----
const SAY = F('say(c)', 'var w = c.getWorld(), n = 0,', '    parla = mappet.getParticleType("happyVillager");', '', 'for (var i = 0; i < 25; i++)', '{', '    var x = i % 5 - 2, z = 4 + Math.floor(i / 5);', '', '    if (w.getBlock(x, 64, z).getBlockId() === "minecraft:pumpkin") n++;', '    w.spawnParticles(parla, true, x + 0.5, 65.3, z + 0.5, 4, 0.3, 0.1, 0.3, 0);', '}', '', 'return n;');
const ANA = (soru, ...ek) => F('main(c)', 'var p = c.getSubject(),', '    m = String(c.getValue("message"));', '', 'if (m === "!topla") topla(c);', ...ek, 'if (m !== "!kabak") return;', '', `p.send("§6Kabak: " + ${soru}(c));`);
const TOPLA = (...s) => F('topla(c)', 'koy(c, "air", 0);', ...s), KOY = F('koy(c, id, x)', 'var b = mappet.createBlockState("minecraft:" + id, 0);', '', 'c.getWorld().setBlock(b, x, 64, 4);'), ALT = [...SAY, '', ...KOY];
const TARLA = [...ANA('say'), '', ...TOPLA(), '', ...ALT], SURELI = ['var eski = Date.now() - zaman >= SURE;', '', ...BLOK('if (cevap === null || eski)', 'cevap = say(c);', 'zaman = Date.now();'), '', 'return cevap;'];
const KUTU2 = ['var SURE = 30000, cevap = null, zaman = 0;', '', ...F('kacKabak(c)', ...SURELI), ''], TARLA2 = [...KUTU2, ...ANA('kacKabak'), '', ...TOPLA(), '', ...ALT];
const OLAYLI = (l = [], dik = [], ...ek) => ['var cevap = null;', '', ...F('kacKabak(c)', 'if (cevap === null) cevap = say(c);', '', 'return cevap;'), '', ...TOPLA(...l), '', ...dik, ...ANA('kacKabak', ...ek), '', ...ALT], AT = 'cevap = null;';
const IKIKAPI = OLAYLI([AT], [...F('dik(c)', 'koy(c, "pumpkin", 3);'), ''], 'if (m === "!dik") dik(c);');
const TARLAM = {tetik: 'sohbet', mesaj: '!kabak', kontrol: ['ilerlet'], bloklar: Array.from({length: 25}, (_, i) => ['pumpkin', i % 5 - 2, 64, 4 + Math.floor(i / 5), 2]), varliklar: [['villager', 5.4, 8.5], ['chicken', -5.2, 7]]};
// ---- Tahta: fırın. Tezgâh ortada, depo sağda ----
const FIRIN = [...Array.from({length: 60}, (_, i) => ['air', i % 12 - 6, 64, 4 + Math.floor(i / 12)]), ...[65, 66].flatMap((y) => [['air', 2, y, 4], ['air', 2, y + 1, 4]]), ...[0, 1, 2].map((x) => ['planks', x, 64, 6]), ['chest', -4, 64, 8, 2], ['hay_block', -3, 64, 9], ['hay_block', -4, 64, 9], ['hay_block', -5, 64, 9], ['hay_block', -4, 65, 9], ['hay_block', -5, 65, 9], ['hay_block', -5, 64, 8]];
// ---- Gösteri: eski bakiyeyle alışveriş ----
const DUKKAN = [...['var bakiye = null;', ''], ...F('altin(p)', 'if (bakiye === null) bakiye = p.getStates().getNumber("altin");', '', 'return bakiye;'), '', ...F('main(c)', 'var p = c.getSubject();', '', 'if (altin(p) < 50)', '{', '    p.send("§cAltının yetmiyor.");', '    return;', '}', '', 'p.getStates().add("altin", -50);', 'p.giveItem(mappet.createItem("minecraft:diamond", 1));', 'p.send("§aElmas senin!");')];
const YER = [['@0', 'isaret', '$yer']], SOR = ['sohbetyaz', '!kabak'];

export default ders({
  slug: 'onbellek', no: 77, seviye: 'zor', baslik: 'Önbellek',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 1, kod: TARLA2, ortam: TARLAM, duzen: 'oyun', on: 0.9, art: 1.3, c: [
      ['Tarlada kaç kabak var diye soruyorum. Script tek tek saydı, tarla baştan sona parladı.', null, 0.2],
      ['Bir daha soruyorum. Bir daha! Cevap hemen geldi, tarla hiç parlamadı. Çünkü cevap artık cebinde.', null, 0.3],
    ], i: [['@0:kaç', 'fare', 'oyun'], ['@0:soruyorum', 'tikla', 'calistir'], ['@0:parladı', 'fare', 'sohbet'], ['@1:bir', ...SOR], ['@1:bir#2', ...SOR], ['@1:çünkü', 'duzen', 'esit'], ['@1:cebinde', 'fare', '1:cevap'], ['@1:cebinde', 'isaret', '1:cevap = null']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste gereksiz soruları hiç sormadın. Bu seferki soru gerekli, ama cevabını az önce bulmuştun.',
      'Cevabı saklayacağız, eskiyince yenileyeceğiz. Sonra daha iyisini yapacağız, bilgi değiştiği an atacağız.',
    ], perde: {gorsel: GIRIS(77, 'Zor', 'Önbellek', [['Cevabı sakla', '@1:cevabı'], ['Eskiyince yenile', '@1:eskiyince'], ['Bilgi değişince at', '@1:bilgi']])}},
    {ad: 'firinci', kisim: 'anlat', bolum: 'Aynı soru, aynı cevap', gosteri: true, adim: 1, kod: TARLA, ortam: TARLAM, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Fırıncıya kaç ekmek kaldı diye soruyorlar. Depoya gidiyor, sayıyor, dönüyor. On iki.',
      'Bir müşteri daha, aynı soru. Yine depo, yine on iki. Akşama kadar yürüyecek.',
      'Sonunda sayıyı tahtaya yazdı. Artık soran tahtaya bakıyor, kimse yürümüyor. Buna önbellek denir.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 60, w: 1160, h: 780, ad: 'Fırın', gir: 2, bak: [[0, 0.2, 0.8, 0, 3]], ek: [[0, FIRIN]],
        canlilar: [{tur: 'villager', x: 1.5, z: 7.4, yon: 180, yol: [['@0:depoya', 1.5, 7.4], ['@0:sayıyor', -2.6, 7.2], ['@0:dönüyor', -2.6, 7.2], ['@0:on', 1.5, 7.4], ['@1:yine', 1.5, 7.4], ['@1:depo', -2.6, 7.2], ['@1:yine#2', -2.6, 7.2], ['@1:akşama', 1.5, 7.4]]},
          {tur: 'villager', x: 2.9, z: 4.9, yon: 20, bit: '@1-4', unlem: '@0:kaç'}, {tur: 'villager', x: 2.6, z: 4.7, yon: 10, bas: '@1', unlem: '@1:aynı'}, {tur: 'villager', x: 0.6, z: 4.6, yon: -5, bas: '@2:artık'}]},
      {t: 'kutu', x: 1400, y: 170, boy: 380, ad: 'ekmek', r: 'turuncu', gir: 4, deger: [['@0:on', '12'], ['@1', '?'], ['@1:on', '12'], ['@1:akşama', '?'], ['@2:yazdı', '12']]},
      {t: 'buyuk', x: 90, w: 1160, y: 880, yazi: 'Her soruda depoya', punto: 100, r: 'pembe', an: '@0:depoya', son: '@2-4'}, {t: 'buyuk', x: 90, w: 1160, y: 880, yazi: 'Tahtada yazıyor: 12', punto: 100, r: 'sari', an: '@2:yazdı', son: '@2:buna-6'}, {t: 'buyuk', x: 90, w: 1160, y: 880, yazi: 'Önbellek', punto: 120, r: 'yesil', an: '@2:buna'},
    ]}},
    {ad: 'tarla', kisim: 'anlat', gosteri: true, adim: 1, kod: TARLA, ortam: TARLAM, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Aynısı oyunda. Sohbete kabak yazan, tarladaki kabak sayısını öğreniyor. Script yirmi beş yere tek tek bakıyor.',
      ['Biri sordu. Biri daha, biri daha. Tarla her seferinde baştan sayıldı, cevap hep aynı!', null, 0.2],
    ], i: [['@0:sohbete', 'fare', 'sohbetKutusu'], ['@0:sayısını', 'fare', '9:say(c)'], ['@0:script', 'fare', '22:25'], ['@0:tek', 'fare', '26:getBlock'], ['@1', 'duzen', 'oyun'], ['@1:biri', 'tikla', 'calistir'], ['@1:biri#2', ...SOR], ['@1:biri#3', ...SOR], ['@1:cevap', 'fare', 'sohbet']]},
    {ad: 'kutular', kisim: 'anlat', bolum: 'Süresi olan cevap', gosteri: true, adim: 1, kod: TARLA, ortam: TARLAM, duzen: 'tahta', on: 0.4, art: 1, c: [
      'İki kutu yeter. Birinde cevap durur, öbüründe onu yazdığın saat.',
      'Kutuları fonksiyonların dışına koy. Script yüklü kaldıkça oradakiler silinmez.',
      'Kutu boşsa ya da cevap fazla eskiyse, yeniden hesapla. Yoksa saklı cevabı ver.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 520, y: 70, boy: 380, ad: 'cevap', r: 'sari', gir: 4, deger: [[8, 'null'], ['@0:cevap', '25']]}, {t: 'kutu', x: 1020, y: 70, boy: 380, ad: 'zaman', r: 'mavi', gir: '@0:öbüründe', goster: '@0:öbüründe', deger: [['@0:saat', '12:00']]},
      {t: 'buyuk', y: 720, yazi: 'Fonksiyonların dışında', punto: 120, r: 'yesil', an: '@1', son: '@2-4', alt: 'script yüklü kaldıkça durur', altAn: '@1:script'},
      {t: 'buyuk', x: 410, w: 1100, y: 600, yazi: 'cevap === null', punto: 96, kod: true, r: 'sari', an: '@2', alt: 'kutu boş mu?', altAn: '@2:boşsa'}, {t: 'buyuk', x: 410, w: 1100, y: 840, yazi: 'Date.now() - zaman >= SURE', punto: 66, kod: true, r: 'mavi', an: '@2:cevap', alt: 'fazla mı eskidi?', altAn: '@2:eskiyse'},
    ]}},
    {ad: 'sakla', kisim: 'anlat', gosteri: true, adim: 1, kod: TARLA, ortam: TARLAM, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['İki kutuyu en üste koyuyorum, araya da bir fonksiyon. Cevap yoksa ya da otuz saniyeden eskiyse, tarlayı sayıp ikisini de yeniliyor.', null, 0.2],
      ['Sohbet artık tarlaya değil, bu fonksiyona soruyor.', null, 0.3],
      ['Soruyorum, tarla parladı. Bir daha soruyorum. Parlama yok, cevap hazır!', null, 0.2],
    ], i: [['@0:iki', 'degistir', 1, 'function main(c)', [...KUTU2, 'function main(c)'].join('\n')], ['@1:sohbet', 'degistir', 24, 'say(c)', 'kacKabak(c)'], ['@1:fonksiyona', 'fare', '3:kacKabak'], ['@2:soruyorum', 'tikla', 'calistir'], ['@2:tarla', 'fare', 'oyun'], ['@2:bir', ...SOR], ['@2:cevap', 'fare', 'sohbet'], ['@2:hazır', 'kutla', 'sohbet']]},
    {ad: 'bayat', kisim: 'anlat', gosteri: true, adim: 1, kod: TARLA2, ortam: TARLAM, duzen: 'oyun', on: 0.5, art: 1, c: [
      ['Bu kuralın bir bedeli var. Tarla sayıldı, yirmi beş. Şimdi öndeki kabağı topluyorum.', null, 0.2],
      ['Soruyorum. Hâlâ yirmi beş diyor! Cevap bayatladı.', null, 0.2],
      ['Zamanı ilerletip bir daha soruyorum. Süre dolmuş, tarla parladı, yirmi dört.', null, 0.3],
    ], i: [['@0:tarla', 'tikla', 'calistir'], ['@0:topluyorum', 'sohbetyaz', '!topla'], ['@1:soruyorum', ...SOR], ['@1:hâlâ', 'fare', 'sohbet'], ['@1:bayatladı', 'isaret', 'sohbet', '@2'], ['@2:zamanı', 'panelbas', 'ilerlet'], ['@2:bir', ...SOR], ['@2:yirmi', 'fare', 'sohbet'], ['@2:dört', 'kutla', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu komut puan sıralamasını yazıyor. Beş kişi art arda yazarsa, bütün oyuncular beş kez toplanıyor.',
      'Kutular en üstte hazır. Sıralama fonksiyonu, beş saniyeden taze cevabı yeniden hesaplamadan versin.',
    ], i: [['@0:puan', 'fare', '20:siralama'], ['@0:bütün', 'fare', '7:getAllPlayers'], ['@1:kutular', 'fare', '2:liste'], ['@1:kutular', 'isaret', '1:'], ['@1:sıralama', 'fare', '22:hesapla'], ['@1:sıralama', 'isaret', '22:return hesapla(c);']]},
    // ---- Bayat bilgi ----
    {ad: 'soru', soru: 2, bolum: 'Bayat bilgi', duzen: 'soru', on: 0.4, c: ['Kısa bir soru. Beş saniyelik eski bir cevap, bu işlerin hangisinde canını yakar?']},
    {ad: 'dukkan', kisim: 'anlat', gosteri: true, adim: 1, kod: DUKKAN, ortam: {tetik: 'sagtik', defter: {altin: 60}, defterGoster: true}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Kanıtını oyunda görelim. Altmış altınım var, elmas elli. Bu dükkân altınımı bir kez okuyup saklıyor.',
      ['Aldım, on altınım kaldı. Yine basıyorum, yine! Üç elmas aldım, defter eksi doksan.', null, 0.2],
      ['Karar satırında defteri taze okuyorum. Bir elmas daha istiyorum. Altının yetmiyor dedi. Para işinde hep böyle yap.', null, 0.3],
    ], i: [['@0:altmış', 'fare', 'defter'], ['@0:elmas', 'fare', '14:50'], ['@0:saklıyor', 'fare', '5:bakiye'], ['@1:aldım', 'tikla', 'calistir'], ['@1:on', 'fare', 'defter'], ['@1:yine', 'panelbas', 'tetik/sagtik'], ['@1:yine#2', 'panelbas', 'tetik/sagtik'], ['@1:defter', 'fare', 'defter'], ['@1:defter', 'isaret', 'defter', '@2'], ['@2:karar', 'degistir', 14, 'altin(p)', 'p.getStates().getNumber("altin")'], ['@2:istiyorum', 'tikla', 'calistir'], ['@2:yetmiyor', 'fare', 'sohbet']]},
    // ---- Değişince at ----
    {ad: 'olay', kisim: 'anlat', bolum: 'Değişince at', gosteri: true, adim: 3, kod: OLAYLI(), ortam: TARLAM, duzen: 'esit', on: 0.5, art: 1, c: [
      'İkinci kural saate bakmaz. Bilgi değiştiği an, eski cevabı çöpe atar.',
      ['Kabağı toplayan fonksiyona tek satır ekliyorum. Cevap kutusunu boşalt.', null, 0.2],
      ['Soruyorum, yirmi beş. Topluyorum, soruyorum. Yirmi dört! Beklemek yok, bayat cevap yok.', null, 0.3],
    ], i: [['@0:saate', 'fare', '5:cevap === null'], ['@0:değiştiği', 'fare', '12:koy'], ['@1:tek', 'ekle', 12, `    ${AT}`], ['@1:cevap', 'isaret', '13:cevap = null;', '@2'], ['@2', 'duzen', 'oyun'], ['@2:soruyorum', 'tikla', 'calistir'], ['@2:topluyorum', 'sohbetyaz', '!topla'], ['@2:soruyorum#2', ...SOR], ['@2:yirmi#2', 'fare', 'sohbet'], ['@2:dört', 'kutla', 'sohbet']]},
    {ad: 'kapi', kisim: 'anlat', gosteri: true, adim: 3, kod: OLAYLI([AT]), ortam: TARLAM, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Tek bir şartı var, bilgi hep aynı kapıdan değişsin.',
      'Fırıncı tezgâhtan ekmek satar, tahtayı siler, yeniden sayar. İkisi de on bir.',
      'Biri arka kapıdan üç ekmek götürürse tahtanın haberi olmaz. Depoda sekiz var, tahta hâlâ on bir diyor!',
    ], perde: {gorsel: [
      {t: 'kutu', x: 560, y: 70, boy: 370, ad: 'depo', r: 'turuncu', gir: 4, deger: [[8, '12'], ['@1:satar', '11'], ['@2:üç', '8']]}, {t: 'kutu', x: 990, y: 70, boy: 370, ad: 'tahta', r: 'mavi', gir: 4, deger: [[12, '12'], ['@1:siler', 'boş'], ['@1:sayar', '11']]},
      {t: 'buyuk', y: 720, yazi: 'Tek kapı', punto: 150, r: 'yesil', an: '@0:aynı', son: '@1-4'}, {t: 'buyuk', y: 720, yazi: 'Sat, tahtayı sil', punto: 130, r: 'yesil', an: '@1', son: '@2-4', alt: 'ikisi aynı', altAn: '@1:ikisi'}, {t: 'buyuk', y: 720, yazi: 'Arka kapı', punto: 150, r: 'pembe', an: '@2', alt: 'tahta yanlış söylüyor', altAn: '@2:tahta'},
    ]}},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 3, kod: IKIKAPI, ortam: TARLAM, duzen: 'kod', c: ['Küçük bir deneme. Bu tarlanın iki kapısı var, biri topluyor, biri dikiyor. Tarlayı değiştirip cevabı çöpe atmayan satır hangisi? Üstüne dokun.'],
      dokun: {dogru: ['18:koy(c, "pumpkin", 3);'], yakin: ['12:koy(c, "air", 0);'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-topla', baska: 'dokun-uzak'}}},
    {ad: 'dolap', kisim: 'anlat', bolum: 'Herkese bir çekmece', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.4, art: 1.1, c: [
      'Kabak sayısı herkese aynıydı, bir kutu yetti. Oyuncunun gücü ise herkeste ayrı. Tek kutu olsa, Can’a Ece’nin gücünü söylersin.',
      'Çözüm çekmeceli bir dolap. Her çekmecenin üstünde oyuncunun adı yazar. Kodda bu dolap bir nesnedir.',
      ['Ece seviye atlayınca yalnız onun çekmecesini boşaltırsın. Bu işi delete yapar, ötekiler yerinde durur.', 'Ece seviye atlayınca yalnız onun çekmecesini boşaltırsın. Bu işi dilit yapar, ötekiler yerinde durur.'],
    ], perde: {gorsel: [
      {t: 'kutu', x: 760, y: 90, boy: 400, ad: 'kabak', r: 'sari', gir: 4, gizle: '@0:oyuncunun-6', deger: [[8, '25']]}, {t: 'kutu', x: 760, y: 90, boy: 400, ad: 'guc', r: 'pembe', gir: '@0:oyuncunun', goster: '@0:oyuncunun', gizle: '@1-4', deger: [['@0:ayrı', '60']]}, {t: 'buyuk', y: 740, yazi: 'Can: gücüm 60 mı?', punto: 120, r: 'pembe', an: '@0:can', son: '@1-4'},
      ...[['Ece', '60'], ['Can', '25'], ['Naz', '40']].map(([ad, v], i) => ({t: 'kutu', x: 460 + i * 350, y: 90, boy: 300, ad, r: ['turuncu', 'mavi', 'yesil'][i], gir: `@1:çekmecenin+${i * 6}`, goster: `@1:çekmecenin+${i * 6}`, deger: [[`@1:adı+${i * 6}`, v], ...(i ? [] : [['@2:boşaltırsın', 'boş']])]})),
      {t: 'buyuk', y: 700, yazi: 'hazir["Can"] → 25', punto: 110, kod: true, an: '@1:kodda', son: '@2:yalnız'}, {t: 'kod', x: 390, y: 730, w: 1140, punto: 76, r: 'turuncu', an: '@2:yalnız+10', satirlar: ['delete hazir["Ece"];']},
    ]}},
    {ad: 'sira2', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Güç hesabı aynı oyuncu için üst üste yapılıyor. Boş dolap en üstte duruyor.',
      'Güç fonksiyonu çekmeceye baksın, boşsa hesaplayıp koysun. Seviye artınca da o çekmeceyi sil.',
    ], i: [['@0:güç', 'fare', '26:guc(p)'], ['@0:boş', 'fare', '1:hazir'], ['@0:boş', 'isaret', '1:var hazir = {}'], ['@1:güç', 'fare', '13:gucHesapla'], ['@1:güç', 'isaret', '13:return gucHesapla(p);'], ['@1:seviye', 'fare', '18:add']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Aynı soruya ikinci kez çalışma, cevabı sakla.',
      'Süreyle atarsan kolaydır, ama biraz bayat kalır. Değişince atarsan hep tazedir, ama tek kapı ister.',
      'Para gibi karar bilgisini önbellekten okuma.',
      'Oyundan çıkanın çekmecesini de sil, yoksa dolap aylarca şişer.',
    ], perde: {gorsel: OZET([['Cevabı sakla, bir kuralla at', '@0:aynı'], ['Süre: kolay ama biraz bayat', '@1'], ['Değişince: taze ama tek kapı ister', '@1:değişince'], ['Para ve izin: hep taze oku', '@2'], ['Çıkanın çekmecesini sil', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Script artık bildiğini bir daha sormuyor, eline sağlık! Sıradaki derste on bin bloğu, sunucuyu dondurmadan koyacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-genel', hicsohbet: 's1-genel'},
      durum: [
        {hata: null, kod: 'function siralama[^}]*\\bvar\\s+liste', ad: 's1-yerel', yer: '~var liste', yazi: 'var yazınca yeni bir kutu doğar. Yukarıdakini kullan.'}, {hata: null, kod: 'Date\\.now(?!\\s*\\()', ad: 's1-parantez', yer: '~Date.now', yazi: 'Saati sormak için parantez ister: Date.now()'}, {hata: null, kod: '(!\\s*liste|liste\\s*={2,3}\\s*null)\\s*&&', ad: 's1-ve', yer: '~&&', yazi: 'Biri yeterse: ||'}, {hata: null, kod: 'zaman\\s*-\\s*Date', ad: 's1-eksi', yer: '~zaman - Date', yazi: 'Şu an daha büyük: Date.now() - zaman'},
        {hata: null, kod: 'function siralama[^}]*(Date|!\\s*liste)', yok: 'liste\\s*=\\s*(?!null)\\w', ad: 's1-saklamiyor', yer: '~hesapla(c);'}, {hata: null, neden: 'hâlâ eski', yok: 'Date', ad: 's1-suresiz', yer: '~!liste', iyi: true}, {hata: null, neden: 'satırda hata', yok: '\\}\\s*(else\\s*)?return\\s+liste|;\\s*return\\s+liste\\s*;?\\s*\\}\\s*function main', ad: 's1-donus', yer: '~liste = hesapla', yazi: 'Süre dolmadıysa da return liste; gerekir.'},
        {neden: 'kez hesaplandı', yok: 'zaman\\s*=\\s*Date', kod: 'liste\\s*=\\s*hesapla', ad: 's1-saatsiz', yer: '~liste = hesapla', iyi: true}, {neden: 'kez hesaplandı', kod: 'zaman\\s*<=?', ad: 's1-ters', yer: '~- zaman <'},
      ],
    },
    2: {soru: ['s2-tablo', 's2-tabela', 's2-dogru'], ipucu: ['s2-ipucu']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-genel', hicsohbet: 's3-genel'},
      durum: [
        {hata: null, kod: 'delete\\s+hazir\\s*;', ad: 's3-hepsi', yer: '~delete hazir', yazi: 'Hangi çekmece? delete hazir[p.getName()];'}, {hata: null, kod: 'hazir\\.ad\\b', ad: 's3-tekad', yer: '~hazir.ad', yazi: 'Köşeli parantezle yaz: hazir[ad]'}, {hata: null, kod: 'hazir\\[\\s*["\']ad["\']', ad: 's3-tekad', yer: '~hazir["ad"]', yazi: 'Köşeli parantez içinde tırnaksız: hazir[ad]'}, {hata: null, kod: 'hazir\\[\\s*p\\s*\\]', ad: 's3-kisi', yer: '~hazir[p]', yazi: 'Çekmecenin üstünde ad yazar: p.getName()'}, {hata: null, kod: 'function seviyeVer\\(p\\)\\s*\\{(?:(?!var ad)[^}])*hazir\\[ad\\]', ad: 's3-adyok', yer: '~delete', yazi: 'Bu fonksiyonda ad kutusu yok: p.getName()'},
        {hata: null, kod: 'function guc\\(p\\)[^}]*hazir\\[', yok: 'hazir\\[[^\\]]*\\]\\s*=(?!=)', ad: 's3-saklamiyor', yer: '~hazir['}, {hata: null, neden: 'undefined', ad: 's3-donus', yer: '~hazir[ad] ='}, {neden: 'Önce 25', kod: 'function seviyeVer[^}]*hazir\\[[^\\]]*\\]\\s*=\\s*(null|0|false|"")', ad: 's3-null', yer: '~= null'}, {neden: 'Önce 25', yok: 'delete|function seviyeVer[^}]*hazir', kod: 'hazir\\[', ad: 's3-silmiyor', yer: '~add("seviye"', iyi: true},
        {neden: 'karıştı', yok: 'hazir\\[', ad: 's3-tekkutu', yer: '~hazir'}, {neden: '2 hesap yeter', kod: 'delete', yok: 'function guc\\(p\\)[^}]*hazir\\[', ad: 's3-yalnizsil', yer: '~return gucHesapla', iyi: true}, {neden: '2 hesap yeter', kod: 'function guc\\(p\\)[^}]*delete', ad: 's3-hersefer', yer: '~delete'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Kabak dikiliyor, ama eski cevap kutuda kalıyor. Altına cevabı boşaltan satır lazım.'], i: [['@0:kabak', 'fare', '18:koy'], ['@0:altına', 'fare', '13:cevap']]},
    'dokun-topla': {c: ['Bu satır da tarlayı değiştiriyor, ama hemen altında cevabı boşaltıyor. Öteki kapıya bak.'], i: [['@0:hemen', 'fare', '13:cevap']]},
    'dokun-uzak': {c: ['Orası tarlaya dokunmuyor. Blok koyan iki satır var, hangisinin altı boş?'], i: [['@0:blok', 'odak', [12, 18]]]},
    // 1: süreli önbellek
    's1-dogru': {c: ['Beş kişi sordu, liste bir kez hesaplandı! Süre dolunca da kendisi tazeleniyor.'], i: [['@0', 'kutla', 'sohbet'], ['@0:süre', 'fare', '1:SURE']]},
    's1-ayni': {c: ['Her soruda baştan hesaplıyor. Saklı liste tazeyse onu versin, bu satırın önüne bir soru koy.'], i: [['@0:soru', 'isaret', '$yer']]},
    's1-yerel': {c: ['Fonksiyonun içinde yeni bir kutu açtın, çıkınca o da gidiyor. Baştaki sözcüğü sil, yukarıdaki kutuya yaz.'], i: [['@0:baştaki', 'isaret', '$yer'], ['@0:yukarıdaki', 'fare', '2:liste']]},
    's1-parantez': {c: ['Saatin adını yazmışsın, saati sormamışsın. Yanına aç kapa parantez koy.'], i: YER},
    's1-ve': {c: ['İki şartı birden bekliyorsun, liste bir kez dolunca bir daha yenilenmez. Biri bile yetsin, veya işaretini kullan.'], i: YER},
    's1-eksi': {c: ['Çıkarma ters duruyor, sonuç hep eksi. Şu andan, saklanan zamanı çıkar.'], i: YER},
    's1-saklamiyor': {c: ['Güzel bir soru yazdın, ama bulduğun cevabı kutuya koymuyorsun. Hesabın sonucunu liste kutusuna yaz.'], i: [['@0:hesabın', 'isaret', '$yer'], ['@0:liste', 'fare', '2:liste']]},
    's1-suresiz': {c: ['Saklama tamam! Ama ilk cevap sonsuza kadar kalıyor. Şarta, süresi doldu mu sorusunu da ekle.'], i: [['@0:şarta', 'isaret', '$yer'], ['@0:süresi', 'fare', '1:SURE']]},
    's1-donus': {c: ['İlk soran cevap aldı, ikinci soran boş döndü. Fonksiyon her durumda saklı listeyi vererek bitsin.'], i: [['@0:her', 'isaret', '$yer']]},
    's1-saatsiz': {c: ['Listeyi sakladın, saatini yazmadın. Zaman hep sıfır görünüyor, cevap hep eski sanılıyor. Altına saati de yaz.'], i: [['@0:zaman', 'fare', '3:zaman'], ['@0:altına', 'isaret', '$yer']]},
    's1-ters': {c: ['Şart ters. Taze cevabı atıyor, eskisini saklıyor. Geçen süre büyükse yenilesin.'], i: YER},
    's1-genel': {c: ['Henüz tamam değil. Cevap boşsa ya da beş saniyeyi geçtiyse yenile, sonra her durumda listeyi ver.'], i: [['@0:yenile', 'fare', '20:siralama']]},
    's1-ipucu': {c: ['Tarladaki soruyu hatırla. Kutu boşsa, ya da şu an eksi zaman süreden büyükse, iki kutuyu da yenile.'], i: [['@0:kutu', 'fare', '2:liste'], ['@0:süreden', 'fare', '1:SURE']]},
    's1-ipucu2': {c: ['Yenileme işi süslü parantezin içinde kalsın. Fonksiyonun son satırı, saklı listeyi döndürsün.'], i: [['@0:son', 'isaret', '22:return hesapla(c);']]},
    's1-goster': {gosteri: true, kod: B1, ortam: O1, c: [
      ['Liste boşsa ya da süresi dolduysa, listeyi ve saatini yeniliyorum.', null, 0.2], ['Sonunda her durumda saklı liste dönüyor.', null, 0.2], ['Soruyorum, sıralama geldi. Bir daha soruyorum, bu kez hazır cevap.', null, 0.2],
    ], i: [['@0:liste', 'degistir', 22, 'return hesapla(c);', ic([...BLOK(SART, ...DOLDUR), '']).join('\n').trim()], ['@1:sonunda', 'ekle', 26, '\n    return liste;'], ['@2:soruyorum', 'tikla', 'calistir'], ['@2:bir', 'sohbetyaz', '!top'], ['@2:hazır', 'fare', 'sohbet']]},
    // 2: bayat bilgi nerede yakar
    's2-tablo': {c: ['Beş saniye geç güncellense kimse fark etmez. Yanlış cevabın pahalıya patladığı işi ara.']},
    's2-tabela': {c: ['Biraz geriden gelmesi zararsız. Script hangi cevaba bakıp bir karar veriyor?']},
    's2-dogru': {c: ['Evet! O beş saniyede oyuncu parasını harcamış olabilir. Karar verirken hep taze oku.']},
    's2-ipucu': {c: ['İkisinde yalnız bir yazı geç kalır. Birinde ise oyuncu bedava eşya alır.']},
    // 3: değişince at
    's3-dogru': {c: ['Güç yirmi beşten otuza çıktı, toplam iki hesap! Hem hızlı, hem hiç bayat değil.'], i: [['@0', 'kutla', 'sohbet'], ['@0:toplam', 'fare', '2:hesapSayisi']]},
    's3-ayni': {c: ['Güç her soruda baştan hesaplanıyor. Bu satırdan önce, o oyuncunun çekmecesine bak.'], i: [['@0:satırdan', 'isaret', '$yer'], ['@0:çekmecesine', 'fare', '1:hazir']]},
    's3-hepsi': {c: ['Hangi çekmece olduğunu söylemedin, hiçbiri silinmedi. Dolabın yanına köşeli parantezle oyuncunun adını yaz.'], i: YER},
    's3-tekad': {c: ['Bu yazım, üstünde ad yazan tek bir çekmece açıyor, herkes onu kullanıyor. Köşeli parantezin içine kutuyu tırnaksız koy.'], i: YER},
    's3-kisi': {c: ['Çekmeceye oyuncunun kendisini yazdın, bütün oyuncular aynı çekmeceye düşüyor. Oyuncunun adını kullan.'], i: YER},
    's3-adyok': {c: ['Ad kutusu öbür fonksiyonun içinde kaldı, burada tanınmıyor. Adı oyuncudan yeniden iste.'], i: YER},
    's3-saklamiyor': {c: ['Çekmeceye bakıyorsun, ama içine bir şey koymuyorsun, hep boş kalıyor. Hesabın sonucunu oraya yaz.'], i: YER},
    's3-donus': {c: ['Cevabı sakladın ama dışarı vermiyorsun. Güç fonksiyonunun sonunda çekmecedekini döndür.'], i: YER},
    's3-null': {c: ['Çekmeceye boş bir şey koydun, script onu cevap sanıyor. Çekmeceyi tamamen sil.'], i: YER},
    's3-silmiyor': {c: ['Saklama çalışıyor! Ama seviye arttı, güç eski kaldı. Bu satırın altında o oyuncunun çekmecesini sil.'], i: YER},
    's3-tekkutu': {c: ['Ece’nin gücü seninkiyle karıştı. Tek kutu yetmez, her oyuncunun adına ayrı çekmece aç.'], i: YER},
    's3-yalnizsil': {c: ['Silme satırı hazır, güzel! Geriye saklamak kaldı. Güç fonksiyonu, çekmece boşsa hesaplayıp oraya koysun.'], i: [['@0:güç', 'isaret', '$yer']]},
    's3-hersefer': {c: ['Güç her sorulduğunda çekmeceyi siliyorsun, hep baştan hesaplanıyor. Silmeyi seviye veren fonksiyona taşı.'], i: YER},
    's3-genel': {c: ['İki hesap yeter, biri seviyeden önce, biri sonra. Çekmece doluysa hesaplama, seviye artınca sil.'], i: [['@0:çekmece', 'fare', '1:hazir']]},
    's3-ipucu': {c: ['Oyuncunun adını bir kutuya al. O adın çekmecesi boşsa hesaplayıp koy, sonra çekmecedekini döndür.'], i: [['@0:çekmecesi', 'isaret', '13:return gucHesapla(p);']]},
    's3-ipucu2': {c: ['Seviye veren fonksiyona tek satır yeter. Dolaptan, bu oyuncunun adındaki çekmeceyi sil.'], i: [['@0:tek', 'isaret', '18:p.getStates().add("seviye", 1);']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, c: [
      ['Adı alıyorum. Çekmece boşsa hesaplayıp koyuyorum, sonra çekmecedekini veriyorum.', null, 0.2], ['Seviye artınca o çekmeceyi siliyorum.', null, 0.2], ['Çalıştırıyorum. Yirmi beş, sonra otuz, yalnız iki hesap.', null, 0.2],
    ], i: [['@0:adı', 'degistir', 13, 'return gucHesapla(p);', ic(G3).join('\n').trim()], ['@1:seviye', 'ekle', 22, `    ${SIL}`], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:yirmi', 'fare', 'sohbet']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-yerel', K1(...BLOK(SART, 'var liste = hesapla(c);', 'zaman = Date.now();'), '', 'return liste;')], ['s1-parantez', DEG(C1, 'Date.now() - zaman', 'Date.now - zaman')], ['s1-ve', DEG(C1, '||', '&&')], ['s1-eksi', DEG(C1, 'Date.now() - zaman', 'zaman - Date.now()')], ['s1-saklamiyor', K1('if (liste && Date.now() - zaman < SURE) return liste;', '', 'return hesapla(c);')],
      ['s1-suresiz', K1('if (!liste) liste = hesapla(c);', '', 'return liste;')], ['s1-donus', K1(...BLOK(SART, ...DOLDUR, '', 'return liste;'))], ['s1-saatsiz', K1(...BLOK(SART, DOLDUR[0]), '', 'return liste;')], ['s1-ters', DEG(C1, '>= SURE', '< SURE')], ['s1-genel', DEG(C1, '>= SURE', '>= SURE * 1000')], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [['s2-tablo', 0], ['s2-ipucu', [['ipucu']]], ['s2-tabela', 1], ['s2-dogru', 2]],
    3: [
      ['s3-ayni', B3], ['s3-hepsi', K3(G3, ['delete hazir;'])], ['s3-tekad', DEG(DEG(C3, /hazir\[ad\]/g, 'hazir.ad'), 'delete hazir[p.getName()]', 'delete hazir.ad')], ['s3-kisi', K3(['if (hazir[p] === undefined) hazir[p] = gucHesapla(p);', '', 'return hazir[p];'], ['delete hazir[p];'])], ['s3-adyok', K3(G3, ['delete hazir[ad];'])],
      ['s3-saklamiyor', K3(['var ad = p.getName();', '', 'if (hazir[ad]) return hazir[ad];', '', 'return gucHesapla(p);'], [SIL])], ['s3-donus', K3(G3.slice(0, 3), [SIL])], ['s3-null', K3(G3, ['hazir[p.getName()] = null;'])], ['s3-silmiyor', K3(G3)], ['s3-tekkutu', K3(['if (hazir === null) hazir = gucHesapla(p);', '', 'return hazir;'], ['hazir = null;'], 'null')], ['s3-yalnizsil', K3(['return gucHesapla(p);'], [SIL])],
      ['s3-hersefer', K3([...G3.slice(0, 1), '', 'delete hazir[ad];', ...G3.slice(1)])], ['s3-genel', K3(G3, [SIL, 'gucHesapla(p);'])], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
