// 14. ders: tetikleyiciler. Biçim: ../OKU.md
import {B, GIRIS, K, KOY3, OZET, UCLU, ders} from './sahne/arac.mjs';
const BEKCI = 'if (!p || !p.isPlayer()) return;';
// 1. adım: sağ tık
const SAG = {tetik: 'sagtik', elde: 'stick'}, TUYO = {tetik: 'sagtik', elde: 'feather'};
const SES = 'p.playStaticSound("minecraft:entity.bat.takeoff", 1.0, 1.0);', ZIP = 'p.setMotion(0, 1, 0);';
const ZIPLA = K(BEKCI, '', SES), ZIPLA2 = K(BEKCI, '', ZIP, SES), TUY = K(BEKCI, '', 'p.send("§bUç bakalım!");');
// 3. adım: giriş
const GIR = {tetik: 'giris', oyuncular: ['Ece']};
const BAS = 'p.sendTitle("§6Hoş geldin!");', HABER = 'c.send("§e" + p.getName() + " §7sunucuya katıldı.");';
const KARSI = K(BEKCI, '', 'p.send("Hoş geldin!");'), KARSI2 = K(BEKCI, '', BAS, HABER), IYI = K(BEKCI, '', 'p.send("§aİyi oyunlar!");');
// 4. adım: sohbet
const SOH = {tetik: 'sohbet', mesaj: '!can', can: 14, kontrol: ['can']}, SELO = {tetik: 'sohbet', mesaj: '!selam'};
const MES = 'var mesaj = String(c.getValue("message") || "");', CAN = 'p.send("§cCanın: §f" + Math.floor(p.getHp()));', SART = 'if (mesaj !== "!can") return;', IPT = 'c.cancel();', NOT = '// mesaj "!can" değilse burada bitir';
const SK = (...s) => K(BEKCI, '', MES, '', ...s), SOHBET = SK(NOT, '', CAN), SOHBET2 = SK(SART, '', IPT, CAN), SELAM = SK('p.send("§aSana da selam!");');
// 5. adım: vuruş
const VUR = {tetik: 'vurus', kontrol: ['can']};
const VURAN = 'var vuran = c.getObject();', BOSSA = 'if (!vuran) return;', KIM = 'p.send("§cSana vuran: §f" + vuran.getName());';
const VURDU = K(BEKCI, '', 'p.send("§cSana vuran: §f" + p.getName());'), VURDU2 = B(VURAN, '', BEKCI, BOSSA, '', KIM), YANDI = K(BEKCI, '', 'p.send("§6Dikkat!");');
const ZOMBI = (an, x = 0.4) => ({tur: 'zombie', x, z: 9, yon: 180, yol: [[0, x + 1.5, 11], [an, x, 5.2]]});

