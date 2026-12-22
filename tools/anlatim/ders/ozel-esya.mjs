// 26. ders: adı, açıklaması ve gizli etiketi olan bir anahtar, sahtesini tanıyan kod. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
const F = (bas, ...ic) => [`function ${bas}`, '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'];
const YAP = 'mappet.createItem("minecraft:tripwire_hook", 1)';
// 1. adım
const K1 = (...ic) => [...F('anahtarYap()', `var e = ${YAP};`, '', ...ic, '', 'return e;'), '', ...F('main(c)', 'c.getSubject().giveItem(anahtarYap());')];
const AD0 = 'e.setDisplayName("Zindan Anahtarı");', AD = 'e.setDisplayName("§6Zindan Anahtarı");', A1 = 'e.addLore("§7Paslı ve ağır.");', A2 = 'e.addLore("§8Bir kapıyı açar.");';
const B1 = K1(A1, AD0), C1 = K1(AD, A1, A2);
// 2. adım
const K2 = (...ic) => [...F('anahtarYap()', `var e = ${YAP},`, '    nbt = e.getData();', '', ...ic, '', 'return e;'), '', ...F('main(c)', 'var p = c.getSubject(),', '    e = anahtarYap();', '', 'p.giveItem(e);', 'p.send("Etiket: " + e.getData().getString("anahtar"));')];
const YAZ = 'nbt.setString("anahtar", "zindan");', KOY = 'e.setData(nbt);', B2 = K2(YAZ, AD), C2 = K2(YAZ, KOY, AD);
// 3. adım
const K3 = (...ic) => [...F('gercekMi(yigin)', ...ic), '', ...F('main(c)', 'var p = c.getSubject();', '', 'if (!gercekMi(p.getMainItem()))', '{', '    p.send("§cBu anahtar sahte.");', '    return;', '}', '', 'p.send("§aKapı açıldı.");')];
const ADSOR = 'yigin.getDisplayName() === "§6Zindan Anahtarı"', SOR = 'yigin.getData().getString("anahtar") === "zindan"', BEK = 'if (yigin.isEmpty() || !yigin.hasData()) return false;';
const B3 = K3(`return ${ADSOR};`), C3 = K3(BEK, '', `return ${SOR};`), R3 = (x) => K3(`return ${x};`);
// Gösterilerin kodları
const EKMEK = F('main(c)', 'var p = c.getSubject(),', '    e = mappet.createItem("minecraft:bread", 1);', '', 'e.addLore("§7Hâlâ sıcacık.");', '', 'p.giveItem(e);', 'p.send("Açıklama: " + e.getLoreList().size() + " satır");');
const KILIC = (...ek) => F('main(c)', 'var p = c.getSubject(),', '    e = mappet.createItem("minecraft:diamond_sword", 1),', '    nbt = e.getData();', '', 'nbt.setString("sahip", "Ayşe");', ...ek, '', 'p.giveItem(e);', 'p.send("Sahibi: " + e.getData().getString("sahip"));');
const DAVET = (sart) => F('main(c)', 'var p = c.getSubject(),', '    e = p.getMainItem();', '', `if (${sart})`, '{', '    p.send("§aİçeri buyur.");', '    return;', '}', '', 'p.send("§cBu davetiye sahte.");');
const DAD = 'e.getDisplayName() === "§eDavetiye"', DET = 'e.getData().getString("davet") === "evet"';
const ADI = '§6Zindan Anahtarı', SAHTE = {id: 'tripwire_hook', ad: ADI}, GERCEK = {...SAHTE, etiket: {anahtar: 'zindan'}}, EL = (elde) => ({tetik: 'sagtik', elde}), KAGIT = {id: 'paper', ad: '§eDavetiye'};
// Tahta parçaları
const KAPI = (o) => ({t: 'oyun', x: 160, y: 90, w: 1600, h: 760, yer: 'kale', olcek: 1.5, bak: [[0, 0.5, 3.2, 0, 4]], secili: 0, ...o}), AC = (an) => [[an, [-1, 0, 1].flatMap((x) => [64, 65, 66].map((y) => ['air', x, y, 9]))]];
const CUBUK = (o) => ({t: 'oyun', x: 160, y: 60, w: 1600, h: 470, olcek: 2.3, karart: 0.45, elde: [[0, null]], secili: 4, bak: [[0, 0.3, 3, -8, 2]], ...o});
const SAG = [['tikla', 'tetik'], ['olay', {tur: 'sagtik'}]], sag = (an) => SAG.map((x) => [an, ...x]);

