// 23. ders: oyuncudan gelen değeri denetlemek. Biçim: ../OKU.md
import {GIRIS, K, KOY3, OZET, ders} from './sahne/arac.mjs';
const ic = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...l) => [`function ${bas}`, '{', ...ic(l), '}'], BLOK = (kosul, ...l) => [`if (${kosul})`, '{', ...ic(l), '}'];
// ---- 1. adım: yazıyı sayıya çevir ----
const K1 = (...govde) => [...F('sayiOku(yazi, varsayilan)', ...govde), '', ...K('p.send("3 artı 1: " + (sayiOku("3", 1) + 1));', 'p.send("çok: " + sayiOku("çok", 1));')], CEV = 'var n = parseInt(yazi, 10);', BAS1 = K1('var n = yazi;', '', 'return n;'), N1 = (s, cev = CEV, son = 'return n;') => K1(cev, '', s, '', son), COZ1 = N1('if (isNaN(n)) return varsayilan;');
// ---- 2. adım: alt ve üst sınır ----
const AZ = 'if (n < 1) return "§cEn az 1 isteyebilirsin.";', COK = 'if (n > 64) return "§cEn çok 64 isteyebilirsin.";', NULL = 'return null;';
const K2 = (...govde) => [...F('adetHatasi(n)', ...govde), '', ...F('main(c)', 'var p = c.getSubject(),', '    dene = [5, 0, 65];', '', 'for (var i = 0; i < dene.length; i++)', '{', '    p.send(dene[i] + ": " + (adetHatasi(dene[i]) || "§auygun"));', '}')], BAS2 = K2(NULL), COZ2 = K2(AZ, COK, '', NULL);
// ---- 3. adım: komutun tamamı ----
const KUL = 'p.send("§eKullanım: !ver <eşya> <adet>");', B1 = BLOK('parca.length < 2', KUL, 'return;'), B2 = BLOK('!id', 'p.send("§cBöyle bir eşya yok: " + parca[1]);', 'return;'), B3 = ['var hata = adetHatasi(adet);', '', ...BLOK('hata', 'p.send(hata);', 'return;')];
const HAM = 'parseInt(parca[2], 10)', BIR = `parca.length > 2 ? ${HAM} : 1`, VER = ['p.giveItem(mappet.createItem(id, adet));', 'p.send("§a" + adet + " tane " + parca[1] + " verildi.");'];
// a: eşyadan önceki bekçiler, b: sonrakiler
const K3 = (a, adet, b, son = VER) => ['var ESYA = { elma: "minecraft:apple", ekmek: "minecraft:bread" };', '', ...F('adetHatasi(n)', 'if (isNaN(n)) return "§cAdet bir sayı olmalı.";', AZ, COK, '', NULL), '', ...F('main(c)', 'var p = c.getSubject(),', '    parca = String(c.getValue("message") || "").trim().split(/\\s+/);', '', 'if (parca[0].toLowerCase() !== "!ver") return;', '', 'c.cancel();', '', ...a.flatMap((x) => [...x, '']), 'var id = ESYA[parca[1]],', `    adet = ${adet};`, '', ...b.flatMap((x) => [...x, '']), ...son)];
const BAS3 = K3([], HAM, []), COZ3 = K3([B1], BIR, [B2, B3]), S3 = {tetik: 'sohbet', mesaj: '!ver elma 3'};
// ---- Anlatım kodları ----
const YEDI = K('var yazi = "7 elma";', '', 'var n = yazi;', '', 'p.send("Bir fazlası: " + (n + 1));'), YANLIS = K('var n = parseInt("çok", 10);', '', 'if (n === NaN) n = 1;', '', 'p.send("Adet: " + n);');
const PARK = [...F('boyHatasi(boy)', NULL), '', ...K('p.send("Boyu 90: " + (boyHatasi(90) || "bin"));', 'p.send("Boyu 150: " + (boyHatasi(150) || "bin"));')];