export default ders({
  slug: 'esyaya-ve-olaya-baglama', no: 14, seviye: 'kolay', baslik: 'Eşyaya ve olaya bağla',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 1, kod: ZIPLA2, ortam: SAG, duzen: 'esit', on: 0.8, art: 0.9, c: [
      'Bu derste scriptlerin kendiliğinden çalışacak. Elimde sıradan bir çubuk var.',
      ['Scripti ona bağlıyorum.', null, 0.2],
      ['Artık her sağ tıkta göğe zıplıyorum!', null, 1],
    ], i: [
      ['@0:çubuk', 'fare', 'hotbar'], ['@1:scripti', 'tikla', 'calistir'], ['@2:her', 'tikla', 'tetik'], ['@2:her', 'olay', {tur: 'sagtik'}], ['@2:zıplıyorum', 'kutla', 'oyun'],
    ]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 5, kod: VURDU2, ortam: VUR, duzen: 'esit', art: 0.8, c: [
      ['Zombi vuruyor, script de kimin vurduğunu söylüyor.', null, 0.2],
    ], i: [['@0:zombi', 'tikla', 'calistir'], ['@0:kimin', 'fare', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: ZIPLA, ortam: SAG, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Bugün scriptlerini oyunun içine bağlıyoruz. Çalıştıran sen olmayacaksın.',
      'Eldeki eşya, sunucuya giren biri, sohbete yazılan söz ve bir de vuran zombi çalıştıracak.',
    ], perde: {gorsel: GIRIS(14, 'Kolay', 'Eşyaya ve olaya bağla', [['Sağ tıkla zıplatan çubuk', '@1:eldeki'], ['Girişte karşılama', '@1:sunucuya'], ['Sohbete yazılan komut', '@1:sohbete'], ['Saldıranı bildiren uyarı', '@1:vuran']])}},
    {ad: 'tetik', kisim: 'anlat', bolum: 'Tetikleyici nedir', gosteri: true, adim: 1, kod: ZIPLA, ortam: SAG, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Şimdiye kadar scripti hep sen çalıştırdın. Oyuncular bunu yapmaz.',
      'Onlar eşyaya tıklar, sohbete yazar, kavga eder.',
      'Scripti böyle bir ana bağlayan şeye tetikleyici denir. Şu olunca bu scripti çalıştır, demektir.',
    ], perde: {gorsel: [
      {t: 'buyuk', y: 380, yazi: 'Çalıştır düğmesi', punto: 130, an: 6, son: '@1-6', r: 'sari', alt: 'yalnız senin sayfanda', altAn: '@0:oyuncular'},
      ...UCLU([
        ['Ali', 'eşyaya tıklar', '@1:eşyaya', {esyalar: [[0, 'stick', 0]], vur: ['@1:tıklar', '@2:böyle']}],
        ['Ece', 'sohbete yazar', '@1:sohbete', {yazilan: ['@1:sohbete+4', '!can', '@1:kavga'], sohbet: [['@1:kavga', '§f<Ece> !can']]}],
        ['Kaan', 'kavga eder', '@1:kavga', {can: 13, esyalar: [[0, 'iron_sword', 0]], canlilar: [...KOY3.slice(1), {...ZOMBI('@1:eder+10'), salla: ['@2:scripti', '@2:tetikleyici']}], vur: ['@2:böyle', '@2:denir']}],
      ], 90),
      {t: 'buyuk', y: 860, yazi: 'Şu olunca, bu scripti çalıştır', punto: 88, an: '@2:şu', r: 'yesil'},
    ]}},
    {ad: 'ozne', kisim: 'anlat', gosteri: true, adim: 1, kod: ZIPLA, ortam: SAG, duzen: 'tahta', art: 0.9, c: [
      'Kod aynı kalır. Yalnız bu cevap artık olayı başlatan kişidir.',
      'Eşyaya kim tıkladıysa kutuda o vardır. Kim girdiyse, kim yazdıysa o.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 210, y: 120, w: 1500, punto: 88, gir: 4, parcalar: [['var p = '], ['c.getSubject()', 'olayı başlatan', '@0:başlatan', 'sari'], [';']]},
      {t: 'kutu', x: 780, y: 520, boy: 330, ad: 'p', r: 'turuncu', gir: '@1-6', goster: '@1-6', deger: [['@1:tıkladıysa', 'tıklayan'], ['@1:girdiyse', 'giren'], ['@1:yazdıysa', 'yazan']]},
    ]}},
    {ad: 'hiz', kisim: 'anlat', bolum: 'Yukarı fırlat', gosteri: true, adim: 1, kod: ZIPLA, ortam: SAG, duzen: 'tahta', art: 1, c: [
      'Oyuncuyu fırlatan emir üç sayı ister, üç yönün hızı.',
      'Ortadaki yukarı hızdır. Bir, güçlü bir sıçrayış. Beş, doğruca göğe.',
      'Baştaki ve sondaki yana iter. İkisi sıfırsa oyuncu dümdüz yükselir.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 90, y: 330, w: 1000, punto: 74, gir: 4, parcalar: [['p.setMotion('], ['0', 'yana', '@2:baştaki', 'mavi'], [', '], ['1', 'yukarı', '@1:ortadaki', 'yesil', 'ust'], [', '], ['0', 'yana', '@2:sondaki', 'mavi'], [');']]},
      {t: 'oyun', x: 1180, y: 110, w: 640, h: 800, ad: 'Çubukla sağ tık', canlilar: KOY3, esyalar: [[0, 'stick', 0]], vur: ['@1:güçlü-6', '@1:göğe-6'],
        bak: [[0, 0.3, 3, -8, 5, 1.62], ['@1:güçlü', 0.3, 3, -8, 5, 1.62], ['@1:güçlü+16', 0.3, 3, -8, 28, 6.5], ['@1:güçlü+34', 0.3, 3, -8, 5, 1.62], ['@1:göğe', 0.3, 3, -8, 5, 1.62], ['@1:göğe+40', 0.3, 3, -8, 40, 26], ['@2:sıfırsa', 0.3, 3, -8, 40, 26], ['@2:sıfırsa+30', 0.3, 3, -8, 5, 1.62]]},
    ]}},
    {ad: 'canli1', kisim: 'anlat', gosteri: true, adim: 1, kod: TUY, ortam: TUYO, duzen: 'esit', on: 0.5, art: 0.8, c: [
      'Bu script elimdeki tüye bağlı. Fırlatan satırı ekliyorum, hızı küçük olsun.',
      ['Çalıştırınca bağlanıyor ve bir kez çalışıyor. Ufak bir zıplama.', null, 0.2],
      ['Artık tıkladıkça zıplıyorum.', null, 0.2],
      ['Şimdi yukarı hızı beş yapıyorum.', null, 0.2],
      ['Çalıştırıyorum. Hop, göğe!', null, 0.3],
    ], i: [
      ['@0:tüye', 'fare', 'hotbar'], ['@0:satırı', 'ekle', 6, '    p.setMotion(0, 0.5, 0);'], ['@1:bağlanıyor', 'tikla', 'calistir'], ['@2:tıkladıkça', 'tikla', 'tetik'], ['@2:tıkladıkça', 'olay', {tur: 'sagtik'}],
      ['@3:yukarı', 'degistir', 7, '0.5', '5'], ['@4:çalıştırıyorum', 'tikla', 'calistir'], ['@4:göğe', 'kutla', 'oyun'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', on: 0.6, c: [
      'Sıra sende. Elindeki çubuk seni dümdüz yukarı fırlatsın, hızı bir olsun.',
      'Satırını yaz ve çalıştır. Sonra sağ tık düğmesiyle dilediğin kadar dene.',
    ], i: [['@0:çubuk', 'fare', 'hotbar'], ['@1:satırını', 'fare', '6:'], ['@1:çalıştır', 'fare', 'calistir'], ['@1:sağ', 'fare', 'tetik'], ['@1:sağ', 'isaret', 'tetik', '@son']]},
    // ---- 2: gerçek oyunda ----
    {ad: 'baglama', bolum: 'Gerçek oyunda bağlama', gosteri: true, adim: 1, kod: ZIPLA2, ortam: SAG, duzen: 'tahta', on: 0.6, art: 0.7, c: [
      'Çubuğu bu sayfa bağladı. Gerçek oyunda bunu bir kez kendin yaparsın.',
      'Çubuğu eline al ve scriptli eşya düzenleyicisini aç. Tuşu, tuş ayarlarının Mappet bölümünde yazar.',
      'Sağ tık tetikleyicisine bir script bloğu ekle, içine de scriptinin adını yaz.',
    ], perde: {gorsel: [
      {t: 'buyuk', x: 80, w: 1000, y: 360, yazi: 'Gerçek oyunda', punto: 110, an: 6, son: '@1-6', r: 'sari', alt: 'çubuğu sen bağlarsın', altAn: '@0:kendin'},
      {t: 'kagit', x: 120, y: 120, w: 920, baslik: 'Çubuğu bağla', gir: '@1', goster: '@1', isler: [['Çubuğu eline al', '@1:çubuğu'], ['Eşya düzenleyicisini aç', '@1:düzenleyicisini'], ['Sağ tıka script bloğu ekle', '@2:script'], ['Scriptin adını yaz', '@2:adını']]},
      {t: 'oyun', x: 1160, y: 150, w: 660, h: 700, ad: 'Oyun', bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3, esyalar: [[0, 'stick', '@1:eline']], vur: ['@2:adını+10']},
    ]}},
    {ad: 'uc', gosteri: true, adim: 1, kod: ZIPLA2, ortam: SAG, duzen: 'tahta', art: 0.9, c: [
      'Yalnız bir tuzak var. Sağ tıkın üç ayrı kutusu olur.',
      'Havaya tıklarsan biri çalışır, bir bloğa tıklarsan öteki, bir köylüye tıklarsan üçüncüsü.',
      'Eşya hep çalışsın istersen, üçüne de aynı scripti yaz.',
    ], perde: {gorsel: [
      {t: 'buyuk', y: 400, yazi: 'Sağ tık, ama neye?', punto: 130, an: 6, son: '@1-6', r: 'sari'},
      ...UCLU([
        ['InteractWithAir', 'havaya', '@1:havaya', {bak: [[0, 0.3, 3, -8, -28]], canlilar: [], esyalar: [[0, 'stick', 0]], vur: ['@1:tıklarsan', '@2:üçüne']}],
        ['InteractWithBlock', 'bloğa', '@1:bloğa', {bak: [[0, 0.3, 3, -8, 58]], canlilar: [], esyalar: [[0, 'stick', 0]], vur: ['@1:öteki', '@2:üçüne+8']}],
        ['InteractWithEntity', 'varlığa', '@1:köylüye', {bak: [[0, 1.2, 5.4, -19, 4]], esyalar: [[0, 'stick', 0]], vur: ['@1:üçüncüsü', '@2:üçüne+16']}],
      ], 130),
    ]}},
    {ad: 'soru', bolum: 'Kısa soru', soru: 2, duzen: 'soru', on: 0.5, c: ['Kısa bir soru. Yalnız hava kutusunu doldurdun. Oyuncu yere bakıp sağ tıklarsa ne olur?']},
    // ---- 3: giriş ----
    {ad: 'ayar', bolum: 'Girişte karşıla', gosteri: true, adim: 3, kod: KARSI, ortam: GIR, duzen: 'tahta', on: 0.6, art: 0.7, c: [
      'Bazı olayların eşyası yoktur. Biri sunucuya girer, biri sohbete yazar, biri hasar alır.',
      'Bunlar panelin sunucu ayarları bölümünde bekler. Scriptini orada olayın içine bağlarsın.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 110, y: 140, w: 780, h: 740, ad: 'Sunucu', bak: [[0, 0.3, 2.6, -4, 5]], canlilar: [{tur: 'player', ad: 'Ece', x: 0.4, z: 7, yon: 180, bas: '@0:girer', yol: [['@0:girer', 1.6, 12], ['@0:girer+50', 0.6, 6.6]]}, ...KOY3], sohbet: [['@0:girer', '§eEce sunucuya girdi'], ['@0:yazar', '§f<Ece> merhaba']]},
      {t: 'maddeler', x: 1000, y: 170, w: 860, baslik: 'Sunucu ayarları', an: '@1:sunucu', r: 'mavi', punto: 58, maddeler: [['player_login: biri girdi', '@1:bölümünde'], ['player_chat: biri yazdı', '@1:bekler'], ['entity_damaged: hasar', '@1:olayın']]},
    ]}},
    {ad: 'iki', gosteri: true, adim: 3, kod: KARSI, ortam: GIR, duzen: 'tahta', art: 0.9, c: [
      ['Yazı göndermenin iki yolu var. p ile gönderirsen yalnız o oyuncu görür.', 'Yazı göndermenin iki yolu var. Pe ile gönderirsen yalnız o oyuncu görür.'],
      ['c ile gönderirsen, sunucudaki herkes görür.', 'Ce ile gönderirsen, sunucudaki herkes görür.'],
    ], perde: {gorsel: [
      {t: 'kod', x: 460, y: 80, w: 1000, punto: 66, an: 4, goster: 4, gizle: '@1-4', satirlar: ['p.send("Merhaba!");'], r: 'turuncu'},
      {t: 'kod', x: 460, y: 80, w: 1000, punto: 66, an: '@1', goster: '@1-4', satirlar: ['c.send("Merhaba!");'], r: 'yesil'},
      {t: 'oyun', x: 180, y: 270, w: 720, h: 520, ad: 'Giren oyuncu', bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3, goster: 0, sohbet: [['@0:yalnız', '§fMerhaba!'], ['@1:herkes', '§fMerhaba!']]},
      {t: 'oyun', x: 1020, y: 270, w: 720, h: 520, ad: 'Ece', bak: [[0, -1.5, -2, 14, 4]], canlilar: KOY3, goster: 0, sohbet: [['@1:herkes', '§fMerhaba!']]},
      {t: 'buyuk', x: 180, w: 720, y: 815, yazi: 'görüyor', punto: 62, an: '@0:yalnız', r: 'yesil'},
      {t: 'buyuk', x: 1020, w: 720, y: 815, yazi: 'görmüyor', punto: 62, an: '@0:oyuncu', son: '@1:herkes-4', r: 'pembe'}, {t: 'buyuk', x: 1020, w: 720, y: 815, yazi: 'görüyor', punto: 62, an: '@1:herkes', r: 'yesil'},
    ]}},
    {ad: 'canli2', gosteri: true, adim: 3, kod: IYI, ortam: GIR, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bu script giriş olayına bağlı. İyi oyunlar diyor, ama yalnız sohbette.',
      ['Başlık emriyle ekranın ortasına taşıyorum.', null, 0.2],
      ['Altına herkese giden satır. Oyuncunun adı, artı işareti, sonra yazı.', null, 0.2],
      ['Çalıştırıyorum. Başlık bana, haber herkese!', null, 0.3],
    ], i: [
      ['@0:iyi', 'fare', '7:p.send'], ['@1:başlık', 'degistir', 7, 'p.send', 'p.sendTitle'], ['@2:herkese', 'ekle', 7, '    c.send("§b" + p.getName() + " §7aramıza geldi.");'],
      ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:haber', 'fare', 'sohbet'], ['@3:herkese', 'kutla', 'sohbet'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Girene ekranın ortasında hoş geldin başlığı çıksın.',
      'Herkes de sohbette kimin katıldığını okusun. Tam cümle görevde yazıyor.',
    ], i: [['@0:girene', 'fare', '7:p.send'], ['@0:girene', 'isaret', '7:p.send("Hoş geldin!");'], ['@1:herkes', 'fare', 'sohbet'], ['@1:görevde', 'fare', 'gorev']]},
    // ---- 4: sohbet ----
    {ad: 'bilgi', bolum: 'Sohbet komutu', gosteri: true, adim: 4, kod: SOHBET, ortam: SOH, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Bazı olaylar yanında bilgi getirir. Sohbet olayının bilgisi, yazılan mesajdır.',
      'Bu satır mesajı alır ve bir kutuya koyar.',
      'Kalan parçalar güvenlik için. Geleni yazıya çevirir, gelmezse boş yazı kullanır.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 100, y: 190, w: 1720, punto: 56, gir: 4, parcalar: [['var mesaj = '], ['String(', 'yazıya çevir', '@2:yazıya', 'mor'], ['c.getValue("message")', 'yazılan mesaj', '@0:yazılan', 'yesil', 'ust'], [' || ""', 'gelmezse boş yazı', '@2:gelmezse', 'turuncu'], [');']]},
      {t: 'kutu', x: 770, y: 560, boy: 320, ad: 'mesaj', r: 'yesil', gir: '@1:kutuya', goster: '@1:kutuya', deger: [['@1:koyar', '!can']]},
    ]}},
    {ad: 'iptal', gosteri: true, adim: 4, kod: SOHBET, ortam: SOH, duzen: 'tahta', art: 1, c: [
      'Olayı iptal de edebilirsin. İptal edilen mesaj sohbette hiç görünmez.',
      'Ama iptali en başa koyarsan her mesaj kaybolur, sunucuda kimse konuşamaz.',
      'Doğru sıra şöyle. Benim işim değilse bitir. Benim işimse iptal et ve cevap ver.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 180, y: 130, w: 720, h: 560, ad: 'İptal yok', bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3, goster: 0, gizle: '@2-6', sohbet: [['@0:iptal', '§f<Ece> !can'], ['@1:ama', '§f<Ece> merhaba'], ['@1:her', '§f<Kaan> selam']]},
      {t: 'oyun', x: 1020, y: 130, w: 720, h: 560, ad: 'c.cancel() var', bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3, goster: '@0:iptal#2', gizle: '@2-6'},
      {t: 'buyuk', x: 180, w: 720, y: 730, yazi: 'herkes görür', punto: 62, an: '@0:edebilirsin', son: '@2-10', r: 'yesil'},
      {t: 'buyuk', x: 1020, w: 720, y: 730, yazi: 'komut gizli', punto: 62, an: '@0:görünmez', son: '@1:koyarsan-6', r: 'yesil'}, {t: 'buyuk', x: 1020, w: 720, y: 730, yazi: 'herkes sustu', punto: 62, an: '@1:koyarsan', son: '@2-10', r: 'pembe'},
      {t: 'maddeler', x: 320, y: 210, w: 1300, baslik: 'Doğru sıra', an: '@2', goster: '@2-4', r: 'yesil', punto: 74, maddeler: [['Benim işim değilse bitir', '@2:değilse'], ['Mesajı iptal et', '@2:iptal'], ['Cevabı ver', '@2:cevap']]},
    ]}},
    {ad: 'canli3', gosteri: true, adim: 4, kod: SELAM, ortam: SELO, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bir selam komutu yapalım. Şimdiki hâliyle ne yazılsa cevap veriyor.',
      ['Mesaj bizim komutumuz değilse bitiriyorum.', null, 0.2],
      ['Bundan aşağısı yalnız komut için. İptali işte buraya yazıyorum.', null, 0.2],
      ['Çalıştırıyorum. Komut görünmedi, cevabı geldi.', null, 0.2],
      ['Düz bir söz yazıyorum.', null, 0.2],
      ['O duruyor, script hiç karışmadı.', null, 0.2],
    ], i: [
      ['@0:selam', 'tikla', 'calistir'], ['@0:ne', 'sohbetyaz', 'nasılsın'], ['@1:mesaj', 'ekle', 8, '    if (mesaj !== "!selam") return;\n'], ['@2:iptali', 'ekle', 10, '    c.cancel();'],
      ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:komut', 'fare', 'sohbet'], ['@4:düz', 'sohbetyaz', 'nasılsın'], ['@5:duruyor', 'fare', 'sohbet'],
    ]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Ünlem can yazan canını öğrensin, yazdığı da sohbette görünmesin.',
      'Başka mesajlara hiç dokunma. Alttaki kutudan ikisini de dene.',
    ], i: [['@0:ünlem', 'fare', '9://'], ['@0:ünlem', 'isaret', '9:// mesaj "!can" değilse burada bitir'], ['@1:kutudan', 'fare', 'sohbetKutusu']]},
    // ---- 5: vuruş ----
    {ad: 'taraf', bolum: 'Kim vurdu', gosteri: true, adim: 5, kod: VURDU, ortam: VUR, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Son olay hasar. Burada iki kişi vardır, canı yanan ve vuran.',
      ['subject hasarı alandır, object ise vuran. Bunu herkes bir kez karıştırır.', 'Sabcekt hasarı alandır, obcekt ise vuran. Bunu herkes bir kez karıştırır.'],
      'Peki ya düştüysen? O zaman vuran yoktur, ikinci kutu boş gelir.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 150, w: 820, h: 740, ad: 'Oyuncu', can: 13, bak: [[0, 0.4, 2.6, 0, 6]], canlilar: [{...ZOMBI('@0:burada', 0.4), salla: ['@0:vuran', '@1:hasarı', '@1:vuran'], bit: '@2:düştüysen'}, ...KOY3.slice(1)]},
      {t: 'kutu', x: 1010, y: 330, boy: 370, ad: 'subject', r: 'turuncu', gir: '@1-4', goster: '@1-4', deger: [['@1:hasarı', 'Oyuncu']], not: 'hasarı alan'},
      {t: 'kutu', x: 1470, y: 330, boy: 370, ad: 'object', r: 'mavi', gir: '@1:object-4', goster: '@1:object-4', deger: [['@1:vuran', 'Zombie'], ['@2:yoktur', 'boş']], not: 'vuran'},
    ]}},
    {ad: 'canli4', gosteri: true, adim: 5, kod: YANDI, ortam: VUR, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bu script hasar olayına bağlı. Zombi vurunca dikkat diyor, ama kime?',
      ['Vuranı bir kutuya koyuyorum.', null, 0.2],
      ['Kutu boşsa bitiriyorum.', null, 0.2],
      ['Mesaja da vuranın adını ekliyorum.', null, 0.2],
      ['Çalıştırıyorum. İşte, zombinin adı geldi!', null, 0.3],
    ], i: [
      ['@0:zombi', 'tikla', 'calistir'], ['@0:dikkat', 'fare', 'sohbet'], ['@1:vuranı', 'ekle', 3, '    ' + VURAN], ['@2:boşsa', 'ekle', 6, '    ' + BOSSA], ['@3:vuranın', 'degistir', 9, '"§6Dikkat!"', '"§6Dikkat, bak kim: §f" + vuran.getName()'],
      ['@4:çalıştırıyorum', 'tikla', 'calistir'], ['@4:zombinin', 'kutla', 'sohbet'],
    ]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Hasar alan oyuncu, ona kimin vurduğunu okusun.',
      'Vuran yoksa hiçbir şey yazma. Düşen oyuncu hata görmesin.',
    ], i: [['@0:kimin', 'fare', '7:p.getName'], ['@0:kimin', 'isaret', '7:p.getName()'], ['@1:vuran', 'fare', '6:']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 5, kod: VURDU2, ortam: VUR, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Tetikleyici, şu olunca bu scripti çalıştır demektir.',
      'Bir kişiye yazmak başka, herkese yazmak başka.',
      'Mesajı iptal etmeden sor, bu benim işim mi?',
      'Hasarda bir alan vardır, bir de vuran. Vuran boş da gelebilir.',
    ], perde: {gorsel: OZET([['Tetikleyici: şu olunca çalıştır.', '@0:tetikleyici'], ['p.send bir kişiye, c.send herkese.', '@1'], ['Sor, sonra iptal et.', '@2'], ['subject hasarı alan, object vuran.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Scriptlerin artık oyuncuya cevap veriyor, eline sağlık! Sıradaki derste sıra bloklarda.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni'},
      durum: [
        {hata: true, kod: '(\\n|\\bc\\s*\\.)\\s*setMotion', ad: 's1-kimi', yer: '~setMotion'}, {hata: null, kod: 'setMotion\\s*\\(\\s*[^,()]*(,[^,()]*)?\\)', ad: 's1-uc', yer: '~setMotion'},
        {kod: 'setMotion\\s*\\(\\s*(0\\s*,\\s*0\\s*,\\s*[1-9]|[1-9][\\d.]*\\s*,\\s*0\\s*,\\s*0)', ad: 's1-yer', yer: '~setMotion'}, {neden: 'yana da gitti', ad: 's1-yana', yer: '~setMotion'}, {kod: 'setMotion', neden: 'y hızı 1', ad: 's1-hiz', yer: '~setMotion'},
      ],
    },
    2: {soru: ['s2-yine', 's2-dogru', 's2-hata'], ipucu: ['s2-ipucu']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni'},
      durum: [
        {hata: true, kod: '\\bc\\s*\\.\\s*sendTitle', ad: 's3-kime', yer: '~c.sendTitle'}, {hata: true, kod: 'getName\\(\\)\\s*"|"\\s*p\\s*\\.\\s*getName', ad: 's3-arti', yer: '~getName'},
        {kod: '"[^"\\n+]*p\\.getName\\(\\)[^"\\n+]*"', ad: 's3-tirnak', yer: '~getName'}, {kod: 'getName(?!\\s*\\()', ad: 'o-parantez', yer: '~getName'}, {neden: 'adı yok', ad: 's3-ad', yer: '~c.send'}, {neden: 'başlık çıkmadı', kod: '\\bc\\s*\\.\\s*send\\b', ad: 's3-baslik', yer: '~send('}, {neden: 'Başlıkta', ad: 's3-yazi', yer: '~sendTitle'},
        {neden: 'c\\.send kullan', kod: '\\bc\\s*\\.\\s*send\\b', ad: 's3-cumle', yer: '~c.send'}, {neden: 'c\\.send kullan', kod: 'sendTitle[\\s\\S]*p\\s*\\.\\s*send\\s*\\(|p\\s*\\.\\s*send\\s*\\([\\s\\S]*sendTitle', ad: 's3-herkes', yer: '~p.send('}, {neden: 'c\\.send kullan', kod: 'sendTitle', ad: 's3-haber', yer: '~p.sendTitle'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-ayni'},
      durum: [
        {hata: true, kod: '\\bif\\s+[^(\\s]', ad: 'o-sart', yer: '~if '}, {hata: true, kod: '\\bp\\s*\\.\\s*cancel', ad: 's4-kimi', yer: '~p.cancel'}, {hata: null, kod: 'mesaj\\s*[!=]=+\\s*!?\\s*can\\b', ad: 's4-tirnak', yer: '~if (mesaj'}, {hata: null, kod: '\\(\\s*mesaj\\s*=\\s*"', ad: 's4-tek', yer: '~if (mesaj'},
        {neden: 'cevap gelmedi', kod: 'mesaj\\s*!==?\\s*"\\s*!\\s*can\\s*"\\s*\\)\\s*\\{?\\s*return[\\s\\S]*p\\.send', ad: 's4-harf', yer: '~if (mesaj'}, {kod: 'mesaj\\s*[!=]==?\\s*"\\s*can', ad: 's4-unlem', yer: '~if (mesaj'}, {kod: 'mesaj\\s*===?\\s*"!can"\\s*\\)\\s*\\{?\\s*return', ad: 's4-ters', yer: '~if (mesaj'}, {kod: 'mesaj\\s*!==?\\s*"!can"\\s*\\)(?!\\s*\\{?\\s*return)', ad: 's4-bitir', yer: '~if (mesaj'},
        {kod: 'cancel\\s*\\([\\s\\S]*if\\s*\\(\\s*mesaj', ad: 's4-once', yer: '~c.cancel'}, {kod: '\\bcancel\\s*(;|\\n)', ad: 'o-parantez', yer: '~c.cancel'}, {kod: 'cancel\\s*\\(', yok: 'if\\s*\\(\\s*mesaj', ad: 's4-sartsiz', yer: '~c.cancel'},
        {kod: 'if\\s*\\(\\s*mesaj', yok: 'cancel', ad: 's4-iptalsiz', yer: '~p.send'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-ayni'},
      durum: [
        {hata: true, kod: '\\bif\\s+[^(\\s]', ad: 'o-sart', yer: '~if '}, {hata: true, kod: '=\\s*get(Object|Subject)', ad: 's5-c', yer: '~getObject'}, {hata: null, kod: 'getName(?!\\s*\\()', ad: 'o-parantez', yer: '~getName'},
        {hata: null, kod: 'vuran\\s*=\\s*(c\\s*\\.\\s*getSubject|p\\b)', ad: 's5-ayrik', yer: '~var vuran'}, {hata: null, kod: '\\bvuran\\s*\\.', yok: 'var\\s+vuran', ad: 's5-kutu', yer: '~vuran.'}, {hata: null, kod: 'if\\s*\\(\\s*vuran\\s*\\)\\s*\\{?\\s*return', ad: 's5-ters', yer: '~if (vuran'},
        {hata: null, kod: 'getObject', yok: 'isPlayer', ad: 's5-bekci', yer: '~p.send'}, {hata: null, kod: 'vuran\\.getName[\\s\\S]*if\\s*\\(\\s*!\\s*vuran', ad: 's5-gec', yer: '~if (!vuran'}, {hata: null, kod: '\\+\\s*vuran\\s*\\)', ad: 's5-ad', yer: '~+ vuran'},
        {kod: 'getObject[\\s\\S]*p\\s*\\.\\s*getName', ad: 's5-hala', yer: '~p.getName'}, {hata: null, kod: 'getObject', yok: 'if\\s*\\([^\\n]*vuran', ad: 's5-bos', yer: '~getObject'},
      ],
    },
  },
  tepki: {
    // Birkaç görevin ortak yanlışları
    'o-parantez': {c: ['Emrin sonundaki parantezler eksik. Parantez olmadan emir çalışmaz.'], i: [['@0', 'isaret', '$yer']]},
    'o-sart': {c: ['Şart parantez içine yazılır. Sorunun başına ve sonuna parantez koy.'], i: [['@0', 'isaret', '$yer']]},
    // 1: çubuk
    's1-dogru': {c: ['Uçtun! Sıradan bir çubuktu, artık güç eşyası. Sağ tıklayıp keyfini çıkar.'], i: [['@0', 'kutla', 'oyun'], ['@0:sağ', 'fare', 'tetik']]},
    's1-ayni': {c: ['Kanat sesi geldi, ama ayağın yerden kalkmadı. Sesin üstüne fırlatan satırı ekle.'], i: [['@0:ayağın', 'fare', 'oyun'], ['@0:sesin', 'fare', '7:p.play'], ['@0:sesin', 'isaret', '7:p.playStaticSound']]},
    's1-yer': {c: ['Oyuncu yana kaydı. Yukarı hız ortadaki sayıdır, biri oraya yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-yana': {c: ['Yükseldin, ama yana da gittin. Baştaki ve sondaki sayı sıfır olsun.'], i: [['@0', 'isaret', '$yer']]},
    's1-hiz': {c: ['Emir doğru, yalnız hız farklı. Ortadaki sayıyı bir yap.'], i: [['@0', 'isaret', '$yer']]},
    's1-uc': {c: ['Bu emir üç sayı ister. Yana, yukarı, yana, aralarında virgül.'], i: [['@0', 'isaret', '$yer']]},
    's1-kimi': {c: [['Kimi fırlatacağını yazmamışsın. Satırın başına p ve nokta koy.', 'Kimi fırlatacağını yazmamışsın. Satırın başına pe ve nokta koy.']], i: [['@0', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Ses satırının üstüne tek satır yeter. Üç sayının yalnız ortadaki bir, ötekiler sıfır.'], i: [['@0:üstüne', 'fare', '6:']]},
    's1-ipucu2': {c: ['Tüyde yazdığım satırın aynısı. Yalnız ortadaki sayı bir olacak.'], i: [['@0:satırı', 'fare', '6:']]},
    's1-goster': {gosteri: true, kod: ZIPLA, ortam: SAG, c: [['Sesin üstüne fırlatan satırı yazıyorum. Yanlar sıfır, orta bir.', null, 0.2], ['Çalıştırıyorum, hop!', null, 0.3], ['Sağ tıklıyorum, yine.', null, 0.6]], i: [
      ['@0:sesin', 'ekle', 6, '    ' + ZIP], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@2:sağ', 'tikla', 'tetik'], ['@2:sağ', 'olay', {tur: 'sagtik'}],
    ]},
    // 2: soru
    's2-dogru': {c: ['Doğru! Yer bir bloktur, onun kutusu da boş. Bazen çalışan, bazen çalışmayan eşyaların sırrı bu.']},
    's2-yine': {c: ['Yere bakarken havaya değil, bloğa tıklarsın. Onun kutusunda ne vardı?']},
    's2-hata': {c: ['Boş kutu hata vermez, ses de çıkarmaz. Öyleyse geriye ne kalıyor?']},
    's2-ipucu': {c: ['Yer hava mı, yoksa bir blok mu? O kutuyu doldurmuş muydun?']},
    // 3: giriş
    's3-dogru': {c: ['Başlık girene, haber herkese! Kapıda artık bir karşılayan var.'], i: [['@0', 'kutla', 'oyun'], ['@0:haber', 'fare', 'sohbet']]},
    's3-ayni': {c: ['Hoş geldin yazısı hâlâ sohbette. İki iş var, onu başlık yap ve herkese haber ver.'], i: [['@0:sohbette', 'fare', 'sohbet'], ['@0:başlık', 'isaret', '7:p.send("Hoş geldin!");']]},
    's3-baslik': {c: ['Başlık henüz çıkmadı. Hoş geldin yazısını sohbete değil, başlık emriyle gönder.'], i: [['@0:başlık', 'fare', 'oyun'], ['@0:hoş', 'isaret', '$yer']]},
    's3-haber': {c: ['Başlık tamam. Geriye, kimin geldiğini herkese söyleyen satır kaldı.'], i: [['@0:başlık', 'fare', 'oyun'], ['@0:satır', 'isaret', '$yer']]},
    's3-herkes': {c: [['Bu haberi yalnız giren oyuncu gördü, Ece görmedi. p yerine c ile gönder.', 'Bu haberi yalnız giren oyuncu gördü, Ece görmedi. Pe yerine ce ile gönder.']], i: [['@0', 'isaret', '$yer']]},
    's3-kime': {c: [['Başlık bir oyuncunun ekranına çıkar. Onu p ile gönder.', 'Başlık bir oyuncunun ekranına çıkar. Onu pe ile gönder.']], i: [['@0', 'isaret', '$yer']]},
    's3-ad': {c: ['Kim gelmiş, belli değil. Yazının başına oyuncunun adını ekle.'], i: [['@0:kim', 'fare', 'sohbet'], ['@0:yazının', 'isaret', '$yer']]},
    's3-tirnak': {c: ['Adı soran emir tırnağın içinde kalmış. Onu dışarı al ve artı işaretiyle bağla.'], i: [['@0', 'isaret', '$yer']]},
    's3-arti': {c: ['Ad ile yazı yan yana duramaz. Aralarına artı işareti koy.'], i: [['@0', 'isaret', '$yer']]},
    's3-cumle': {c: ['Herkese yazdın, yalnız cümle başka. Görevdeki gibi, sunucuya katıldı desin.'], i: [['@0:herkese', 'isaret', '$yer'], ['@0:görevdeki', 'fare', 'gorev']]},
    's3-yazi': {c: ['Başlık çıktı, içindeki yazı farklı. Görev hoş geldin yazsın istiyor.'], i: [['@0:yazı', 'isaret', '$yer'], ['@0:görev', 'fare', 'gorev']]},
    's3-ipucu': {c: ['İki satır gerekiyor. Biri girene başlık, öteki herkese sohbet yazısı.'], i: [['@0:girene', 'fare', '7:p.send']]},
    's3-ipucu2': {c: ['İyi oyunlar örneğinde ikisini de yazdım. Emirler aynı, yazılar farklı.'], i: [['@0:emirler', 'fare', '7:p.send'], ['@0:yazılar', 'fare', 'gorev']]},
    's3-goster': {gosteri: true, kod: KARSI, ortam: GIR, c: [['Hoş geldin satırını başlığa çeviriyorum.', null, 0.4], ['Altına herkese giden haberi yazıyorum.', null, 0.2], ['Çalıştırıyorum. İkisi de geldi.', null, 0.3]], i: [
      ['@0:çeviriyorum', 'degistir', 7, 'p.send("Hoş geldin!")', 'p.sendTitle("§6Hoş geldin!")'], ['@1:altına', 'ekle', 7, '    ' + HABER], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:ikisi', 'fare', 'sohbet'],
    ]},
    // 4: sohbet komutu
    's4-dogru': {c: ['Komutun çalışıyor, öteki mesajlara da dokunmadın. Altın kural budur.'], i: [['@0', 'kutla', 'sohbet'], ['@0:öteki', 'fare', 'sohbetKutusu']]},
    's4-ayni': {c: ['Şu an ne yazılsa cevap geliyor. Dokuzuncu satırdaki notun yerine, bitiren şartı yaz.'], i: [['@0:cevap', 'fare', 'sohbet'], ['@0:dokuzuncu', 'fare', '9://'], ['@0:dokuzuncu', 'isaret', '9:// mesaj "!can" değilse burada bitir']]},
    's4-ters': {c: ['Şartın ters, komut yazılınca bitiyor. Eşitse değil, farklıysa bitir.'], i: [['@0', 'isaret', '$yer']]},
    's4-tek': {c: ['Tek eşittir sormaz, kutuyu değiştirir. Farklı mı demek için ünlem ve iki eşittir yaz.'], i: [['@0', 'isaret', '$yer']]},
    's4-tirnak': {c: ['Komut bir yazıdır. Ünlemiyle birlikte iki tırnağın arasına al.'], i: [['@0', 'isaret', '$yer']]},
    's4-unlem': {c: ['Oyuncu bunu başında ünlemle yazıyor. Tırnağın içine ünlemi de koy.'], i: [['@0', 'isaret', '$yer']]},
    's4-bitir': {c: [['Şart doğru, ama bitirmiyor. Parantezden sonra return gelecek.', 'Şart doğru, ama bitirmiyor. Parantezden sonra ritörn gelecek.']], i: [['@0', 'isaret', '$yer']]},
    's4-once': {c: ['İptal sorudan önce çalışıyor, herkesin mesajı kayboluyor. O satırı şartın altına al.'], i: [['@0:iptal', 'isaret', '$yer'], ['@0:mesajı', 'fare', 'sohbet']]},
    's4-sartsiz': {c: ['İptal var, soru yok. Böyle kimse konuşamaz. Üstüne bitiren şartı ekle.'], i: [['@0:iptal', 'isaret', '$yer']]},
    's4-iptalsiz': {c: ['Şart tamam. Komut hâlâ sohbette görünüyor, altına iptal satırını ekle.'], i: [['@0:komut', 'fare', 'sohbet'], ['@0:iptal', 'isaret', '$yer']]},
    's4-harf': {c: ['Tırnağın içindeki komut birebir aynı değil. Küçük harfle, boşluksuz, başında ünlemle yaz.'], i: [['@0', 'isaret', '$yer']]},
    's4-kimi': {c: [['İptal edilen oyuncu değil, olay. p yerine c yaz.', 'İptal edilen oyuncu değil, olay. Pe yerine ce yaz.']], i: [['@0', 'isaret', '$yer']]},
    's4-ipucu': {c: ['İki satır yazacaksın. İlki farklıysa bitirir, ikincisi iptal eder.'], i: [['@0:ilki', 'fare', '9://']]},
    's4-ipucu2': {c: ['Selam komutundaki iki satırın aynısı. Yalnız tırnağın içi değişecek.'], i: [['@0:iki', 'fare', '9://'], ['@0:tırnağın', 'fare', 'gorev']]},
    's4-goster': {gosteri: true, kod: SOHBET, ortam: SOH, c: [['Notun yerine şartı yazıyorum.', null, 0.4], ['Altına iptali.', null, 0.2], ['Çalıştırıyorum, yalnız cevap geldi.', null, 0.2], ['Merhaba yazıyorum, o da yerinde duruyor.', null, 0.3]], i: [
      ['@0:yazıyorum', 'degistir', 9, NOT, SART], ['@1:iptali', 'ekle', 10, '    ' + IPT], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:cevap', 'fare', 'sohbet'], ['@3:merhaba', 'sohbetyaz', 'merhaba'],
    ]},
    // 5: kim vurdu
    's5-dogru': {c: ['Kim vurursa adı geliyor, düşünce de sessiz kalıyor. Son görev de tamam!'], i: [['@0', 'kutla', 'sohbet']]},
    's5-ayni': {c: ['Vuran diye kendi adını yazdı! Vuranı ayrı bir kutuya al, mesajda onun adını kullan.'], i: [['@0:adını', 'fare', 'sohbet'], ['@0:mesajda', 'isaret', '7:p.getName()']]},
    's5-bos': {c: ['Zombi vurunca doğru. Ama düşünce vuran boş gelir, script hata verir. Kutu boşsa bitiren satırı ekle.'], i: [['@0:zombi', 'fare', 'sohbet'], ['@0:kutu', 'isaret', '$yer']]},
    's5-gec': {c: ['Kontrol geç kalmış. Boş mu sorusunu mesajın üstüne al.'], i: [['@0', 'isaret', '$yer']]},
    's5-ters': {c: ['Şart ters, vuran varsa bitiyor. Başına ünlem koy.'], i: [['@0', 'isaret', '$yer']]},
    's5-c': {c: [['Vuranı kimden isteyeceğini yazmamışsın. Emrin başına c ve nokta koy.', 'Vuranı kimden isteyeceğini yazmamışsın. Emrin başına ce ve nokta koy.']], i: [['@0', 'isaret', '$yer']]},
    's5-ayrik': {c: [['İki kutuda da hasarı alan var. Vuranı getiren emrin sonunda object yazar.', 'İki kutuda da hasarı alan var. Vuranı getiren emrin sonunda obcekt yazar.']], i: [['@0', 'isaret', '$yer']]},
    's5-kutu': {c: ['vuran adında bir kutu açmamışsın. Oyuncu satırının altına, vuranı alan satırı ekle.'], i: [['@0:vuran', 'isaret', '$yer'], ['@0:oyuncu', 'fare', '3:var p']]},
    's5-hala': {c: ['Vuranı kutuya aldın, güzel. Mesajda hâlâ öteki kutu var, onu vuranla değiştir.'], i: [['@0:mesaj', 'isaret', '$yer']]},
    's5-ad': {c: ['Kutunun kendisini yazdırmışsın. Bize adı lazım, sonuna ad soran emri ekle.'], i: [['@0', 'isaret', '$yer']]},
    's5-bekci': {c: ['Bekçi satırı silinmiş. İnek de hasar alır, o yüzden bu satır lazım. Geri koy.'], i: [['@0:bekçi', 'isaret', '$yer']]},
    's5-ipucu': {c: ['Vuranı bir kutuya koy, boşsa bitir, mesajda onun adını yaz. Dikkat örneğindeki gibi.'], i: [['@0:kutuya', 'fare', '3:var p'], ['@0:mesajda', 'fare', '7:p.getName']]},
    's5-ipucu2': {c: ['Yeni kutu, oyuncu kutusunun altına. Boş mu sorusu bekçinin altına.'], i: [['@0:oyuncu', 'fare', '3:var p'], ['@0:bekçinin', 'fare', '5:if']]},
    's5-goster': {gosteri: true, kod: VURDU, ortam: VUR, c: [['Vuranı kutuya alıyorum.', null, 0.2], ['Boşsa bitir.', null, 0.2], ['Mesajda artık onun adı var.', null, 0.2], ['Çalıştırıyorum, zombi vurdu.', null, 0.3]], i: [
      ['@0:vuranı', 'ekle', 3, '    ' + VURAN], ['@1:boşsa', 'ekle', 6, '    ' + BOSSA], ['@2:onun', 'degistir', 9, 'p.getName()', 'vuran.getName()'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:zombi', 'fare', 'sohbet'],
    ]},
  },
  dene: {
    1: [
      ['s1-ayni', ZIPLA], ['s1-yer', K(BEKCI, '', 'p.setMotion(1, 0, 0);', SES)], ['s1-yana', K(BEKCI, '', 'p.setMotion(1, 1, 1);', SES)], ['s1-hiz', K(BEKCI, '', 'p.setMotion(0, 5, 0);', SES)], ['s1-uc', K(BEKCI, '', 'p.setMotion(0, 1);', SES)],
      ['s1-kimi', K(BEKCI, '', 'setMotion(0, 1, 0);', SES)], ['harf', K(BEKCI, '', 'p.setmotion(0, 1, 0);', SES)], ['parantez', K(BEKCI, '', 'p.setMotion(0, 1, 0;', SES)], ['s1-dogru', ZIPLA2],
    ],
    2: [['s2-yine', 0], ['s2-hata', 2], ['s2-dogru', 1]],
    3: [
      ['s3-ayni', KARSI], ['s3-baslik', K(BEKCI, '', 'p.send("Hoş geldin!");', HABER)], ['s3-haber', K(BEKCI, '', BAS)], ['s3-herkes', K(BEKCI, '', BAS, HABER.replace('c.send', 'p.send'))], ['s3-kime', K(BEKCI, '', BAS.replace('p.', 'c.'), HABER)],
      ['s3-ad', K(BEKCI, '', BAS, 'c.send("sunucuya katıldı.");')], ['s3-tirnak', K(BEKCI, '', BAS, 'c.send("p.getName() sunucuya katıldı.");')], ['s3-arti', K(BEKCI, '', BAS, 'c.send(p.getName() " sunucuya katıldı.");')],
      ['s3-cumle', K(BEKCI, '', BAS, 'c.send(p.getName() + " geldi!");')], ['s3-yazi', K(BEKCI, '', 'p.sendTitle("Selam!");', HABER)], ['harf', K(BEKCI, '', BAS.replace('sendTitle', 'sendtitle'), HABER)], ['o-parantez', K(BEKCI, '', BAS, 'c.send(p.getName + " sunucuya katıldı.");')], ['s3-dogru', KARSI2],
    ],
    4: [
      ['s4-ayni', SOHBET], ['s4-iptalsiz', SK(SART, '', CAN)], ['s4-sartsiz', SK(IPT, CAN)], ['s4-once', SK(IPT, SART, '', CAN)], ['s4-ters', SK(SART.replace('!==', '==='), '', IPT, CAN)], ['s4-tek', SK(SART.replace('!==', '='), '', IPT, CAN)],
      ['s4-tirnak', SK('if (mesaj !== !can) return;', '', IPT, CAN)], ['s4-unlem', SK('if (mesaj !== "can") return;', '', IPT, CAN)], ['s4-bitir', SK('if (mesaj !== "!can")', '', IPT, CAN)], ['o-parantez', SK(SART, '', 'c.cancel;', CAN)],
      ['s4-kimi', SK(SART, '', 'p.cancel();', CAN)], ['o-sart', SK('if mesaj !== "!can" return;', '', IPT, CAN)], ['s4-harf', SK('if (mesaj !== "!Can") return;', '', IPT, CAN)], ['yorumda', SK('// ' + SART, '', '// ' + IPT, CAN)], ['s4-dogru', SOHBET2],
    ],
    5: [
      ['s5-ayni', VURDU], ['s5-bos', B(VURAN, '', BEKCI, '', KIM)], ['s5-gec', B(VURAN, '', BEKCI, '', KIM, BOSSA)], ['s5-ters', B(VURAN, '', BEKCI, 'if (vuran) return;', '', KIM)], ['s5-ayrik', B('var vuran = c.getSubject();', '', BEKCI, BOSSA, '', KIM)],
      ['s5-kutu', B('', BEKCI, '', KIM)], ['s5-hala', B(VURAN, '', BEKCI, BOSSA, '', 'p.send("§cSana vuran: §f" + p.getName());')], ['s5-ad', B(VURAN, '', BEKCI, BOSSA, '', KIM.replace('.getName()', ''))], ['s5-bekci', B(VURAN, '', BOSSA, '', KIM)], ['s5-c', B('var vuran = getObject();', '', BEKCI, BOSSA, '', KIM)], ['o-parantez', B(VURAN, '', BEKCI, BOSSA, '', KIM.replace('getName()', 'getName'))], ['s5-dogru', VURDU2],
    ],
  },
});
