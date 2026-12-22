// 22. ders: sohbet komutunu kelimelerine ayırmak. Biçim: ../OKU.md
import {GIRIS, K, OZET, ders} from './sahne/arac.mjs';
const ic = (l) => l.map((x) => (x ? '    ' + x : x));
const ANA = (...l) => ['function main(c)', '{', '    var p = c.getSubject(),', '        mesaj = String(c.getValue("message") || "");', '', ...ic(l), '}'], SON = ['c.cancel();', 'c.send("§e" + p.getName() + ", " + parca[1] + " adlı oyuncuya selam verdi.");'];
// ---- 1. adım: kelimelere ayır ----
const K1 = (s, kapi = 'if (parca[0] !== "!selam") return;', son = SON) => ANA(s, '', ...(kapi ? [kapi, ''] : []), ...son), BAS1 = K1('var parca = [mesaj];'), COZ1 = K1('var parca = mesaj.split(" ");');
// ---- 2. adım: dağınık yazanlar ----
const K2 = (a, b = 'parca[0].toLowerCase()', ...ek) => ANA(`var parca = ${a},`, `    komut = ${b};`, '', ...ek, 'if (komut !== "!selam") return;', '', ...SON), TEMIZ = 'mesaj.trim().split(/\\s+/)', BAS2 = K2('mesaj.split(" ")', 'parca[0]'), COZ2 = K2(TEMIZ);
// ---- 3. adım: komut tablosu ----
const CAN = ['can: function (c, p, parca)', '{', '    p.send("§cCanın: §f" + Math.floor(p.getHp()));', '}'], IS = (ad, ...l) => [`${ad}: function (c, p, parca)`, '{', ...ic(l), '}'], ZIPLA = IS('zipla', 'p.setMotion(0, 1, 0);');
const BEKCI = ['if (!is)', '{', '    p.send("§cBilinmeyen komut: " + parca[0]);', '    return;', '}'], CAGIR = 'is(c, p, parca);';
const K3 = (tablo, son = [CAGIR]) => ['var KOMUT = {', ...ic(tablo), '};', '', 'function main(c)', '{', '    var p = c.getSubject(),', '        parca = String(c.getValue("message") || "").trim().split(/\\s+/);', '', '    if (parca[0].charAt(0) !== "!") return;', '', '    c.cancel();', '', '    var is = KOMUT[parca[0].slice(1).toLowerCase()];', '', ...ic(son), '}'];
const IKI = (z = ZIPLA) => [...CAN.slice(0, 3), '},', '', ...z], BEK = (l = BEKCI) => [...l, '', CAGIR], BAS3 = K3(CAN), COZ3 = K3(IKI(), BEK());
const S1 = {tetik: 'sohbet', mesaj: '!selam Ece', oyuncular: ['Ece']}, S2 = {tetik: 'sohbet', mesaj: '  !SELAM   Ece', oyuncular: ['Ece']}, S3 = {tetik: 'sohbet', mesaj: '!zipla', can: 9, kontrol: ['can']};
// ---- Anlatım kodları: düz cümleler ----
const RENKLER = K('var cumle = "kırmızı mavi yeşil";', '', 'var parca = [cumle];', '', 'p.send("Kaç parça: " + parca.length);', 'p.send("İlki: " + parca[0]);'), DAGINIK = K('var cumle = "  ELMA   armut ";', '', 'var parca = cumle.split(" "),', '    ilk = parca[0];', '', 'p.send("Kaç parça: " + parca.length);', 'p.send("İlki: [" + ilk + "]");');
const KUTULAR = [['parca[0]', '"!ver"', 'sari', '@2:sıfır', 'komutun adı'], ['parca[1]', '"elma"', 'yesil', '@2:bir', 'ne istiyor'], ['parca[2]', '"3"', 'mavi', '@2:iki', 'kaç tane']];

