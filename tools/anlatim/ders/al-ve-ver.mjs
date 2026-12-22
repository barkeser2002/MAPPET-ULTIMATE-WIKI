// 25. ders: gözlerden tam sayıda eşya al, karşılığını ver, yarım ödeme bırakma. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
const F = (bas, ...ic) => [`function ${bas}`, '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'];
const DON = (uc, ...ic) => [`for (${uc})`, '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'];
// 1. adım
const K1 = (al) => [...F('gozdenAl(yigin, kalan)', `var al = ${al};`, '', 'yigin.setCount(yigin.getCount() - al);', '', 'return al;'), '', ...F('main(c)', 'var p = c.getSubject(),', '    yigin = mappet.createItem("minecraft:emerald", 4);', '', 'p.send("7 lazım, 4 var. Alınan: " + gozdenAl(yigin, 7));', 'p.send("Yığında kalan: " + yigin.getCount());')];
const KUCUK = 'Math.min(yigin.getCount(), kalan)', B1 = K1('kalan'), C1 = K1(KUCUK);
// 2. adım
const NOT1 = '// kimliği başkaysa bu gözü atla', NOT2 = '// kalan azalmalı', ATLA = 'if (yigin.getItem().getId() !== id) continue;', AL = `var al = ${KUCUK};`, KOY = 'yigin.setCount(yigin.getCount() - al);', DUS = 'kalan -= al;';
const ALAN = (...ic) => F('esyaAl(p, id, adet)', 'var env = p.getInventory(),', '    kalan = adet;', '', ...DON('var i = 0; i < env.size() && kalan > 0; i++', 'var yigin = env.getStack(i);', '', ...ic));
const K2 = (...ic) => [...ALAN(...ic), '', ...F('main(c)', 'esyaAl(c.getSubject(), "minecraft:emerald", 7);')], B2 = K2(NOT1, '', AL, '', KOY, '', NOT2), Y2 = (atla, dus) => K2(...[atla].filter(Boolean), AL, KOY, ...[dus].filter(Boolean)), C2 = K2(ATLA, '', AL, '', KOY, DUS);
// 3. adım
const SAYAN = F('esyaSay(p, id)', 'var env = p.getInventory(),', '    toplam = 0;', '', ...DON('var i = 0; i < env.size(); i++', 'var yigin = env.getStack(i);', '', 'if (yigin.getItem().getId() === id) toplam += yigin.getCount();'), '', 'return toplam;');
const K3 = (...s) => ['var TAKAS = { ucretId: "minecraft:emerald", ucret: 7, odul: "minecraft:golden_apple" };', '', ...SAYAN, '', ...ALAN(ATLA, '', AL, '', KOY, DUS), '', ...F('main(c)', ...s)];
const ODE = 'esyaAl(p, TAKAS.ucretId, TAKAS.ucret);', VER = 'p.giveItem(mappet.createItem(TAKAS.odul, 1));', TAMAM = 'p.send("§aTakas tamam.");', P = 'var p = c.getSubject();', PE = ['var p = c.getSubject(),', '    eldeki = esyaSay(p, TAKAS.ucretId);'];
const AZ = 'p.send("§cBunun için " + TAKAS.ucret + " zümrüt gerekir, sende " + eldeki + " var.");', DUR = (sart = 'eldeki < TAKAS.ucret', ...ic) => [`if (${sart})`, '{', ...(ic.length ? ic : [AZ, 'return;']).map((x) => '    ' + x), '}'];
const B3 = K3(P, '', ODE), C3 = K3(...PE, '', ...DUR(), '', ODE, VER, TAMAM);
// Gösterilerin kodları
const IKSIR = F('main(c)', 'var p = c.getSubject(),', '    iksir = 8,', '    eksik = 20 - p.getHp();', '', 'p.send("Dolacak can: " + iksir);');
const SEPET = ['var SEPET = ["elma", "çürük", "armut", "kiraz"];', '', ...F('main(c)', 'var p = c.getSubject(),', '    yer = 2;', '', ...DON('var i = 0; i < SEPET.length && yer > 0; i++', '', 'p.send("Aldım: " + SEPET[i]);'))];
const BILET = (...ek) => ['var FIYAT = 5;', '', ...F('main(c)', 'var p = c.getSubject(),', '    defter = p.getStates(),', '    altin = defter.getNumber("altin");', '', ...ek, 'defter.add("altin", -FIYAT);', 'p.send("§aBilet senin.");')], BEKCI = '    if (altin < FIYAT)\n    {\n        p.send("§cBilet " + FIYAT + " altın, sende " + altin + " var.");\n        return;\n    }\n';
const BILET2 = BILET(...BEKCI.split('\n').map((x) => x.slice(4)));
const Z = (n) => ({esyalar: [['emerald', n]]}), E2 = {esyalar: [['emerald', 4], ['bread', 5], ['emerald', 2], ['emerald', 10]]}, DEF = (altin) => ({defter: {altin}, defterGoster: true});
const PEN = (o) => ({t: 'oyun', x: 960, y: 130, w: 830, h: 620, bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3, elde: [[0, null]], secili: 0, olcek: 1.15, ...o});
const CUBUK = (o) => ({t: 'oyun', x: 160, y: 60, w: 1600, h: 520, olcek: 2.3, karart: 0.45, elde: [[0, null]], secili: 0, bak: [[0, 0.3, 3, -8, 2]], ...o});

