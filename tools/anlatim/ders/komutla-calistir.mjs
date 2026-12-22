// 12. ders: /mp script ve /mp state. Biçim: ../OKU.md (panel adımları, komut kutusu)
import {GIRIS, KOY3, OZET, S, UCLU, ders} from './sahne/arac.mjs';
const MERHABA = [
  'function main(c)', '{', '    c.getSubject().send("§aBen main fonksiyonuyum.");', '}', '',
  'function selamla(c)', '{', '    var p = c.getSubject();', '', '    p.send("§eSelam " + p.getName() + "!");', '}', '',
  'function vedala(c)', '{', '    c.getSubject().send("§7Görüşürüz.");', '}',
];
const KUTLAMA = [
  'function main(c)', '{', '    var p = c.getSubject();', '', '    p.sendTitle("§6Tebrikler!");', '}', '',
  'function konfeti(c)', '{', '    var p = c.getSubject();', '', '    p.send("§d* konfeti *");', '}',
];
const ODUL = [
  'function main(c)', '{', '    var p = c.getSubject();', '', '    if (!p || !p.isPlayer()) return;', '',
  '    p.setXp(p.getXpLevel() + 1, 0);', '    p.sendMessage("§aÖdülün: 1 seviye!");', '}',
];
const ODUL2 = ODUL.map((x) => x.replace('sendMessage', 'send'));
// Gösterideki başka bozuk script: öğrencinin göreviyle aynı yanlış olmasın
const CAN = ['function main(c)', '{', '    var p = c.getSubject();', '', '    p.setHp(p.getMaxHp());', '    p.sendTitel("§aCanın doldu!");', '}'];
const M = S({merhaba: MERHABA}), KUT = S({kutlama: KUTLAMA}), OD = S({odul: ODUL}), CN = S({can: CAN}), BOS = {scripts: {}};
const SOH = {kontrol: ['sohbet']}, DEF = {...SOH, defterGoster: true}, AKSAM = {...DEF, defter: {puan: 3, deneme: 99}}, ODO = {...SOH, seviye: 3};
const EX = '/mp script exec @s ', ST = '/mp state ';
/** Beş işin ilk n tanesi */
const BES = [EX + 'kutlama', EX + 'kutlama konfeti', ST + 'add @s puan 7', ST + 'clear @s deneme', ST + 'set ~ etkinlik 1'];
const yaz = (...l) => l.map((x) => ['sohbet', x]);