export default ders({
  slug: 'girdiyi-denetle', no: 23, seviye: 'orta', baslik: 'Girdiyi denetle',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: COZ3, ortam: S3, duzen: 'esit', on: 0.9, art: 0.8, c: [
      'Bu dersin sonunda, sohbetten eşya veren bir komutun olacak. Üç elma istiyorum, geldi.',
      ['Bin elma istiyorum, izin vermiyor. Ejderha istiyorum, öyle bir eşya yok diyor.', null, 0.2],
      ['Eksik yazınca da doğrusunu gösteriyor.', null, 0.2],
    ], i: [
      ['@0:üç', 'sohbetyaz', '!ver elma 3'], ['@0:geldi', 'fare', 'hotbar'], ['@1:bin', 'sohbetyaz', '!ver elma 1000'], ['@1:izin', 'fare', 'sohbet'], ['@1:ejderha', 'sohbetyaz', '!ver ejderha'], ['@2:eksik', 'sohbetyaz', '!ver'], ['@2:doğrusunu', 'kutla', 'sohbet'],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: BAS1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste komutu kelimelerine ayırdık. Ama oyuncu sayı yerine çok da yazabilir, eksi beş de.',
      'Bugün yazıyı sayıya çevireceğiz. Saçma adetlere sınır koyacağız, sonra eşya veren komutu üç bekçiyle koruyacağız.',
    ], perde: {gorsel: GIRIS(23, 'Orta', 'Girdiyi denetle', [['Yazıyı sayıya çevir', '@1:yazıyı'], ['Alt ve üst sınır koy', '@1:saçma'], ['Komutu üç bekçiyle koru', '@1:üç']])}},
    {ad: 'yapisik', kisim: 'anlat', bolum: 'Yazıdan sayıya', gosteri: true, adim: 1, kod: BAS1, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Üç artı bir kaç eder? Çalıştırıyorum. Otuz bir dedi!', null, 0.2],
      'Çünkü sohbetten gelen üç, bir yazıdır. Artı işareti yazıyı toplamaz, yanına yapıştırır.',
    ], i: [['@0:üç', 'fare', '12:sayiOku("3", 1)'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:otuz', 'fare', 'sohbet'], ['@1:sohbetten', 'fare', '12:"3"'], ['@1:sohbetten', 'etiket', '12:"3"', 'yazı', 'sari', '@son'], ['@1:toplamaz', 'fare', 'sohbet']]},
    {ad: 'makine', gosteri: true, adim: 1, kod: BAS1, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Yazıyı sayıya çeviren bir emir var. Onu bozuk para makinesi gibi düşün.',
      'Üç yazısını atarsın, içinden sayı olan üç çıkar. Yanına tane yazsalar bile baştaki sayıyı alır.',
      ['Ama çok yazısını atarsan okuyamaz. Sana NaN verir, yani sayı değil.', 'Ama çok yazısını atarsan okuyamaz. Sana nan verir, yani sayı değil.'],
      'Yanındaki on, onluk sayı demek. Onu hep yazarsın.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 310, y: 130, w: 1300, punto: 96, gir: 4, goster: 4, parcalar: [['parseInt', 'makine', '@0:makinesi', 'pembe', 'ust'], ['('], ['yazi', 'attığın', '@1:atarsın', 'turuncu'], [', '], ['10', 'onluk', '@3:on', 'mavi', 'ust'], [')']]},
      {t: 'kutu', x: 380, y: 540, boy: 360, ad: 'yazi', r: 'turuncu', gir: 8, deger: [['@1:üç', '"3"'], ['@1:yanına', '"3 tane"'], ['@2:çok', '"çok"']]}, {t: 'kutu', x: 1180, y: 540, boy: 360, ad: 'n', r: 'yesil', gir: 12, deger: [['@1:sayı', '3'], ['@1:baştaki', '3'], ['@2:nan', 'NaN']]},
      {t: 'buyuk', x: 760, w: 400, y: 680, yazi: '→', punto: 170, an: 12},
    ]}},
    {ad: 'nan', gosteri: true, adim: 1, kod: BAS1, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      ['NaN’ın tuhaf bir huyu var. Aynaya bakar, bu ben değilim der. Kendisine bile eşit değildir.', 'Nan’ın tuhaf bir huyu var. Aynaya bakar, bu ben değilim der. Kendisine bile eşit değildir.'],
      'O yüzden eşittir ile sorarsan cevap hep hayır. Bunun kendi sorusu var, sayı değil mi diye soruyor.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 380, y: 60, boy: 340, ad: 'NaN', r: 'turuncu', gir: 4, deger: []}, {t: 'kutu', x: 1200, y: 60, boy: 340, ad: 'NaN', r: 'mor', gir: 12, deger: []},
      {t: 'kod', x: 800, w: 320, y: 210, satirlar: ['==='], punto: 110, r: 'pembe', an: '@0:aynaya'}, {t: 'buyuk', y: 640, yazi: 'Eşit mi? false', punto: 130, kod: true, r: 'pembe', an: '@0:kendisine', son: '@1-6'},
      {t: 'duzelt', x: 260, y: 610, w: 1400, baslik: 'Sayı değil mi diye sorarken', yanlis: 'if (n === NaN)     // hep hayır', dogru: 'if (isNaN(n))', an: '@1', duzelt: '@1:bunun', punto: 50},
    ]}},
    {ad: 'canli', gosteri: true, adim: 1, kod: YEDI, ortam: {can: 20}, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Yedi elma yazısıyla deneyelim. Bir fazlasını istedim, sonuna bir yapıştırdı.', null, 0.2],
      ['Çeviren emri yazıyorum. Şimdi sekiz oldu, baştaki sayıyı aldı!', null, 0.3],
      ['Yazıdan yediyi siliyorum. Bu sefer NaN geldi, bununla hiçbir iş yapılmaz.', 'Yazıdan yediyi siliyorum. Bu sefer nan geldi, bununla hiçbir iş yapılmaz.', 0.3],
    ], i: [
      ['@0:deneyelim', 'tikla', 'calistir'], ['@0:sonuna', 'fare', 'sohbet'], ['@1:çeviren', 'degistir', 7, 'n = yazi', 'n = parseInt(yazi, 10)'], ['@1:şimdi', 'tikla', 'calistir'], ['@1:sekiz', 'kutla', 'sohbet'],
      ['@2:yediyi', 'degistir', 5, '7 elma', 'elma'], ['@2:bu', 'tikla', 'calistir'], ['@2:nan', 'fare', 'sohbet'],
    ]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 1, kod: YANLIS, ortam: {can: 20}, duzen: 'kod', c: [['Küçük bir deneme. Bu kod, sayı değilse adeti bir yapmalıydı, ama ekrana NaN yazdı. Yanlış soran satıra dokun.', 'Küçük bir deneme. Bu kod, sayı değilse adeti bir yapmalıydı, ama ekrana nan yazdı. Yanlış soran satıra dokun.']],
      dokun: {dogru: ['7:if (n === NaN) n = 1;'], yakin: ['5:var n = parseInt("çok", 10);'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-cevir', baska: 'dokun-uzak'}}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Yazıyı sayıya çevir.',
      'Çıkan şey sayı değilse, kenarda bekleyen varsayılanı geri ver.',
    ], i: [['@0:yazıyı', 'fare', '3:yazi'], ['@0:yazıyı', 'isaret', '3:n = yazi'], ['@1:varsayılanı', 'fare', '1:varsayilan']]},
    {ad: 'sinir', bolum: 'Alt ve üst sınır', gosteri: true, adim: 2, kod: BAS2, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Sayı olması yetmez. Biri eksi beş elma isteyebilir, biri de yüz bin tane.',
      'Lunapark kapısındaki boy çubuğunu düşün. Üstünde iki çizgi var, arada kalan biniyor.',
      'Bizim çizgilerimiz bir ve altmış dört. Çizginin tam üstünde olan da geçer.',
      'Sıfır ile altmış beş ise dışarıda kalır.',
    ], perde: {gorsel: [
      ...[['-5', 'pembe', '@0:eksi'], ['0', 'pembe', '@3'], ['1', 'yesil', '@2:bir'], ['64', 'yesil', '@2:altmış'], ['65', 'pembe', '@3:altmış'], ['100000', 'pembe', '@0:yüz']].map(([d, r, an], i) => ({t: 'kutu', x: 90 + i * 300, y: 330, boy: 240, ad: r === 'pembe' ? 'dur' : 'geç', r, gir: 4 + i, deger: [[an, d]]})),
      {t: 'buyuk', y: 110, yazi: 'En kötü ne yazabilir?', punto: 110, r: 'sari', an: 4, son: '@1:üstünde-6'}, {t: 'etiket', x: 660, y: 310, yazi: 'alt çizgi', r: 'mavi', an: '@1:iki', yer: 'ust', uzak: 70, punto: 60}, {t: 'etiket', x: 1260, y: 310, yazi: 'üst çizgi', r: 'mavi', an: '@1:iki+8', yer: 'ust', uzak: 70, punto: 60},
      {t: 'buyuk', y: 760, yazi: '1 ile 64 arası, ikisi de içeride', punto: 96, r: 'yesil', an: '@2:çizginin'},
    ]}},
    {ad: 'canli2', gosteri: true, adim: 2, kod: PARK, ortam: {can: 20}, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Lunapark kapısını yazalım. Fonksiyon boş veriyor, yani sorun yok diyor. İkisi de biniyor.', null, 0.2],
      ['Bir çizgi çekiyorum. Boy yüz yirmiden azsa, uyarı yazısını geri ver.', null, 0.3],
      ['Çalıştırıyorum. Kısa olan uyarıldı, uzun olan bindi!', null, 0.2],
    ], i: [
      ['@0:yazalım', 'tikla', 'calistir'], ['@0:boş', 'fare', '3:return null'], ['@0:ikisi', 'fare', 'sohbet'], ['@1:çizgi', 'ekle', 2, '    if (boy < 120) return "biraz daha büyü";\n'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:kısa', 'fare', 'sohbet'], ['@2:uzun', 'kutla', 'sohbet'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Bu sefer iki çizgi var. Birden az olan ve altmış dörtten çok olan geri dönsün.',
      'İkisi için de kendi uyarını yaz. Aradakiler geçsin.',
    ], i: [['@0:iki', 'fare', '3:return null'], ['@0:iki', 'isaret', '3:return null;'], ['@1:aradakiler', 'fare', '9:[5, 0, 65]']]},
    {ad: 'kotu', bolum: 'Üç bekçi', gosteri: true, adim: 3, kod: BAS3, ortam: S3, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['İşte eşya veren komut. Üç elma istiyorum, geldi. Düzgün yazana güzel çalışıyor.', null, 0.2],
      ['Şimdi ejderha istiyorum. Verildi diyor, ama elimde ejderha yok!', null, 0.3],
      ['Eksi beş elma istiyorum, ona da peki diyor. Çünkü arada hiçbir kontrol yok.', null, 0.3],
    ], i: [
      ['@0:üç', 'sohbetyaz', '!ver elma 3'], ['@0:geldi', 'fare', 'hotbar'], ['@1:ejderha', 'sohbetyaz', '!ver ejderha 1'], ['@1:verildi', 'fare', 'sohbet'], ['@2:eksi', 'sohbetyaz', '!ver elma -5'], ['@2:peki', 'fare', 'sohbet'], ['@2:arada', 'odak', [21, 22, 23, 24]], ['@2:arada', 'fare', '24:giveItem'],
    ]},
    {ad: 'kapilar', gosteri: true, adim: 3, kod: BAS3, ortam: S3, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Uçağa binmeden önce kontrollerden geçersin. Komutta da öyle, sırası hep aynı.',
      'Bilgi eksik mi? Eşya tabloda var mı? Adet doğru mu?',
      'Takılana doğrusunu söyler ve bitirirsin. Hepsinden geçen eşyasını alır.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 130, y: 110, w: 800, baslik: '!ver', gir: 4, isler: [['Bilgi eksik mi?', '@0:kontrollerden'], ['Eşya var mı?', '@0:kontrollerden+6'], ['Adet doğru mu?', '@0:kontrollerden+12'], ['Eşyayı ver', '@0:kontrollerden+18']], okuma: [[1, '@1:bilgi'], [2, '@1:eşya'], [3, '@1:adet'], [4, '@2:hepsinden']]},
      {t: 'oyun', x: 1030, y: 100, w: 760, h: 600, ad: 'Oyun', bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3, goster: 4, sohbet: [['@1:bilgi+10', '§eKullanım: !ver <eşya> <adet>'], ['@1:eşya+10', '§cBöyle bir eşya yok: ejderha'], ['@1:adet+10', '§cEn çok 64 isteyebilirsin.'], ['@2:eşyasını', '§a3 tane elma verildi.']], esyalar: [[0, 'apple', '@2:eşyasını', 3]]},
      {t: 'buyuk', y: 820, yazi: 'Takıldı mı: söyle ve bitir', punto: 100, r: 'pembe', an: '@2'},
    ]}},
    {ad: 'kisa', gosteri: true, adim: 3, kod: BAS3, ortam: S3, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Adet yazılmadıysa bir sayalım. Kaç kelime geldiğini dizinin uzunluğu söyler.',
      'Bunu tek satırda sorabilirsin. Soru işareti öyleyse demek, iki nokta da değilse.',
      'Yani, ikiden çok kelime varsa çevir, yoksa bir say.',
    ], perde: {gorsel: [
      ...[['parca[0]', '"!ver"', 'sari'], ['parca[1]', '"elma"', 'yesil'], ['parca[2]', '"3"', 'mavi']].map(([ad, d, r], i) => ({t: 'kutu', x: 250 + i * 560, y: 50, boy: 300, ad, r, gir: 4 + i * 2, deger: [[8 + i * 4, d]], ...(i === 2 && {kay: [['@0:yazılmadıysa', 0, -1500], ['@2:ikiden', 0, 0], ['@2:yoksa', 0, -1500]]})})),
      {t: 'parcali', x: 60, y: 640, w: 1800, punto: 60, goster: '@0:kaç', gir: '@0:kaç', parcalar: [['parca.length > 2', 'üç kelime var mı?', '@0:uzunluğu', 'mavi'], [' ? ', 'öyleyse', '@1:öyleyse', 'pembe', 'ust'], ['parseInt(parca[2], 10)', 'çevir', '@2:çevir', 'yesil'], [' : ', 'değilse', '@1:değilse', 'pembe', 'ust'], ['1', 'bir say', '@2:yoksa', 'sari']]},
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Üç bekçiyi sırayla yaz. Eksik bilgi, olmayan eşya, yanlış adet.',
      'Adet yazılmadıysa bir say. Üçüncü bekçi için yukarıdaki fonksiyon hazır, ona sor.',
    ], i: [['@0:üç', 'fare', 'gorev'], ['@0:eksik', 'fare', '21:var id'], ['@0:eksik', 'isaret', '21:var id'], ['@1:bir', 'fare', '22:parseInt'], ['@1:fonksiyon', 'fare', '3:adetHatasi']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: COZ3, ortam: S3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Gelen yazıyı sayıya çevir, sonra sayı değil mi diye sor.',
      'Her sayının bir alt, bir üst sınırı olsun.',
      'Bekçileri sırayla koy, takılana doğrusunu göster.',
      'Bir de uyarı. Bu komutu herkes yazabilir, o yüzden onu şimdilik açık bir sunucuya koyma.',
    ], perde: {gorsel: OZET([['parseInt(yazi, 10), sonra isNaN(n)', '@0:gelen'], ['Her sayıya alt ve üst sınır', '@1'], ['Bekçiler: bilgi, eşya, adet', '@2'], ['Açık sunucuda herkes yazabilir', '@3']], 70)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['En kötü ne yazabilir diye soran, sağlam script yazar. Eline sağlık! Sıradaki derste oyuncunun çantasını gezip eşyalarını sayacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni'},
      durum: [
        {kod: 'var n = yazi;\\s*return n;', ad: 's1-ayni'}, {kod: '={2,3}\\s*NaN|NaN\\s*={2,3}', ad: 's1-nan', yer: '~NaN'}, {kod: '!\\s*isNaN\\s*\\([^)]*\\)\\s*\\)\\s*\\{?\\s*return\\s+varsayilan', ad: 's1-ters', yer: '~isNaN'}, {kod: 'isNaN\\s*\\(\\s*yazi', ad: 's1-yazi', yer: '~isNaN'}, {kod: 'isNaN\\s*\\([^)]*\\)\\s*\\)\\s*\\{?\\s*varsayilan', ad: 's1-return', yer: '~isNaN'},
        {kod: 'return\\s+yazi', ad: 's1-yazidon', yer: '~return yazi'}, {kod: 'return\\s+1\\b', ad: 's1-elle', yer: '~return 1'}, {neden: 'geçerli bir sayı ama', ad: 's1-sifir', yer: '~varsayilan;'}, {kod: '\\bNumber\\s*\\(|=\\s*\\+\\s*yazi', ad: 's1-number', yer: '~n ='}, {kod: 'parseInt', yok: 'isNaN|\\?|\\|\\||\\bif\\b', ad: 's1-denetim', yer: '~parseInt', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', baska: false, tani: {degismedi: 's2-ayni'},
      durum: [
        {hata: null, kod: 'n\\s*[<>][^\\n]*\\)\\s*\\{?\\s*[pc]\\s*\\.', ad: 's2-send', yer: '~send("'}, {kod: '\\{\\s*return\\s+null;?\\s*\\n[\\s\\S]*if\\s*\\(\\s*n', ad: 's2-sonda', yer: '~return null'}, {kod: 'n\\s*<\\s*=?\\s*\\d+\\s*&&\\s*n\\s*>', ad: 's2-ve', yer: '~&&'}, {kod: 'n\\s*[<>]=?\\s*\\d+\\s*\\)\\s*\\{?\\s*["\']', ad: 's2-return', yer: '~if (n'}, {kod: 'return\\s+(true|false)', ad: 's2-evet', yer: '~if (n'},
        {neden: 'geçerli bir adet', kod: 'n\\s*>\\s*=?\\s*1\\b|n\\s*<\\s*=?\\s*64', ad: 's2-ters', yer: '~if (n'}, {neden: '(^|\\n)1 geçerli', ad: 's2-bir', yer: '~if (n'}, {neden: '(^|\\n)64 geçerli', ad: 's2-altmis', yer: '~64'}, {neden: '(^|\\n)0 için', kod: 'n\\s*<\\s*0', ad: 's2-sifir', yer: '~< 0'}, {neden: '(^|\\n)65 için', ad: 's2-ust', iyi: true}, {neden: '(^|\\n)0 için', kod: 'if\\s*\\(\\s*n', ad: 's2-alt', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2', 's3-ipucu3'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni'},
      durum: [
        {yok: 'parca\\s*\\.\\s*length|!\\s*id\\b|!\\s*parca|adetHatasi\\s*\\(\\s*adet|Kullan', ad: 's3-ayni'}, {hata: null, kod: 'giveItem[\\s\\S]*if\\s*\\(\\s*(!\\s*id|hata|adetHatasi)', ad: 's3-gec', yer: '~p.giveItem'}, {hata: null, kod: '!\\s*id\\b[\\s\\S]*length\\s*(<|={2,3})', ad: 's3-sira', yer: '~parca.length'}, {hata: null, kod: '(Kullanım|yok)[^\\n]*\\);\\s*\\}|send\\(\\s*hata\\s*\\);\\s*\\}', ad: 's3-return', yer: '~send(', yazi: 'Mesajdan sonra return; yaz.'},
        {hata: null, yok: 'length\\s*(<|<=|={2,3})\\s*[123]|!\\s*parca|parca\\s*\\[\\s*1\\s*\\]\\s*={2,3}', ad: 's3-eksik', yer: '~var id', iyi: true}, {hata: null, yok: '!\\s*id\\b|\\bid\\s*={2,3}', ad: 's3-esya', yer: '~p.giveItem', iyi: true}, {hata: null, yok: 'adetHatasi\\s*\\(\\s*(adet|parse)', ad: 's3-adet', yer: '~p.giveItem', iyi: true}, {hata: null, yok: 'if\\s*\\(\\s*(hata|adetHatasi)', ad: 's3-bos', yer: '~adetHatasi(adet'},
        {kod: 'length\\s*(<\\s*3|<=\\s*2|={2,3}\\s*2)', neden: '!ver ekmek', ad: 's3-uc', yer: '~parca.length'}, {kod: '\\)\\s*\\|\\|\\s*1', ad: 's3-veya', yer: '~|| 1'}, {neden: '!ver ekmek', ad: 's3-bir', yer: '~adet =', iyi: true}, {neden: 'Yalnız !ver', ad: 's3-metin', yer: '~parca.length'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Eşittir ile sorunca cevap hep hayır çıkıyor, adet hiç bir olmuyor.'], i: [['@0:eşittir', 'fare', '7:=== NaN']]},
    'dokun-cevir': {c: ['Çevirme doğru, çok gerçekten bir sayı değil. Soruyu soran satıra bak.'], i: [['@0:soruyu', 'odak', [6, 7, 8]]]},
    'dokun-uzak': {c: ['Orası değil. Eğer diye başlayan satırı ara.'], i: [['@0:eğer', 'odak', [5, 6, 7, 8]]]},
    's1-dogru': {c: ['Üç artı bir artık dört! Çok yazana da varsayılan gidiyor, script hiç takılmıyor.'], i: [['@0', 'kutla', 'sohbet']]},
    's1-ayni': {c: ['Hâlâ otuz bir diyor, çünkü gelen değer yazı. Onu çeviren emrin içine koy.'], i: [['@0:hâlâ', 'fare', 'sohbet'], ['@0:onu', 'fare', '3:yazi'], ['@0:onu', 'isaret', '3:n = yazi']]},
    's1-nan': {c: [['NaN eşittir ile yakalanmaz, kendisine bile eşit değil. Onun kendi sorusunu kullan.', 'Nan eşittir ile yakalanmaz, kendisine bile eşit değil. Onun kendi sorusunu kullan.']], i: [['@0', 'isaret', '$yer']]},
    's1-ters': {c: ['Tam ters çalışıyor, sayı olana varsayılan gidiyor. Baştaki ünlemi sil.'], i: [['@0', 'isaret', '$yer']]},
    's1-yazi': {c: ['Gelen yazıyı değil, çevrilmiş olanı sormalısın. Boş yazı bu soruyu kandırıyor.'], i: [['@0', 'isaret', '$yer']]},
    's1-return': {c: [['Doğru soruyu sordun, ama varsayılanı geri vermiyorsun. Başına return yaz.', 'Doğru soruyu sordun, ama varsayılanı geri vermiyorsun. Başına riturn yaz.']], i: [['@0', 'isaret', '$yer']]},
    's1-yazidon': {c: ['Çevirdin, ama geriye yine gelen yazıyı veriyorsun. Çevrilmiş kutuyu geri ver.'], i: [['@0', 'isaret', '$yer']]},
    's1-elle': {c: ['Bu örnekte bir doğru, ama başka yerde varsayılan yedi olabilir. Sayı yerine kutunun adını yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:kutunun', 'fare', '1:varsayilan']]},
    's1-sifir': {c: ['Çok yakın! Ama sıfır da geçerli bir sayı, bu kestirme onu yok sayıyor. Sayı değil mi diye sor.'], i: [['@0', 'isaret', '$yer']]},
    's1-number': {c: ['Bu çevirme boş yazıyı sıfır yapıyor. Tam sayı okuyan emri kullan, yanına da on yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-denetim': {c: [['Dört oldu, çevirme tamam! Ama çok yazısı NaN olarak geçiyor. Altına, sayı değilse varsayılanı ver.', 'Dört oldu, çevirme tamam! Ama çok yazısı nan olarak geçiyor. Altına, sayı değilse varsayılanı ver.']], i: [['@0:dört', 'fare', 'sohbet'], ['@0:altına', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Çeviren emrin parantezine iki şey girer. Gelen yazı ve on.'], i: [['@0:gelen', 'fare', '3:yazi'], ['@0:gelen', 'isaret', '3:n = yazi']]},
    's1-ipucu2': {c: ['Altına bir satır daha. Eğer çıkan şey sayı değilse, varsayılanı geri ver.'], i: [['@0:altına', 'fare', '5:return n'], ['@0:varsayılanı', 'fare', '1:varsayilan']]},
    's1-goster': {gosteri: true, kod: BAS1, c: [
      ['Gelen yazıyı çeviriyorum.', null, 0.2], ['Sayı değilse varsayılanı geri ver.', null, 0.2], ['Çalıştırıyorum. Dört oldu, öteki de bir.', null, 0.2],
    ], i: [['@0:yazıyı', 'degistir', 3, 'n = yazi', 'n = parseInt(yazi, 10)'], ['@1:sayı', 'ekle', 3, '\n    if (isNaN(n)) return varsayilan;'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:dört', 'fare', 'sohbet']]},
    's2-dogru': {c: ['Beş geçti, sıfır ve altmış beş geri döndü. Kapıda artık iki çizgi var!'], i: [['@0', 'kutla', 'sohbet']]},
    's2-ayni': {c: ['Şimdilik hepsine uygun diyor. Boş veren satırın üstüne ilk kontrolü yaz.'], i: [['@0:hepsine', 'fare', 'sohbet'], ['@0:boş', 'fare', '3:return null'], ['@0:boş', 'isaret', '3:return null;']]},
    's2-send': {c: ['Bu fonksiyon mesaj göndermez, yazıyı geri verir. Gönderme işini aşağısı yapıyor.'], i: [['@0', 'isaret', '$yer']]},
    's2-sonda': {c: ['Boş veren satır en üstte kalmış, altındakiler hiç çalışmıyor. Onu en sona al.'], i: [['@0', 'isaret', '$yer']]},
    's2-ve': {c: ['Bir sayı aynı anda hem birden küçük hem altmış dörtten büyük olamaz. İki ayrı kontrol yaz.'], i: [['@0', 'isaret', '$yer']]},
    's2-return': {c: [['Uyarı yazısı orada duruyor, ama geri verilmiyor. Başına return yaz.', 'Uyarı yazısı orada duruyor, ama geri verilmiyor. Başına riturn yaz.']], i: [['@0', 'isaret', '$yer']]},
    's2-evet': {c: ['Evet ya da hayır değil, bir uyarı yazısı bekliyoruz. Oyuncu onu okuyacak.'], i: [['@0', 'isaret', '$yer']]},
    's2-ters': {c: ['Geçmesi gerekenler takılıyor, işaret ters olmuş. Küçük olanı bire, büyük olanı altmış dörde göre sor.'], i: [['@0', 'isaret', '$yer']]},
    's2-bir': {c: ['Bir de geçerli sayılıyor, ama takıldı. Yalnız birden küçük olanlar dönsün.'], i: [['@0', 'isaret', '$yer']]},
    's2-altmis': {c: ['Altmış dört de içeride olmalı. Yalnız ondan büyük olanlar dönsün.'], i: [['@0', 'isaret', '$yer']]},
    's2-sifir': {c: ['Eksiler döndü, ama sıfır hâlâ geçiyor. Çizgiyi bire çek.'], i: [['@0', 'isaret', '$yer']]},
    's2-ust': {c: ['Alt çizgi tamam! Şimdi altmış dörtten büyükler için de bir satır yaz.'], i: [['@0:altmış', 'fare', 'sohbet']]},
    's2-alt': {c: ['Üst çizgi tamam! Şimdi birden küçükler için de bir satır yaz.'], i: [['@0:birden', 'fare', 'sohbet']]},
    's2-ipucu': {c: ['İki ayrı kontrol lazım. Her biri, uygun değilse bir uyarı yazısını geri verir.'], i: [['@0:iki', 'fare', '3:return null'], ['@0:iki', 'isaret', '3:return null;']]},
    's2-ipucu2': {c: ['İlki, sayı birden küçük mü? İkincisi, altmış dörtten büyük mü? Hiçbirine takılmayan en alttaki satıra ulaşır.'], i: [['@0:alttaki', 'fare', '3:return null']]},
    's2-goster': {gosteri: true, kod: BAS2, c: [
      ['Birden küçükse, en az bir diyorum.', null, 0.2], ['Altmış dörtten büyükse, en çok altmış dört.', null, 0.2], ['Çalıştırıyorum. Beş uygun, ötekiler döndü.', null, 0.2],
    ], i: [['@0:birden', 'ekle', 2, '    ' + AZ], ['@1:altmış', 'ekle', 3, '    ' + COK + '\n'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:beş', 'fare', 'sohbet']]},
    's3-dogru': {c: ['Üç bekçi de görevde! Ne yazarlarsa yazsınlar, komutun ayakta kalıyor.'], i: [['@0', 'kutla', 'hotbar']]},
    's3-ayni': {c: ['Düzgün yazana çalışıyor, ama hiç bekçi yok. İlkini en başa koy, yalnız komutu yazana kullanımı göstersin.'], i: [['@0:ilkini', 'fare', '21:var id'], ['@0:ilkini', 'isaret', '21:var id']]},
    's3-gec': {c: ['Eşya, kontrolden önce veriliyor. Bekçileri verme satırının üstüne taşı.'], i: [['@0', 'isaret', '$yer']]},
    's3-sira': {c: ['Bekçilerin sırası karışmış, eksik yazan da eşya yok mesajını görüyor. Kullanım bekçisini en başa al.'], i: [['@0', 'isaret', '$yer']]},
    's3-return': {c: [['Bir bekçi mesajı yazıyor, ama yolu kapatmıyor. Mesajın altına return ekle.', 'Bir bekçi mesajı yazıyor, ama yolu kapatmıyor. Mesajın altına riturn ekle.']], i: [['@0', 'isaret', '$yer']]},
    's3-eksik': {c: ['İlk bekçi eksik. Yalnız komutu yazan, kullanımı görmeli. Dizide iki kelimeden az varsa söyle ve bitir.'], i: [['@0:ilk', 'isaret', '$yer']]},
    's3-esya': {c: ['Kullanım bekçisi tamam! Sırada olmayan eşya var. Kimlik kutusu boşsa söyle ve bitir.'], i: [['@0:sırada', 'isaret', '$yer']]},
    's3-adet': {c: ['İki bekçi yerinde! Son olarak adeti fonksiyona sor, bir uyarı verirse yaz ve bitir.'], i: [['@0:fonksiyona', 'fare', '3:adetHatasi'], ['@0:son', 'isaret', '$yer']]},
    's3-bos': {c: ['Fonksiyona sordun, ama cevabına bakmıyorsun. Uyarı geldiyse yaz ve bitir.'], i: [['@0', 'isaret', '$yer']]},
    's3-uc': {c: ['Adet yazmayan da kullanım mesajına takılıyor. İki kelime yeter, sınırı ikiye çek.'], i: [['@0', 'isaret', '$yer']]},
    's3-veya': {c: ['Böyle, çok yazan da bir tane alıyor. Yalnız hiç yazılmadıysa bir say, kelime sayısına bak.'], i: [['@0', 'isaret', '$yer']]},
    's3-bir': {c: ['Bekçiler tamam! Geriye adet yazmayan kaldı. İkiden çok kelime varsa çevir, yoksa bir say.'], i: [['@0:adet', 'isaret', '$yer']]},
    's3-metin': {c: ['İlk bekçi çalışıyor, yalnız mesajı farklı. İçinde kullanım kelimesi geçsin.'], i: [['@0', 'isaret', '$yer'], ['@0:içinde', 'fare', 'gorev']]},
    's3-ipucu': {c: ['Kaç kelime yazıldığını dizinin uzunluğu söyler. Yalnız komut yazıldıysa uzunluk birdir.'], i: [['@0:dizinin', 'fare', '15:parca'], ['@0:yalnız', 'isaret', '21:var id']]},
    's3-ipucu2': {c: ['Adet satırında sor. İkiden çok kelime varsa çevir, yoksa bir. Soru işareti ve iki nokta kullan.'], i: [['@0:adet', 'fare', '22:parseInt'], ['@0:adet', 'isaret', '22:' + HAM]]},
    's3-ipucu3': {c: ['Üçüncü bekçi, fonksiyonun cevabını bir kutuya koyar. Kutu doluysa onu yazar ve bitirir.'], i: [['@0:fonksiyonun', 'fare', '3:adetHatasi'], ['@0:kutu', 'isaret', '24:p.giveItem']]},
    's3-goster': {gosteri: true, kod: BAS3, ortam: S3, c: [
      ['İki kelimeden az geldiyse kullanımı göster ve bitir.', null, 0.2], ['Adet yazılmadıysa bir olsun.', null, 0.2], ['Eşya tabloda yoksa söyle ve bitir.', null, 0.2], ['Son bekçi fonksiyona soruyor, uyarı varsa onu yazıyor.', null, 0.2], ['Çok tane istiyorum, uyardı. Üç istiyorum, geldi!', null, 0.2],
    ], i: [
      ['@0:iki', 'ekle', 20, ic(B1).join('\n') + '\n'], ['@1:adet', 'degistir', 28, HAM, BIR], ['@2:eşya', 'ekle', 28, '\n' + ic(B2).join('\n')], ['@3:son', 'ekle', 34, '\n' + ic(B3).join('\n')], ['@4:çok', 'sohbetyaz', '!ver elma çok'], ['@4:üç', 'sohbetyaz', '!ver elma 3'], ['@4:geldi', 'fare', 'hotbar'],
    ]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', BAS1], ['s1-nan', N1('if (n === NaN) return varsayilan;')], ['s1-ters', N1('if (!isNaN(n)) return varsayilan;')], ['s1-yazi', N1('if (isNaN(yazi)) return varsayilan;')], ['s1-return', N1('if (isNaN(n)) varsayilan;')], ['s1-yazidon', N1('if (isNaN(n)) return varsayilan;', CEV, 'return yazi;')], ['s1-elle', N1('if (isNaN(n)) return 1;')],
      ['s1-sifir', K1('return parseInt(yazi, 10) || varsayilan;')], ['s1-number', N1('if (isNaN(n)) return varsayilan;', 'var n = Number(yazi);')], ['s1-denetim', K1(CEV, '', 'return n;')], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', COZ1],
    ],
    2: [
      ['s2-ayni', BAS2], ['s2-send', K2('if (n < 1) p.send("En az 1");', '', NULL)], ['s2-sonda', K2(NULL, '', AZ, COK)], ['s2-ve', K2('if (n < 1 && n > 64) return "§cOlmaz.";', '', NULL)], ['s2-return', K2('if (n < 1) "En az 1";', '', NULL)], ['s2-evet', K2('if (n < 1) return false;', 'if (n > 64) return false;', '', NULL)], ['s2-ters', K2('if (n > 1) return "En az 1";', 'if (n < 64) return "En çok 64";', '', NULL)],
      ['s2-bir', K2('if (n <= 1) return "En az 1";', COK, '', NULL)], ['s2-altmis', K2(AZ, 'if (n >= 64) return "En çok 64";', '', NULL)], ['s2-sifir', K2('if (n < 0) return "En az 1";', COK, '', NULL)], ['s2-ust', K2(AZ, '', NULL)], ['s2-alt', K2(COK, '', NULL)], ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', COZ2],
    ],
    3: [
      ['s3-ayni', BAS3], ['s3-gec', K3([B1], BIR, [], [...VER, '', ...B2, '', ...B3])], ['s3-sira', K3([], BIR, [B2, B1, B3])], ['s3-return', K3([B1], BIR, [B2, [B3[0], '', ...BLOK('hata', 'p.send(hata);')]])], ['s3-eksik', K3([], BIR, [B2, B3])], ['s3-esya', K3([B1], BIR, [])], ['s3-adet', K3([B1], BIR, [B2])], ['s3-bos', K3([B1], BIR, [B2, ['var hata = adetHatasi(adet);']])],
      ['s3-uc', K3([BLOK('parca.length < 3', KUL, 'return;')], BIR, [B2, B3])], ['s3-veya', K3([B1], HAM + ' || 1', [B2, B3])], ['s3-bir', K3([B1], HAM, [B2, B3])], ['s3-metin', K3([BLOK('parca.length < 2', 'p.send("§eEksik yazdın.");', 'return;')], BIR, [B2, B3])], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-ipucu3', [['ipucu']]], ['s3-dogru', COZ3],
    ],
  },
});
