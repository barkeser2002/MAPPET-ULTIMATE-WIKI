// 62. ders: hata yakalamayı bir kez yaz, her işin çevresine geçir. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
const ic = (s, n = 1) => s.map((x) => (x ? '    '.repeat(n) + x : x));
/** Sarmalayıcı: dönen fonksiyonun satırları */
const SAR = (ad, ...s) => [`function ${ad}(ad, is)`, '{', '    return function (c)', '    {', ...ic(s, 2), '    };', '}'];
const TRY = (...y) => ['try', '{', '    is(c);', '}', 'catch (e)', '{', ...ic(y), '}'];
// ---- 1. adım ----
const MESAJ = '"§cBir sorun oldu, yöneticiye haber verildi."', SOYLE = `c.getSubject().send(${MESAJ});`, YAZ = 'mappet.getLogger().error("[" + ad + "] " + e.message);';
const M1 = ['var main = guvenli("market", function (c)', '{', '    var urunler = null;', '', '    c.getSubject().send("Ürün sayısı: " + urunler.length);', '});'];
const K1 = (...s) => [...SAR('guvenli', ...s), '', ...M1], B1 = K1('is(c);'), C1 = K1(...TRY(SOYLE, YAZ));
// ---- 2. adım ----
const M2 = DEG(M1, 'c.getSubject().send(', 'c.send('), K2 = (...y) => [...SAR('guvenli', ...TRY(...y)), '', ...M2], B2 = K2(SOYLE, YAZ);
const P = 'var p = c.getSubject(),', KIM = '    kim = p ? p.getName() : "sunucu";', YAZ2 = 'mappet.getLogger().error("[" + ad + "] " + kim + ": " + e.message);', VARSA = `if (p && p.isPlayer()) p.send(${MESAJ});`;
const Y2 = [P, KIM, '', YAZ2, '', VARSA], C2 = K2(...Y2);
// ---- 3. adım ----
const Y3 = ['var p = c.getSubject();', '', YAZ, '', VARSA], SARMA = SAR('guvenli', ...TRY(...Y3));
const IS3 = ['{', '    var odul = null;', '', '    c2.getSubject().giveItem(mappet.createItem(odul.id, 1));'];
const K3 = (bas, son, is = IS3) => [...SARMA, '', 'var main = guvenli("market", function (c)', '{', '    c.getSubject().send("§eÖdülün hazırlanıyor...");', '', '    ' + bas, ...ic(is), '    ' + son, '});'];
const B3 = K3('c.scheduleScript(40, function (c2)', '});'), C3 = K3('c.scheduleScript(40, guvenli("market-odul", function (c2)', '}));');
function DEG(l, a, b) { return l.map((x) => x.replace(a, () => b)); }
// ---- Gösterilerin fırını ve çeşmesi ----
const FIRIN = (bas, son) => [...SARMA, '', 'var main = guvenli("firin", function (c)', '{', '    c.getSubject().send("§eHamur fırında...");', '', '    ' + bas, '    {', '        var tepsi = null;', '', '        c2.getSubject().giveItem(mappet.createItem(tepsi.ekmek, 3));', '    ' + son, '});'];
const F1 = FIRIN('c.scheduleScript(30, function (c2)', '});'), F2 = FIRIN('c.scheduleScript(30, guvenli("firin-ekmek", function (c2)', '}));');
const HABER = [...SAR('haberli', 'is(c);'), '', 'var main = haberli("Fırın", function (c)', '{', '    c.getSubject().send("§eSıcak ekmek çıktı!");', '});'];
const BAS = 'c.send("§7" + ad + " başladı.");', BIT = 'c.send("§7" + ad + " bitti.");', HABER2 = [...HABER.slice(0, 4), '        ' + BAS, HABER[4], '        ' + BIT, ...HABER.slice(5)];
const CESME = (...y) => ['function main(c)', '{', '    try', '    {', '        var su = null;', '', '        c.send("Su seviyesi: " + su.length);', '    }', '    catch (e)', '    {', ...ic(y, 2), '    }', '}'];
const CS = 'c.getSubject().send("§cÇeşme bozuk.");', CY = 'mappet.getLogger().error("[cesme] " + e.message);';
// ---- Tahta ----
const BAK = [[0, 0.3, 0.8, 0, 5]];