export default ders({
  slug: 'ozel-esya', no: 26, seviye: 'orta', baslik: 'Kendi özel eşyan',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: C3, ortam: EL(GERCEK), duzen: 'oyun', on: 0.9, art: 0.7, c: [
      'Bugün, dünyada yalnız senin yapabildiğin bir anahtar üreteceğiz. Elimde duruyor.',
      ['Sağ tıklıyorum. Kapı açıldı!', null, 0.2],
    ], i: [['@0:dünyada', 'kamera', {x: 0.5, z: 2.2, yon: -10, egim: 4}, 2], ['@0:elimde', 'duzen', 'esit'], ['@0:elimde', 'fare', 'hotbar'], ...sag('@1:sağ'), ['@1:kapı', 'kutla', 'sohbet']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 3, kod: C3, ortam: EL(SAHTE), duzen: 'esit', art: 0.9, c: [
      ['Şimdi elimde bir taklidi var. Adı aynı, rengi aynı. Ama kod sahtesini hemen yakaladı! Bunu yazmayı öğreneceksin.', null, 0.2],
    ], i: [['@0:taklidi', 'fare', 'hotbar'], ...sag('@0:rengi'), ['@0:yakaladı', 'fare', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Zindanın kapısını tek bir anahtar açsın istiyorsun. Sıradan bir eşya olmaz, onu herkes bulabilir.',
      'Eşyaya bir ad ve açıklama yazacağız. İçine gizli bir etiket koyacağız. En sonda da sahtesini yakalayacağız.',
    ], perde: {gorsel: GIRIS(26, 'Orta', 'Kendi özel eşyan', [['Ad ve açıklama', '@1:eşyaya'], ['Gizli etiket', '@1:içine'], ['Sahtesini yakalamak', '@1:sahtesini']])}},
    {ad: 'ad', bolum: 'Ad ve açıklama', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Bir eşyanın üstüne gelince iki şey okursun. Üstte adı, altında açıklaması.',
      'Her eşyanın içinde görünmez bir bilgi sayfası olabilir. Yeni üretilen eşyada o sayfa daha açılmamıştır.',
      'Ad yazmak sayfayı açar. Açıklama ise yalnız açık sayfaya yazılır. Sayfa kapalıysa hiçbir şey olmaz, hata da çıkmaz.',
    ], perde: {gorsel: [
      CUBUK({ad: 'Eşya çubuğu', esyalar: [[4, 'tripwire_hook', 8]], gizle: '@1-4'}),
      {t: 'buyuk', x: 460, w: 1000, y: 580, yazi: 'Zindan Anahtarı', punto: 92, an: '@0:üstte', son: '@1-6', r: 'sari'}, {t: 'buyuk', x: 460, w: 1000, y: 720, yazi: 'Paslı ve ağır.', punto: 66, an: '@0:altında', son: '@1-6', r: 'mavi'},
      {t: 'kagit', x: 130, y: 170, w: 760, baslik: 'Bilgi sayfası', gir: '@1', isler: [['Ad: Zindan Anahtarı', '@2:ad'], ['Açıklama: Paslı ve ağır', '@2:açıklama']], okuma: [[1, '@2:ad'], [2, '@2:açıklama']]},
      {t: 'kod', x: 960, y: 210, w: 830, punto: 50, an: '@2:ad', r: 'yesil', satirlar: ['e.setDisplayName("...");']}, {t: 'kod', x: 960, y: 370, w: 830, punto: 50, an: '@2:açıklama', r: 'mavi', satirlar: ['e.addLore("...");']},
      {t: 'buyuk', x: 960, w: 830, y: 250, yazi: 'Yeni eşyada kapalı', punto: 84, an: '@1:yeni', son: '@2-6', r: 'pembe'},
      {t: 'buyuk', y: 740, yazi: 'Ad üstte, açıklama altta', punto: 96, an: '@2:hiçbir', r: 'pembe'},
    ]}},
    {ad: 'ad-yap', gosteri: true, adim: 1, kod: EKMEK, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Bir ekmekle deneyelim. Açıklama yazan satır burada, çalıştırıyorum. Sıfır satır! Sayfa kapalıydı.', null, 0.1],
      ['Üstüne, adını veren satırı ekliyorum.', null, 0.2],
      ['İşte, açıklama yerine oturdu. Adı da altın sarısı.', null, 0.2],
    ], i: [
      ['@0:açıklama', 'fare', '6:addLore'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:sıfır', 'fare', 'sohbet'], ['@1:adını', 'ekle', 5, '    e.setDisplayName("§6Ninenin Ekmeği");'],
      ['@2', 'tikla', 'calistir'], ['@2:açıklama', 'fare', 'sohbet'], ['@2:adı', 'fare', '6:§6'],
    ]},
    {ad: 'sira1', bolum: 'Anahtarını süsle', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu anahtarın adı renksiz, açıklaması da hiç görünmüyor.',
      'Adı altın renkli yap ve altına iki satır açıklama koy.',
    ], i: [['@0:adı', 'fare', '6:Zindan'], ['@0:açıklaması', 'fare', '5:addLore'], ['@1:adı', 'isaret', '6:' + AD0], ['@1:açıklama', 'isaret', '5:' + A1]]},
    {ad: 'etiket', bolum: 'Gizli etiket', gosteri: true, adim: 2, kod: B2, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Montunun iç cebine adını yazdığını düşün. Dışarıdan bakan göremez, ama sen açıp bakınca senin olduğunu bilirsin.',
      ['Eşyanın bilgi sayfasına da böyle gizli bir satır yazabiliriz. Oyunda bu sayfanın adı NBT.', 'Eşyanın bilgi sayfasına da böyle gizli bir satır yazabiliriz. Oyunda bu sayfanın adı en bi ti.'],
      'Oyuncu adı ve açıklamayı görür. Gizli satırı ise yalnız kodun görür.',
    ], perde: {gorsel: [
      KAPI({x: 130, w: 850, h: 640, olcek: 1.15, ad: 'Oyuncunun gördüğü', elde: [[0, 'tripwire_hook']], esyalar: [[0, 'tripwire_hook', -20]], aksiyon: [['@2:görür', '§6Zindan Anahtarı']]}),
      {t: 'kagit', x: 1060, y: 130, w: 730, baslik: 'Eşyanın içi: NBT', gir: '@0:cebine', isler: [['Ad: Zindan Anahtarı', '@0:adını'], ['Açıklama: Paslı ve ağır', '@0:dışarıdan'], ['anahtar: zindan', '@1:gizli']], okuma: [[3, '@1:gizli'], [1, '@2:adı'], [2, '@2:açıklamayı'], [3, '@2:gizli']]},
      {t: 'buyuk', x: 1060, w: 730, y: 700, yazi: 'Üçüncü satır gizli', punto: 76, an: '@2:yalnız', r: 'yesil'},
    ]}},
    {ad: 'kopya', bolum: 'Al, yaz, geri koy', gosteri: true, adim: 2, kod: B2, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Bu iş üç adım. Sayfayı al, içine yaz, eşyaya geri koy.',
      'Yeni eşyada elindeki sayfa eşyaya bağlı değildir, fotokopi gibidir. Geri koymazsan yazdığın kaybolur.',
      'Bir de şuna dikkat. Geri koyunca bütün sayfa değişir. Ad da o sayfada olduğu için, adı en son ver.',
    ], perde: {gorsel: [
      {t: 'kod', x: 90, y: 90, w: 1180, punto: 48, an: 4, r: 'yesil', satirlar: ['var nbt = e.getData();', 'nbt.setString("anahtar", "zindan");', 'e.setData(nbt);', 'e.setDisplayName("Zindan Anahtarı");'], },
      ...[['al', '@0:al', 'mavi'], ['yaz', '@0:yaz', 'sari'], ['geri koy', '@0:geri', 'yesil'], ['adı en son', '@2:adı', 'pembe']].map(([yazi, an, r], i) => ({t: 'buyuk', x: 1330, w: 480, y: 102 + i * 76.5, yazi, punto: 54, an, r})),
      {t: 'kagit', x: 180, y: 510, w: 660, baslik: 'Fotokopi: nbt', gir: '@1:sayfa', isler: [['anahtar: zindan', '@1:fotokopi']], okuma: [[1, '@1:fotokopi']]},
      {t: 'kagit', x: 1040, y: 510, w: 660, baslik: 'Eşyanın sayfası', gir: '@1:eşyaya', isler: [['anahtar: zindan', '@2:geri'], ['Ad: Zindan Anahtarı', '@2:adı']], okuma: [[1, '@2:geri'], [2, '@2:adı']]},
    ]}},
    {ad: 'kopya-yap', gosteri: true, adim: 2, kod: KILIC(), duzen: 'esit', on: 0.5, art: 0.5, c: [
      ['Ayşe için bir kılıç yapıyorum, sahibi içinde yazsın. Yazdım, ama çalıştırınca karşısı boş geliyor.', null, 0.1],
      ['Çünkü sayfa bende kaldı. Eşyaya geri koyuyorum.', null, 0.2],
      ['Tamamdır, kılıç artık sahibini biliyor!', null, 0.2],
    ], i: [
      ['@0:sahibi', 'fare', '7:sahip'], ['@0:çalıştırınca', 'tikla', 'calistir'], ['@0:boş', 'fare', 'sohbet'], ['@1:sayfa', 'fare', '5:getData'], ['@1:geri', 'ekle', 7, '    e.setData(nbt);'], ['@2', 'tikla', 'calistir'], ['@2:sahibini', 'fare', 'sohbet'],
    ]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 2, kod: KILIC(KOY), duzen: 'kod', c: ['Küçük bir deneme. Yazdığım bilgi, kılıcın içine hangi satırda giriyor? Üstüne dokun.'],
      dokun: {dogru: ['8:e.setData(nbt);'], yakin: ['7:nbt.setString', '5:e.getData()'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira2', bolum: 'Etiketi tak', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Anahtarın içinde zindan yazsın. Kod sayfayı alıyor, içine de yazıyor, ama etiket boş çıkıyor.',
      'Eksik adımı ekle. Adı veren satır da en sonda kalsın.',
    ], i: [['@0:sayfayı', 'fare', '4:getData'], ['@0:içine', 'fare', '6:setString'], ['@0:etiket', 'fare', '18:send'], ['@1:eksik', 'fare', '6:setString'], ['@1:eksik', 'isaret', '6:' + YAZ], ['@1:adı', 'fare', '7:setDisplayName']]},
    {ad: 'sahte', bolum: 'Sahtesini yakala', gosteri: true, adim: 3, kod: B3, ortam: EL(SAHTE), duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Şimdi kapıdayız. Kurnaz bir oyuncu örse gidiyor, sıradan bir kancanın adını Zindan Anahtarı yapıyor.',
      'Kapı yalnız ada bakarsa ne olur? Açılır, hazine gider!',
      'Etikete bakarsa ne olur? Sahtenin etiketi boştur, kapı kıpırdamaz.',
    ], perde: {gorsel: [
      KAPI({ad: 'Ada bakan kapı', gizle: '@2-4', elde: [[0, 'tripwire_hook']], esyalar: [[0, 'tripwire_hook', -20]], vur: ['@1:kapı'], ek: AC('@1:açılır'), bak: [[0, 0.5, 3.2, 0, 4], ['@1:açılır', 0.5, 3.2, 0, 4], ['@1:gider', 0.5, 6.6, 0, 6]], baslik: ['@0:zindan', '§6Zindan Anahtarı']}),
      KAPI({ad: 'Etikete bakan kapı', goster: '@2-4', elde: [[0, 'tripwire_hook']], esyalar: [[0, 'tripwire_hook', -20]], vur: ['@2:etikete'], sohbet: [['@2:sahtenin', '§cBu anahtar sahte.']]}),
    ]}},
    {ad: 'sahte-yap', gosteri: true, adim: 3, kod: DAVET(DAD), ortam: EL(KAGIT), duzen: 'esit', on: 0.5, art: 0.5, c: [
      ['Bir davetiye düşün. Elimdeki kâğıdın adını örste ben yazdım, ama kapıcı ada bakıyor ve beni içeri alıyor.', null, 0.1],
      ['Ad yerine içindeki etiketi soruyorum.', null, 0.2],
      ['Bir daha deniyorum. Yakalandım!', null, 0.2],
    ], i: [
      ['@0:kâğıdın', 'fare', 'hotbar'], ['@0:kapıcı', 'fare', '6:getDisplayName'], ...sag('@0:beni'), ['@1:etiketi', 'degistir', 6, DAD, DET], ['@2', 'tikla', 'calistir'], ['@2:yakalandım', 'fare', 'sohbet'],
    ]},
    {ad: 'sahte-yap2', gosteri: true, adim: 3, kod: DAVET(DET), ortam: EL({...KAGIT, etiket: {davet: 'evet'}}), duzen: 'esit', on: 0.4, art: 0.6, c: [
      ['Bu ise gerçek davetiye, etiketi içinde. Kapı bana açıldı.', null, 0.2],
    ], i: [['@0:gerçek', 'fare', 'hotbar'], ...sag('@0:içinde'), ['@0:açıldı', 'fare', 'sohbet']]},
    {ad: 'bekci', bolum: 'Boş el', gosteri: true, adim: 3, kod: B3, ortam: EL(SAHTE), duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Son bir durum var. Oyuncunun eli boşsa, sorulacak bir eşya da yoktur.',
      ['O yüzden en başa bir bekçi koyarız. El boşsa ya da eşyanın içinde hiç bilgi yoksa, hemen false deriz.', 'O yüzden en başa bir bekçi koyarız. El boşsa ya da eşyanın içinde hiç bilgi yoksa, hemen fols deriz.'],
    ], perde: {gorsel: [
      KAPI({y: 60, h: 470, ad: 'Boş el', olcek: 1.3, elde: [[0, null]], vur: ['@0:sorulacak']}),
      {t: 'parcali', x: 100, y: 690, w: 1720, punto: 48, gir: '@1:bekçi', parcalar: [['if ('], ['yigin.isEmpty()', 'el boş', '@1:el', 'pembe', 'ust'], [' || '], ['!yigin.hasData()', 'bilgi yok', '@1:hiç', 'mavi', 'ust'], [') '], ['return false', 'gerçek değil', '@1:hemen', 'yesil', 'alt'], [';']]},
    ]}},
    {ad: 'sira3', bolum: 'Kapının kodu', gorev: 3, duzen: 'esit', c: [
      ['Sıra sende. Elindeki anahtar sahte, ama kapı açılıyor. Çünkü üstteki fonksiyon ada bakıyor.', null],
      'Onu etikete baktır. İçinde zindan yazan geçsin, geri kalan herkes dışarıda kalsın.',
    ], i: [['@0:elindeki', 'fare', 'hotbar'], ['@0:fonksiyon', 'fare', '3:getDisplayName'], ['@1:etikete', 'isaret', '3:return ' + ADSOR]]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: EL(GERCEK), duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Ad ve açıklama oyuncu içindir.',
      'Etiket ise kodun içindir.',
      'Sayfayı al, yaz, geri koy. Adı en son ver.',
      'Ve hiçbir zaman eşyanın adına güvenme.',
    ], perde: {gorsel: OZET([['Ad ve açıklama oyuncuya.', '@0:ad'], ['Etiket koda.', '@1'], ['getData, yaz, setData.', '@2'], ['Ada güvenme.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık sahtesi yapılamayan bir anahtarın var, eline sağlık! Sıradaki derste sandıklara dokunacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', hicsohbet: 's1-eksik', eksik: 's1-eksik'},
      durum: [
        {neden: '§6 ile', kod: 'setDisplayName\\([^\\n]*§[0-57-9a-f]', ad: 's1-renk', yer: '~setDisplayName'}, {neden: '§6 ile', kod: 'setDisplayName\\("[^§"][^"]*§6', ad: 's1-sonda', yer: '~setDisplayName'}, {neden: '§6 ile', kod: 'setDisplayName\\("\\s*§6', ad: 's1-adi', yer: '~setDisplayName'},
        {neden: '§6 ile', yok: 'setDisplayName', ad: 's1-adsiz', yer: '~createItem'}, {neden: '§6 ile', kod: 'setDisplayName[\\s\\S]*addLore', ad: 's1-renksiz', yer: '~setDisplayName', iyi: true},
        {neden: '0 açıklama', yok: 'addLore', ad: 's1-loresiz', yer: '~setDisplayName'}, {neden: '0 açıklama', kod: 'setDisplayName\\("§6', ad: 's1-sira', yer: '~addLore', iyi: true},
        {neden: '1 açıklama', kod: 'addLore[\\s\\S]*setDisplayName[\\s\\S]*addLore', ad: 's1-biri', yer: '~addLore'}, {hata: null, kod: 'addLore\\("[^"]*"\\s*,', ad: 's1-virgul', yer: '~addLore'}, {neden: '1 açıklama', kod: 'addLore\\("[^"]*\\\\n', ad: 's1-satir', yer: '~addLore'}, {neden: '1 açıklama', ad: 's1-tek', yer: '~addLore', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-ayni', hicsohbet: 's2-ayni'},
      durum: [
        {hata: true, kod: 'setData\\(\\s*\\)', ad: 's2-bos', yer: '~setData'}, {hata: true, kod: 'nbt\\s*\\.\\s*setData', ad: 's2-ters', yer: '~setData'}, {kod: 'setData\\(\\s*e\\s*\\.\\s*getData', ad: 's2-yeni', yer: '~setData'},
        {neden: 'Eşyanın adı', yok: 'setDisplayName', ad: 's2-adsil', yer: '~setData'}, {neden: 'Eşyanın adı', kod: 'setDisplayName[\\s\\S]*setData', ad: 's2-gec', yer: '~setData', iyi: true}, {kod: 'setString\\("(?!anahtar")[^"]*"', ad: 's2-ad', yer: '~setString'}, {kod: 'setString\\("anahtar"\\s*,\\s*"(?!zindan")', ad: 's2-deger', yer: '~setString'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-ayni', bostirnak: 's3-var'},
      durum: [
        {hata: true, kod: 'yigin\\s*\\.\\s*getString', ad: 's3-sayfa', yer: '~getString'}, {kod: 'getString\\("zindan"\\)', ad: 's3-karisik', yer: '~getString'}, {kod: 'getString\\("(?!anahtar")[^"]*"\\)', ad: 's3-isim', yer: '~getString'}, {kod: 'getString[^\\n]*!==?\\s*"zindan"', ad: 's3-ters', yer: '~getString'},
        {kod: '\\|\\|\\s*yigin\\.hasData', ad: 's3-bekci', yer: '~hasData'}, {neden: 'Boş el', ad: 's3-bosel', yer: '~isEmpty'}, {kod: '\\|\\|[^\\n]*getDisplayName|getDisplayName[^\\n]*\\|\\|', ad: 's3-ikisi', yer: '~getDisplayName'}, {neden: 'Yalnız adı', kod: 'return\\s+yigin\\.hasData', ad: 's3-bilgi', yer: '~hasData'},
        {neden: 'kale', kod: 'getData|hasData|\\.has\\(', yok: 'getDisplayName', ad: 's3-var', yer: '~getString'}, {neden: 'Etiketi zindan', yok: 'getString', ad: 's3-kapali', yer: '~return'}, {neden: 'Etiketi zindan', kod: 'getString', ad: 's3-deger', yer: '~getString'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Bu satıra kadar bilgi yalnız fotokopideydi.'], i: [['@0', 'fare', '8:setData']]},
    'dokun-yakin': {c: ['Orada sayfayla uğraşıyor, eşya daha değişmedi. Geri koyan satırı bul.'], i: [['@0:geri', 'fare', '8:setData']]},
    'dokun-uzak': {c: ['Orası değil. Al, yaz, geri koy demiştik. Üçüncü adımı ara.'], i: [['@0:üçüncü', 'fare', '8:setData']]},
    's1-dogru': {c: ['Altın renkli ad, altında iki satır. Bu anahtar artık sıradan bir kanca değil!'], i: [['@0', 'kutla', 'hotbar']]},
    's1-ayni': {c: ['Açıklama daha sayfa açılmadan yazılıyor, o yüzden kayboldu. Adı veren satırı üste taşı.'], i: [['@0:açıklama', 'fare', '5:'], ['@0:adı', 'isaret', '6:']]},
    's1-eksik': {c: ['Bir şey hâlâ eksik. Altın renkli ad üstte, iki açıklama satırı altta olacak.'], i: [['@0:altın', 'fare', 'gorev']]},
    's1-renk': {c: ['Renk geldi, ama başka bir renk. Altın sarısı için altı numarayı kullan.'], i: [['@0', 'isaret', '$yer']]},
    's1-sonda': {c: ['Renk kodu, boyayacağı yazının önünde durur. Onu adın en başına al.'], i: [['@0', 'isaret', '$yer']]},
    's1-adi': {c: ['Rengi tamam. Ama adı Zindan Anahtarı olacak, harflerine bir bak.'], i: [['@0', 'isaret', '$yer']]},
    's1-adsiz': {c: ['Anahtarın adı kaybolmuş, sayfası da hiç açılmamış. Adını veren satırı geri yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-renksiz': {c: ['Sıra doğru oldu. Şimdi adın başına altın rengin kodunu koy.'], i: [['@0:adın', 'isaret', '$yer']]},
    's1-loresiz': {c: ['Ad çok güzel oldu, açıklama yok. Altına iki açıklama satırı ekle.'], i: [['@0:altına', 'isaret', '$yer']]},
    's1-sira': {c: ['Rengi tuttu! Açıklama ise hâlâ addan evvel yazılıyor ve kayboluyor. Onu adın altına taşı.'], i: [['@0:açıklama', 'isaret', '$yer']]},
    's1-biri': {c: ['Açıklamalardan biri adın üstünde kalmış, o kayboldu. İkisi de altta olsun.'], i: [['@0', 'isaret', '$yer']]},
    's1-virgul': {c: ['Bu emir bir seferde tek satır alır, iki yazıyı birden taşıyamaz. Emri bir daha, alt satırda çağır.'], i: [['@0', 'isaret', '$yer']]},
    's1-satir': {c: ['Oyunda bu işaret yeni satır açmaz. İkinci satır için emri bir daha çağır.'], i: [['@0', 'isaret', '$yer']]},
    's1-tek': {c: ['Bir satır yerinde. Aynı emri altına bir daha yaz, ikinci satır da gelsin.'], i: [['@0:aynı', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Adı veren satırı, açıklama yazan satırın üstüne al.'], i: [['@0:adı', 'isaret', '6:'], ['@0:açıklama', 'fare', '5:']]},
    's1-ipucu2': {c: ['Altın rengin kodu, bölüm işareti ve altı. Renk düğmesinden de seçebilirsin.'], i: [['@0:altın', 'isaret', '6:'], ['@0:renk', 'fare', 'renk']]},
    's1-goster': {gosteri: true, kod: B1, c: [['Adı en üste, altın renkli yazıyorum.', null, 0.2], ['Eski ad satırının yerine ikinci açıklamayı koyuyorum.', null, 0.2], ['Çalıştırıyorum. Anahtar, adı ve açıklamasıyla geldi.', null, 0.2]],
      i: [['@0:adı', 'ekle', 4, '    ' + AD], ['@1:eski', 'degistir', 7, AD0, A2], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:anahtar', 'fare', 'hotbar']]},
    's2-dogru': {c: ['Etiket zindan! Örste ad değiştirilir, ama bu yazılamaz.'], i: [['@0', 'kutla', 'sohbet']]},
    's2-ayni': {c: ['Etiket hâlâ boş, çünkü sayfa eşyaya geri konmadı. Yazan satırın altına geri koyan satırı ekle.'], i: [['@0:etiket', 'fare', 'sohbet'], ['@0:yazan', 'isaret', '6:']]},
    's2-bos': {c: ['Neyi geri koyacağını söylememişsin. Parantezin içine elindeki sayfayı yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:elindeki', 'fare', '4:nbt']]},
    's2-ters': {c: ['Tersine olmuş. Sayfa eşyaya konur, eşya sayfaya değil.'], i: [['@0', 'isaret', '$yer']]},
    's2-yeni': {c: ['Eşyadan yeni, boş bir sayfa alıp onu koydun. Üstüne yazdığın sayfa, yukarıdaki kutuda duruyor.'], i: [['@0', 'isaret', '$yer'], ['@0:yukarıdaki', 'fare', '4:nbt']]},
    's2-adsil': {c: ['Etiket tuttu, ama ad satırı silinmiş. Adı en sona geri yaz.'], i: [['@0:adı', 'isaret', '$yer']]},
    's2-gec': {c: ['Etiket tuttu! Ama geri koyunca bütün sayfa değişti, ad da silindi. Ad satırını en sona al.'], i: [['@0:geri', 'isaret', '$yer']]},
    's2-ad': {c: ['Etiketin adı değişmiş. Kapı onu, anahtar adıyla arayacak.'], i: [['@0', 'isaret', '$yer']]},
    's2-deger': {c: ['Etiket yerinde, ama içinde başka bir şey yazıyor. Zindan yazmalı.'], i: [['@0', 'isaret', '$yer']]},
    's2-ipucu': {c: ['Al, yaz, geri koy. İlk ikisi var, üçüncüsü eksik.'], i: [['@0:al', 'fare', '4:getData'], ['@0:yaz', 'fare', '6:'], ['@0:üçüncüsü', 'isaret', '6:']]},
    's2-goster': {gosteri: true, kod: B2, c: [['Yazdığım sayfayı eşyaya geri koyuyorum, adın üstünde.', null, 0.2], ['Çalıştırıyorum. Etikette zindan yazıyor.', null, 0.2]], i: [['@0:geri', 'ekle', 6, '    ' + KOY], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:etikette', 'fare', 'sohbet']]},
    's3-dogru': {c: ['Sahte anahtar kapıda kaldı! Bu fonksiyon, zindanının bekçisi artık.'], i: [['@0', 'kutla', 'sohbet']]},
    's3-ayni': {c: ['Sahte anahtar kapıyı açtı, çünkü ada bakıyor. Ad yerine içindeki etiketi sor.'], i: [['@0:kapıyı', 'fare', 'sohbet'], ['@0:ad', 'isaret', '3:']]},
    's3-sayfa': {c: ['Etiket doğrudan eşyada değil, içindeki sayfada. Araya sayfayı alan emri ekle.'], i: [['@0', 'isaret', '$yer']]},
    's3-karisik': {c: ['Zindan, etiketin içindeki yazı. Sorarken etiketin adını ver, o da anahtar.'], i: [['@0', 'isaret', '$yer']]},
    's3-isim': {c: ['Bu adla bir etiket yok, o yüzden boş geldi. Etiketin adı anahtar, küçük harfle.'], i: [['@0', 'isaret', '$yer']]},
    's3-ters': {c: ['Tam tersi olmuş, sahteyi alıp gerçeği çeviriyor. Zindana eşitse geçsin.'], i: [['@0', 'isaret', '$yer']]},
    's3-bekci': {c: ['Bekçi bilgisi olanı çeviriyor, gerçek anahtar da dışarıda kaldı. Başına ünlem koy, bilgisi olmayanı çevirsin.'], i: [['@0', 'isaret', '$yer']]},
    's3-bosel': {c: ['Boş el kapıyı açtı! El boşsa cevap hayır olmalı.'], i: [['@0', 'isaret', '$yer']]},
    's3-ikisi': {c: ['Ya da deyince, adı tutan sahte yine geçiyor. Ada hiç bakma, etiket yeter.'], i: [['@0', 'isaret', '$yer']]},
    's3-bilgi': {c: ['Sahtenin de içinde bilgi var, çünkü ad orada durur. Etiketin ne yazdığını sor.'], i: [['@0', 'isaret', '$yer']]},
    's3-var': {c: ['Etiketi olan herkes geçti, kalenin anahtarı bile. İçinde zindan yazıyor mu, onu sor.'], i: [['@0', 'isaret', '$yer']]},
    's3-kapali': {c: ['Şimdi de gerçek anahtar dışarıda kaldı. İçindeki etiketi okuyup zindanla karşılaştır.'], i: [['@0:içindeki', 'isaret', '$yer']]},
    's3-deger': {c: ['Gerçek anahtar da geçemedi. Etiketin adı anahtar, içindeki yazı zindan. İkisi de küçük harfle.'], i: [['@0:etiketin', 'isaret', '$yer']]},
    's3-ipucu': {c: ['Sayfayı al, içinden anahtar adlı yazıyı oku, zindana eşit mi diye bak.'], i: [['@0:sayfayı', 'isaret', '3:']]},
    's3-ipucu2': {c: ['Boş el için en başa bir bekçi koy. Boşsa ya da bilgisi yoksa cevap hayır.'], i: [['@0:en', 'fare', '3:']]},
    's3-goster': {gosteri: true, kod: B3, ortam: EL(SAHTE), c: [['Ad yerine etiketi okuyorum.', null, 0.2], ['Üstüne de boş el için bekçi koyuyorum.', null, 0.2], ['Çalıştırıyorum. Sahtesi kapıda kaldı.', null, 0.2]],
      i: [['@0:ad', 'degistir', 3, ADSOR + ';', SOR + ';'], ['@1:üstüne', 'ekle', 2, '    ' + BEK + '\n'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:sahtesi', 'fare', 'sohbet']]},
  },
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-renk', K1(AD.replace('§6', '§e'), A1, A2)], ['s1-sonda', K1('e.setDisplayName("Zindan Anahtarı§6");', A1, A2)], ['s1-adi', K1('e.setDisplayName("§6Kapı Anahtarı");', A1, A2)], ['s1-adsiz', K1(A1, A2)], ['s1-renksiz', K1(AD0, A1, A2)], ['s1-loresiz', K1(AD)],
      ['s1-sira', K1(A1, A2, AD)], ['s1-biri', K1(A1, AD, A2)], ['s1-virgul', K1(AD, 'e.addLore("§7Paslı ve ağır.", "§8Bir kapıyı açar.");')], ['s1-satir', K1(AD, 'e.addLore("§7Paslı ve ağır.\\n§8Bir kapıyı açar.");')], ['s1-tek', K1(AD, A1)], ['s1-dogru', C1],
    ],
    2: [
      ['s2-ayni', B2], ['s2-bos', K2(YAZ, 'e.setData();', AD)], ['s2-ters', K2(YAZ, 'nbt.setData(e);', AD)], ['s2-yeni', K2(YAZ, 'e.setData(e.getData());', AD)], ['s2-adsil', K2(YAZ, KOY)], ['s2-gec', K2(YAZ, AD, KOY)], ['s2-ad', K2('nbt.setString("kapi", "zindan");', KOY, AD)], ['s2-deger', K2('nbt.setString("anahtar", "kale");', KOY, AD)], ['s2-dogru', C2],
    ],
    3: [
      ['s3-ayni', B3], ['s3-sayfa', R3('yigin.getString("anahtar") === "zindan"')], ['s3-karisik', R3('yigin.getData().getString("zindan") === "anahtar"')], ['s3-isim', R3('yigin.getData().getString("etiket") === "zindan"')], ['s3-ters', R3('yigin.getData().getString("anahtar") !== "zindan"')],
      ['s3-bekci', K3('if (yigin.isEmpty() || yigin.hasData()) return false;', '', `return ${SOR};`)], ['s3-bosel', K3('if (yigin.isEmpty()) return true;', '', `return ${SOR};`)], ['s3-ikisi', R3(`${ADSOR} || ${SOR}`)], ['s3-bilgi', R3('yigin.hasData()')], ['s3-var', R3('yigin.getData().getString("anahtar") !== ""')],
      ['s3-kapali', R3('false')], ['s3-deger', R3('yigin.getData().getString("anahtar") === "Zindan"')], ['s3-dogru', C3],
    ],
  },
});