export default ders({
  slug: 'komutla-calistir', no: 12, seviye: 'kolay', baslik: 'Komutla çalıştır, defteri komutla oku',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kurulum: KUT, ortam: AKSAM, duzen: 'oyun', on: 0.9, art: 0.8, c: [
      'Bu derste sunucunu, paneli hiç açmadan, sohbete yazdığın tek satırla yöneteceksin.',
      ['Bak, sohbet kutusuna bir komut yazıyorum.', null, 0.2],
      ['Kutlama scripti anında çalıştı! Şimdi de puana yedi ekliyorum.', null, 0.2],
      ['Şimdi deftere bak. Puan üçtü, on oldu.', null, 0.3],
    ], i: [
      ['@0:sohbete', 'fare', 'sohbetKutusu'], ['@1:yazıyorum', 'sohbetyaz', BES[0]], ['@2:anında', 'kutla', 'oyun'], ['@2:yedi', 'sohbetyaz', BES[2]],
      ['@3:deftere', 'fare', 'defter'], ['@3:deftere', 'isaret', 'defter', '@son'],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: M, ortam: SOH, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste scriptini panelden çalıştırdın. Bugün aynı işi tek satırla yapacağız.',
      'Script çalıştırmayı, oyuncunun defterine yazmayı ve hatayı komutla okumayı öğreneceksin.',
    ], perde: {gorsel: GIRIS(12, 'Kolay', 'Komutla çalıştır, defteri komutla oku', [['Scripti komutla çalıştırmak', '@1:script'], ['Oyuncunun defterine yazmak', '@1:oyuncunun'], ['Hatayı komutla okumak', '@1:hatayı']])}},
    {ad: 'neden', kisim: 'anlat', bolum: 'Neden komut', gosteri: true, adim: 1, kurulum: M, ortam: SOH, duzen: 'tahta', on: 0.6, art: 0.7, c: [
      'Panelde bir scripti denemek dört iş ister. Aç, bul, çalıştır, kapat.',
      'Komut ise sohbete yazdığın tek satırlık emirdir.',
      ['Hepsi eğik çizgiyle başlar. Yanındaki mp de bu komut Mappet için demektir.', 'Hepsi eğik çizgiyle başlar. Yanındaki me pe de bu komut Mappet için demektir.'],
    ], perde: {gorsel: [
      {t: 'kagit', x: 110, y: 190, w: 640, baslik: 'Panelle', isler: [['Paneli aç', '@0:aç'], ['Scripti bul', '@0:bul'], ['Çalıştır', '@0:çalıştır'], ['Paneli kapat', '@0:kapat']]},
      {t: 'buyuk', x: 940, w: 860, y: 230, yazi: 'Komutla', punto: 90, an: '@1', r: 'yesil'},
      {t: 'kod', x: 940, y: 390, w: 860, punto: 62, an: '@1:tek', satirlar: ['/mp script exec …']},
      {t: 'etiket', x: 1060, y: 510, yazi: 'Mappet’in komutu', an: '@2:mp', r: 'turuncu', yer: 'alt', uzak: 70},
    ]}},
    {ad: 'satir', kisim: 'anlat', bolum: 'Komutu parçala', gosteri: true, adim: 1, kurulum: M, ortam: SOH, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'İşte bütün satır. Baştaki üç kelime hep aynı kalır, Mappet’e bir script çalıştır der.',
      'Sonrası senin cevapların. Kimin için, hangi script ve hangi fonksiyon?',
      ['Son kelimeyi yazmazsan main fonksiyonu çalışır.', 'Son kelimeyi yazmazsan meyn fonksiyonu çalışır.'],
    ], perde: {gorsel: [
      {t: 'parcali', x: 100, y: 330, w: 1720, punto: 78, gir: 4, parcalar: [['/mp script exec', 'bir script çalıştır', '@0:baştaki', 'mavi', 'ust'], [' '], ['@s', 'kimin için?', '@1:kimin', 'turuncu'], [' '], ['merhaba', 'hangi script?', '@1:hangi', 'yesil', 'ust'], [' '], ['selamla', 'hangi fonksiyon?', '@1:hangi#2', 'pembe']]},
      {t: 'buyuk', y: 760, yazi: 'selamla yazmazsan main çalışır', punto: 72, an: '@2:main', r: 'sari'},
    ]}},
    {ad: 'hedef', kisim: 'anlat', gosteri: true, adim: 1, kurulum: M, ortam: SOH, duzen: 'tahta', art: 1, c: [
      ['Kimin için sorusuna hedef denir. @s, komutu yazan kişi, yani sen.', 'Kimin için sorusuna hedef denir. Et se, komutu yazan kişi, yani sen.'],
      ['@p, en yakındaki oyuncu. İstersen bir oyuncunun adını da yazarsın.', 'Et pe, en yakındaki oyuncu. İstersen bir oyuncunun adını da yazarsın.'],
      'Dalga işareti ise hiç kimse. Komutu o zaman sunucunun kendisi çalıştırır.',
    ], perde: {gorsel: UCLU([
      ['@s', '@s komutu yazan', '@0:kimin', {sohbet: [['@0:komutu', '§eSelam Oyuncu!']]}],
      ['@p', '@p en yakındaki', '@1', {canlilar: [{tur: 'player', x: 0.4, z: 6.4, yon: 175, ad: 'Ece'}, {tur: 'player', x: -2.6, z: 12, yon: 170}]}],
      ['~', '~ kimse, sunucu', '@2', {canlilar: []}],
    ])}},
    {ad: 'canli1', kisim: 'anlat', bolum: 'Komutla çalıştır', gosteri: true, adim: 1, kurulum: M, ortam: SOH, duzen: 'oyun', on: 0.5, art: 0.8, c: [
      'Oyunun altındaki kutuya yazıyorum. Üstünde öneriler çıkıyor, Sekme tuşu kalanını tamamlar.',
      ['Fonksiyon adı yazmadım, o yüzden main konuştu.', 'Fonksiyon adı yazmadım, o yüzden meyn konuştu.', 0.2],
      ['Şimdi aynı satırın sonuna bir ad daha ekliyorum.', null, 0.2],
      ['Bu kez yalnızca o fonksiyon çalıştı.', null, 0.3],
    ], i: [
      ['@0:kutuya', 'sohbetyaz', EX + 'merhaba'], ['@1:main', 'fare', 'sohbet'], ['@2:sonuna', 'sohbetyaz', EX + 'merhaba vedala'], ['@3:yalnızca', 'fare', 'sohbet'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', on: 0.5, c: [
      'Sıra sende. merhaba scriptini komutla, kendin için çalıştır.',
      'Sonra aynı satırı bir daha yaz, bu kez selamla fonksiyonu konuşsun.',
    ], i: [['@0:komutla', 'fare', 'sohbetKutusu'], ['@0:komutla', 'isaret', 'sohbetKutusu']]},
    {ad: 'hedefsiz', bolum: 'Hedefi unutma', gosteri: true, adim: 1, kurulum: M, ortam: SOH, duzen: 'oyun', on: 0.5, art: 0.6, c: [
      'En sık yapılan yanlışı bilerek yapıyorum. Kimin için olduğunu yazmıyorum.',
      ['Mappet ilk sıraya hep hedefi bekler. merhaba adında bir oyuncu aradı ve bulamadı.', null, 0.3],
    ], i: [['@0:yazmıyorum', 'sohbetyaz', '/mp script exec merhaba selamla'], ['@1:ilk', 'fare', 'sohbet']]},
    {ad: 'soru', soru: 2, duzen: 'soru', on: 0.5, c: ['Kısa bir soru. Hedef yerine dalga işareti yazsaydık, sence ne olurdu?']},
    {ad: 'defter', bolum: 'Oyuncunun defteri', gosteri: true, adim: 3, kurulum: BOS, ortam: DEF, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Mappet her oyuncu için kalıcı bir defter tutar. Her satırında bir ad ve bir değer durur.',
      ['Bu satırlara state denir, durum demek. Oyuncu çıksa da silinmez.', 'Bu satırlara steyt denir, durum demek. Oyuncu çıksa da silinmez.'],
      'İlk komut değeri yazar. İkincisi üstüne ekler, üçüncüsü eksiltir.',
      'Sonuncusu da defteri sohbete döker, içinde ne varsa görürsün.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 1330, y: 190, boy: 400, ad: 'puan', r: 'turuncu', deger: [[8, '0'], ['@2:yazar', '10'], ['@2:ekler', '15'], ['@2:eksiltir', '10']], not: 'defterde bir satır'},
      {t: 'buyuk', x: 110, w: 1060, y: 330, yazi: 'Oyuncunun defteri', punto: 100, an: 4, son: '@0:ad-6'},
      {t: 'buyuk', x: 110, w: 1060, y: 330, yazi: 'puan = 0', punto: 120, an: '@0:ad', son: '@1:oyuncu-6', r: 'sari', alt: 'bir ad, bir değer', altAn: '@0:değer'},
      {t: 'buyuk', x: 110, w: 1060, y: 330, yazi: 'Oyuncu çıksa da durur', punto: 92, an: '@1:oyuncu', son: '@2-6', r: 'yesil'},
      {t: 'kod', x: 110, y: 190, w: 1060, punto: 60, an: '@2', satirlar: ['/mp state set @s puan 10'], r: 'yesil'},
      {t: 'kod', x: 110, y: 370, w: 1060, punto: 60, an: '@2:ikincisi', satirlar: ['/mp state add @s puan 5'], r: 'mavi'},
      {t: 'kod', x: 110, y: 550, w: 1060, punto: 60, an: '@2:üçüncüsü', satirlar: ['/mp state sub @s puan 5'], r: 'pembe'},
      {t: 'kod', x: 110, y: 730, w: 1060, punto: 60, an: '@3', satirlar: ['/mp state print @s'], r: 'sari'},
    ]}},
    {ad: 'defter2', gosteri: true, adim: 3, kurulum: BOS, ortam: DEF, duzen: 'oyun', art: 0.8, c: [
      'Canlı deneyelim. Defterime yirmi altın yazıyorum.',
      ['Defterde yeni bir satır belirdi. Üstüne beş ekliyorum.', null, 0.2],
      ['Yirmi beş oldu! Yazarken hep aynı sıra var. Hedef, ad, sayı.', null, 0.3],
    ], i: [
      ['@0:yirmi', 'sohbetyaz', ST + 'set @s altin 20'], ['@1:satır', 'fare', 'defter'], ['@1:beş', 'sohbetyaz', ST + 'add @s altin 5'],
      ['@2:yirmi', 'fare', 'defter'], ['@2:yirmi', 'isaret', 'defter', '@2:yazarken'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Defterine puan adıyla on yaz, sonra üstüne beş ekle.',
      'En son defteri sohbete dök, bakalım kaç yazıyor.',
    ], i: [['@0:defterine', 'fare', 'sohbetKutusu'], ['@0:defterine', 'isaret', 'sohbetKutusu'], ['@1:sohbete', 'fare', 'sohbet']]},
    {ad: 'odul', bolum: 'Neden çalışmadı', gosteri: true, adim: 4, kurulum: CN, ortam: ODO, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Bir oyuncu, ödülüm gelmedi diyor. Senin panelinde ise kırmızı satır yok.',
      'Çünkü hata senin ekranında değil, onun oyununda oldu. Mappet son hataları saklar, komutla sorarsın.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 130, y: 110, w: 800, h: 560, ad: 'Ece’nin oyunu', bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3, goster: 0, sohbet: [['@0:ödülüm', '§f<Ece> ödülüm gelmedi']]},
      {t: 'oyun', x: 990, y: 110, w: 800, h: 560, ad: 'Senin oyunun', bak: [[0, -1.5, -2, 14, 4]], canlilar: [{tur: 'player', x: -2.2, z: 5.6, yon: 165, ad: 'Ece'}], goster: '@0:senin'},
      {t: 'buyuk', x: 990, w: 800, y: 700, yazi: 'Kırmızı satır yok', punto: 64, an: '@0:kırmızı', son: '@1:mappet-6'},
      {t: 'buyuk', x: 130, w: 800, y: 700, yazi: 'Hata burada oldu', punto: 64, an: '@1:onun', son: '@1:mappet-6', r: 'pembe'},
      {t: 'kod', x: 330, y: 730, w: 1260, punto: 70, an: '@1:mappet', satirlar: ['/mp script errors odul'], r: 'yesil'},
    ]}},
    {ad: 'hata2', gosteri: true, adim: 4, kurulum: CN, ortam: ODO, duzen: 'oyun', on: 0.4, art: 0.8, c: [
      'Başka bir bozuk scriptle deneyelim, onu çalıştırıyorum.',
      ['Hata haberi geldi. Ayrıntısını soruyorum, komutun sonuna scriptin adını yazıyorum.', null, 0.2],
      ['Mappet altıncı satır diyor, yanında da nedeni yazıyor.', null, 0.3],
    ], i: [['@0:çalıştırıyorum', 'sohbetyaz', EX + 'can'], ['@1:hata', 'fare', 'sohbet'], ['@1:soruyorum', 'sohbetyaz', '/mp script errors can'], ['@2:altıncı', 'fare', 'sohbet'], ['@2:altıncı', 'isaret', 'sohbet', '@son']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. odul scriptini kendin için çalıştır, hatasını komutla oku.',
      'Sonra paneli aç, o satırı düzelt ve kaydet.',
    ], i: [['@0:kendin', 'fare', 'sohbetKutusu'], ['@0:kendin', 'isaret', 'sohbetKutusu'], ['@1:paneli', 'fare', 'panel:panelAc']]},
    {ad: 'sil', bolum: 'Beş iş, beş komut', gosteri: true, adim: 5, kurulum: KUT, ortam: AKSAM, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Son görevden önce iki bilgi. Silme komutunda satırın adını yazarsan, yalnız o satır gider.',
      'Adı unutursan bütün defter silinir! Buna dikkat et.',
      'Hedefe dalga işareti koyarsan sunucunun ortak defteri açılır. Oradaki değeri herkes paylaşır.',
    ], perde: {gorsel: [
      {t: 'kod', x: 90, y: 110, w: 860, punto: 48, an: '@0:silme', son: '@2-6', satirlar: ['/mp state clear @s deneme'], r: 'yesil'},
      {t: 'kod', x: 1010, y: 110, w: 820, punto: 48, an: '@1', son: '@2-6', satirlar: ['/mp state clear @s'], r: 'pembe'},
      {t: 'kutu', x: 190, y: 300, boy: 280, ad: 'puan', deger: [[-20, '3']], gir: '@0:silme', goster: '@0:silme', gizle: '@2-6', r: 'yesil'}, {t: 'kutu', x: 550, y: 300, boy: 280, ad: 'deneme', deger: [[-20, '99']], gir: '@0:silme', goster: '@0:silme', gizle: '@0:gider', r: 'turuncu'},
      {t: 'kutu', x: 1100, y: 300, boy: 280, ad: 'puan', deger: [[-20, '3']], gir: '@1', goster: '@1', gizle: '@1:silinir'}, {t: 'kutu', x: 1460, y: 300, boy: 280, ad: 'deneme', deger: [[-20, '99']], gir: '@1', goster: '@1', gizle: '@1:silinir+6'},
      {t: 'buyuk', x: 90, w: 860, y: 740, yazi: 'Yalnız deneme gitti', punto: 62, an: '@0:gider', son: '@2-6', r: 'yesil'}, {t: 'buyuk', x: 1010, w: 820, y: 740, yazi: 'Hepsi gitti!', punto: 62, an: '@1:silinir', son: '@2-6', r: 'pembe'},
      {t: 'buyuk', y: 330, yazi: 'İki bilgi', punto: 150, an: 4, son: '@0:silme-4'},
      {t: 'parcali', x: 260, y: 300, w: 1400, punto: 80, gir: '@2', goster: '@2', parcalar: [['/mp state set '], ['~', 'sunucunun defteri', '@2:dalga', 'mavi'], [' etkinlik 1']]},
      {t: 'buyuk', y: 680, yazi: 'Herkes aynı değeri görür', punto: 76, an: '@2:herkes', r: 'mavi'},
    ]}},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Sunucunda bir akşam, seni beş küçük iş bekliyor.',
      'Hepsini sohbet kutusundan yap. İstediğin işten başlayabilirsin.',
    ], i: [['@0:beş', 'fare', 'gorev'], ['@1:sohbet', 'fare', 'sohbetKutusu'], ['@1:sohbet', 'isaret', 'sohbetKutusu']]},
    {ad: 'sira6', bolum: 'Kendi oyununda yap', gorev: 6, duzen: 'soru', on: 0.5, c: [
      'Aynılarını kendi oyununda da dene. Komut bloğu, düğmesine basılınca bir komutu çalıştıran bloktur.',
      ['Onu bir oyuncu yazmadığı için orada @s yoktur, yerine @p yazarsın.', 'Onu bir oyuncu yazmadığı için orada et se yoktur, yerine et pe yazarsın.'],
    ], i: [['@0:kendi', 'fare', 'madde-0'], ['@0:komut', 'fare', 'madde-2'], ['@1:yerine', 'fare', 'madde-3'], ['@1:yerine', 'isaret', 'madde-3']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 1, kurulum: M, ortam: SOH, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Script komutunda ilk sıra her zaman hedefindir.',
      ['@s sen, @p en yakındaki, dalga işareti sunucu.', 'Et se sen, et pe en yakındaki, dalga işareti sunucu.'],
      'Defter komutları yazar, ekler, eksiltir, döker ve siler.',
      'Bir script çalışmadıysa nedenini de komutla sorarsın.',
    ], perde: {gorsel: OZET([['exec: kimin için, hangi script.', '@0:script'], ['@s ben, @p en yakın, ~ sunucu.', '@1'], ['state set, add, sub, print, clear.', '@2:defter'], ['script errors: hangi satır, neden.', '@3:bir']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık panel açmadan çok iş görürsün, eline sağlık! Sıradaki derste bu deftere scriptin kendisi yazacak.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu'], goster: 's1-goster', baska: false, kod: MERHABA.join('\n'), tani: {hata: 'o-fonksiyon', mainyok: 'o-fonksiyon', taninmadi: 'o-fonksiyon'},
      kilavuz: [{ad: 'k1-main', bitti: {yapti: '^komut:/?mp script exec \\S+ merhaba( main)?$'}}, {ad: 'k1-selamla', bitti: {yapti: '^komut:/?mp script exec \\S+ merhaba selamla$'}}],
      durum: [
        {sohbet: 'Kullanım: /mp script exec', ad: 'o-eksik'}, {sohbet: '" bulunamadı\\. İlk', ad: 'o-hedef'},
        {sohbet: 'alt komutu yok|Kullanım: /mp( script)? <', ad: 'o-kelime'}, {sohbet: 'kimlikli script eksik', ad: 'o-script'}, {sohbet: 'Görüşürüz', ad: 's1-vedala'},
        {sohbet: 'Selam .*!', neden: 'main fonksiyonunun', ad: 's1-ters'}, {sohbet: '^$', neden: 'main fonksiyonunun', ad: 'o-egik'},
      ],
    },
    2: {soru: ['s2-dogru', 's2-herkes', 's2-calismaz'], ipucu: ['s2-ipucu']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu'], goster: 's3-goster', baska: false,
      kilavuz: [{ad: 'k3-yaz', bitti: {yapti: '^komut:/?mp state set (@s|@p|(?!~)\\S+) puan '}}, {ad: 'k3-ekle', bitti: {yapti: '^komut:/?mp state add (@s|@p|(?!~)\\S+) puan '}}, {ad: 'k3-dok', bitti: {yapti: '^komut:/?mp state print \\S+'}}],
      durum: [
        {sohbet: 'Kullanım: /mp state (set|add|sub|print|clear)', ad: 'o-dortlu'}, {sohbet: 'alt komutu yok|Kullanım: /mp( state)? <', ad: 'o-kelime'}, {sohbet: 'durumları ".*" bulunamadı', ad: 'o-hedef'},
        {sohbet: 'geçerli bir sayı değil|Anahtarı \\d+ olan', ad: 's3-sira'}, {neden: 'puan 5 oldu', sohbet: 'olarak ayarlandı', ad: 's3-uzerine'},
        {neden: 'puan (?!0 |10 )', ad: 's3-fazla'}, {neden: 'puan 0 oldu', sohbet: 'Anahtarı (?!puan )', ad: 's3-ad'}, {neden: 'puan 0 oldu', sohbet: 'Anahtarı puan .*(ayarlandı|iken)', ad: 's3-kendi'}, {sohbet: '^$', neden: 'puan 0 oldu', ad: 'o-egik'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false, kod: ODUL2.join('\n'), tani: {taninmadi: 's4-emir', bos: 'k4-panel'},
      kilavuz: [
        {ad: 'k4-calistir', bitti: [{yapti: '^komut:/?mp script exec \\S+ odul'}, {yok: 'sendMessage'}]}, {ad: 'k4-sor', bitti: {yapti: '^komut:/?mp script errors'}},
        {ad: 'k4-panel', bitti: [{acik: true}, {yok: 'sendMessage'}]}, {ad: 'k4-duzelt', bitti: {yok: 'sendMessage'}}, {ad: 'k4-kaydet', bitti: {kod: '^$'}},
      ],
      durum: [
        {sohbet: 'Kullanım: /mp script exec', ad: 'o-eksik'}, {sohbet: '"odul" bulunamadı', ad: 'o-hedef'}, {sohbet: 'alt komutu yok|Kullanım: /mp( script)? <', ad: 'o-kelime'}, {sohbet: 'kimlikli script eksik', ad: 'o-script'},
        {yok: 'sendMessage', neden: 'Önce hatayı sor', ad: 's4-oku'}, {neden: 'yazı gelmedi', ad: 's4-silindi'}, {sohbet: '^$', neden: 'Önce hatayı sor', ad: 'o-egik'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu'], goster: 's5-goster', baska: false, kod: KUTLAMA.join('\n'), tani: {hata: 'o-fonksiyon', mainyok: 'o-fonksiyon', taninmadi: 'o-fonksiyon'},
      kilavuz: [
        {ad: 'k5-kutlama', bitti: {yapti: '^komut:/?mp script exec \\S+ kutlama( main)?$'}}, {ad: 'k5-konfeti', bitti: {yapti: '^komut:/?mp script exec \\S+ kutlama konfeti$'}},
        {ad: 'k5-puan', bitti: [{yapti: '^komut:/?mp state add (?!~)\\S+ puan 7$'}, {yapti: '^komut:/?mp state set (?!~)\\S+ puan 10$'}]}, {ad: 'k5-deneme', bitti: {yapti: '^komut:/?mp state clear (?!~)\\S+ deneme$'}}, {ad: 'k5-etkinlik', bitti: {yapti: '^komut:/?mp state set ~ etkinlik 1$'}},
      ],
      durum: [
        {sohbet: 'Tüm değerler', ad: 's5-hepsi'}, {sohbet: 'Kullanım: /mp script exec', ad: 'o-eksik'}, {sohbet: 'Kullanım: /mp state (set|add|sub|print|clear)', ad: 'o-dortlu'},
        {sohbet: '"\\S+" bulunamadı', ad: 'o-hedef'}, {sohbet: 'alt komutu yok|Kullanım: /mp( script| state)? <', ad: 'o-kelime'}, {sohbet: '"konfeti" kimlikli', ad: 's5-konfeti'}, {sohbet: 'kimlikli script eksik', ad: 'o-script'},
        {sohbet: 'geçerli bir sayı değil|Anahtarı \\d+ olan', ad: 's3-sira'}, {neden: 'puan 3 oldu', sohbet: 'Anahtarı puan', ad: 's5-hedef'}, {neden: 'puan \\d+ oldu', sohbet: 'Anahtarı puan', ad: 's5-puan'},
        {neden: 'Sunucunun defterinde', sohbet: 'Anahtarı etkinlik', ad: 's5-hedef'}, {neden: 'deneme satırı', sohbet: 'Anahtarı deneme', ad: 's5-hedef'},
        {sohbet: '^$', neden: 'kutlama scripti', ad: 'o-egik'},
      ],
    },
    6: {dogru: ['s6-dogru']},
  },
  tepki: {
    // Birkaç görevde ortak olan komut yanlışları
    'o-egik': {c: ['Bu yazı sohbete gitti, komut sayılmadı. Komutun en başına eğik çizgi koy.'], i: [['@0:sohbete', 'fare', 'sohbet'], ['@0:başına', 'fare', 'sohbetKutusu']]},
    'o-kelime': {c: ['Mappet bu kelimeyi tanımadı. Bildiklerini sohbete yazdı, oradan bakıp düzelt.'], i: [['@0:sohbete', 'fare', 'sohbet'], ['@0:sohbete', 'isaret', 'sohbet']]},
    'o-eksik': {c: ['Komutta bir bilgi eksik kaldı. İki şey yazılmalı, kimin için ve hangi script.'], i: [['@0:komutta', 'fare', 'sohbet'], ['@0:kimin', 'fare', 'sohbetKutusu']]},
    'o-dortlu': {c: ['Komutta bir bilgi eksik kaldı. Sıra hep aynı, hedef, ad, sayı. Hedefi atlamış olabilirsin.'], i: [['@0:komutta', 'fare', 'sohbet'], ['@0:sıra', 'fare', 'sohbetKutusu']]},
    'o-hedef': {c: [['Mappet ilk sıradaki kelimeyi oyuncu adı sandı ve bulamadı. Oraya @s yaz, yani kendini.', 'Mappet ilk sıradaki kelimeyi oyuncu adı sandı ve bulamadı. Oraya et se yaz, yani kendini.']], i: [['@0:ilk', 'fare', 'sohbet'], ['@0:oraya', 'fare', 'sohbetKutusu']]},
    'o-script': {c: ['Bu adda bir script yok. Adını harfi harfine yaz, hepsi küçük harf.'], i: [['@0:bu', 'fare', 'sohbet'], ['@0:adını', 'fare', 'sohbetKutusu']]},
    'o-fonksiyon': {c: ['Script hata verdi. Hedef kendin mi, sondaki fonksiyonun adı harfi harfine doğru mu, bir bak.'], i: [['@0:hata', 'fare', 'sohbet']]},
    // 1: scripti çalıştır
    's1-dogru': {c: ['İşte bu! Aynı scriptin içinden istediğin fonksiyonu seçip konuşturdun.'], i: [['@0', 'kutla', 'sohbet']]},
    'k1-main': {c: ['Oyunun altındaki kutuya eğik çizgi yazarak başla. Kendin için, merhaba scriptini çalıştır.'], i: [['@0:kutuya', 'fare', 'sohbetKutusu'], ['@0:kutuya', 'isaret', 'sohbetKutusu']]},
    'k1-selamla': {c: ['İlk komut tamam. Aynı satırı bir daha yaz, sonuna bir boşluk ve selamla ekle.'], i: [['@0:ilk', 'fare', 'sohbet'], ['@0:aynı', 'fare', 'sohbetKutusu'], ['@0:aynı', 'isaret', 'sohbetKutusu']]},
    's1-ipucu': {c: ['Eğik çizgi yazınca kutunun üstünde öneriler çıkar. Birine dokun, kelimeyi o tamamlasın.'], i: [['@0:kutunun', 'fare', 'sohbetKutusu'], ['@0:kutunun', 'isaret', 'sohbetKutusu']]},
    's1-vedala': {c: ['Bu da çalıştı, ama vedalaşan fonksiyon konuştu. Biz selam vereni arıyoruz.'], i: [['@0:vedalaşan', 'fare', 'sohbet']]},
    's1-ters': {c: ['selamla konuştu, güzel. Şimdi sondaki adı yazmadan bir kez daha çalıştır, asıl fonksiyon da konuşsun.'], i: [['@0:selamla', 'fare', 'sohbet'], ['@0:şimdi', 'fare', 'sohbetKutusu']]},
    's1-goster': {gosteri: true, kurulum: M, ortam: SOH, c: [['Kendim için merhaba scriptini çalıştırıyorum.', null, 0.2], ['Aynı satırın sonuna selamla ekliyorum.', null, 0.2], ['İkisi de konuştu.', null, 0.3]], i: [['@0:merhaba', 'sohbetyaz', EX + 'merhaba'], ['@1:selamla', 'sohbetyaz', EX + 'merhaba selamla'], ['@2:ikisi', 'fare', 'sohbet']]},
    // 2: ~ sorusu
    's2-dogru': {c: ['Doğru! Script çalışır ama ortada oyuncu yoktur, kutu boş kalır. Bekçi satırını bu yüzden yazıyoruz.']},
    's2-herkes': {c: ['Dalga işareti herkes değil, hiç kimse demek. Script yalnız bir kez çalışır.']},
    's2-calismaz': {c: ['Komutun yazılışı doğru, sunucu işleri böyle çalıştırılır. Asıl soru, script oyuncuyu arayınca ne bulur?']},
    's2-ipucu': {c: ['Dalga işareti hiç kimse demekti. Başlatan kimse yoksa, oyuncu kutusunun içinde ne olur?']},
    // 3: defter
    's3-dogru': {c: ['On beş! Bu satır artık kalıcı. Görevler, puanlar, bekleme süreleri, hepsi böyle bir deftere yazılır.'], i: [['@0', 'kutla', 'sohbet'], ['@0:satır', 'fare', 'defter']]},
    'k3-yaz': {c: ['İlk iş on yazmak. set kelimesinden sonra sırayla hedef, puan ve on gelir.'], i: [['@0:sırayla', 'fare', 'sohbetKutusu'], ['@0:sırayla', 'isaret', 'sohbetKutusu']]},
    'k3-ekle': {c: [['Puanın defterde. Üstüne beş koymak için set yerine add yaz.', 'Puanın defterde. Üstüne beş koymak için set yerine ed yaz.']], i: [['@0:defterde', 'fare', 'defter'], ['@0:yerine', 'fare', 'sohbetKutusu']]},
    'k3-dok': {c: ['Geriye defteri sohbete dökmek kaldı. print kelimesinden sonra yalnız hedef gelir.'], i: [['@0:geriye', 'fare', 'sohbetKutusu'], ['@0:geriye', 'isaret', 'sohbetKutusu']]},
    's3-ipucu': {c: [['Üçü de aynı başlar, eğik çizgi, mp ve state. Yazmak için set, eklemek için add, dökmek için print gelir.', 'Üçü de aynı başlar, eğik çizgi, me pe ve steyt. Yazmak için set, eklemek için ed, dökmek için print gelir.']], i: [['@0:aynı', 'fare', 'sohbetKutusu'], ['@0:aynı', 'isaret', 'sohbetKutusu']]},
    's3-sira': {c: ['Adla sayı yer değiştirmiş. Hedeften sonra satırın adı, en sonda sayı gelir.'], i: [['@0:adla', 'fare', 'sohbet'], ['@0:hedeften', 'fare', 'sohbetKutusu']]},
    's3-uzerine': {c: ['Yazma komutu üstüne eklemez, eskisini siler. Yeniden on yaz, beşi ekleme komutuyla koy.'], i: [['@0:eskisini', 'fare', 'defter']]},
    's3-fazla': {c: ['Puan on beş olmadı. Sorun değil, yazma komutuyla yeniden on yaz, sonra bir kez beş ekle.'], i: [['@0:puan', 'fare', 'defter']]},
    's3-ad': {c: ['Bir satır yazıldı, ama adı puan değil. Aynısını puan adıyla yaz.'], i: [['@0:satır', 'fare', 'defter']]},
    's3-kendi': {c: ['Değer yazıldı, ama senin puan satırına değil. Hedef kendin olsun, puan da hep küçük harf.'], i: [['@0:değer', 'fare', 'defter'], ['@0:hedef', 'fare', 'sohbetKutusu']]},
    's3-goster': {gosteri: true, kurulum: BOS, ortam: DEF, c: [['On yazıyorum.', null, 0.2], ['Üstüne beş ekliyorum.', null, 0.2], ['Son olarak defteri döküyorum.', null, 0.2], ['Puan on beş.', null, 0.2]], i: [['@0:yazıyorum', 'sohbetyaz', ST + 'set @s puan 10'], ['@1:beş', 'sohbetyaz', ST + 'add @s puan 5'], ['@2:defteri', 'sohbetyaz', ST + 'print @s'], ['@3:puan', 'fare', 'sohbet']]},
    // 4: hatayı komutla oku
    's4-dogru': {c: ['Komutla sordun, satırı öğrendin, panelde düzelttin. Ödül artık geliyor!'], i: [['@0', 'kutla', 'oyun']]},
    'k4-calistir': {c: ['İlk iş scripti görmek. odul scriptini sohbet kutusundan, kendin için çalıştır.'], i: [['@0:sohbet', 'fare', 'sohbetKutusu'], ['@0:sohbet', 'isaret', 'sohbetKutusu']]},
    'k4-sor': {c: ['Bir hata olduğunu biliyoruz. Ayrıntısını soran komut soldaki görevde yazıyor, sonunda odul var.'], i: [['@0:hata', 'fare', 'sohbet'], ['@0:soldaki', 'fare', 'gorev'], ['@0:sonunda', 'isaret', 'sohbetKutusu']]},
    'k4-panel': {c: ['Mappet sekizinci satırı gösterdi. Şimdi paneli aç, düzeltme orada.'], i: [['@0:paneli', 'fare', 'panel:panelAc'], ['@0:paneli', 'isaret', 'panel:panelAc']]},
    'k4-duzelt': {c: ['Sekizinci satırdaki emrin adını değiştir. Sohbete yazan kısa olanı kullan, adı yalnızca send.'], i: [['@0:sekizinci', 'fare', '8:sendMessage'], ['@0:sekizinci', 'isaret', '8:sendMessage']]},
    'k4-kaydet': {c: ['Satır düzelmiş görünüyor. Kaydet düğmesine bas, sunucu da yenisini görsün.'], i: [['@0:kaydet', 'fare', 'panel:kaydet'], ['@0:kaydet', 'isaret', 'panel:kaydet']]},
    's4-emir': {c: ['Sekizinci satırda Mappet’in tanımadığı bir emir var. Hatayı komutla oku, sonra paneli açıp o emri düzelt.'], i: [['@0:sekizinci', 'fare', 'sohbet'], ['@0:paneli', 'fare', 'panel:panelAc']]},
    's4-oku': {c: ['Satırı düzeltmişsin bile! Geriye hata sorma komutunu bir kez yazmak kaldı.'], i: [['@0:hata', 'fare', 'sohbetKutusu'], ['@0:hata', 'isaret', 'sohbetKutusu']]},
    's4-silindi': {c: ['Hata gitti, ama yazı da gitti. Satırı silme, yalnızca emrin adını düzelt.']},
    's4-goster': {gosteri: true, kurulum: OD, ortam: ODO, c: [
      ['Çalıştırıyorum.', null, 0.2], ['Hata haberi geldi, ayrıntısını soruyorum.', null, 0.2], ['Sekizinci satır. Paneli açıyorum, emrin adını kısaltıyorum ve kaydediyorum.', null, 0.2], ['Yeniden çalıştırıyorum.', null, 0.2], ['Ödül geldi!', null, 0.3],
    ], i: [
      ['@0:çalıştırıyorum', 'sohbetyaz', EX + 'odul'], ['@1:soruyorum', 'sohbetyaz', '/mp script errors odul'], ['@2:sekizinci', 'fare', 'sohbet'], ['@2:paneli', 'panelbas', 'panelAc'], ['@2:emrin', 'degistir', 8, 'sendMessage', 'send'],
      ['@2:kaydediyorum', 'panelbas', 'kaydet'], ['@3', 'panelkapat'], ['@3:çalıştırıyorum', 'sohbetyaz', EX + 'odul'], ['@4', 'fare', 'sohbet'],
    ]},
    // 5: beş iş
    's5-dogru': {c: ['Beş iş, beş komut, sıfır panel! Artık sunucuda dururken çok iş görürsün.'], i: [['@0', 'kutla', 'oyun']]},
    'k5-kutlama': {c: ['Kutlama scriptiyle başla, kendin için çalıştır.'], i: [['@0:kutlama', 'fare', 'sohbetKutusu'], ['@0:kutlama', 'isaret', 'sohbetKutusu']]},
    'k5-konfeti': {c: ['Kutlama oldu. Aynı satırın sonuna konfeti ekle, ikinci fonksiyon da çalışsın.'], i: [['@0:sonuna', 'fare', 'sohbetKutusu'], ['@0:sonuna', 'isaret', 'sohbetKutusu']]},
    'k5-puan': {c: ['Puan işi duruyor. Yazmak yerine üstüne yedi ekle.'], i: [['@0:puan', 'fare', 'defter'], ['@0:üstüne', 'fare', 'sohbetKutusu']]},
    'k5-deneme': {c: [['Deneme satırı hâlâ defterde. Silmek için clear yaz, sonuna satırın adını eklemeyi unutma.', 'Deneme satırı hâlâ defterde. Silmek için kliir yaz, sonuna satırın adını eklemeyi unutma.']], i: [['@0:deneme', 'fare', 'defter'], ['@0:silmek', 'fare', 'sohbetKutusu']]},
    'k5-etkinlik': {c: ['Geriye sunucunun ortak defteri kaldı. Hedef yerine dalga işareti koy, etkinlik değerini bir yap.'], i: [['@0:hedef', 'fare', 'sohbetKutusu'], ['@0:hedef', 'isaret', 'sohbetKutusu']]},
    's5-ipucu': {c: ['Görevin beş maddesine sırayla bak. İlk ikisi script komutu, öteki üçü defter komutu.'], i: [['@0:görevin', 'fare', 'gorev']]},
    's5-konfeti': {c: ['konfeti ayrı bir script değil, kutlama scriptinin içindeki bir fonksiyon. Kutlama adını da yaz, konfeti en sonda dursun.'], i: [['@0:kutlama#2', 'fare', 'sohbetKutusu']]},
    's5-hepsi': {c: ['Satırın adını yazmayınca bütün defter silindi, puan da gitti. Baştan kur düğmesine bas, temiz bir akşamla yeniden dene.'], i: [['@0:bütün', 'fare', 'defter'], ['@0:baştan', 'fare', 'panel:bastan'], ['@0:baştan', 'isaret', 'panel:bastan']]},
    's5-puan': {c: ['Puan on olmalıydı, üçün üstüne yedi. Yazma komutu eklemez, eskisini siler. On yazıp düzeltebilirsin.'], i: [['@0:puan', 'fare', 'defter']]},
    's5-hedef': {c: ['Değer yanlış deftere gitti. Puan ve deneme senin defterinde, etkinlik ise sunucunun.'], i: [['@0:değer', 'fare', 'defter'], ['@0:puan', 'fare', 'sohbetKutusu']]},
    's5-goster': {gosteri: true, kurulum: KUT, ortam: AKSAM, c: [
      ['İki script komutuyla başlıyorum. İkincinin sonunda konfeti var.', null, 0.2], ['Puana yedi ekliyorum.', null, 0.2], ['Deneme satırını adıyla siliyorum.', null, 0.2], ['Son olarak dalga işaretiyle sunucunun defterine yazıyorum.', null, 0.2],
    ], i: [['@0:script', 'sohbetyaz', BES[0]], ['@0:ikincinin', 'sohbetyaz', BES[1]], ['@1:yedi', 'sohbetyaz', BES[2]], ['@2:adıyla', 'sohbetyaz', BES[3]], ['@3:sunucunun', 'sohbetyaz', BES[4]], ['@3:yazıyorum', 'fare', 'defter']]},
    's6-dogru': {c: ['Hepsini gerçek oyunda da yaptın! Artık düğmeye basan herkes için script çalıştırabiliyorsun.']},
  },
  dene: {
    1: [
      ['k1-main', [['ipucu']]], ['o-egik', yaz('mp script exec @s merhaba')], ['o-eksik', yaz('/mp script exec merhaba')], ['o-hedef', yaz('/mp script exec s merhaba')],
      ['o-kelime', yaz('/mp exec @s merhaba')], ['o-script', yaz('/mp script exec @s Merhaba')], ['o-fonksiyon', yaz('/mp script exec @s merhaba Selamla')], ['s1-vedala', yaz('/mp script exec @s merhaba vedala')],
      ['s1-ters', yaz('/mp script exec @s merhaba selamla')], ['s1-dogru', yaz('/mp script exec @s merhaba')],
    ],
    2: [['s2-herkes', 1], ['s2-calismaz', 2], ['s2-dogru', 0]],
    3: [
      ['k3-yaz', [['ipucu']]], ['o-dortlu', yaz('/mp state set puan 10')], ['o-hedef', yaz('/mp state set puan puan 10')], ['s3-sira', yaz('/mp state set @s 10 puan')], ['s3-ad', yaz('/mp state set @s skor 10')], ['s3-kendi', yaz('/mp state set ~ puan 10')],
      ['s3-fazla', yaz('/mp state add @s puan 5')], ['s3-uzerine', yaz('/mp state set @s puan 10', '/mp state set @s puan 5')], ['s3-fazla', yaz('/mp state set @s puan 10', '/mp state sub @s puan 5')], ['k3-dok', [['sohbet', '/mp state set @s puan 15'], ['ipucu']]], ['s3-dogru', yaz('/mp state print @s')],
    ],
    4: [
      ['k4-calistir', [['ipucu']]], ['o-hedef', yaz('/mp script exec odul main')], ['s4-emir', yaz('/mp script exec @s odul')], ['k4-sor', [['ipucu']]], ['k4-panel', yaz('/mp script errors odul')], ['k4-duzelt', [['bas', 'panelAc'], ['ipucu']]],
      ['harf', [['kod', ODUL.map((x) => x.replace('sendMessage', 'Send'))], ['bas', 'kaydet']]], ['s4-silindi', [['kod', ODUL.filter((x) => !/sendMessage/.test(x))], ['bas', 'kaydet']]], ['s4-dogru', [['kod', ODUL2], ['bas', 'kaydet']]],
    ],
    5: [
      ['k5-kutlama', [['ipucu']]], ['s5-konfeti', yaz('/mp script exec @s konfeti')], ['o-fonksiyon', yaz('/mp script exec @s kutlama Konfeti')], ['s5-hedef', yaz('/mp state add ~ puan 7')], ['s5-puan', yaz('/mp state set @s puan 7')],
      ['s5-hedef', yaz('/mp state set @s etkinlik 1')], ['s5-hepsi', yaz('/mp state clear @s')], ['k5-konfeti', [['bas', 'bastan'], ['sohbet', BES[0]], ['ipucu']]],
      ['k5-etkinlik', [...yaz(...BES.slice(1, 4)), ['ipucu']]], ['s5-dogru', yaz(BES[4])],
    ],
  },
});