export default ders({
  slug: 'komutu-parcala', no: 22, seviye: 'orta', baslik: 'Komutu parçala',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: COZ3, ortam: S3, duzen: 'esit', on: 0.9, art: 1.2, c: [
      'Bu dersin sonunda, oyunu sohbetten yöneteceksin. Canımı soruyorum, dokuz.',
      ['Olmayan bir komut yazıyorum, onu da kibarca söylüyor.', null, 0.2],
      ['Şimdi zıpla yazıyorum. Uçtum!', null, 0.3],
    ], i: [
      ['@0:sohbetten', 'sohbetyaz', '!can'], ['@0:dokuz', 'fare', 'sohbet'], ['@1:olmayan', 'sohbetyaz', '!uc'], ['@1:kibarca', 'fare', 'sohbet'], ['@2:zıpla', 'sohbetyaz', '!zipla'], ['@2:uçtum', 'kutla', 'oyun'],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: BAS1, ortam: S1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Daha önce bir sohbet komutu yazmıştın. Ama mesaj harfi harfine aynı olmak zorundaydı.',
      'Bugün cümleyi kelimelerine ayıracağız. Dağınık yazanı da anlayacağız, sonra bütün komutları bir tabloya koyacağız.',
    ], perde: {gorsel: GIRIS(22, 'Orta', 'Komutu parçala', [['Cümleyi kelimelerine ayır', '@1:cümleyi'], ['Dağınık yazanı da anla', '@1:dağınık'], ['Komutları tabloya koy', '@1:bütün']])}},
    {ad: 'dert', kisim: 'anlat', bolum: 'Cümleyi kesmek', gosteri: true, adim: 1, kod: BAS1, ortam: S1, duzen: 'esit', on: 0.5, art: 0.6, c: [
      ['Bu komut birine selam verecek. Sohbete komutu ve Ece’nin adını yazıyorum. Hiçbir şey olmadı!', null, 0.2],
      'Çünkü script, mesajın tamamını tek bir kelimeyle karşılaştırıyor. Yanına Ece gelince eşit olmuyor.',
    ], i: [
      ['@0:sohbete', 'sohbetyaz', '!selam Ece'], ['@0:hiçbir', 'fare', 'sohbet'], ['@1:mesajın', 'fare', '6:[mesaj]'], ['@1:tek', 'fare', '8:!selam'], ['@1:tek', 'odak', [6, 8]],
    ]},
    {ad: 'dilim', gosteri: true, adim: 1, kod: BAS1, ortam: S1, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Cümleyi bir somun ekmek gibi düşün. Boşluklar, bıçağın gireceği yerler.',
      'Her boşluktan kesince, elinde kelimelerden bir dizi kalıyor.',
      'Sıfırıncı parça komutun adı. Birinci parça ne istediği, ikinci parça kaç tane istediği.',
      'Dikkat et, buradaki üç de bir yazı. Henüz sayı değil.',
    ], perde: {gorsel: [
      ...[['!ver', 501, 264, 330, '@2:sıfır'], ['elma', 831, 264, 960, '@2:birinci'], ['3', 1161, 66, 1590, '@2:ikinci']].map(([yazi, x, w, m, son]) => ({t: 'buyuk', x: x + 96, w, y: 120, yazi, punto: 110, kod: true, an: 4, son, kay: [['@1:kesince', m - x - 96 - w / 2, 0]]})),
      ...[894, 1224].map((x, i) => ({t: 'etiket', x, y: 270, yazi: 'kes', r: 'pembe', an: `@0:boşluklar+${i * 8}`, son: '@1:kesince', yer: 'alt', uzak: 60, punto: 60})),
      ...KUTULAR.map(([ad, d, r], i) => ({t: 'kutu', x: 160 + i * 630, y: 330, boy: 340, ad, r, gir: `@1:dizi+${i * 4}`, goster: `@1:dizi+${i * 4}`, deger: [[['@2:sıfır', '@2:birinci', '@2:ikinci'][i], d]]})),
      ...KUTULAR.map(([, , r, , yazi], i) => ({t: 'etiket', x: 330 + i * 630, y: 805, yazi, r, an: ['@2:komutun', '@2:ne', '@2:kaç'][i], yer: 'alt', uzak: 34, punto: 56})),
      {t: 'buyuk', y: 110, yazi: '"3" yazı, 3 sayı', punto: 110, kod: true, r: 'pembe', an: '@3:üç'},
    ]}},
    {ad: 'canli', gosteri: true, adim: 1, kod: RENKLER, ortam: {can: 20}, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Renklerle deneyelim. Çalıştırıyorum, dizide tek parça var. Üç renk birbirine yapışık.', null, 0.2],
      ['Kesme emrini yazıyorum. Tırnağın içinde yalnız bir boşluk var, yani boşluklardan kes.', null, 0.3],
      ['Yeniden çalıştırıyorum. Üç parça oldu, ilki kırmızı!', null, 0.2],
    ], i: [
      ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:üç', 'fare', 'sohbet'], ['@1:kesme', 'degistir', 7, '[cumle]', 'cumle.split(" ")'], ['@1:tırnağın', 'fare', '7:" "'], ['@2:yeniden', 'tikla', 'calistir'], ['@2:üç', 'fare', 'sohbet'], ['@2:kırmızı', 'kutla', 'sohbet'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Selam komutunun mesajı hâlâ tek parça duruyor.',
      'Onu boşluklarından kes. Gerisi hazır, ad ikinci kelimeden okunuyor.',
    ], i: [['@0:mesajı', 'fare', '6:[mesaj]'], ['@0:mesajı', 'isaret', '6:[mesaj]'], ['@1:ikinci', 'fare', '11:parca[1]']]},
    {ad: 'daginik', bolum: 'Dağınık yazanlar', gosteri: true, adim: 2, kod: BAS2, ortam: S2, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Komutun çalışıyor. Ama biri büyük harfle yazdı, araya da bir sürü boşluk koydu. Yine ses yok.', null, 0.3],
      'Bu oyuncu şimdi, komut bozuk diyecek. Oysa ne demek istediği belli.',
    ], i: [['@0:komutun', 'sohbetyaz', '!selam Ece'], ['@0:büyük', 'tikla', 'calistir'], ['@0:yine', 'fare', 'sohbet'], ['@1:komut', 'etiket', 'sohbet', 'komut bozuk!', 'pembe', '@son']]},
    {ad: 'temizlik', gosteri: true, adim: 2, kod: BAS2, ortam: S2, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Üç küçük emir bu derdi bitirir. İlki, baştaki ve sondaki boşlukları kırpar.',
      'İkincisi, kaç boşluk olursa olsun hepsini tek bir kesik sayar.',
      'Üçüncüsü harfleri küçültür. Ama yalnız komutun adını küçült, yoksa Ece de küçük harfle kalır.',
    ], perde: {gorsel: [
      ...[['mesaj', '"  !SELAM   Ece "', 4, 'turuncu'], ['.trim()', '"!SELAM   Ece"', '@0:ilki', 'mavi'], ['.split(/\\s+/)', '["!SELAM", "Ece"]', '@1', 'sari'], ['.toLowerCase()', '"!selam"', '@2', 'yesil']].flatMap(([a, b, an, r], i) => [
        {t: 'kod', x: 190, y: 70 + i * 185, w: 690, punto: 62, an, r, satirlar: [a]}, {t: 'kod', x: 900, y: 70 + i * 185, w: 830, punto: 62, an: typeof an === 'number' ? an + 6 : an + '+12', r, satirlar: [b]}]),
      {t: 'buyuk', y: 860, yazi: 'Ad olduğu gibi kalsın: Ece', punto: 84, r: 'pembe', an: '@2:yalnız'},
    ]}},
    {ad: 'desen', gosteri: true, adim: 2, kod: BAS2, ortam: S2, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      ['İki eğik çizginin arasına desen yazılır. Ters çizgi ve s, boşluk demek.', 'İki eğik çizginin arasına desen yazılır. Ters çizgi ve se, boşluk demek.'],
      'Artı da, bir ya da daha çok demek. Yani araya beş boşluk koysalar bile tek yerden keser.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 460, y: 170, w: 1000, punto: 170, gir: 4, goster: 4, parcalar: [['/', ''], ['\\s', 'boşluk', '@0:ters', 'sari'], ['+', 'bir ya da daha çok', '@1:artı', 'pembe', 'ust'], ['/', '']]},
      {t: 'kod', x: 440, y: 720, w: 1040, punto: 84, an: '@1:yani', r: 'mavi', satirlar: ['"!selam     Ece"'], son: '@1:tek'}, {t: 'kod', x: 440, y: 720, w: 1040, punto: 84, an: '@1:tek', r: 'yesil', satirlar: ['["!selam", "Ece"]']},
    ]}},
    {ad: 'canli2', gosteri: true, adim: 2, kod: DAGINIK, ortam: {can: 20}, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['İki kelimeyle deneyelim. Yedi parça çıktı, üstelik ilki bomboş!', null, 0.2],
      ['Kırpma emrini ve deseni yazıyorum. Şimdi iki parça, ama ilki bağırıyor.', null, 0.3],
      ['Yalnız ilk parçayı küçültüyorum. Tertemiz oldu!', null, 0.2],
    ], i: [
      ['@0:deneyelim', 'tikla', 'calistir'], ['@0:yedi', 'fare', 'sohbet'], ['@1:kırpma', 'degistir', 7, 'cumle.split(" ")', 'cumle.trim().split(/\\s+/)'], ['@1:şimdi', 'tikla', 'calistir'], ['@1:iki', 'fare', 'sohbet'],
      ['@2:yalnız', 'degistir', 8, 'parca[0]', 'parca[0].toLowerCase()'], ['@2:tertemiz', 'tikla', 'calistir'], ['@2:oldu', 'kutla', 'sohbet'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Mesajı kırp, desenle kes, sonra komutun adını küçült.',
      'Ece’nin baş harfine dokunma.',
    ], i: [['@0:mesajı', 'fare', '6:mesaj.split'], ['@0:mesajı', 'isaret', '6:mesaj.split(" ")'], ['@0:komutun', 'fare', '7:parca[0]'], ['@0:komutun', 'isaret', '7:parca[0]'], ['@1', 'fare', '12:parca[1]']]},
    {ad: 'zil', bolum: 'Komut tablosu', gosteri: true, adim: 3, kod: BAS3, ortam: S3, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Her komuta ayrı bir kontrol yazarsan script uzar gider. Apartman zillerini düşün, her düğme başka kapıyı çalar.',
      'Bizim tablomuz da öyle olacak. Bu sefer adın karşısında sayı değil, yapılacak iş, yani bir fonksiyon duruyor.',
      'Adla tabloya soruyorsun, iş geliyor. Yanına parantez koyunca da çalışıyor.',
    ], perde: {gorsel: [
      ...['can', 'zipla', 'ver'].map((a, i) => ({t: 'kod', x: 360, y: 120 + i * 200, w: 1200, punto: 72, an: 4 + i * 14, r: 'pembe', satirlar: [`if (komut === "!${a}") ...`], son: '@0:apartman'})),
      ...[['can', 'canı yaz', 'pembe'], ['zipla', 'fırlat', 'sari'], ['ver', 'eşya ver', 'yesil']].map(([ad, d, r], i) => ({t: 'kutu', x: 200 + i * 580, y: 80, boy: 360, ad, r, gir: `@0:apartman+${8 + i * 5}`, goster: `@0:apartman+${8 + i * 5}`, deger: [[`@1:yapılacak+${i * 6}`, d]]})),
      {t: 'buyuk', y: 670, yazi: 'Komutun adı → yapılacak iş', punto: 104, an: '@1:adın', r: 'sari', son: '@2-6'},
      {t: 'parcali', x: 210, y: 720, w: 1500, punto: 88, goster: '@2', gir: '@2', parcalar: [['KOMUT["can"]', 'işi bul', '@2:tabloya', 'pembe'], ['(c, p, parca)', 'çalıştır', '@2:parantez', 'yesil', 'ust'], [';']]},
    ]}},
    {ad: 'canli3', gosteri: true, adim: 3, kod: BAS3, ortam: S3, duzen: 'esit', on: 0.5, art: 0.8, c: [
      ['Tabloya bir alkış komutu ekliyorum. Üstteki işin sonuna virgül, altına yeni ad ve yeni iş.', null, 0.2],
      ['Sohbete yazıyorum. Şak şak şak, çalıştı!', null, 0.3],
      ['Şimdi tabloda olmayan bir komut yazıyorum. Kırmızı bir hata, çünkü iş kutusu boş kaldı.', null, 0.3],
      'Çaresini biliyorsun, çağırmadan hemen önce bir bekçi.',
    ], i: [
      ['@0:üstteki', 'yaz', 5, ','], ['@0:altına', 'ekle', 5, '\n' + ic(IS('alkis', 'p.send("§eŞak şak şak!");')).join('\n')], ['@1:sohbete', 'sohbetyaz', '!alkis'], ['@1:şak', 'kutla', 'sohbet'],
      ['@2:tabloda', 'sohbetyaz', '!uc'], ['@2:kırmızı', 'fare', 'hata'], ['@2:iş', 'fare', '22:var is'], ['@3:çağırmadan', 'odak', [24]], ['@3:çağırmadan', 'fare', '24:is(c'],
    ]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 3, kod: BAS3, ortam: {can: 20}, duzen: 'kod', c: ['Küçük bir deneme. Tabloda adlar ünlemsiz yazılı. Mesajın başındaki ünlemi hangi satır atıyor? O satıra dokun.'],
      dokun: {dogru: ['17:var is = KOMUT[parca[0].slice(1).toLowerCase()];'], yakin: ['13:if (parca[0].charAt(0) !== "!") return;'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-kapi', baska: 'dokun-uzak'}}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Tabloya zıpla komutunu ekle. Fırlatma emrindeki ortadaki sayı, yukarı demek.',
      'Sonra, tabloda olmayan komut için bekçiyi koy.',
    ], i: [['@0:tabloya', 'fare', '5:}'], ['@0:tabloya', 'isaret', '5:}'], ['@0:fırlatma', 'fare', 'gorev'], ['@1:bekçiyi', 'fare', '19:is(c'], ['@1:bekçiyi', 'isaret', '19:' + CAGIR]]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: COZ3, ortam: S3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Gelen mesajı kırp, sonra boşluklarından kes.',
      'İlk parça komutun adı, onu küçült. Kalan parçalar bilgi, onlara dokunma.',
      'Komutları tabloda tut, adın karşısına yapılacak işi koy.',
      'Tabloda olmayan komutu da bir bekçi karşılasın.',
    ], perde: {gorsel: OZET([['mesaj.trim().split(/\\s+/)', '@0:gelen'], ['parca[0] komut, kalanı bilgi', '@1'], ['Komut tablosu: ad ve iş', '@2'], ['if (!is): bilinmeyen komut', '@3']], 72)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık sohbet kutusu senin kumandan. Eline sağlık! Peki oyuncu sayı yerine çok yazarsa ne olur? Sıradaki derste onu yakalayacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', baska: false, tani: {degismedi: 's1-ayni', hicsohbet: 's1-ayni'},
      durum: [
        {yok: '!={1,2}\\s*["\']!selam', ad: 's1-kapi', yer: '~var parca'}, {kod: '\\[\\s*mesaj\\s*\\.', ad: 's1-icice', yer: '~var parca'}, {kod: '["\']\\s*["\']\\s*\\.\\s*split', ad: 's1-ters', yer: '~split'}, {kod: 'split\\s*\\([^)]*\\)\\s*\\[', ad: 's1-tekparca', yer: '~split'},
        {kod: 'split\\s*\\(\\s*\\)', ad: 's1-bosarg', yer: '~split'}, {kod: 'split\\s*\\(\\s*(""|\'\')', ad: 's1-harf', yer: '~split'}, {kod: 'split\\s*\\(\\s*"[^" ]+"', ad: 's1-isaret', yer: '~split'}, {kod: 'c\\.send\\([^\\n]*(Ece|Kaan)', ad: 's1-elle', yer: '~c.send('}, {kod: 'split[\\s\\S]*c\\.send\\([^\\n]*parca\\s*\\[\\s*[02]\\s*\\]', ad: 's1-sira', yer: '~c.send('},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', baska: false, tani: {degismedi: 's2-ayni'},
      durum: [
        {kod: 'mesaj\\.split\\(" "\\),\\s*komut = parca\\[0\\];\\s*if', ad: 's2-ayni'}, {hata: null, kod: '(toLowerCase|trim)(?!\\s*\\()', ad: 's2-parantez', yer: '~var parca'}, {kod: '\\n\\s*(komut|mesaj)\\s*\\.\\s*(toLowerCase|trim)\\s*\\(\\s*\\)\\s*;', ad: 's2-bosa', yer: '~();'}, {kod: 'mesaj[^;,\\n]*\\.\\s*toLowerCase', ad: 's2-hepsi', yer: '~.toLowerCase'},
        {kod: 'split\\s*\\(\\s*["\']\\s*/', ad: 's2-tirnak', yer: '~split('}, {kod: 'split\\s*\\(\\s*/s', ad: 's2-cizgi', yer: '~split('}, {kod: 'split\\s*\\(\\s*/\\\\s/', ad: 's2-arti', yer: '~split('}, {kod: 'split\\s*\\(\\s*["\']', ad: 's2-desen', yer: '~split('}, {yok: '\\.\\s*trim', ad: 's2-trim', yer: '~split(', iyi: true}, {yok: 'toLowerCase|toUpperCase|/i\\b', ad: 's2-buyuk', yer: '~komut =', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni'},
      durum: [
        {hata: null, yok: 'z[iı]pla|!\\s*is\\b|bilinmeyen', ad: 's3-ayni'}, {hata: true, kod: '\\}\\s*\\n\\s*"?z[iı]pla"?\\s*:', ad: 's3-virgul', yer: '~zipla', yazi: 'Üstteki işi kapatan } işaretinden sonra virgül koy.'}, {hata: null, kod: 'function\\s+z[iı]pla', ad: 's3-disarida', yer: '~function zipla'}, {hata: true, kod: '[^.\\w]zipla\\s*=', ad: 's3-esittir', yer: '~zipla', yazi: 'Tablonun içinde eşittir değil, iki nokta kullanılır.'},
        {hata: null, kod: '["\']!zipla["\']\\s*:', ad: 's3-unlem', yer: '~!zipla'}, {hata: null, kod: '\\n\\s*"?zıpla"?\\s*:', ad: 's3-harf', yer: '~zıpla'}, {hata: null, kod: 'is\\s*\\(\\s*c\\s*,[\\s\\S]*if\\s*\\(\\s*!\\s*is', ad: 's3-gec', yer: '~if (!is'}, {hata: null, kod: 'if\\s*\\(\\s*is\\s*\\)\\s*\\{?\\s*p\\s*\\.\\s*send[^\\n]*bilinmeyen', ad: 's3-ters', yer: '~if (is'},
        {hata: null, yok: 'zipla', ad: 's3-zipla', iyi: true}, {yok: 'setMotion', neden: 'yukarı gitmedi', ad: 's3-bosis', yer: '~zipla'}, {kod: 'setMotion', neden: 'yukarı gitmedi', ad: 's3-yon', yer: '~setMotion'}, {neden: '!uc yazınca|is" bir fonksiyon', yok: '!\\s*is\\b', ad: 's3-bekci', yer: '~is(c', iyi: true}, {neden: 'is" bir fonksiyon', kod: '!\\s*is\\s*\\)\\s*(p\\s*\\.|\\{(?:(?!return)[^}])*\\})', ad: 's3-durmuyor', yer: '~if (!is'}, {neden: '!uc yazınca', ad: 's3-mesaj', yer: '~if (!is'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! İlk harfi kesip atıyor, geriye yalnız komutun adı kalıyor.'], i: [['@0:kesip', 'fare', '17:.slice(1)']]},
    'dokun-kapi': {c: ['Bu satır ünlem var mı diye bakıyor, ama onu atmıyor. Biraz aşağıya bak.'], i: [['@0:aşağıya', 'odak', [15, 16, 17, 18, 19]]]},
    'dokun-uzak': {c: ['Orası değil. Tabloya soru soran satırı ara.'], i: [['@0:tabloya', 'odak', [13, 14, 15, 16, 17]]]},
    's1-dogru': {c: ['Selam yerine ulaştı! İlk parça komut, ikinci parça ad.'], i: [['@0', 'kutla', 'sohbet'], ['@0:ikinci', 'fare', '11:parca[1]']]},
    's1-ayni': {c: ['Mesaj düz yazı gibi geçti, çünkü hâlâ tek parça. Köşeli parantezin yerine kesme emrini yaz.'], i: [['@0:mesaj', 'fare', 'sohbet'], ['@0:köşeli', 'fare', '6:[mesaj]'], ['@0:köşeli', 'isaret', '6:[mesaj]']]},
    's1-kapi': {c: ['Kapıdaki kontrol gitmiş. Artık her mesaja karışıyor. İlk parça selam komutu değilse bitirsin.'], i: [['@0:ilk', 'isaret', '$yer'], ['@0:ilk', 'fare', 'basaal']]},
    's1-icice': {c: ['Kesme emri zaten bir dizi veriyor, sen onu ikinci bir dizinin içine koydun. Dıştaki köşeli parantezleri sil.'], i: [['@0', 'isaret', '$yer']]},
    's1-ters': {c: ['Yerleri ters olmuş. Kesilecek olan mesaj, o başta dursun. Boşluk parantezin içine girsin.'], i: [['@0', 'isaret', '$yer']]},
    's1-tekparca': {c: ['Kestikten sonra tek parçayı alıp ötekileri atmışsın. Sondaki köşeli parantezi sil, dizinin hepsi kalsın.'], i: [['@0', 'isaret', '$yer']]},
    's1-bosarg': {c: ['Bıçağın nereden keseceğini söylemedin. Parantezin içine, tırnaklı bir boşluk koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-harf': {c: ['Tırnağın içi bomboş olunca harf harf kesiyor. İki tırnağın arasına bir boşluk koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-isaret': {c: ['Kesme emri tamam, ama aradığı işaret mesajda yok. Kelimelerin arasında boşluk var, onu ver.'], i: [['@0', 'isaret', '$yer']]},
    's1-elle': {c: ['Ad elle yazılmış, hep aynı kişiye selam verir. Adı ikinci parçadan al.'], i: [['@0', 'isaret', '$yer']]},
    's1-sira': {c: ['Mesajda yanlış parça görünüyor. Saymaya sıfırdan başlıyoruz, yani ikinci kelimenin numarası bir.'], i: [['@0', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Mesajı bir dizinin içine koymak yetmiyor, kesmek lazım. Mesajdan sonra nokta, sonra kesme emri.'], i: [['@0:mesajı', 'fare', '6:[mesaj]'], ['@0:mesajı', 'isaret', '6:[mesaj]']]},
    's1-ipucu2': {c: ['Kesme emrinin parantezine, iki tırnağın arasında tek bir boşluk yaz.'], i: [['@0:kesme', 'fare', 'metin']]},
    's1-goster': {gosteri: true, kod: BAS1, ortam: S1, c: [
      ['Mesajı boşluklarından kesiyorum.', null, 0.2], ['Sohbete yazıyorum. Ece selamını aldı.', null, 0.2],
    ], i: [['@0:mesajı', 'degistir', 6, '[mesaj]', 'mesaj.split(" ")'], ['@1:sohbete', 'sohbetyaz', '!selam Ece'], ['@1:ece', 'fare', 'sohbet']]},
    's2-dogru': {c: ['Bağıran da anlaşıldı, boşluk saçan da! Ece’nin adı da olduğu gibi kaldı.'], i: [['@0', 'kutla', 'sohbet']]},
    's2-ayni': {c: ['Komut hâlâ yalnız düzgün yazanı anlıyor. Kesmeden önce, mesajın sonuna kırpma emrini ekle.'], i: [['@0:kesmeden', 'fare', '6:mesaj.split'], ['@0:kesmeden', 'isaret', '6:mesaj.split(" ")']]},
    's2-parantez': {c: ['Bir emrin sonunda parantez eksik. Emirler, içi boş olsa bile aç kapa parantez ister.'], i: [['@0', 'isaret', '$yer']]},
    's2-bosa': {c: ['Bu emir yeni bir yazı veriyor, ama onu kimse almıyor. Kutunun dolduğu satırda kullan.'], i: [['@0', 'isaret', '$yer'], ['@0:kutunun', 'fare', '7:komut']]},
    's2-hepsi': {c: ['Komut anlaşıldı, ama ad da küçüldü. Küçültmeyi yalnız ilk parçaya uygula.'], i: [['@0:ad', 'fare', 'sohbet'], ['@0:küçültmeyi', 'isaret', '$yer']]},
    's2-tirnak': {c: ['Desen tırnak istemez, yoksa düz yazı sanılır. İki tırnağı sil, eğik çizgiler kalsın.'], i: [['@0', 'isaret', '$yer']]},
    's2-cizgi': {c: [['Ters çizgi eksik kalmış, şimdi s harfinden kesiyor. Harfin önüne ters çizgi koy.', 'Ters çizgi eksik kalmış, şimdi se harfinden kesiyor. Harfin önüne ters çizgi koy.']], i: [['@0', 'isaret', '$yer']]},
    's2-arti': {c: ['Desen güzel, ama her boşluktan ayrı ayrı kesiyor. Harfin ardına bir artı koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-desen': {c: ['Araya çok boşluk girince ad kayboluyor. Tırnaklı boşluğun yerine deseni yaz.'], i: [['@0', 'isaret', '$yer']]},
    's2-trim': {c: ['Az kaldı! Baştaki boşluklar hâlâ sorun çıkarıyor. Kesmeden önce mesajı kırp.'], i: [['@0:kesmeden', 'isaret', '$yer']]},
    's2-buyuk': {c: ['Boşluklar tamam! Geriye büyük harfler kaldı. Komut kutusuna giden parçayı küçült.'], i: [['@0:komut', 'isaret', '$yer']]},
    's2-ipucu': {c: ['Emirler zincir gibi art arda gelir. Mesaj, nokta, kırp, nokta, desenle kes.'], i: [['@0:mesaj', 'fare', '6:mesaj.split'], ['@0:mesaj', 'isaret', '6:mesaj.split(" ")']]},
    's2-ipucu2': {c: ['Küçültme emri komut satırının sonuna gelecek. Adın durduğu parçaya hiç dokunma.'], i: [['@0:komut', 'fare', '7:parca[0]'], ['@0:komut', 'isaret', '7:parca[0]'], ['@0:adın', 'fare', '12:parca[1]']]},
    's2-goster': {gosteri: true, kod: BAS2, ortam: S2, c: [
      ['Mesajı kırpıyorum, sonra desenle kesiyorum.', null, 0.2], ['Komutun adını küçültüyorum.', null, 0.2], ['Çalıştırıyorum. Büyük harf de olsa selam ulaştı.', null, 0.2],
    ], i: [['@0:kırpıyorum', 'degistir', 6, 'mesaj.split(" ")', TEMIZ], ['@1:komutun', 'degistir', 7, 'parca[0]', 'parca[0].toLowerCase()'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:selam', 'fare', 'sohbet']]},
    's3-dogru': {c: ['Uçtun! Artık yeni komut, tabloda yeni bir satır demek. Ana iş bir daha büyümeyecek.'], i: [['@0', 'kutla', 'oyun'], ['@0:tabloda', 'fare', '7:zipla']]},
    's3-ayni': {c: ['Zıpla komutu tabloda yok, o yüzden iş kutusu boş kaldı. Tabloya ekleyerek başla.'], i: [['@0:tabloda', 'fare', '2:can'], ['@0:ekleyerek', 'isaret', '5:}']]},
    's3-virgul': {c: ['Tabloda iki işin arasına virgül gelir. Üstteki işi kapatan süslü parantezden sonra bir virgül koy.'], i: [['@0', 'isaret', '$yer'], ['@0:üstteki', 'fare', '5:}']]},
    's3-disarida': {c: ['Fonksiyon güzel, ama tablonun dışında kalmış, komut onu bulamıyor. Tablonun içine, adı başta olacak şekilde taşı.'], i: [['@0', 'isaret', '$yer'], ['@0:tablonun#2', 'fare', '2:can']]},
    's3-esittir': {c: ['Tablonun içinde eşittir kullanılmaz. Adın ardına iki nokta koy, üstteki gibi.'], i: [['@0', 'isaret', '$yer'], ['@0:üstteki', 'fare', '2:can:']]},
    's3-unlem': {c: ['Tabloya sorarken ünlemi atıyoruz. O yüzden tablodaki ad da ünlemsiz olmalı.'], i: [['@0', 'isaret', '$yer']]},
    's3-harf': {c: ['Tabloda noktasız ı ile yazmışsın, oyuncu ise i ile yazıyor. İkisi aynı olsun.'], i: [['@0', 'isaret', '$yer']]},
    's3-gec': {c: ['Bekçi geç kalmış, iş ondan önce çağrılıyor. Bekçiyi bir üste al.'], i: [['@0', 'isaret', '$yer']]},
    's3-ters': {c: ['Tam ters çalışıyor, olan komuta bilinmeyen diyor. Kutunun başına ünlem koy.'], i: [['@0', 'isaret', '$yer']]},
    's3-zipla': {c: ['Bekçi yerinde! Şimdi tabloya zıpla komutunu ekle.'], i: [['@0:tabloya', 'fare', '5:}'], ['@0:tabloya', 'isaret', '5:}']]},
    's3-bosis': {c: ['Zıpla tabloda, ama oyuncuyu fırlatan emir yok. Emri görevden al ve işin içine yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:görevden', 'fare', 'gorev']]},
    's3-yon': {c: ['Emir çalıştı, ama yukarı değil. Üç sayıdan ortadaki yukarısıdır, onu bir yap.'], i: [['@0:ortadaki', 'isaret', '$yer']]},
    's3-bekci': {c: ['Zıplama çalışıyor! Geriye olmayan komut kaldı. Çağırma satırından önce bir bekçi koy.'], i: [['@0:çağırma', 'isaret', '$yer']]},
    's3-durmuyor': {c: [['Bekçi mesajı yazıyor ama yolu kapatmıyor, boş iş yine çağrılıyor. Mesajın altına return ekle.', 'Bekçi mesajı yazıyor ama yolu kapatmıyor, boş iş yine çağrılıyor. Mesajın altına riturn ekle.']], i: [['@0', 'isaret', '$yer']]},
    's3-mesaj': {c: ['Bekçi yerinde, yalnız mesajı farklı. İçinde bilinmeyen komut yazsın.'], i: [['@0', 'isaret', '$yer'], ['@0:içinde', 'fare', 'gorev']]},
    's3-ipucu': {c: ['Üstteki işi kapatan süslü parantezden sonra virgül. Altına zıpla, iki nokta ve onun kendi fonksiyonu.'], i: [['@0:süslü', 'fare', '5:}'], ['@0:süslü', 'isaret', '5:}']]},
    's3-ipucu2': {c: ['Olmayan komutta iş kutusu boş gelir. Kutu boşsa mesajı yaz ve bitir, sonra çağır.'], i: [['@0:kutusu', 'fare', '17:var is'], ['@0:çağır', 'isaret', '19:' + CAGIR]]},
    's3-goster': {gosteri: true, kod: BAS3, ortam: S3, c: [
      ['Virgül koyuyorum, altına zıpla komutunu ekliyorum.', null, 0.2], ['Çağırmadan önce de bekçi. İş yoksa söyle ve bitir.', null, 0.2], ['Zıpla yazıyorum. Uçtum! Olmayan komutu da söylüyor.', null, 0.2],
    ], i: [['@0:virgül', 'yaz', 5, ','], ['@0:altına', 'ekle', 5, '\n' + ic(ZIPLA).join('\n')], ['@1:bekçi', 'ekle', 22, '\n' + ic(BEKCI).join('\n')], ['@2:zıpla', 'sohbetyaz', '!zipla'], ['@2:olmayan', 'sohbetyaz', '!uc'], ['@2:söylüyor', 'fare', 'sohbet']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', BAS1], ['s1-kapi', K1('var parca = mesaj.split(" ");', '')], ['s1-icice', K1('var parca = [mesaj.split(" ")];')], ['s1-ters', K1('var parca = " ".split(mesaj);')], ['s1-tekparca', K1('var parca = mesaj.split(" ")[0];')], ['s1-bosarg', K1('var parca = mesaj.split();')], ['s1-harf', K1('var parca = mesaj.split("");')], ['s1-isaret', K1('var parca = mesaj.split(",");')],
      ['s1-elle', K1('var parca = mesaj.split(" ");', undefined, [SON[0], 'c.send("§e" + p.getName() + ", Ece adlı oyuncuya selam verdi.");'])], ['s1-sira', K1('var parca = mesaj.split(" ");', undefined, [SON[0], SON[1].replace('[1]', '[2]')])], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', COZ1],
    ],
    2: [
      ['s2-ayni', BAS2], ['s2-parantez', K2(TEMIZ, 'parca[0].toLowerCase')], ['s2-bosa', K2(TEMIZ, 'parca[0]', 'komut.toLowerCase();')], ['s2-hepsi', K2('mesaj.trim().toLowerCase().split(/\\s+/)', 'parca[0]')], ['s2-tirnak', K2('mesaj.trim().split("/\\s+/")')], ['s2-cizgi', K2('mesaj.trim().split(/s+/)')], ['s2-arti', K2('mesaj.trim().split(/\\s/)')], ['s2-desen', K2('mesaj.trim().split(" ")')],
      ['s2-trim', K2('mesaj.split(/\\s+/)')], ['s2-buyuk', K2(TEMIZ, 'parca[0]')], ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', COZ2],
    ],
    3: [
      ['s3-ayni', BAS3], ['s3-virgul', K3([...CAN, '', ...ZIPLA], BEK())], ['s3-disarida', [...K3(CAN, BEK()), '', 'function zipla(c, p, parca)', '{', '    p.setMotion(0, 1, 0);', '}']], ['s3-esittir', K3(IKI(['zipla = function (c, p, parca)', ...ZIPLA.slice(1)]), BEK())], ['s3-unlem', K3(IKI(IS('"!zipla"', 'p.setMotion(0, 1, 0);')), BEK())], ['s3-harf', K3(IKI(IS('zıpla', 'p.setMotion(0, 1, 0);')), BEK())],
      ['s3-gec', K3(IKI(), [CAGIR, '', ...BEKCI])], ['s3-ters', K3(IKI(), BEK(['if (is)', ...BEKCI.slice(1)]))], ['s3-zipla', K3(CAN, BEK())], ['s3-bosis', K3(IKI(IS('zipla', 'p.send("Hop!");')), BEK())], ['s3-yon', K3(IKI(IS('zipla', 'p.setMotion(1, 0, 0);')), BEK())], ['s3-bekci', K3(IKI())], ['s3-durmuyor', K3(IKI(), BEK(BEKCI.filter((x) => !/return/.test(x))))], ['s3-mesaj', K3(IKI(), BEK(['if (!is)', '{', '    p.send("Öyle bir şey yok.");', '    return;', '}']))],
      ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', COZ3],
    ],
  },
});