export default ders({
  slug: 'guvenli-sarmalayici', no: 62, seviye: 'zor', baslik: 'Güvenli sarmalayıcı',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: F2, duzen: 'oyun', on: 0.9, art: 1, c: [
      'Bu fırının scripti bozuk. Yine de çalıştırıyorum, hamur fırına girdi.',
      ['Ekmek çıkarken hata oldu! Oyuncu nazik bir mesaj gördü, ben de hatanın hangi işte çıktığını.', null, 1.2],
      ['Bunu yapan tek bir fonksiyon. Bugün onu yazacaksın, sonra istediğin scripte takacaksın.', null, 0.2],
    ], i: [['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:hamur', 'fare', 'sohbet'], ['@1:oyuncu', 'fare', 'sohbet'], ['@1:hangi', 'kutla', 'sohbet'], ['@2', 'duzen', 'esit'], ['@2:tek', 'fare', '1:guvenli'], ['@2:tek', 'isaret', '1:guvenli', '@2:sonra'], ['@2:istediğin', 'fare', '20:guvenli']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Hatayı yakalamayı biliyorsun. Ama aynı satırları her scripte yeniden kopyalamak zorunda değilsin.',
      'Bugün yakalamayı bir kez yazacağız. Oyuncu yokken de ayakta kalacak, sonraya bıraktığın işi de koruyacak.',
    ], perde: {gorsel: GIRIS(62, 'Zor', 'Güvenli sarmalayıcı', [['Yakalamayı bir kez yaz', '@1:bir'], ['Oyuncu yokken de ayakta kal', '@1:oyuncu'], ['Sonraya kalan işi de koru', '@1:sonraya']])}},
    {ad: 'kopya', kisim: 'anlat', bolum: 'Değişen parça iş', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.4, art: 0.8, c: [
      'Üç script düşün. Fırın, kapı, çeşme. Yakalama satırları üçünde de aynı, yalnız ortadaki iş değişiyor.',
      'Yarın mesajı değiştirmek istesen üçünü de bulman gerekir. Birini unutursun, o hep eski kalır.',
      'Çaresini biliyorsun. Değişen parçayı, yani işi, argüman olarak ver.',
    ], perde: {gorsel: [
      ...[['firiniYak(c);', 'fırın', '@0:fırın', 'turuncu'], ['kapiyiAc(c);', 'kapı', '@0:kapı', 'mavi'], ['suyuAkit(c);', 'çeşme', '@0:çeşme', 'yesil']].map(([is, , an, r], i) => ({t: 'kod', x: 130, y: 70 + i * 250, w: 1000, punto: 50, an: i ? an : 4, son: '@2-4', r, satirlar: [`try { ${is} }`, 'catch (e) { 5 satır daha }']})),
      ...[['Fırın', 'turuncu'], ['Kapı', 'mavi'], ['Çeşme', 'yesil']].map(([y, r], i) => ({t: 'buyuk', x: 1200, w: 600, y: 120 + i * 250, yazi: y, punto: 90, r, an: ['@0:fırın', '@0:kapı', '@0:çeşme'][i], son: '@2-4'})),
      {t: 'buyuk', y: 850, yazi: 'Aynı satırlar, üç kopya', punto: 84, r: 'pembe', an: '@1', son: '@2-4'},
      {t: 'parcali', x: 210, y: 330, w: 1500, punto: 120, gir: '@2', goster: '@2', parcalar: [['guvenli('], ['"firin"', 'adı', '@2:argüman', 'sari', 'ust'], [', '], ['is', 'değişen iş', '@2:işi', 'turuncu'], [')']]},
    ]}},
    {ad: 'kargo', kisim: 'anlat', bolum: 'Köpüğe sarmak', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Kargocuya bir vazo verirsin. Vazoyu köpüğe sarar, sana bir paket geri uzatır. İçinde aynı vazo var, ama düşse de kırılmaz.',
      'Sarmalayıcı fonksiyon da böyle. İşi alır, çevresine koruma koyar, sana yine bir iş geri verir.',
      'Dikkat et, sararken iş çalışmaz. Yalnız paketlenir, çalışacağı anı bekler.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 170, y: 90, boy: 430, ad: 'iş', r: 'turuncu', gir: 4, deger: [['@0:vazo', 'vazo'], ['@1:işi', 'ekmek']]},
      {t: 'buyuk', x: 620, w: 680, y: 260, yazi: 'köpük →', punto: 110, r: 'sari', an: '@0:köpüğe', son: '@1-4'}, {t: 'buyuk', x: 620, w: 680, y: 270, yazi: 'guvenli →', kod: true, punto: 100, r: 'sari', an: '@1'},
      {t: 'kutu', x: 1320, y: 90, boy: 430, ad: 'paket', r: 'yesil', gir: '@0:sana', goster: '@0:sana', deger: [['@0:sana', '[ vazo ]'], ['@1:sana', '[ ekmek ]']]},
      {t: 'buyuk', y: 790, yazi: 'Sarmak, çalıştırmak değildir', punto: 100, r: 'pembe', an: '@2:sararken'},
    ]}},
    {ad: 'haberli', kisim: 'anlat', gosteri: true, adim: 1, kod: HABER, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Küçük bir sarmalayıcı deneyelim. İşten hemen önce başladı, hemen sonra bitti dedirtiyorum.', null, 0.2],
      ['Çalıştırıyorum. Fırının işine hiç dokunmadım, ama çevresine iki satır sarıldı!', null, 0.3],
      ['Şimdi işi bozuyorum, tepsi diye bir kutu yok. Başladı dedi, bitti diyemedi.', null, 0.3],
      ['Hata, sarmalayıcıyı da yanında götürdü. Eksik olan köpük, yani yakalama.', null, 0.2],
    ], i: [
      ['@0:sarmalayıcı', 'fare', '1:haberli'], ['@0:hemen', 'ekle', 4, '        ' + BAS], ['@0:hemen#2', 'ekle', 6, '        ' + BIT], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:fırının', 'fare', '13:Sıcak'], ['@1:iki', 'fare', 'sohbet'], ['@1:sarıldı', 'kutla', 'sohbet'],
      ['@2:bozuyorum', 'degistir', 13, '"§eSıcak ekmek çıktı!"', 'tepsi.ekmek'], ['@2:başladı', 'tikla', 'calistir'], ['@2:bitti', 'fare', '7:bitti'], ['@3:hata', 'fare', 'hata'], ['@3:eksik', 'isaret', '6:is(c);'], ['@3:eksik', 'fare', '6:is(c)'],
    ]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 1, kod: HABER2, duzen: 'kod', c: ['Küçük bir deneme. Fırının işini gerçekten çalıştıran tek bir satır var. Hangisi? Üstüne dokun.'],
      dokun: {dogru: ['6:is(c);'], yakin: ['3:return function (c)', '11:var main = haberli("Fırın", function (c)'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-hazirlar', baska: 'dokun-uzak'}}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu marketin sarmalayıcısı işi çalıştırıyor, ama hiçbir şeyden korumuyor.',
      ['O satırı try içine al. Hatayı yakalayınca oyuncuya nazik mesajı, günlüğe de adı ve hatayı yaz.', 'O satırı tıray içine al. Hatayı yakalayınca oyuncuya nazik mesajı, günlüğe de adı ve hatayı yaz.'],
    ], i: [['@0:işi', 'fare', '5:is(c)'], ['@0:korumuyor', 'fare', '13:urunler.length'], ['@1:satırı', 'fare', '5:is(c)'], ['@1:satırı', 'isaret', '5:is(c);'], ['@1:mesajı', 'fare', 'gorev']]},
    // ---- Yakalayan blok ----
    {ad: 'konsol', kisim: 'anlat', bolum: 'Oyuncu yoksa', gosteri: true, adim: 2, kod: CESME(CS, CY), ortam: {tetik: 'konsol'}, duzen: 'esit', on: 0.5, art: 0.8, c: [
      ['Bu çeşme de hatasını yakalıyor. Ama onu bu kez oyuncu değil, sunucu çalıştıracak.', null, 0.2],
      ['Patladı! Hem de yakalayan bloğun içinde. Çünkü ortada mesaj atacak kimse yok.', null, 0.3],
      'Asıl hata neydi? Bilmiyoruz. Günlük satırına sıra bile gelmedi.',
    ], i: [
      ['@0:yakalıyor', 'fare', '9:catch'], ['@0:sunucu', 'tikla', 'calistir'], ['@1:patladı', 'fare', 'hata'], ['@1:yakalayan', 'fare', '11:getSubject'], ['@1:yakalayan', 'isaret', '11:c.getSubject()', '@2'], ['@1:kimse', 'etiket', '11:c.getSubject()', 'boş, kimse yok', 'pembe', '@2'], ['@2:günlük', 'fare', '12:getLogger'], ['@2:günlük', 'odak', [12]],
    ]},
    {ad: 'tup', kisim: 'anlat', gosteri: true, adim: 2, kod: B2, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Yangın tüpün alev alırsa yangını neyle söndüreceksin? Yakalayan blok senin yangın tüpün, en sağlam kodun o olmalı.',
      'Kural şu. Günlüğe yazmak hep önde, çünkü o kimseye ihtiyaç duymaz.',
      'Mesaj sonra gelir, o da özne gerçekten bir oyuncuysa. Bazen kimse yoktur, bazen de karşında bir inek vardır.',
    ], perde: {gorsel: [
      {t: 'buyuk', x: 60, w: 960, y: 190, yazi: 'Yangın tüpü', punto: 140, r: 'pembe', an: 4, son: '@1-4'}, {t: 'buyuk', x: 60, w: 960, y: 480, yazi: 'catch (e)', kod: true, punto: 130, r: 'sari', an: '@0:yakalayan', son: '@1-4', alt: 'en sağlam kodun', altAn: '@0:sağlam'},
      {t: 'oyun', x: 1080, y: 90, w: 740, h: 860, olcek: 1, ad: 'Mutfak', gir: 4, gizle: '@1-4', bak: BAK, canlilar: KOY3.slice(1), ek: [[0, [['furnace', 0, 64, 5]]]], parcacik: [['@0:alev', 0], ['@0:yangını', 1], ['@0:söndüreceksin', 2], ['@0:yakalayan', 3], ['@0:tüpün#2', 4], ['@0:sağlam', 5]].flatMap(([an, i]) => [[an, 'flame', 0.5, 65.3, 4.8, 26, 0.35, 0.03], [an, 'smoke', 0.5, 65.9, 4.8, 14, 0.4, 0.05 + i / 100]])},
      {t: 'kagit', x: 110, y: 120, w: 880, baslik: 'Yakalayınca', gir: '@1', goster: '@1', isler: [['Günlüğe yaz', '@1:günlüğe'], ['Oyuncuysa ona söyle', '@2:mesaj']], okuma: [[1, '@1:önde'], [2, '@2:oyuncuysa']]},
      {t: 'oyun', x: 1080, y: 90, w: 740, h: 860, olcek: 1, ad: 'Özne kim?', gir: '@1', goster: '@1', bak: BAK, canlilar: [...KOY3.slice(1), {tur: 'cow', x: 0.4, z: 4.6, yon: 170, bas: '@2:inek-14'}], sohbet: [['@1:günlüğe', '§c[HATA] [cesme] ...'], ['@2:inek', '§e(inek mesaj okumaz)']]},
      {t: 'kod', x: 110, y: 560, w: 880, punto: 50, an: '@2:bir', r: 'yesil', satirlar: ['if (p && p.isPlayer())', '    p.send("...");']},
    ]}},
    {ad: 'saglam', kisim: 'anlat', gosteri: true, adim: 2, kod: CESME(CS, CY), ortam: {tetik: 'konsol'}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Çeşmeye dönelim. Günlüğü üste alıyorum. Mesajı da yalnız özne varsa gönderiyorum.', null, 0.2],
      ['Sunucudan çalıştırıyorum. Bu kez asıl hata günlükte!', null, 0.3],
    ], i: [
      ['@0:günlüğü', 'kod', CESME(CY, '', CS)], ['@0:üste', 'fare', '11:getLogger'], ['@0:üste', 'odak', [11]], ['@0:mesajı', 'odak', null], ['@0:mesajı', 'arasina', 13, 'c.getSubject().send', 'if (c.getSubject()) '], ['@1:sunucudan', 'tikla', 'calistir'], ['@1:asıl', 'fare', 'sohbet'], ['@1:günlükte', 'kutla', 'sohbet'],
    ]},
    {ad: 'kimdi', kisim: 'anlat', gosteri: true, adim: 2, kod: B2, duzen: 'tahta', on: 0.4, art: 0.8, c: [
      'Bir de hatayı kim yaşadı, onu yazalım. Kısa kararı hatırla. Özne varsa adı, yoksa sunucu yazısı.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 130, y: 210, w: 1660, punto: 80, gir: 4, parcalar: [['kim = '], ['p ?', 'özne var mı?', '@0:kısa', 'mavi', 'ust'], [' '], ['p.getName()', 'varsa adı', '@0:varsa', 'yesil'], [' : '], ['"sunucu"', 'yoksa bu', '@0:yoksa', 'sari', 'ust']]},
      {t: 'kod', x: 260, y: 600, w: 1400, punto: 62, an: '@0:adı', r: 'yesil', satirlar: ['[market] Ece: ...']}, {t: 'kod', x: 260, y: 790, w: 1400, punto: 62, an: '@0:sunucu', r: 'sari', satirlar: ['[market] sunucu: ...']},
    ]}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Yakalayan bloğu sağlamlaştır. Günlük üste çıksın, adın yanında kimin yaşadığı da yazsın.',
      'Mesaj en alta insin, yalnız oyuncuya gitsin. İnek de olabilir, sakın unutma.',
    ], i: [['@0:günlük', 'fare', '12:getLogger'], ['@0:günlük', 'isaret', '12:mappet'], ['@0:adın', 'fare', '12:ad'], ['@1:mesaj', 'fare', '11:getSubject'], ['@1:oyuncuya', 'fare', 'gorev']]},
    // ---- Sonraya bırakılan iş ----
    {ad: 'gec', kisim: 'anlat', bolum: 'Sonraya bırakılan iş', gosteri: true, adim: 3, kod: F1, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Fırına döndük, bu sefer sarmalayıcı takılı. Çalıştırıyorum, hamur fırında.', null, 0.2],
      ['Ekmek vaktinde hata çıktı. Ama oyuncuya tek kelime yok, bizim günlük satırımız da yok!', null, 1.4],
      'Oysa bu iş, sardığımız fonksiyonun içinde yazıyor. Neden korunmadı?',
    ], i: [
      ['@0:sarmalayıcı', 'fare', '20:guvenli'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:hamur', 'fare', 'sohbet'], ['@1:hata', 'fare', 'sohbet'], ['@1:bizim', 'fare', '13:getLogger'], ['@2:bu', 'fare', '24:scheduleScript'], ['@2:bu', 'odak', [24, 25, 26, 27, 28, 29]],
    ]},
    {ad: 'nobet', kisim: 'anlat', gosteri: true, adim: 3, kod: F1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Kapıda bir nöbetçi düşün, beşte evine gidiyor. Sen altıya bir kargo söyledin. Kargo geldiğinde kapıda kimse yok.',
      ['try da o nöbetçi. İşi zamanlar, nöbeti biter ve gider. Zamanlanan iş ise saniyeler sonra tek başına çalışır.', 'Tıray da o nöbetçi. İşi zamanlar, nöbeti biter ve gider. Zamanlanan iş ise saniyeler sonra tek başına çalışır.'],
      'O zaman ona kendi nöbetçisini veririz. Zamanlayıcı bir fonksiyon ister, sarmalayıcı da bir fonksiyon verir. Tam oturur.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 110, y: 120, w: 800, baslik: 'Kapıdaki nöbetçi', gir: 4, isler: [['17.00 nöbet bitti', '@0:beşte'], ['18.00 kargo geldi', '@0:kargo#2']], okuma: [[1, '@0:evine'], [2, '@0:kimse']], son: '@2-4', gizle: '@2-4'},
      {t: 'kagit', x: 1010, y: 120, w: 800, baslik: 'try bloğu', gir: '@1', goster: '@1', gizle: '@2-4', isler: [['0. sn: zamanla, çık', '@1:zamanlar'], ['1,5. sn: iş çalıştı', '@1:zamanlanan']], okuma: [[1, '@1:biter'], [2, '@1:tek']]},
      {t: 'buyuk', x: 110, w: 800, y: 520, yazi: 'Kapıda kimse yok', punto: 96, r: 'pembe', an: '@0:kimse', son: '@2-4'}, {t: 'buyuk', x: 1010, w: 800, y: 520, yazi: 'İşin yanında kimse yok', punto: 72, r: 'pembe', an: '@1:tek', son: '@2-4'},
      {t: 'parcali', x: 230, y: 90, w: 1460, punto: 78, goster: '@2', gir: '@2', parcalar: [['c.scheduleScript(30, '], ['  iş  ', 'bir iş ister', '@2:ister', 'mavi'], [');']]},
      {t: 'parcali', x: 230, y: 430, w: 1460, punto: 78, goster: '@2:sarmalayıcı', gir: '@2:sarmalayıcı', parcalar: [['guvenli("firin-ekmek", iş)', 'bir iş verir', '@2:verir', 'yesil']]},
      {t: 'buyuk', y: 790, yazi: 'İç içe geçerler', punto: 140, r: 'sari', an: '@2:tam'},
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Markette ödül gecikmeli veriliyor ve orada bozuluyor. O işi de kendi adıyla sar.',
      'Başına sarmalayıcıyı yaz, sonundaki parantezleri de say. Bir tane daha kapanacak.',
    ], i: [['@0:ödül', 'fare', '24:scheduleScript'], ['@0:bozuluyor', 'fare', '28:odul.id'], ['@0:adıyla', 'fare', 'gorev'], ['@1:başına', 'fare', '24:function'], ['@1:başına', 'isaret', '24:function (c2)'], ['@1:sonundaki', 'fare', '29:});'], ['@1:sonundaki', 'isaret', '29:});']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Yakalamayı bir kez yaz, her işin çevresine geçir.',
      'Yakalayan blokta günlük önde, mesaj yalnız oyuncuya.',
      'Sonraya kalan iş ayrı çalışır, onu ayrı sar.',
      'Hatanın kendisini oyuncuya gösterme. Ona nazik bir cümle yeter, ayrıntı günlükte dursun.',
    ], perde: {gorsel: OZET([['guvenli(ad, is): bir kez yaz', '@0:yakalamayı'], ['Günlük önde, mesaj sonra', '@1'], ['Zamanlanan iş ayrı sarılır', '@2'], ['Ayrıntı oyuncuya değil, günlüğe', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık hiçbir hatan sessizce kaybolmuyor, eline sağlık! Peki hata, tam para alındıktan sonra çıkarsa? Sıradaki derste oyuncunun parasını geri vereceğiz.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-yazi', hicsohbet: 's1-mesajyok'},
      durum: [
        {hata: null, yok: '\\btry\\b', ad: 's1-ayni', yer: '~is(c)'}, {hata: true, kod: 'catch\\s*\\{', ad: 's1-kutusuz', yer: '~catch', yazi: 'Hatanın kutusunu yaz: catch (e)'}, {hata: null, kod: 'try\\s*\\{\\s*return\\s+function', ad: 's1-disarida', yer: '~return function'}, {hata: null, kod: '"market"[\\s\\S]*\\btry\\b', ad: 's1-ana', yer: '~try'},
        {hata: null, kod: '\\bis\\(c\\)[\\s\\S]*\\bis\\(c\\)', ad: 's1-iki'}, {hata: null, kod: '\\bis\\(\\s*\\)', ad: 's1-bosis', yer: '~is()', yazi: 'c olmadan iş hiçbir şeye ulaşamaz: is(c)'}, {hata: null, yok: '\\bis\\(', ad: 's1-cagirmadi', yer: '~try'}, {hata: null, kod: 'catch[\\s\\S]*?\\bp\\.send', yok: 'var p\\b', ad: 's1-p', yer: '~p.send', yazi: 'Burada p yok: c.getSubject().send(...)'},
        {kod: 'catch\\s*\\(\\w+\\)\\s*\\{\\s*\\}', ad: 's1-bosyakala', yer: '~catch'}, {neden: 'Oyuncuya "', yok: 'getSubject\\(\\)\\s*\\.\\s*send\\([\\s\\S]*"market"|\\bc\\.send', ad: 's1-mesajyok', yer: '~catch', iyi: true}, {neden: 'Oyuncuya "', ad: 's1-yazi', yer: '~send('},
        {neden: 'Günlükteki kayıt', yok: 'getLogger', ad: 's1-gunlukyok', yer: '~catch', iyi: true}, {neden: 'Günlükteki kayıt', kod: 'getLogger\\(\\)\\s*\\.\\s*(warning|info|debug)', ad: 's1-duzey', yer: '~getLogger'}, {neden: 'Günlükteki kayıt', kod: '\\[ad\\]', ad: 's1-adtirnak', yer: '~[ad]', yazi: 'ad tırnağın dışında: "[" + ad + "] "'}, {neden: 'Günlükteki kayıt', ad: 's1-bicim', yer: '~getLogger'},
        {neden: 'hatanın kendisi', ad: 's1-message', yer: '~getLogger', iyi: true}, {neden: 'Hatasız işte', ad: 's1-hep', yer: '~send('},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-bicim', hicsohbet: 's2-mesaj'},
      durum: [
        {kod: 'catch \\(e\\)\\s*\\{\\s*c\\.getSubject\\(\\)\\.send\\("§cBir sorun[^\\n]*\\n\\s*mappet\\.getLogger\\(\\)\\.error\\("\\[" \\+ ad \\+ "\\] " \\+ e\\.message\\);\\s*\\}', ad: 's2-ayni', yer: '~c.getSubject().send('}, {hata: null, kod: '\\bp\\b', yok: '\\bp\\s*=[^=]', ad: 's2-p', yer: '~p.', yazi: 'Bloğun başında kutuyu aç: var p = c.getSubject()'}, {hata: null, kod: 'isPlayer(?!\\s*\\()', ad: 's2-parantez', yer: '~isPlayer', yazi: 'Çağırmak için parantez ister: p.isPlayer()'},
        {kod: '(getSubject\\(\\)|\\bp)\\.send\\([\\s\\S]*getLogger', ad: 's2-sira', yer: '~.send('}, {kod: '\\?\\s*"sunucu"\\s*:', ad: 's2-ters', yer: '~"sunucu"'}, {kod: '\\.getName\\(\\)', yok: '\\?|if\\s*\\([^\\n]*\\n?[^\\n]*kim\\b|\\|\\||else', ad: 's2-kim', yer: '~getName'}, {kod: 'isPlayer\\(\\)\\s*\\?\\s*p\\.getName', ad: 's2-bosp', yer: '~isPlayer'},
        {kod: 'if\\s*\\(\\s*p\\.isPlayer', ad: 's2-bosp', yer: '~if (p'}, {kod: 'getSubject\\(\\)\\.send|\\n\\s*p\\.send', yok: '\\bif\\b', ad: 's2-bekci', yer: '~.send(', iyi: true}, {kod: '\\bif\\b[^\\n]*', yok: 'isPlayer', ad: 's2-inek', yer: '~if (', iyi: true}, {neden: 'Oyuncuya mesaj', ad: 's2-mesaj', yer: '~getLogger', iyi: true},
        {neden: 'Günlükteki kayıt', yok: 'sunucu', ad: 's2-sunucu', yer: '~getLogger', iyi: true}, {neden: 'Günlükteki kayıt', yok: 'getLogger[^\\n]*(kim|sunucu|getName)', ad: 's2-yazilmadi', yer: '~getLogger', iyi: true}, {neden: 'oyuncunun adı', ad: 's2-hepsunucu', yer: '~getLogger'}, {neden: 'Günlükteki kayıt', ad: 's2-bicim', yer: '~getLogger'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-ad', hicsohbet: 's3-ayni'},
      durum: [
        {hata: true, kod: 'guvenli\\(\\s*"[^"]*"\\s*,\\s*function\\s*\\(c2\\)[\\s\\S]*\\n    \\}\\);\\s*\\n\\}\\);', ad: 's3-kapat', yer: '~    });', yazi: 'Biri işi, biri sarmalayıcıyı, biri zamanlayıcıyı kapatır: }));'}, {hata: true, kod: 'guvenli\\(\\s*"[^"]*"\\s+function', ad: 's3-virgul', yer: '~scheduleScript', yazi: 'Adla işin arasına virgül: "market-odul", function (c2)'}, {hata: null, kod: 'guvenli\\(\\s*market', ad: 's3-tirnak', yer: '~guvenli(market', yazi: 'Ad bir yazı, tırnak ister: "market-odul"'},
        {hata: null, kod: '\\}\\s*\\)\\s*\\(\\s*c2?\\s*\\)', ad: 's3-hemen', yer: '~)(c'}, {hata: null, kod: 'guvenli\\(\\s*"[^"]*"\\s*,\\s*c\\.scheduleScript', ad: 's3-ters', yer: '~, c.scheduleScript'}, {hata: null, kod: 'try\\s*\\{\\s*c\\.scheduleScript', ad: 's3-dis', yer: '~c.scheduleScript'}, {kod: 'odul\\s*=(?!\\s*null)', ad: 's3-tamir', yer: '~odul ='},
        {kod: 'scheduleScript\\(\\s*\\d+\\s*,\\s*guvenli', ad: 's3-ad', yer: '~scheduleScript'}, {neden: 'Günlükteki kayıt', ad: 's3-ayni', yer: '~function (c2)'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Paket açılınca iş tam burada çalışıyor. Korumayı da bu satırın çevresine koyacaksın.'], i: [['@0:korumayı', 'fare', '6:is(c)']]},
    'dokun-hazirlar': {c: ['O satır paketi hazırlıyor, işi çalıştırmıyor. Yanında parantez olan kısa çağrıyı ara.'], i: [['@0:kısa', 'odak', [4, 5, 6, 7, 8]]]},
    'dokun-uzak': {c: ['Orası değil. İçeri verilen işin adını ara, yanında parantez var.'], i: [['@0:işin', 'fare', '1:is']]},
    // 1: sarmalayıcı
    's1-dogru': {c: ['Sigorta takıldı! Oyuncu sakin, günlük dolu. Bu fonksiyonu artık hangi işin çevresine geçirsen korur.'], i: [['@0', 'kutla', 'sohbet'], ['@0:çevresine', 'fare', '17:guvenli']]},
    's1-ayni': {c: ['Hata sarmalayıcıdan geçip dışarı çıktı, oyuncu hiçbir şey duymadı. İşin çalıştığı satırı korumaya al.'], i: [['@0:hata', 'fare', 'hata'], ['@0:işin', 'isaret', '$yer']]},
    's1-kutusuz': {c: [['Yakalayan bloğun yanına hatanın konacağı kutuyu yaz. Parantez içinde e.', 'Yakalayan bloğun yanına hatanın konacağı kutuyu yaz. Parantez içinde, e harfi.']], i: [['@0', 'isaret', '$yer']]},
    's1-disarida': {c: ['Paketleme anını korudun, ama hata paket açılınca çıkıyor. Korumayı bir kat içeri, dönen fonksiyonun içine al.'], i: [['@0:paketleme', 'isaret', '$yer'], ['@0:içeri', 'fare', '5:is(c)']]},
    's1-ana': {c: ['Bu, yalnız marketi korur. Sıradaki scriptte yine yazman gerekir. Aynı satırları yukarıya, sarmalayıcının içine taşı.'], i: [['@0:yalnız', 'isaret', '$yer'], ['@0:yukarıya', 'fare', '5:is(c)']]},
    's1-iki': {c: ['İş iki kez çağrılıyor. Biri korumanın içinde, öteki dışında kalmış. Dışarıdakini sil.']},
    's1-bosis': {c: ['İşi çağırdın ama eline bir şey vermedin. O olmadan ne oyuncuya ulaşır ne dünyaya. Parantezin içini doldur.'], i: [['@0', 'isaret', '$yer']]},
    's1-cagirmadi': {c: ['Koruma hazır, ama içinde iş yok. Denenen bloğun içinde işi çağır.'], i: [['@0', 'isaret', '$yer']]},
    's1-p': {c: ['Sarmalayıcının içinde oyuncu kutusu açılmadı. Özneyi iş yazısının verdiği olaydan iste.'], i: [['@0', 'isaret', '$yer'], ['@0:özneyi', 'fare', '13:getSubject']]},
    's1-bosyakala': {c: ['Hata yakalandı ve yok oldu, kimsenin haberi yok. Bu bloğun içine oyuncunun mesajını ve günlük satırını yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-mesajyok': {c: ['Hata yakalandı! Ama oyuncu ekrana bakıp bekliyor. Yakalayan bloğa, görevdeki nazik mesajı ekle.'], i: [['@0:yakalayan', 'isaret', '$yer'], ['@0:görevdeki', 'fare', 'gorev']]},
    's1-yazi': {c: ['Mesaj gidiyor, yalnız cümle farklı. Görevdeki yazıyı harfi harfine kullan.'], i: [['@0:cümle', 'fare', 'sohbet'], ['@0:görevdeki', 'fare', 'gorev']]},
    's1-gunlukyok': {c: ['Oyuncu haberi aldı! Şimdi sen de alacaksın. Aynı bloğa, günlüğe hata olarak yazan bir satır ekle.'], i: [['@0:aynı', 'isaret', '$yer']]},
    's1-duzey': {c: ['Günlüğe yazıyor, ama başka bir düzeyde. Bozulan bir iş hata olarak yazılmalı, görevdeki düzeye bak.'], i: [['@0:düzeyde', 'isaret', '$yer'], ['@0:görevdeki', 'fare', 'gorev']]},
    's1-adtirnak': {c: ['Ad tırnağın içinde kalmış, o yüzden olduğu gibi yazıldı. Onu dışarı al, yazıya artıyla ekle.'], i: [['@0', 'isaret', '$yer']]},
    's1-bicim': {c: ['Günlük satırı başka türlü başlıyor. Köşeli parantez, ad, köşeli parantez, bir boşluk. Ardından hata.'], i: [['@0:günlük', 'fare', 'sohbet'], ['@0:köşeli', 'isaret', '$yer']]},
    's1-message': {c: ['Nerede olduğu yazıyor, ne olduğu yazmıyor. Satırın sonuna hatanın kendi mesajını ekle.'], i: [['@0:satırın', 'isaret', '$yer']]},
    's1-hep': {c: ['Bozuk işte güzel, ama sağlam işte de haber veriyor. Mesaj ve günlük yalnız yakalayan bloğun içinde dursun.'], i: [['@0:mesaj', 'isaret', '$yer']]},
    's1-ipucu': {c: ['İşi çağıran satır denenen bloğun içine girer. Hemen altında yakalayan blok açılır.'], i: [['@0:işi', 'fare', '5:is(c)'], ['@0:işi', 'isaret', '5:is(c);']]},
    's1-ipucu2': {c: ['Yakalayan blokta iki satır var. Biri özneye nazik mesaj, öteki günlüğe köşeli parantez içinde ad ve hatanın mesajı.'], i: [['@0:özneye', 'fare', 'gorev'], ['@0:ad', 'fare', '1:ad']]},
    's1-goster': {gosteri: true, kod: B1, c: [
      ['İşin çevresine denenen bloğu koyuyorum.', null, 0.2], ['Altına yakalayan blok. Oyuncuya mesaj, günlüğe ad ve hata.', null, 0.2], ['Çalıştırıyorum. Biri oyuncuya gitti, öteki bana.', null, 0.2],
    ], i: [['@0:denenen', 'degistir', 5, 'is(c);', ic(TRY().slice(0, 4), 2).join('\n').trim()], ['@1:yakalayan', 'ekle', 8, ic(TRY(SOYLE, YAZ).slice(4), 2).join('\n')], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:oyuncuya', 'fare', 'sohbet']]},
    // 2: oyuncu yoksa da çalış
    's2-dogru': {c: ['Yangın tüpün artık yanmıyor. Oyuncu, inek, konsol, kim çalıştırırsa çalıştırsın asıl hata günlükte.'], i: [['@0', 'kutla', 'sohbet'], ['@0:günlükte', 'fare', '14:getLogger']]},
    's2-ayni': {c: ['Sen çalıştırınca sorun yok, ama konsoldan çalışınca ilk satırda patlıyor. Günlük satırını yukarı taşıyarak başla.'], i: [['@0:ilk', 'isaret', '$yer'], ['@0:günlük', 'fare', '12:getLogger']]},
    's2-p': {c: ['Bu kutuyu kullandın ama hiç açmadın. Yakalayan bloğun başında özneyi bir kutuya koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-parantez': {c: ['Sorunun adını yazdın, ama sormadın. Çağırmak için sonuna aç kapa parantez koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-sira': {c: ['Mesaj hâlâ günlükten önce. O satırda bir şey ters giderse günlüğe sıra gelmez. İkisinin yerini değiştir.'], i: [['@0', 'isaret', '$yer']]},
    's2-ters': {c: ['Cevaplar yer değiştirmiş. Soru işaretinden sonra varsa olacak şey, iki noktadan sonra yoksa olacak şey gelir.'], i: [['@0', 'isaret', '$yer']]},
    's2-kim': {c: ['Özne yoksa adı da sorulamaz, blok yine patlar. Kısa kararla sor. Varsa adı, yoksa sunucu yazısı.'], i: [['@0', 'isaret', '$yer']]},
    's2-bosp': {c: ['Konsolda kutu boş, boş kutuya soru sorulmaz. Sorudan önce kutunun dolu olduğuna bak.'], i: [['@0', 'isaret', '$yer']]},
    's2-bekci': {c: ['Sıra doğru, kayıt artık düşüyor! Ama kimse yokken mesaj satırı yine patlıyor. Önüne bir şart koy.'], i: [['@0:önüne', 'isaret', '$yer']]},
    's2-inek': {c: ['Konsol tamam! Sıra inekte. O da bir özne, ama mesaj alamaz. Şarta, gerçekten oyuncu mu sorusunu ekle.'], i: [['@0:şarta', 'isaret', '$yer']]},
    's2-mesaj': {c: ['Günlük sağlam, ama oyuncuya giden mesaj kaybolmuş. En alta, oyuncuysa mesaj gönderen satırı koy.'], i: [['@0:alta', 'isaret', '$yer']]},
    's2-hepsunucu': {c: ['Konsol için doğru, ama oyuncu çalıştırınca da sunucu yazıyor. Özne varsa onun adını kullan.'], i: [['@0:özne', 'isaret', '$yer']]},
    's2-sunucu': {c: ['Günlük önde, güzel. Şimdi kimin yaşadığını ekle. Özne varsa adı, yoksa sunucu yazısı.'], i: [['@0:kimin', 'isaret', '$yer'], ['@0:yoksa', 'fare', 'gorev']]},
    's2-yazilmadi': {c: ['Kim olduğunu buldun, ama günlüğe yazmadın. Köşeli parantezden sonra onu da ekle.'], i: [['@0', 'isaret', '$yer']]},
    's2-bicim': {c: ['Az kaldı, satırın biçimi biraz farklı. Köşeli parantez içinde ad, boşluk, kim, iki nokta, boşluk ve hata.'], i: [['@0:satırın', 'isaret', '$yer'], ['@0:köşeli', 'fare', 'gorev']]},
    's2-ipucu': {c: ['Bloğun başında özneyi bir kutuya koy. Altında kısa kararla kim olduğunu bul.'], i: [['@0:bloğun', 'fare', '11:getSubject'], ['@0:bloğun', 'isaret', '11:c.getSubject()']]},
    's2-ipucu2': {c: ['Sonra günlük satırı, en altta mesaj. Mesajın şartı iki soru sorar. Biri var mı, oyuncu mu?'], i: [['@0:günlük', 'fare', '12:getLogger'], ['@0:mesajın', 'fare', '11:send']]},
    's2-goster': {gosteri: true, kod: B2, ortam: {tetik: 'konsol'}, c: [
      ['Özneyi kutuya koyuyorum, adını kısa kararla buluyorum. Yoksa sunucu yazıyor.', null, 0.2], ['Günlük satırına bu adı ekliyorum.', null, 0.2], ['En alta mesaj, şartıyla birlikte.', null, 0.2], ['Konsoldan çalıştırıyorum. Kayıt yerinde!', null, 0.2],
    ], i: [['@0:kutuya', 'degistir', 11, SOYLE, [P, ...ic([KIM], 3), ''].join('\n')], ['@1:adı', 'arasina', 14, 'e.message', 'kim + ": " + '], ['@2:mesaj', 'ekle', 14, '\n            ' + VARSA], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:kayıt', 'fare', 'sohbet']]},
    // 3: sonraya bıraktığın iş
    's3-dogru': {c: ['Gecikmeli hata da yakalandı! Adı da yanında, hangi işte çıktığını aramana gerek yok.'], i: [['@0', 'kutla', 'sohbet'], ['@0:adı', 'fare', '24:market-odul']]},
    's3-ayni': {c: ['İki saniye sonra hata çıktı, oyuncu yine habersiz. Zamanlayıcıya verdiğin işi sarmalayıcının içine al.'], i: [['@0:hata', 'fare', 'sohbet'], ['@0:zamanlayıcıya', 'isaret', '$yer']]},
    's3-kapat': {c: ['Sarmalayıcıyı açtın, kapatmadın. Sondaki süslüden sonra bir parantez daha gelecek.'], i: [['@0', 'isaret', '$yer']]},
    's3-virgul': {c: ['Adla işin arasında virgül eksik. Tırnağın hemen ardına koy.'], i: [['@0', 'isaret', '$yer']]},
    's3-tirnak': {c: ['Ad bir yazı, tırnak ister. Tırnaksız kalınca Mappet onu kutu sanıyor.'], i: [['@0', 'isaret', '$yer']]},
    's3-hemen': {c: ['Paketi hemen açtın, iş beklemeden çalıştı. Zamanlayıcı onu kendisi çağıracak, sondaki ikinci parantezi sil.'], i: [['@0', 'isaret', '$yer']]},
    's3-ters': {c: ['Sarmalayıcı zamanlayıcıyı sarmış, işi değil. Zamanlayıcı dışarıda kalsın, sarmalayıcı kırktan sonra gelsin.'], i: [['@0', 'isaret', '$yer']]},
    's3-dis': {c: ['Yalnız zamanlama anını korudun, nöbetçi iş başlamadan gitti. Bunu geri al ve işin kendisini sar.'], i: [['@0', 'isaret', '$yer']]},
    's3-tamir': {c: ['Hatayı onarmışsın, eline sağlık. Ama yarın başka bir şey bozulur. O satırı geri bozuk yap, işi sar.'], i: [['@0:satırı', 'isaret', '$yer'], ['@0:işi', 'fare', '24:function']]},
    's3-ad': {c: ['Sarma doğru! Yalnız adı farklı, günlükte hangi iş olduğu karışır. Görevdeki adı kullan.'], i: [['@0:adı', 'isaret', '$yer'], ['@0:görevdeki', 'fare', 'gorev']]},
    's3-ipucu': {c: ['Zamanlayıcının ikinci bilgisi, süslü parantezler dahil bütün fonksiyon. O parçanın başına sarmalayıcının adı, parantez ve görevdeki ad gelecek.'], i: [['@0:ikinci', 'fare', '24:function'], ['@0:ikinci', 'isaret', '24:function (c2)']]},
    's3-ipucu2': {c: ['Sonda üç şey kapanıyor. Süslü iş için, bir parantez sarmalayıcı için, bir parantez zamanlayıcı için.'], i: [['@0:sonda', 'fare', '29:});'], ['@0:sonda', 'isaret', '29:});']]},
    's3-goster': {gosteri: true, kod: B3, c: [
      ['İşin başına sarmalayıcıyı ve adını yazıyorum.', null, 0.2], ['Sonuna bir parantez daha.', null, 0.2], ['Çalıştırıyorum. Ödül vakti geldi, hata yakalandı!', null, 0.2],
    ], i: [['@0:başına', 'arasina', 24, 'function (c2)', 'guvenli("market-odul", '], ['@1:parantez', 'degistir', 29, '});', '}));'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:hata', 'fare', 'sohbet']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-kutusuz', DEG(C1, 'catch (e)', 'catch')], ['s1-disarida', ['function guvenli(ad, is)', '{', '    try', '    {', '        return function (c)', '        {', '            is(c);', '        };', '    }', '    catch (e)', '    {', '        ' + YAZ, '    }', '}', '', ...M1]],
      ['s1-ana', [...SAR('guvenli', 'is(c);'), '', 'var main = guvenli("market", function (c)', '{', '    try', '    {', '        var urunler = null;', '', '        c.getSubject().send("Ürün sayısı: " + urunler.length);', '    }', '    catch (e)', '    {', '        mappet.getLogger().error("[market] " + e.message);', '    }', '});']],
      ['s1-iki', K1(...TRY(SOYLE, YAZ), '', 'is(c);')], ['s1-bosis', DEG(K1(...TRY(YAZ)), 'is(c);', 'is();')], ['s1-cagirmadi', DEG(C1, 'is(c);', 'is;')], ['s1-p', DEG(C1, SOYLE, `p.send(${MESAJ});`)], ['s1-bosyakala', K1('try { is(c); } catch (e) { }')], ['s1-mesajyok', K1(...TRY(YAZ))], ['s1-yazi', DEG(C1, 'Bir sorun oldu, yöneticiye haber verildi.', 'Market bozuldu.')],
      ['s1-gunlukyok', K1(...TRY(SOYLE))], ['s1-duzey', DEG(C1, '.error(', '.warning(')], ['s1-adtirnak', DEG(C1, '"[" + ad + "] "', '"[ad] "')], ['s1-bicim', DEG(C1, '"[" + ad + "] "', 'ad + ": "')], ['s1-message', DEG(C1, ' + e.message', '')], ['s1-hep', K1('try', '{', '    is(c);', '}', 'catch (e)', '{', '    ' + YAZ, '}', '', SOYLE)], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [
      ['s2-ayni', B2], ['s2-p', K2(YAZ, '', VARSA)], ['s2-parantez', DEG(C2, 'p.isPlayer()', 'p.isPlayer')], ['s2-sira', K2(P, KIM, '', `p.send(${MESAJ});`, YAZ2)], ['s2-ters', DEG(C2, 'p.getName() : "sunucu"', '"sunucu" : p.getName()')], ['s2-kim', DEG(C2, 'p ? p.getName() : "sunucu"', 'p.getName()')], ['s2-bosp', DEG(C2, 'p && p.isPlayer()', 'p.isPlayer()')],
      ['s2-bekci', K2(P, KIM, '', YAZ2, '', `p.send(${MESAJ});`)], ['s2-inek', DEG(C2, 'p && p.isPlayer()', 'p')], ['s2-mesaj', K2(P, KIM, '', YAZ2)], ['s2-hepsunucu', DEG(C2, 'p ? p.getName() : "sunucu"', '"sunucu"')], ['s2-sunucu', K2('var p = c.getSubject();', '', YAZ, '', VARSA)], ['s2-yazilmadi', DEG(C2, YAZ2, YAZ)], ['s2-bicim', DEG(C2, '": " + e', '" " + e')], ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', C2],
    ],
    3: [
      ['s3-ayni', B3], ['s3-kapat', K3('c.scheduleScript(40, guvenli("market-odul", function (c2)', '});')], ['s3-virgul', DEG(C3, '"market-odul", ', '"market-odul" ')], ['s3-tirnak', DEG(C3, '"market-odul"', 'market-odul')], ['s3-hemen', DEG(C3, '}));', '})(c));')], ['s3-ters', K3('guvenli("market-odul", c.scheduleScript(40, function (c2)', '}));')],
      ['s3-dis', [...B3.slice(0, 23), '    try', '    {', ...ic(B3.slice(23, 29)), '    }', '    catch (e)', '    {', '        mappet.getLogger().error("[market-odul] " + e.message);', '    }', '});']], ['s3-tamir', DEG(B3, 'odul = null', 'odul = { id: "minecraft:apple" }')], ['s3-ad', DEG(C3, '"market-odul"', '"market"')],
      ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