export default ders({
  slug: 'al-ve-ver', no: 25, seviye: 'orta', baslik: 'Al ve ver: takas',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: C3, ortam: Z(10), duzen: 'oyun', on: 0.9, art: 0.7, c: [
      'Bu dersin sonunda, zümrüt alıp altın elma veren bir takasın olacak. On zümrüdüm var.',
      ['Çalıştırıyorum. Yedisi gitti, üçü kaldı, altın elma geldi!', null, 0.2],
    ], i: [['@0:zümrüt', 'kamera', {x: 0.5, z: 2.2, yon: -10, egim: 4}, 2], ['@0:olacak', 'duzen', 'esit'], ['@0:zümrüdüm', 'fare', 'hotbar'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:yedisi', 'fare', 'hotbar'], ['@1:altın', 'kutla', 'hotbar']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 3, kod: C3, ortam: Z(3), duzen: 'esit', art: 0.9, c: [
      ['Bu kez yalnız üç zümrüdüm var. Yetmediğini söyledi ve hiçbirine dokunmadı. İkisini de sen yazacaksın.', null, 0.2],
    ], i: [['@0:üç', 'fare', 'hotbar'], ['@0:var', 'tikla', 'calistir'], ['@0:söyledi', 'fare', 'sohbet'], ['@0:hiçbirine', 'fare', 'hotbar']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste saydık, bugün alıyoruz. Almak biraz daha zor, çünkü eşya birkaç göze dağılmış olabilir.',
      'Tek bir gözden alacağız, sonra bütün gözleri gezeceğiz. En sonda da kimseyi kandırmayan bir takas kuracağız.',
    ], perde: {gorsel: GIRIS(25, 'Orta', 'Al ve ver: takas', [['Bir gözden almak', '@1:tek'], ['Bütün gözlerden toplamak', '@1:bütün'], ['Denetle, öde, ver', '@1:kimseyi']])}},
    {ad: 'borc', bolum: 'Daha kaç lazım', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Oyuncudan yedi zümrüt isteyeceğiz. Üç gözünde dört, iki ve on zümrüt duruyor.',
      'Borç öder gibi, akılda tek bir sayı tut. Daha kaç tane almam lazım? Adı kalan olsun, yediyle başlasın.',
      'İlk gözü boşalttım, kaldı üç. İkinciyi de boşalttım, kaldı bir. Üçüncüden yalnız bir tane alıyorum. Borç bitti!',
    ], perde: {gorsel: [
      CUBUK({ad: 'Oyuncunun çubuğu', gizle: '@2:boşalttım', esyalar: [[1, 'emerald', '@0:dört', 4], [3, 'emerald', '@0:iki', 2], [5, 'emerald', '@0:on', 10]]}),
      CUBUK({ad: 'Oyuncunun çubuğu', goster: '@2:boşalttım', gizle: '@2:boşalttım#2', esyalar: [[3, 'emerald', -20, 2], [5, 'emerald', -20, 10]]}),
      CUBUK({ad: 'Oyuncunun çubuğu', goster: '@2:boşalttım#2', gizle: '@2:alıyorum', esyalar: [[5, 'emerald', -20, 10]]}),
      CUBUK({ad: 'Oyuncunun çubuğu', goster: '@2:alıyorum', esyalar: [[5, 'emerald', -20, 9]]}),
      ...[['4 al', 1, '@2:boşalttım'], ['2 al', 3, '@2:boşalttım#2'], ['1 al', 5, '@2:alıyorum']].map(([yazi, i, an]) => ({t: 'buyuk', x: 318 + i * 142.6 - 40, w: 222.6, y: 610, yazi, punto: 72, an, r: 'yesil'})),
      {t: 'kutu', x: 1400, y: 640, boy: 300, ad: 'kalan', r: 'pembe', gir: '@1:sayı', goster: '@1:sayı', deger: [['@1:yediyle', '7'], ['@2:üç', '3'], ['@2:bir', '1'], ['@2:borç', '0']]},
      {t: 'buyuk', x: 180, w: 1180, y: 770, yazi: '4 + 2 + 1 = 7', punto: 110, kod: true, an: '@2:borç', r: 'sari'},
    ]}},
    {ad: 'kucuk', bolum: 'Küçük olanı al', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.5, art: 0.7, c: [
      'Peki bir gözden kaç tane alırım? Gözde duran ile gereken sayıdan, hangisi küçükse o kadar.',
      'Dört var, yedi lazım. Dört alırım. On var, bir lazım. Bir alırım.',
      'Küçüğü seçen emir hazır, adı min. En az, minimum demek.',
    ], perde: {gorsel: [
      {t: 'buyuk', x: 160, w: 460, y: 110, yazi: 'gözde', punto: 78, an: '@0:gözde', r: 'yesil'}, {t: 'buyuk', x: 660, w: 460, y: 110, yazi: 'lazım', punto: 78, an: '@0:gereken', r: 'pembe'}, {t: 'buyuk', x: 1260, w: 460, y: 110, yazi: 'alınan', punto: 78, an: '@0:hangisi', r: 'sari'},
      {t: 'buyuk', x: 0, w: 1920, y: 330, yazi: 'küçük olan kazanır', punto: 110, an: 4, son: '@0:gözde-6', r: 'mavi'},
      ...[['4', '7', '@1:dört', '@1:yedi', '@1:dört#2', 270], ['10', '1', '@1:on', '@1:bir', '@1:bir#2', 470]].flatMap(([a, b, z1, z2, z3, y]) => [{t: 'buyuk', x: 160, w: 460, y, yazi: a, punto: 130, kod: true, an: z1, r: 'yesil'}, {t: 'buyuk', x: 660, w: 460, y, yazi: b, punto: 130, kod: true, an: z2, r: 'pembe'}, {t: 'buyuk', x: 1260, w: 460, y, yazi: a === '4' ? '4' : '1', punto: 130, kod: true, an: z3, r: 'sari'}]),
      {t: 'kod', x: 440, y: 770, w: 1040, punto: 72, an: '@2', r: 'sari', satirlar: ['Math.min(4, 7)    // 4']},
    ]}},
    {ad: 'kucuk-yap', gosteri: true, adim: 1, kod: IKSIR, ortam: {can: 15}, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Başka bir işte deneyelim. İksir sekiz can veriyor, ama benim yalnız beş canım eksik. Sekiz dolacak diyor, bu doğru değil.', null, 0.1],
      ['İkisinden küçüğünü seçtiriyorum.', null, 0.2],
      ['İşte oldu, beş can dolacak. Fazlası artık mümkün değil.', null, 0.2],
    ], i: [
      ['@0:iksir', 'fare', '4:iksir = 8'], ['@0:beş', 'fare', 'hotbar'], ['@0:eksik', 'tikla', 'calistir'], ['@0:dolacak', 'fare', 'sohbet'],
      ['@1:küçüğünü', 'degistir', 7, 'iksir);', 'Math.min(iksir, eksik));'], ['@2', 'tikla', 'calistir'], ['@2:beş', 'fare', 'sohbet'], ['@2:fazlası', 'fare', '7:Math.min'],
    ]},
    {ad: 'sira1', bolum: 'Bir gözden al', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Yedi lazım, gözde ise dört zümrüt var. Bu fonksiyon yine de yedi almaya kalkıyor.',
      'Yalnız kaç tane alınacağını bulan satırı düzelt. Yığını azaltan satır, altında hazır duruyor.',
    ], i: [['@0:gözde', 'fare', '13:4'], ['@0:fonksiyon', 'fare', '1:gozdenAl'], ['@1:yalnız', 'fare', '3:kalan'], ['@1:yalnız', 'isaret', '3:var al = kalan;'], ['@1:azaltan', 'fare', '5:setCount']]},
    {ad: 'dongu', bolum: 'Bütün gözlerden topla', gosteri: true, adim: 2, kod: B2, ortam: E2, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Şimdi bütün gözleri gezelim. Bu döngü iki şeye bakıyor. Göz bitti mi, borç bitti mi? Biri bile bitse durur.',
      ['Aradığımız eşya değilse, o gözü atlarız. Bunun kelimesi continue, yani geç, sıradakine bak.', 'Aradığımız eşya değilse, o gözü atlarız. Bunun kelimesi kontinyu, yani geç, sıradakine bak.'],
      'Eşya bizimse alırız ve aldığımız kadarını borçtan düşeriz.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 110, y: 200, w: 1700, punto: 56, gir: 4, parcalar: [['for ('], ['var i = 0'], ['; '], ['i < env.size()', 'göz bitmediyse', '@0:göz', 'mavi', 'ust'], [' && '], ['kalan > 0', 'borç bitmediyse', '@0:borç', 'pembe', 'ust'], ['; i++)']]},
      ...[['4', 'zümrüt', 'yesil'], ['5', 'ekmek', 'turuncu'], ['2', 'zümrüt', 'yesil'], ['10', 'zümrüt', 'yesil']].map(([yazi, alt, r], i) => ({t: 'buyuk', x: 180 + i * 390, w: 390, y: 420, yazi, punto: 120, kod: true, alt, altAn: `@0:gezelim+${i * 6}`, an: `@0:gezelim+${i * 6}`, r})),
      {t: 'buyuk', x: 570, w: 390, y: 700, yazi: 'continue', punto: 70, kod: true, an: '@1:bunun', r: 'pembe'},
      ...[['-4', 180, '@2:alırız'], ['-2', 960, '@2:aldığımız'], ['-1', 1350, '@2:borçtan']].map(([yazi, x, an]) => ({t: 'buyuk', x, w: 390, y: 690, yazi, punto: 90, kod: true, an, r: 'yesil'})),
      {t: 'buyuk', y: 860, yazi: 'kalan: 7, 3, 1, 0', punto: 84, kod: true, an: '@2:düşeriz', r: 'sari'},
    ]}},
    {ad: 'dongu-yap', gosteri: true, adim: 2, kod: SEPET, ortam: E2, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Aynısını bir meyve sepetinde görelim. İki sağlam meyve istiyorum, ama kod çürüğü de alıyor, durmayı da bilmiyor.', null, 0.2],
      ['Çürükse atlıyorum.', null, 0.2],
      ['Her aldığımda bir yer azaltıyorum.', null, 0.2],
      ['Elma ve armut geldi. Kiraza sıra bile gelmedi, çünkü yer kalmamıştı.', null, 0.2],
    ], i: [
      ['@0:iki', 'fare', '6:yer = 2'], ['@0:kod', 'tikla', 'calistir'], ['@0:alıyor', 'fare', 'sohbet'], ['@1:çürükse', 'ekle', 9, '        if (SEPET[i] === "çürük") continue;'], ['@2:azaltıyorum', 'ekle', 12, '        yer -= 1;'], ['@3', 'tikla', 'calistir'], ['@3:armut', 'fare', 'sohbet'], ['@3:yer', 'fare', '8:yer > 0'],
    ]},
    {ad: 'sira2', bolum: 'Tam yedi zümrüt', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Tam yedi zümrüt alınsın, aradaki ekmeğe hiç dokunulmasın.',
      'Kodda iki not var. Birincisinin yerine ilgisiz gözü atla, ikincisinin yerine alınanı borçtan düş.',
    ], i: [['@0:tam', 'fare', 'hotbar'], ['@1:birincisinin', 'fare', '10://'], ['@1:birincisinin', 'isaret', '10:' + NOT1], ['@1:ikincisinin', 'fare', '16://'], ['@1:ikincisinin', 'isaret', '16:' + NOT2]]},
    {ad: 'sirasi', bolum: 'Denetle, öde, ver', gosteri: true, adim: 3, kod: B3, ortam: Z(10), duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Takasta sıra her şeydir. Fırında da böyle yaparsın. Cüzdanına bakarsın, ödersin, ekmeği alırsın.',
      'Bakmadan ödeyen ne olur? Üç zümrüdü olan oyuncu üçünü de kaybeder, eline hiçbir şey geçmez.',
      'O yüzden bakış en başta. Yetmiyorsa, hiçbir şeye dokunmadan dur.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 130, y: 230, w: 700, baslik: 'Takas', gir: 4, isler: [['Denetle', '@0:cüzdanına'], ['Öde', '@0:ödersin'], ['Ver', '@0:ekmeği']], okuma: [[1, '@0:cüzdanına'], [2, '@0:ödersin'], [3, '@0:ekmeği'], [2, '@1:bakmadan'], [1, '@2']]},
      PEN({ad: 'Denetim yoksa', goster: '@1-4', gizle: '@1:kaybeder', esyalar: [[1, 'emerald', -20, 3]]}),
      PEN({ad: 'Denetim yoksa', goster: '@1:kaybeder', gizle: '@2-6', sohbet: [['@1:kaybeder+4', '§c3 zümrüdün gitti.'], ['@1:eline', '§eÖdül yok!']]}),
      PEN({ad: 'Denetim varsa', goster: '@2-4', esyalar: [[1, 'emerald', -20, 3]], sohbet: [['@2:yetmiyorsa', '§c7 zümrüt gerekir,'], ['@2:yetmiyorsa+6', '§csende 3 var.']]}),
      {t: 'buyuk', x: 130, w: 700, y: 760, yazi: 'Yetmiyorsa dur', punto: 84, an: '@2:yetmiyorsa', r: 'pembe'},
    ]}},
    {ad: 'bilet', gosteri: true, adim: 3, kod: BILET(), ortam: DEF(2), duzen: 'esit', on: 0.5, art: 0.5, c: [
      ['Küçük bir gişe kuralım. Bilet beş altın, defterimde ise iki altın var. Basıyorum. Bileti verdi, altınım eksi üç oldu!', null, 0.1],
    ], i: [['@0:bilet', 'fare', '1:5'], ['@0:defterimde', 'fare', 'defter'], ['@0:basıyorum', 'tikla', 'calistir'], ['@0:bileti', 'fare', 'sohbet'], ['@0:altınım', 'fare', 'defter']]},
    {ad: 'bilet2', gosteri: true, adim: 3, kod: BILET(), ortam: DEF(3), duzen: 'esit', on: 0.4, art: 0.7, c: [
      ['Ödemenin üstüne bir bekçi koyuyorum. Altın yetmiyorsa nedenini söylesin ve dursun.', null, 0.2],
      ['Üç altınla deniyorum. Bilet yok, ama altınlarım da yerinde.', null, 0.2],
    ], i: [['@0:ödemenin', 'fare', '9:defter.add'], ['@0:bekçi', 'ekle', 8, BEKCI], ['@1:üç', 'tikla', 'calistir'], ['@1:bilet', 'fare', 'sohbet'], ['@1:altınlarım', 'fare', 'defter']]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 3, kod: BILET2, ortam: DEF(3), duzen: 'kod', c: ['Küçük bir deneme. Altını yetmeyen oyuncuda, kod hangi kelimede duruyor? Üstüne dokun.'],
      dokun: {dogru: ['12:return;'], yakin: ['9:if (altin < FIYAT)', '11:p.send'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira3', bolum: 'Takası tamamla', gorev: 3, duzen: 'esit', c: [
      ['Sıra sende. Yedi zümrüt al, bir altın elma ver. Sayan ve alan fonksiyonlar hazır, yalnız en alttaki main değişecek.', 'Sıra sende. Yedi zümrüt al, bir altın elma ver. Sayan ve alan fonksiyonlar hazır, yalnız en alttaki meyn değişecek.'],
      'Yetmiyorsa kaç zümrüdü olduğunu söyle ve hiçbir şey alma.',
    ], i: [['@0:yedi', 'fare', '1:ucret: 7'], ['@0:altın', 'fare', '1:odul'], ['@0:en', 'fare', '40:esyaAl'], ['@0:en', 'isaret', '40:' + ODE], ['@1:kaç', 'fare', 'gorev']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: Z(10), duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Kalan borcu tutar, sıfır olunca iş biter.',
      'Her gözden, gözdekiyle gerekenin küçüğünü al.',
      'İlgisiz gözü atla.',
      'Takasta sıra hiç değişmez. Denetle, öde, ver.',
    ], perde: {gorsel: OZET([['kalan: borç burada.', '@0:kalan'], ['Math.min: fazlası alınmaz.', '@1'], ['continue: bu gözü geç.', '@2'], ['Denetle, öde, ver.', '@3:denetle']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Kimseyi kandırmayan bir takasın var artık, eline sağlık! Sıradaki derste, sahtesi yapılamayan özel bir eşya üreteceğiz.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni'},
      durum: [
        {hata: null, kod: 'Math\\.max', ad: 's1-buyuk', yer: '~Math.max'}, {hata: null, kod: 'min\\([^\\n]*getCount(?!\\s*\\()', ad: 's1-parantez', yer: '~getCount'}, {hata: null, kod: 'min\\(\\s*yigin\\s*[,)]|,\\s*yigin\\s*\\)', ad: 's1-yigin', yer: '~Math.min'},
        {kod: 'min\\([^,\\n]*\\)\\s*;', ad: 's1-tek', yer: '~Math.min'}, {kod: 'var al\\s*=\\s*yigin\\.getCount\\(\\)\\s*;', ad: 's1-hepsi', yer: '~var al'}, {kod: 'var al\\s*=\\s*\\d+\\s*;', ad: 's1-sabit', yer: '~var al'}, {kod: 'var al\\s*=[^\\n]*(kalan|\\))\\s*-\\s*(yigin|kalan)', ad: 's1-cikar', yer: '~var al'},
        {neden: 'Yığında', yok: 'setCount\\([^\\n]*-\\s*al', ad: 's1-azalt', yer: '~setCount'}, {yok: 'return\\s+al', ad: 's1-cevap', yer: '~return'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-ayni'},
      durum: [
        {hata: true, kod: 'yigin\\s*\\.\\s*getId', ad: 's2-id', yer: '~getId', yazi: 'Kimlik eşyada: yigin.getItem().getId()'}, {kod: '[^!=]===?\\s*id\\s*\\)\\s*\\{?\\s*continue', ad: 's2-ters', yer: '~continue'}, {kod: '!==?\\s*id\\s*\\)\\s*\\{?\\s*(return|break)', ad: 's2-dur', yer: '~!='},
        {kod: '!==?\\s*"(emerald|zümrüt)"', ad: 's2-onek', yer: '~!='}, {kod: 'kalan\\s*(--|-=\\s*1\\b)', ad: 's2-bir', yer: '~kalan -'}, {kod: 'kalan\\s*\\+=', ad: 's2-arti', yer: '~kalan +='}, {kod: 'kalan\\s*=\\s*-?\\s*al\\b', ad: 's2-ustune', yer: '~kalan = '},
        {kod: 'kalan\\s*-=\\s*al[\\s\\S]*var al', ad: 's2-sira', yer: '~kalan -='}, {kod: 'continue', yok: 'kalan\\s*(-=|=\\s*kalan)', ad: 's2-dusme', yer: '~setCount', iyi: true}, {kod: 'kalan\\s*(-=|=\\s*kalan)', yok: 'getId', ad: 's2-atla', yer: '~var al', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', hicsohbet: 's3-mesajyok'},
      durum: [
        {kod: 'esyaSay\\(\\s*p\\s*,\\s*TAKAS(\\.(ucret|odul))?\\s*\\)', ad: 's3-neyi', yer: '~esyaSay(p, TAKAS'}, {kod: 'esyaAl\\(\\s*p\\s*,\\s*TAKAS[\\s\\S]*esyaSay\\(\\s*p\\s*,\\s*TAKAS', ad: 's3-gec', yer: '~esyaAl(p, TAKAS'}, {kod: '<=\\s*TAKAS\\.ucret\\s*\\)', ad: 's3-esit', yer: '~<='},
        {kod: 'eldeki\\s*>=?\\s*TAKAS\\.ucret\\s*\\)\\s*\\{?\\s*p\\.send[^;]*;\\s*return', ad: 's3-ters', yer: '~TAKAS.ucret)'}, {yok: 'esyaAl\\(\\s*p\\s*,\\s*TAKAS', ad: 's3-bedava', yer: '~giveItem'}, {neden: 'Altın elma gelmedi', kod: 'main[\\s\\S]*(if|send|esyaSay)', yok: 'giveItem', ad: 's3-odul', yer: '~esyaAl(p, TAKAS'},
        {neden: '3 zümrüdü vardı', kod: 'main[\\s\\S]*(giveItem|send)', yok: 'main[\\s\\S]*(<|>)', ad: 's3-denetim', yer: '~esyaAl(p, TAKAS'}, {neden: '3 zümrüdü vardı', kod: 'main[\\s\\S]*(<|>)', yok: 'main[\\s\\S]*(return|else)', ad: 's3-durmadi', yer: '~TAKAS.ucret)'}, {neden: 'Mesajda eldeki', yok: 'main[\\s\\S]*(send[\\s\\S]*return|else)', ad: 's3-mesajyok', yer: '~TAKAS.ucret)'}, {neden: 'Mesajda eldeki', ad: 's3-mesaj', yer: '~p.send'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Altındaki ödeme satırına hiç inmiyor.'], i: [['@0:ödeme', 'fare', '15:defter.add']]},
    'dokun-yakin': {c: ['Orada bakıyor ve söylüyor, ama henüz durmadı. Bir iki satır aşağıya bak.'], i: [['@0:aşağıya', 'fare', '12:return']]},
    'dokun-uzak': {c: ['Orası değil. Bekçinin süslü parantezleri arasında, tek başına duran kelimeyi ara.'], i: [['@0:bekçinin', 'fare', '12:return']]},
    's1-dogru': {c: ['Dört aldı, gerisini sonraki göze bıraktı! Artık fazla almak mümkün değil.'], i: [['@0', 'kutla', 'sohbet']]},
    's1-ayni': {c: ['Dört zümrütlük gözden yedi aldı, olmaz. Alınacak sayıyı, gözdekiyle gerekenin küçüğü yap.'], i: [['@0:yedi', 'fare', 'sohbet'], ['@0:alınacak', 'fare', '3:kalan'], ['@0:alınacak', 'isaret', '3:var al = kalan;']]},
    's1-buyuk': {c: ['Bu emir büyük olanı seçer. Bize küçüğü lazım.'], i: [['@0', 'isaret', '$yer']]},
    's1-parantez': {c: ['Yığına adedini sorarken parantezi unutmuşsun. Parantez, şimdi yap demektir.'], i: [['@0', 'isaret', '$yer']]},
    's1-yigin': {c: ['Yığının kendisi bir sayı değil. Ona içinde kaç tane olduğunu sor.'], i: [['@0', 'isaret', '$yer']]},
    's1-tek': {c: ['Küçüğü seçmek için iki sayı gerekir. Virgül koy, yanına gereken sayıyı da yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:gereken', 'fare', '1:kalan']]},
    's1-hepsi': {c: ['Bu, gözdekinin hepsini alır. On varken bir lazımsa, dokuzu boşa gider. İkisinin küçüğünü al.'], i: [['@0', 'isaret', '$yer']]},
    's1-sabit': {c: ['Bu göz için doğru, ama başka gözde başka sayı olur. Sayıyı elle yazma, hesaplat.'], i: [['@0', 'isaret', '$yer']]},
    's1-cikar': {c: ['Çıkarma, aradaki farkı verir. Bize ikisinden küçük olanı lazım.'], i: [['@0', 'isaret', '$yer']]},
    's1-azalt': {c: ['Alınan sayı doğru, ama yığın azalmadı. Yığını azaltan satır yerinde dursun.'], i: [['@0:yığını', 'isaret', '$yer']]},
    's1-cevap': {c: ['Alma tamam. Fonksiyon kaç tane aldığını da geri vermeli, son satır onun için.'], i: [['@0:son', 'fare', '7:return']]},
    's1-ipucu': {c: ['Yalnız ilk satır değişecek. Küçük olanı seçen emrin adı min.'], i: [['@0:yalnız', 'fare', '3:kalan'], ['@0:yalnız', 'isaret', '3:var al = kalan;']]},
    's1-ipucu2': {c: ['Parantezin içine iki sayı yaz. Biri yığının adedi, öteki kalan.'], i: [['@0:yığının', 'fare', '5:yigin.getCount()'], ['@0:kalan', 'fare', '1:kalan']]},
    's1-goster': {gosteri: true, kod: B1, c: [['Alınacak sayıyı, gözdekiyle gerekenin küçüğü yapıyorum.', null, 0.2], ['Çalıştırıyorum. Dört aldı, yığın boşaldı.', null, 0.2]], i: [['@0:alınacak', 'degistir', 3, 'kalan;', KUCUK + ';'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:dört', 'fare', 'sohbet']]},
    's2-dogru': {c: ['Dört, iki ve bir. Tam yedi zümrüt, ekmek de yerinde!'], i: [['@0', 'kutla', 'hotbar']]},
    's2-ayni': {c: ['Şimdilik ekmek de gidiyor, borç da hiç azalmıyor. İki notun yerine birer satır yaz.'], i: [['@0:ekmek', 'fare', 'hotbar'], ['@0:iki', 'fare', '10://'], ['@0:iki', 'isaret', '10://'], ['@0:birer', 'fare', '16://']]},
    's2-id': {c: ['Kimlik yığında değil, içindeki eşyada. Araya eşyayı isteyen emri ekle.'], i: [['@0', 'isaret', '$yer']]},
    's2-ters': {c: ['Tam tersi olmuş, zümrütleri atlıyor. Kimlik farklıysa geçsin.'], i: [['@0', 'isaret', '$yer'], ['@0:zümrütleri', 'fare', 'hotbar']]},
    's2-dur': {c: ['Ekmeği görünce bütün iş duruyor, arkadaki zümrütlere sıra gelmiyor. Durma, yalnız o gözü atla.'], i: [['@0:ekmeği', 'fare', 'hotbar'], ['@0:durma', 'isaret', '$yer']]},
    's2-onek': {c: ['Kimliğin başında oyunun adı da var, bu yüzden hiçbir göz tutmadı. Fonksiyona verilen kimlik kutusunu kullan.'], i: [['@0', 'isaret', '$yer'], ['@0:fonksiyona', 'fare', '1:id']]},
    's2-bir': {c: ['Borç her gözde bir azalıyor. Oysa kaç tane aldıysan o kadar düşmeli.'], i: [['@0', 'isaret', '$yer']]},
    's2-arti': {c: ['Borç azalacağına büyüyor. Eklemek yerine düş.'], i: [['@0', 'isaret', '$yer']]},
    's2-ustune': {c: ['Burada kalanın yerine alınanı yazmışsın. Eskisinden çıkarman gerekiyor.'], i: [['@0', 'isaret', '$yer']]},
    's2-sira': {c: ['Borcu düşerken, kaç tane alındığı daha belli değildi. Bu satırı en alta taşı.'], i: [['@0', 'isaret', '$yer']]},
    's2-dusme': {c: ['Ekmek güvende! Ama borç hiç azalmadığı için her gözden yediye kadar aldı. Alınanı kalandan düş.'], i: [['@0:ekmek', 'fare', 'hotbar'], ['@0:alınanı', 'isaret', '$yer']]},
    's2-atla': {c: ['Borç düşüyor, güzel. Şimdi ekmeği koruyalım. Kimliği farklı olan gözü atla.'], i: [['@0:ekmeği', 'fare', 'hotbar'], ['@0:kimliği', 'isaret', '$yer']]},
    's2-ipucu': {c: [['İlk notun yerine bir soru yaz. Yığındaki kimlik aranandan farklıysa, continue.', 'İlk notun yerine bir soru yaz. Yığındaki kimlik aranandan farklıysa, kontinyu.']], i: [['@0:ilk', 'fare', '10://'], ['@0:ilk', 'isaret', '10://']]},
    's2-ipucu2': {c: ['Son notun yerine, kalandan alınanı çıkar. Eksi eşittir, içinden düş demek.'], i: [['@0:son', 'fare', '16://'], ['@0:son', 'isaret', '16://']]},
    's2-goster': {gosteri: true, kod: B2, ortam: E2, c: [['Kimliği farklı olan gözü atlıyorum.', null, 0.2], ['Alınanı da borçtan düşüyorum.', null, 0.2], ['Çalıştırıyorum. Dokuz zümrüt kaldı, ekmekler tam.', null, 0.2]],
      i: [['@0:kimliği', 'degistir', 10, NOT1, ATLA], ['@1:alınanı', 'degistir', 16, NOT2, DUS], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:dokuz', 'fare', 'hotbar']]},
    's3-dogru': {c: ['Takas çalışıyor, hem de kimseyi kandırmadan! Market de görev de bu üç adımla kurulur.'], i: [['@0', 'kutla', 'hotbar']]},
    's3-ayni': {c: ['Yedi zümrüt gitti, karşılığı yok. Bakmak ve vermek eksik.'], i: [['@0:yedi', 'fare', 'hotbar'], ['@0:bakmak', 'fare', '40:esyaAl'], ['@0:bakmak', 'isaret', '40:' + ODE]]},
    's3-denetim': {c: ['Yetmeyen oyuncunun zümrütleri de gitti. Ödemeden evvel eldekini say, azsa dur.'], i: [['@0:ödemeden', 'isaret', '$yer'], ['@0:say', 'fare', '3:esyaSay']]},
    's3-gec': {c: ['Bakış geç kalmış, zümrütler çoktan alındı. Saymayı ve bekçiyi, alan satırın üstüne taşı.'], i: [['@0', 'isaret', '$yer']]},
    's3-durmadi': {c: ['Yetmediğini söyledi, ama durmadı, zümrütleri yine aldı. Mesajdan sonra işi bitir.'], i: [['@0:mesajdan', 'isaret', '$yer']]},
    's3-esit': {c: ['Tam yedi zümrüdü olanı da geri çeviriyor. Yedi yetiyor, yalnız azsa dur.'], i: [['@0', 'isaret', '$yer']]},
    's3-ters': {c: ['Zengin olanı durduruyor, yetmeyeni geçiriyor. Soruyu ters çevir.'], i: [['@0', 'isaret', '$yer']]},
    's3-mesaj': {c: ['Zümrütler güvende! Mesajda kaç zümrüdü olduğu da yazsın, sayıyı artıyla ekle.'], i: [['@0:mesajda', 'isaret', '$yer']]},
    's3-mesajyok': {c: ['Kod çalıştı, ama oyuncuya bir şey söylemedi. Yetmeyen oyuncu nedenini görsün.'], i: [['@0:oyuncuya', 'fare', 'sohbet']]},
    's3-odul': {c: ['Ödeme alındı, ödül verilmedi. Alan satırın altına, altın elmayı yaratıp veren satırı ekle.'], i: [['@0:ödül', 'fare', 'hotbar'], ['@0:alan', 'isaret', '$yer']]},
    's3-bedava': {c: ['Altın elma bedavaya gitti. Vermeden evvel yedi zümrüdü al.'], i: [['@0:altın', 'fare', 'hotbar'], ['@0:vermeden', 'isaret', '$yer']]},
    's3-neyi': {c: ['Neyi sayacağını karıştırmış. Tablodaki ücretin kimliğini ver, zümrütleri saysın.'], i: [['@0', 'isaret', '$yer'], ['@0:ücretin', 'fare', '1:ucretId']]},
    's3-ipucu': {c: ['Eldeki zümrüdü hazır fonksiyonla say. Ücretten azsa mesaj yaz ve dur.'], i: [['@0:hazır', 'fare', '3:esyaSay'], ['@0:ücretten', 'fare', '1:ucret: 7']]},
    's3-ipucu2': {c: ['Bekçi, alan satırın üstünde olacak. Altına da altın elmayı veren satır gelecek.'], i: [['@0:alan', 'fare', '40:esyaAl'], ['@0:alan', 'isaret', '40:' + ODE]]},
    's3-goster': {gosteri: true, kod: B3, ortam: Z(10), c: [
      ['Eldekini sayıyorum.', null, 0.2], ['Yetmiyorsa söylüyorum ve duruyorum.', null, 0.2], ['Alan satırın altında ödülü veriyorum.', null, 0.2], ['Yedi zümrüt gitti, altın elma geldi.', null, 0.2],
    ], i: [
      ['@0:sayıyorum', 'degistir', 38, 'c.getSubject();', 'c.getSubject(),\n        eldeki = esyaSay(p, TAKAS.ucretId);'], ['@1:yetmiyorsa', 'ekle', 39, '\n    if (eldeki < TAKAS.ucret)\n    {\n        ' + AZ + '\n        return;\n    }'],
      ['@2:altında', 'ekle', 47, '    ' + VER + '\n    ' + TAMAM], ['@3', 'tikla', 'calistir'], ['@3:altın', 'fare', 'hotbar'],
    ]},
  },
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-buyuk', K1('Math.max(yigin.getCount(), kalan)')], ['s1-parantez', K1('Math.min(yigin.getCount, kalan)')], ['s1-yigin', K1('Math.min(yigin, kalan)')], ['s1-tek', K1('Math.min(yigin.getCount())')], ['s1-hepsi', K1('yigin.getCount()')], ['s1-sabit', K1('4')], ['s1-cikar', K1('kalan - yigin.getCount()')],
      ['harf', K1('math.min(yigin.getCount(), kalan)')], ['s1-azalt', C1.map((x) => x.replace('getCount() - al', 'getCount()'))], ['s1-cevap', C1.filter((x) => !/return/.test(x))], ['s1-dogru', C1],
    ],
    2: [
      ['s2-ayni', B2], ['s2-id', Y2('if (yigin.getId() !== id) continue;', DUS)], ['s2-ters', Y2('if (yigin.getItem().getId() === id) continue;', DUS)], ['s2-dur', Y2('if (yigin.getItem().getId() !== id) break;', DUS)], ['s2-onek', Y2('if (yigin.getItem().getId() !== "emerald") continue;', DUS)], ['s2-bir', Y2(ATLA, 'kalan -= 1;')],
      ['s2-arti', Y2(ATLA, 'kalan += al;')], ['s2-ustune', Y2(ATLA, 'kalan = al;')], ['s2-sira', K2(ATLA, DUS, AL, KOY)], ['s2-dusme', Y2(ATLA)], ['s2-atla', Y2('', DUS)], ['s2-dogru', C2],
    ],
    3: [
      ['s3-ayni', B3], ['s3-denetim', K3(P, '', ODE, VER, TAMAM)], ['s3-gec', K3(P, '', ODE, '', 'var eldeki = esyaSay(p, TAKAS.ucretId);', ...DUR(), VER, TAMAM)], ['s3-durmadi', K3(...PE, '', ...DUR(undefined, AZ), '', ODE, VER, TAMAM)], ['s3-esit', K3(...PE, '', ...DUR('eldeki <= TAKAS.ucret'), '', ODE, VER, TAMAM)],
      ['s3-ters', K3(...PE, '', ...DUR('eldeki > TAKAS.ucret'), '', ODE, VER, TAMAM)], ['s3-mesaj', K3(...PE, '', ...DUR(undefined, 'p.send("§cZümrüdün yetmiyor.");', 'return;'), '', ODE, VER, TAMAM)], ['s3-odul', K3(...PE, '', ...DUR(), '', ODE, TAMAM)], ['s3-bedava', K3(...PE, '', ...DUR(), '', VER, TAMAM)],
      ['s3-neyi', K3(PE[0], '    eldeki = esyaSay(p, TAKAS);', '', ...DUR(), '', ODE, VER, TAMAM)], ['s3-mesajyok', K3(...PE, '', ...DUR(undefined, 'return;'), '', ODE, VER)], ['s3-dogru', C3],
    ],
  },
});
