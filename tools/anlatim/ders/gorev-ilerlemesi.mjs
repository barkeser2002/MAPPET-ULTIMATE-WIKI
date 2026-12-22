// 52. ders: günlük görev 2, ilerlemeyi say. Ölen kim, öldüren kim; yalnız zombiler; tam bitince bir kez. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, UCLU, ders} from './sahne/arac.mjs';
/** main içindeki satırlar */
const M = (...s) => ['function main(c)', '{', ...s.map((x) => (x ? '    ' + x : x)), '}'];
// ---- 1. kod: kim, kimi öldürdü ----
const OLEN = 'var olen = c.getSubject(),', P1 = '    p = c.getSubject();', P2 = '    p = c.getObject();', BEKCI = 'if (!p || !p.isPlayer()) return;', YAZ = 'p.send("§e" + olen.getName() + " öldürdün");';
const K1 = (p, ...s) => M(OLEN, p, '', ...s, YAZ), B1 = K1(P1), C1 = K1(P2, BEKCI, ''), K1B = (b) => K1(P2, b, '');
// ---- 2. ve 3. kod: say, bitince kutla ----
const TABLO = 'var GOREV = { tur: "minecraft:zombie", ad: "Zombi", adet: 5 };', TUR = 'if (olen.getEntityId() !== GOREV.tur) return;', DEF = 'var defter = p.getStates();', VARMI = 'if (!defter.has("gunluk_gun")) return;', ADD = 'var sayi = defter.add("gunluk_sayi", 1);', CUBUK = 'p.sendActionBar("§e" + GOREV.ad + ": §f" + sayi + " / " + GOREV.adet);';
const K2 = (tur, varmi, son) => [TABLO, '', ...M(OLEN, P2, '', BEKCI, ...(tur ? [tur] : []), '', DEF, '', ...(varmi ? [varmi, ''] : []), ADD, ...(son ? ['', son] : []))], B2 = K2(), C2 = K2(TUR, VARMI, CUBUK);
const DOLU = 'if (defter.getNumber("gunluk_sayi") >= GOREV.adet) return;', TAMSA = 'if (sayi === GOREV.adet)', SURE = 'p.sendTitleDurations(5, 40, 10);', BAS = 'p.sendTitle("§aGörev tamam!");', SES = 'p.playStaticSound("minecraft:entity.player.levelup", 1, 1);';
const BLOK = (sart = TAMSA) => ['', sart, '{', ...[SURE, BAS, SES].map((x) => '    ' + x), '}'];
const K3 = (dolu, blok = [], arka = []) => [TABLO, '', ...M(OLEN, P2, '', BEKCI, TUR, '', DEF, '', VARMI, ...(dolu ? [dolu] : []), '', ADD, ...arka, '', CUBUK, ...blok)], C3 = K3(DOLU, BLOK());
// ---- Ortamlar ----
const ZOM3 = [['zombie', 2, 3.4], ['zombie', 0.4, 5], ['zombie', -1.4, 4]], ISK = [['skeleton', 2, 3.6], ['skeleton', 0.4, 5], ['skeleton', -1.4, 4.2], ['skeleton', 3.6, 5.6], ['skeleton', -2.8, 5.8], ['villager', 5, 8]];
const G = (sayi, varliklar = ZOM3) => ({tetik: 'oldur', varliklar, defter: {gunluk_gun: '2026-1-1', gunluk_sayi: sayi, gunluk_odul: 0}, defterGoster: true}), IS = {tetik: 'oldur', oldur: 'skeleton', varliklar: ISK}, VUR = 'tetik/oldur';
// ---- Örnek kodlar ----
const AD1 = 'c.send("§7Ölen: §f" + olen.getName());', TUTANAK = M('var olen = c.getSubject();', '');
const SAYAC = (emir) => M('var p = c.getObject(),', '    defter = p.getStates();', '', 'var sayi = defter.add("iskelet_sayi", 1);', '', `p.${emir}("§bİskelet: §f" + sayi);`);
const DOKUN = M(OLEN, P2, '', 'if (p.isPlayer())', '{', '    ' + YAZ, '}');
// ---- Tahta ----
const V = (tur, x, z, ek) => ({tur, x, z, yon: 180, ...ek}), TOZ = (an, x, z) => [an, 'cloud', x, 64.9, z, 16, 0.4, 0.2], BAK = [[0, 0.3, 0.8, 0, 5]];

export default ders({
  slug: 'gorev-ilerlemesi', no: 52, seviye: 'orta', baslik: 'Günlük görev 2: ilerlemeyi say',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: C3, ortam: G(3), duzen: 'oyun', on: 0.9, art: 0.8, c: [
      'Bu dersin sonunda, öldürdüğün zombiler sayılacak. Üçü tamam, iki tane kaldı.',
      ['Birini indiriyorum. Dört bölü beş, eşyaların hemen üstünde.', null, 0.3],
      ['Beşincisi de gitti. Görev tamam!', null, 0.6],
    ], i: [['@0:zombiler', 'fare', 'oyun'], ['@0:üçü', 'fare', 'defter'], ['@1:birini', 'panelbas', VUR], ['@1:eşyaların', 'fare', 'hotbar'], ['@2:beşincisi', 'panelbas', VUR], ['@2:görev', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 3, kod: C3, ortam: G(3), duzen: 'oyun', art: 0.9, c: [
      ['Bir zombi daha, bir de inek. Sayı beşte durdu, kutlama da tekrar etmedi.', null, 0.2],
    ], i: [['@0:zombi', 'panelbas', VUR], ['@0:inek', 'olay', {tur: 'oldur', varlik: 'cow'}], ['@0:sayı', 'fare', 'defter'], ['@0:sayı', 'isaret', 'defter']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: {tetik: 'oldur'}, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste görevin defterini açtık, ama sayı hep sıfırda kaldı.',
      'Bugün her ölümü dinleyeceğiz. Doğru kişiye, doğru yaratık için, doğru kadar sayacağız.',
    ], perde: {gorsel: GIRIS(52, 'Orta', 'Günlük görev 2: ilerlemeyi say', [['Kim, kimi öldürdü', '@1:kişiye'], ['Yalnız zombiler', '@1:yaratık'], ['Tam bitince, bir kez', '@1:kadar']])}},
    {ad: 'tutanak', kisim: 'anlat', bolum: 'Ölüm tutanağı', gosteri: true, adim: 1, kod: B1, ortam: {tetik: 'oldur'}, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Bir yaratık ölünce Mappet scriptini çalıştırır, eline de küçük bir tutanak verir. Ölen kim, öldüren kim.',
      'Ölen, bildiğimiz emirle gelir. Bu kez oyuncu değil, ölen yaratıktır.',
      'Öldüren ise yeni bir emirle. Sen vurduysan, bu kutuda sen varsın.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 90, w: 860, h: 880, ad: 'Köy', gir: 4, bak: BAK, elde: [[0, 'iron_sword']], vur: ['@0:ölünce-3'], canlilar: [...KOY3.slice(2), V('zombie', 0.3, 4.6, {bit: '@0:ölünce'})], parcacik: [TOZ('@0:ölünce', 0.3, 4.6)]},
      {t: 'kagit', x: 1040, y: 120, w: 780, baslik: 'Ölüm tutanağı', gir: '@0:küçük', goster: '@0:küçük', isler: [['Ölen: zombi', '@0:ölen'], ['Öldüren: sen', '@0:öldüren']], okuma: [[1, '@1'], [2, '@2']]},
      {t: 'kod', x: 1040, y: 560, w: 780, punto: 62, an: '@1:emirle', satirlar: ['c.getSubject()']}, {t: 'kod', x: 1040, y: 740, w: 780, punto: 62, an: '@2:yeni', r: 'turuncu', satirlar: ['c.getObject()']},
    ]}},
    {ad: 'canli1', kisim: 'anlat', gosteri: true, adim: 1, kod: TUTANAK, ortam: IS, duzen: 'esit', on: 0.5, art: 0.8, c: [
      ['Ölenin adını yazdırıyorum, sonra bir iskelet indiriyorum. Tutanak doğru, ölen iskelet.', null, 0.3],
      ['Şimdi öldüreni de soralım. Aynı kalıp, yalnız emir değişti.', null, 0.2],
      ['Bir iskelet daha. Bak, bu sefer oyuncunun adı da çıktı!', null, 0.2],
    ], i: [
      ['@0:ölenin', 'ekle', 4, '    ' + AD1], ['@0:sonra', 'duzen', 'oyun'], ['@0:indiriyorum', 'panelbas', VUR], ['@0:ölen#2', 'fare', 'sohbet'], ['@1', 'duzen', 'esit'], ['@1:öldüreni', 'ekle', 3, '    var vuran = c.getObject();'], ['@1:aynı', 'ekle', 6, '    c.send("§7Öldüren: §f" + vuran.getName());'],
      ['@2', 'duzen', 'oyun'], ['@2:iskelet', 'panelbas', VUR], ['@2:oyuncunun', 'fare', 'sohbet'], ['@2:çıktı', 'kutla', 'sohbet'],
    ]},
    {ad: 'uc', kisim: 'anlat', bolum: 'Öldüren boş olabilir', gosteri: true, adim: 1, kod: B1, ortam: {tetik: 'oldur'}, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Üç ayrı ölüm düşün. Birincisini sen vurdun, öldüren bir oyuncu.',
      'İkincisi uçurumdan düştü. Onu kimse öldürmedi, tutanakta o satır boş.',
      'Üçüncüsünü bir iskelet vurdu. Öldüren var, ama oyuncu değil.',
    ], perde: {gorsel: [
      {t: 'buyuk', y: 400, yazi: 'Kim öldürdü?', punto: 170, an: 4, son: '@0:birincisini-6', r: 'sari'},
      ...UCLU([
        ['Sen vurdun', 'oyuncu', '@0:birincisini', {bak: BAK, elde: [[0, 'iron_sword']], vur: ['@0:vurdun'], canlilar: [V('zombie', 0.3, 4.4, {bit: '@0:vurdun+3'})], parcacik: [TOZ('@0:vurdun+3', 0.3, 4.4)]}],
        ['Uçurumdan düştü', 'boş', '@1', {bak: BAK, canlilar: [V('zombie', 0.3, 4.4, {bit: '@1:düştü'})], parcacik: [TOZ('@1:düştü', 0.3, 4.4)]}],
        ['İskelet vurdu', 'oyuncu değil', '@2', {bak: BAK, canlilar: [V('zombie', -0.7, 4.6, {bit: '@2:vurdu'}), V('skeleton', 1.4, 4.9, {salla: ['@2:vurdu-3']})], parcacik: [TOZ('@2:vurdu', -0.7, 4.6)]}],
      ]),
    ]}},
    {ad: 'bekci', kisim: 'anlat', bolum: 'Kapıdaki bekçi', gosteri: true, adim: 1, kod: B1, ortam: {tetik: 'oldur'}, duzen: 'tahta', on: 0.4, art: 0.8, c: [
      'Bu yüzden kapıya iki soruluk bir bekçi koyuyoruz. Birincisi, öldüren boş mu?',
      'İkincisi, oyuncu değil mi? Biri bile evetse script sessizce biter.',
      'Sorular soldan sağa sorulur. Boş olana oyuncu musun dersen script hata verir, o yüzden boş sorusu solda.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 160, y: 300, w: 1600, punto: 72, gir: 4, parcalar: [['if ('], ['!p', 'boş mu?', '@0:boş', 'turuncu'], [' || '], ['!p.isPlayer()', 'oyuncu değil mi?', '@1:oyuncu', 'mavi', 'ust'], [') '], ['return;', 'biter', '@1:biter', 'yesil']]},
      {t: 'buyuk', x: 160, w: 1600, y: 680, yazi: 'Soldan sağa', punto: 130, r: 'sari', an: '@2:soldan', alt: 'boş sorusu hep solda', altAn: '@2:boş#2'},
    ]}},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 1, kod: DOKUN, ortam: {tetik: 'oldur'}, duzen: 'kod', c: ['Küçük bir deneme. Zombi uçurumdan düştü, öldüren kutusu boş. Bu script tam nerede hata verir? Üstüne dokun.'],
      dokun: {dogru: ['6:p.isPlayer()', '6:if (p.isPlayer())'], yakin: ['4:p = c.getObject()', '8:p.send'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-kutu', baska: 'dokun-uzak'}}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu script iki kutuya da öleni koymuş. İkincisine öldüreni al.',
      'Sonra kapıya bekçiyi koy. Öldüren boşsa ya da oyuncu değilse, script sessizce bitsin.',
    ], i: [['@0:script', 'fare', '3:c.getSubject()'], ['@0:ikincisine', 'fare', '4:c.getSubject()'], ['@0:ikincisine', 'isaret', '4:' + P1.trim()], ['@1:kapıya', 'fare', '6:p.send']]},
    // ---- Yalnız zombiler ----
    {ad: 'kapilar', kisim: 'anlat', bolum: 'Saymadan önce', gosteri: true, adim: 2, kod: B2, ortam: G(2), duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Lunaparkta hız trenine binerken kapıda sorarlar. Boyun yetiyor mu, biletin var mı, yer var mı.',
      'Saymadan önce biz de aynısını yapıyoruz. Doğru yaratık mı, oyuncunun görevi var mı, sayı dolmuş mu.',
      'Tutmayanı kapıdan çeviririz, geriye yalnız sayılacak olan kalır.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 110, y: 170, w: 820, baslik: 'Hız treni', gir: 4, isler: [['Boyun yetiyor mu?', '@0:boyun'], ['Biletin var mı?', '@0:biletin'], ['Yer var mı?', '@0:yer']]},
      {t: 'kagit', x: 990, y: 170, w: 820, baslik: 'Zombi sayacı', gir: '@1', goster: '@1', isler: [['Doğru yaratık mı?', '@1:doğru'], ['Görevi var mı?', '@1:görevi'], ['Sayı dolmuş mu?', '@1:sayı']], okuma: [[1, '@2'], [2, '@2:kapıdan'], [3, '@2:geriye']]},
      {t: 'buyuk', y: 790, yazi: 'Tutmayan kapıdan döner', punto: 100, r: 'yesil', an: '@2'},
    ]}},
    {ad: 'turad', kisim: 'anlat', gosteri: true, adim: 2, kod: B2, ortam: G(2), duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Doğru yaratık mı derken isme bakma. Şu ineğe isim etiketiyle Zombie adını taktım.',
      'İsmine bakan script kanar, ineği zombi diye sayar.',
      'Türü ise hiç değişmez, onu da bu emir verir.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 90, w: 900, h: 880, ad: 'Köy', gir: 4, bak: [[0, 0.3, 1.2, 0, 6]], canlilar: [V('cow', 0.3, 5, {bit: '@0:isim'}), V('cow', 0.3, 5, {bas: '@0:isim', ad: 'Zombie'})]},
      {t: 'kod', x: 1080, y: 130, w: 760, punto: 60, an: '@0:isim', r: 'pembe', satirlar: ['olen.getName()']}, {t: 'buyuk', x: 1080, w: 760, y: 290, yazi: 'Zombie', punto: 110, r: 'pembe', an: '@0:zombie', alt: 'kandırır', altAn: '@1:kanar'},
      {t: 'kod', x: 1080, y: 580, w: 760, punto: 60, an: '@2', r: 'yesil', satirlar: ['olen.getEntityId()']}, {t: 'buyuk', x: 1080, w: 760, y: 740, yazi: 'minecraft:cow', punto: 90, r: 'yesil', an: '@2:türü', alt: 'değişmez', altAn: '@2:değişmez'},
    ]}},
    {ad: 'gorevi', kisim: 'anlat', gosteri: true, adim: 2, kod: B2, ortam: G(2), duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Görevi var mı sorusunun cevabı da defterde. Dün görevi başlatırken gün sayfasını yazmıştık.',
      'O sayfa varsa oyuncu görevi almıştır, sayarız.',
      'Ece köye yeni geldi, görevi almadı. Zombi öldürse de defterine dokunmayız.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 130, y: 110, w: 760, baslik: 'Senin defterin', gir: 4, isler: [['gunluk_gun', '@0:gün'], ['gunluk_sayi', '@0:gün+6'], ['gunluk_odul', '@0:gün+12']], okuma: [[1, '@1']]},
      {t: 'kagit', x: 1030, y: 110, w: 760, baslik: 'Ece’nin defteri', gir: '@2', goster: '@2', isler: [['sayfa yok', '@2:almadı']]},
      {t: 'buyuk', x: 130, w: 760, y: 640, yazi: 'say', punto: 110, r: 'yesil', an: '@1:sayarız'}, {t: 'buyuk', x: 1030, w: 760, y: 640, yazi: 'sayma', punto: 110, r: 'pembe', an: '@2:dokunmayız'},
      {t: 'kod', x: 60, y: 840, w: 900, punto: 56, an: '@1:varsa', r: 'turuncu', satirlar: ['defter.has("gunluk_gun")']},
    ]}},
    {ad: 'cubuk', kisim: 'anlat', bolum: 'Sohbet mi, çubuk mu', gosteri: true, adim: 2, kod: SAYAC('send'), ortam: {...IS, defterGoster: true}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bu script iskeletleri sayıyor. Şu emir hem bir artırır, hem yeni sayıyı verir.',
      ['Üç iskelet indiriyorum. Bir, iki, üç. Sohbet şimdiden doldu!', null, 0.3],
      ['Aksiyon çubuğuna yazalım. İki tane daha indiriyorum. Yazı kendi üstüne yazılıyor, iz bırakmıyor.', null, 0.2],
    ], i: [
      ['@0:sayıyor', 'fare', '6:add'], ['@0:artırır', 'isaret', '6:defter.add("iskelet_sayi", 1)', '@1'], ['@0:yeni', 'fare', '6:sayi'], ['@1', 'duzen', 'oyun'], ['@1:bir', 'panelbas', VUR], ['@1:iki', 'panelbas', VUR], ['@1:üç#2', 'panelbas', VUR], ['@1:doldu', 'fare', 'sohbet'],
      ['@2', 'duzen', 'esit'], ['@2:çubuğuna', 'degistir', 8, 'p.send(', 'p.sendActionBar('], ['@2:iki', 'duzen', 'oyun'], ['@2:tane', 'panelbas', VUR], ['@2:indiriyorum', 'panelbas', VUR], ['@2:yazı', 'fare', 'hotbar'], ['@2:iz', 'kutla', 'hotbar'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Sayaç şimdi her ölümü sayıyor, ineği bile. Üstüne iki bekçi koy.',
      'Biri türe baksın. Öteki deftere, gün sayfası yoksa oyuncunun görevi de yoktur. Sonra sayıyı aksiyon çubuğunda göster.',
    ], i: [['@0:sayaç', 'fare', '12:add'], ['@0:bekçi', 'fare', '8:return'], ['@1:türe', 'fare', '1:tur'], ['@1:deftere', 'fare', '10:defter'], ['@1:sonra', 'fare', '12:sayi']]},
    // ---- Tam bitince, bir kez ----
    {ad: 'yedibes', kisim: 'anlat', bolum: 'Yedi bölü beş', gosteri: true, adim: 3, kod: C2, ortam: G(4), duzen: 'oyun', on: 0.5, art: 0.8, c: [
      ['Dördü tamam, bir zombi daha. Beş bölü beş, güzel.', null, 0.3],
      ['Devam ediyorum. Altı bölü beş. Yedi bölü beş! Bu sayaç durmayı bilmiyor.', null, 0.3],
      'Üçüncü bekçi burada lazım. Sayı dolduysa, artırmadan çevir.',
    ], i: [['@0:dördü', 'fare', 'defter'], ['@0:zombi', 'panelbas', VUR], ['@0:beş', 'fare', 'hotbar'], ['@1:devam', 'panelbas', VUR], ['@1:yedi', 'panelbas', VUR], ['@1:beş#2', 'isaret', 'defter'], ['@2', 'duzen', 'esit'], ['@2:burada', 'fare', '13:return'], ['@2:artırmadan', 'fare', '15:add']]},
    {ad: 'dogumgunu', kisim: 'anlat', bolum: 'Tam şu an', gosteri: true, adim: 3, kod: C2, ortam: G(4), duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Bir de kutlama var. Doğum günü gibi düşün, pasta tam on yaşına girdiğin gün kesilir.',
      'Yaşın ona eşit mi diye sorarsan, pasta bir kez gelir.',
      'On ya da daha büyük mü diye sorarsan, on birde de gelir, on ikide de. Her zombide yeni bir kutlama gibi!',
    ], perde: {gorsel: [
      {t: 'kutu', x: 200, y: 210, boy: 460, ad: 'yas', r: 'turuncu', gir: 4, deger: [['@0:doğum', '9'], ['@0:tam', '10'], ['@1:sorarsan', '9'], ['@1:bir', '10'], ['@2:sorarsan', '10'], ['@2:birde', '11'], ['@2:ikide', '12']]},
      {t: 'buyuk', x: 860, w: 960, y: 380, yazi: 'Pasta!', punto: 170, r: 'sari', an: '@0:pasta', son: '@1-6'},
      {t: 'buyuk', x: 860, w: 960, y: 140, yazi: 'yas === 10', punto: 100, r: 'yesil', an: '@1:eşit', alt: 'bir pasta', altAn: '@1:bir'},
      {t: 'buyuk', x: 860, w: 960, y: 520, yazi: 'yas >= 10', punto: 100, r: 'pembe', an: '@2:büyük', alt: 'her yıl bir pasta daha', altAn: '@2:birde'},
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Artıran satırın üstüne üçüncü bekçiyi koy, dolmuş sayıyı geri çevirsin.',
      'En alta da kutlamayı yaz. Sayı tam dolduğu an, ekranın ortasında görev tamam başlığı çıksın.',
    ], i: [['@0:artıran', 'fare', '15:add'], ['@0:bekçiyi', 'fare', '13:return'], ['@1:alta', 'fare', '17:sendActionBar'], ['@1:başlığı', 'fare', 'gorev']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: G(3), duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Ölen ve öldüren ayrı emirlerle gelir, öldüren boş olabilir.',
      'Yaratığın adına değil, türüne bak.',
      'Bekçiler en üstte dursun, çünkü bu script her ölümde çalışır.',
      'Tam o an için eşit mi, olmuş durum için büyük ya da eşit mi diye sor.',
    ], perde: {gorsel: OZET([['Öldüren boş olabilir.', '@0:öldüren#2'], ['Ada değil, türe bak.', '@1'], ['Bekçiler en üstte.', '@2'], ['Tam o an ===, olmuş durum >=', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Sayaç çalışıyor, eline sağlık! Görev tamam diyoruz ama ortada ödül yok. Sıradaki derste onu bir kez verip görevi her gün yenileyeceğiz.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', baska: false, tani: {degismedi: 's1-ayni', hicsohbet: 's1-mesaj', eksik: 's1-mesaj'},
      durum: [
        {hata: null, kod: 'olen\\s*=\\s*c\\.getObject', ad: 's1-takas', yer: '~olen = c', yazi: 'Ölen getSubject, öldüren getObject.'}, {hata: null, kod: '\\bp\\s*=\\s*c\\.getSubject', yok: 'return|isPlayer', ad: 's1-ayni', yer: '~p = c.getSubject'}, {hata: null, kod: '\\bp\\s*=\\s*c\\.getSubject', ad: 's1-subject', yer: '~p = c.getSubject', yazi: 'Öldüren c.getObject() ile gelir.'},
        {hata: null, kod: 'isPlayer(?!\\s*\\()', ad: 's1-parantez', yer: '~isPlayer', yazi: 'Soru emri parantez ister: p.isPlayer()'}, {hata: null, kod: '\\|\\|\\s*p\\.isPlayer|\\(\\s*p\\s*\\|\\||\\(\\s*p\\.isPlayer\\(\\)\\s*\\)\\s*\\{?\\s*return', ad: 's1-ters', yer: '~isPlayer', yazi: 'İki sorunun da başında ! olsun.'},
        {hata: null, kod: 'isPlayer\\(\\)\\s*\\|\\|\\s*(!\\s*p\\b|p\\s*==)', ad: 's1-sira', yer: '~isPlayer', yazi: 'Boş sorusu solda durmalı: !p || ...'}, {hata: null, kod: '!\\s*p\\s*&&', ad: 's1-ve', yer: '~&&', yazi: 'Biri bile yetsin: ||'},
        {hata: null, yok: 'isPlayer', kod: '!\\s*p\\b|p\\s*===?\\s*null|if\\s*\\(\\s*p\\s*\\)', ad: 's1-oyuncu', yer: '~if (', iyi: true}, {hata: null, kod: 'isPlayer', yok: '!\\s*p\\s*(\\)|\\|)|null|\\(\\s*p\\s*(\\)|&)', ad: 's1-yalniz', yer: '~isPlayer', iyi: true}, {hata: null, yok: 'if\\s*\\(', ad: 's1-kapisiz', yer: '~öldürdün', iyi: true}, {neden: 'öldürünce', ad: 's1-mesaj', yer: '~öldürdün'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', baska: false, tani: {degismedi: 's2-ayni', hicsohbet: 's2-aksiyon', eksik: 's2-bicim'},
      durum: [
        {yok: 'getEntityId|getName|has\\(|sendActionBar|\\.send\\(', ad: 's2-ayni', yer: '~defter.add('}, {hata: null, kod: '(==|\\+)\\s*(tur|ad|adet)\\b', ad: 's2-tablosuz', yazi: 'Başına tablonun adını yaz: GOREV.tur'}, {hata: null, kod: '\\bp\\.getEntityId', ad: 's2-id', yer: '~p.getEntityId', yazi: 'Ölenin türüne bak: olen.getEntityId()'}, {hata: null, kod: 'getEntityId(?!\\s*\\()', ad: 's2-parantez', yer: '~getEntityId', yazi: 'Emir parantez ister: getEntityId()'},
        {kod: '["\']GOREV\\.', ad: 's2-tirnak', yer: '~GOREV.tur"', yazi: 'Kutunun adı tırnaksız yazılır.'}, {kod: 'getName', ad: 's2-ad', yer: '~getName'}, {kod: '==\\s*"zombi', ad: 's2-onek', yer: '~"zombi', yazi: 'Türün tam adı minecraft:zombie. Tabloda hazır: GOREV.tur'}, {kod: '[^!=]==?=?\\s*GOREV\\.tur\\s*\\)\\s*\\{?\\s*return', ad: 's2-ters', yer: '~GOREV.tur)'}, {kod: '\\(\\s*defter\\.has\\([^)]*\\)\\s*\\)\\s*\\{?\\s*return', ad: 's2-hasters', yer: '~defter.has('},
        {neden: 'İnek öldürünce', ad: 's2-tur', yer: '~isPlayer()'}, {neden: 'oldu\\.', kod: 'add\\([\\s\\S]*\\.add\\(|\\+\\s*1\\s*\\)', ad: 's2-iki', yer: '~defter.add('}, {neden: 'Görevi olmayan', kod: 'add\\([\\s\\S]*has\\(', ad: 's2-gec', yer: '~defter.has('}, {neden: 'Görevi olmayan', ad: 's2-gorev', yer: '~defter = p', iyi: true}, {neden: 'sayı 2\'den 2', ad: 's2-saymadi', yer: '~defter.has('},
        {neden: 'Aksiyon çubuğunda', yok: 'sendActionBar', kod: '\\.send\\(|sendTitle', ad: 's2-sohbet', yer: '~p.send', yazi: 'Aksiyon çubuğu: p.sendActionBar(...)'}, {neden: 'Aksiyon çubuğunda', yok: 'sendActionBar', ad: 's2-aksiyon', yer: '~defter.add(', iyi: true}, {neden: 'Aksiyon çubuğunda', ad: 's2-bicim', yer: '~sendActionBar('},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni', hicsohbet: 's3-baslik', eksik: 's3-yazi'},
      durum: [
        {yok: 'sendTitle|tamam|gunluk_sayi"[\\s\\S]*gunluk_sayi"|if\\s*\\(\\s*sayi', ad: 's3-ayni', yer: '~defter.add('}, {hata: null, kod: 'if\\s*\\(\\s*sayi\\s*=\\s*[^=]', ad: 's3-esittir', yer: '~sayi = GOREV', yazi: 'Eşit mi diye sormak için ==='}, {hata: null, kod: '=\\s*adet\\b', ad: 's3-tablosuz', yer: '~adet)', yazi: 'Başına tablonun adını yaz: GOREV.adet'},
        {kod: 'if\\s*\\(\\s*sayi\\s*[=>]=+[^)]*\\)\\s*\\{?\\s*return[\\s\\S]*defter\\.add\\(', ad: 's3-erken', yer: '~if (sayi'}, {kod: 'getNumber\\("gunluk_sayi"\\)\\s*<=?', ad: 's3-ters', yer: '~getNumber("gunluk_sayi")', yazi: 'Dolmuşsa çevir: >='}, {kod: '\\.add\\([\\s\\S]*getNumber\\("gunluk_sayi"\\)[^)]*\\)\\s*\\{?\\s*return', ad: 's3-gec', yer: '~getNumber("gunluk_sayi")'}, {neden: '4\\. zombide', ad: 's3-her', yer: '~sendTitle('},
        {neden: 'Sayı 6 oldu', ad: 's3-kucuk', yer: '~getNumber("gunluk_sayi")', yazi: 'Tam beşte de çevir: >='}, {neden: 'zombide başlık', yok: 'sendTitle\\(', kod: 'tamam', ad: 's3-sohbet', yer: '~tamam', yazi: 'Başlık emri: p.sendTitle(...)'}, {neden: 'zombide başlık', yok: 'sendTitle\\(', ad: 's3-baslik', yer: '~sendActionBar(', iyi: true}, {neden: 'zombide başlık', ad: 's3-yazi', yer: '~sendTitle('},
        {neden: 'Sayı|Kutlama', kod: 'if\\s*\\(\\s*sayi\\s*>', ad: 's3-buyuk', yer: '~if (sayi'}, {neden: 'Sayı', ad: 's3-kapi', yer: '~defter.add(', iyi: true},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Boş bir kutuya oyuncu musun diye soruyor. Bu yüzden boş sorusunu ondan önce soracağız.'], i: [['@0:boş', 'fare', '6:p.isPlayer()']]},
    'dokun-kutu': {c: ['Yaklaştın. Kutunun boş olması hata değil. Hata, boş kutuya ilk soru sorulduğunda çıkar.'], i: [['@0:kutunun', 'fare', '4:p = c'], ['@0:ilk', 'odak', [6]]]},
    'dokun-uzak': {c: ['Orası çalışır. Öldüren kutusunu ilk kullanan satırı ara.'], i: [['@0:öldüren', 'fare', '4:p = c']]},
    // 1: kim, kimi öldürdü
    's1-dogru': {c: ['Öldüreni buldun! Düşen zombide de iskeletin vurduğunda da script sessizce bitti.'], i: [['@0', 'kutla', 'sohbet']]},
    's1-ayni': {c: ['İki kutuda da ölen var, mesaj oyuncuya hiç gitmiyor. İkinci kutuya öldüreni veren emri yaz.'], i: [['@0:ölen', 'fare', '3:getSubject'], ['@0:ikinci', 'isaret', '4:c.getSubject()']]},
    's1-subject': {c: ['Bekçi hazır, ama ikinci kutuda hâlâ ölen duruyor. Oraya öldüreni veren emri yaz.'], i: [['@0:ikinci', 'isaret', '$yer']]},
    's1-takas': {c: ['İki emir yer değiştirmiş. Ölen özne emriyle, öldüren nesne emriyle gelir.'], i: [['@0', 'isaret', '$yer']]},
    's1-parantez': {c: ['Soru emrinin parantezi eksik, soru hiç sorulmuyor. Sonuna aç kapa parantez koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-ters': {c: ['Bekçi ters çalışıyor, oyuncuyu çeviriyor. İki sorunun da başına ünlem koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-sira': {c: ['Sorular doğru, sıra ters. Kutu boşken ilk soru hata veriyor. Boş mu sorusunu sola al.'], i: [['@0:sıra', 'isaret', '$yer']]},
    's1-ve': {c: ['Bu işaret ikisi birden doğru olsun, demek. Birinin yetmesi için araya iki dik çizgi koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-oyuncu': {c: ['Boş olanı yakaladın! Ama iskelet vurunca hâlâ mesaj var. Aynı satıra, oyuncu değil mi diye de ekle.'], i: [['@0:aynı', 'isaret', '$yer']]},
    's1-yalniz': {c: ['Oyuncu sorusu tamam. Ama kutu boşken bu soru hata veriyor. Soluna, boş mu diye ekle.'], i: [['@0:soluna', 'isaret', '$yer']]},
    's1-kapisiz': {c: ['Öldüreni aldın, mesaj geldi! Şimdi kapı. Kimse öldürmediyse kutu boş kalıyor, mesajdan önce sor.'], i: [['@0:mesaj', 'fare', 'sohbet'], ['@0:mesajdan', 'isaret', '$yer']]},
    's1-mesaj': {c: ['Bekçi yerinde, mesaj beklediğim gibi değil. Ölenin adı, bir boşluk ve öldürdün kelimesi olsun.'], i: [['@0:mesaj', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Tutanağı düşün. Ölen özne emriyle geldi, öldüren nesne emriyle gelir. İkinci kutuyu değiştir.'], i: [['@0:ikinci', 'fare', '4:p ='], ['@0:ikinci', 'isaret', '4:p =']]},
    's1-ipucu2': {c: ['Bekçi tek satır. Boş mu, ya da oyuncu değil mi? Evetse bitir. İki sorunun arasına iki dik çizgi gelir.'], i: [['@0:bekçi', 'fare', '5:']]},
    's1-goster': {gosteri: true, kod: B1, ortam: {tetik: 'oldur', varliklar: ZOM3}, c: [
      ['İkinci kutuya öldüreni alıyorum.', null, 0.2], ['Mesajdan önce bekçi geliyor. Boşsa ya da oyuncu değilse, bitir.', null, 0.2], ['Bir zombi indiriyorum. Mesaj doğru kişiye geldi.', null, 0.2],
    ], i: [['@0:öldüreni', 'degistir', 4, 'getSubject', 'getObject'], ['@1:bekçi', 'ekle', 5, '    ' + BEKCI + '\n'], ['@2', 'duzen', 'oyun'], ['@2:zombi', 'panelbas', VUR], ['@2:mesaj', 'fare', 'sohbet']]},
    // 2: yalnız zombiler
    's2-dogru': {c: ['Yalnız zombi, yalnız görevi olan! Sayı da sohbeti doldurmadan görünüyor.'], i: [['@0', 'kutla', 'hotbar'], ['@0:sayı', 'fare', 'hotbar']]},
    's2-ayni': {c: ['Sayaç şimdilik her ölümü sayıyor. İlk bekçiyle başla, ölenin türü tablodaki tür değilse bitir.'], i: [['@0:sayaç', 'isaret', '$yer'], ['@0:tablodaki', 'fare', '1:tur']]},
    's2-tablosuz': {c: ['Bu bilgi tablonun içinde, tek başına bilinmiyor. Başına tablonun adını ve noktayı koy.'], i: [['@0', 'isaret', '$yer'], ['@0:tablonun', 'fare', '1:GOREV']]},
    's2-id': {c: ['Bu, öldürenin türü, yani hep oyuncu. Ölenin türünü sor.'], i: [['@0', 'isaret', '$yer'], ['@0:ölenin', 'fare', '5:olen']]},
    's2-parantez': {c: ['Tür emrinin parantezi eksik. Sonuna aç kapa parantez koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-tirnak': {c: ['Tırnak içinde kalınca kutunun kendisine değil, adına bakıyor. Tırnakları sil.'], i: [['@0', 'isaret', '$yer']]},
    's2-onek': {c: ['Tür adının başında minecraft da yazar, bu yüzden hiç eşleşmiyor. Elle yazma, tablodaki türü kullan.'], i: [['@0', 'isaret', '$yer'], ['@0:tablodaki', 'fare', '1:tur']]},
    's2-ad': {c: ['İsme bakıyorsun, isim etiketli inek seni kandırır. İsmi değil, türü sor.'], i: [['@0', 'isaret', '$yer']]},
    's2-ters': {c: ['Bekçi ters. Zombileri çeviriyor, ötekileri sayıyor. Eşittirlerin başındakini ünlem yap.'], i: [['@0', 'isaret', '$yer']]},
    's2-hasters': {c: ['Bu bekçi görevi olanı çeviriyor. Biz olmayanı çevirmek istiyoruz, başına bir ünlem koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-tur': {c: ['Güzel, ama inek de sayılıyor. Oyuncu bekçisinin altına bir satır, tür tablodaki değilse bitir.'], i: [['@0:oyuncu', 'isaret', '$yer'], ['@0:tablodaki', 'fare', '1:tur']]},
    's2-iki': {c: ['Sayı bir ölümde iki kez arttı. Artıran emir yeni sayıyı zaten veriyor, bir kere yaz, yanına bir ekleme.'], i: [['@0:sayı', 'fare', 'defter'], ['@0:artıran', 'isaret', '$yer']]},
    's2-gec': {c: ['Bekçi geç kalmış, sayı çoktan yazıldı. Bu satırı artıran satırın üstüne al.'], i: [['@0', 'isaret', '$yer']]},
    's2-gorev': {c: ['İnek artık sayılmıyor! Sıra görevde. Defterde gün sayfası yoksa, saymadan bitir.'], i: [['@0:sıra', 'isaret', '$yer'], ['@0:gün', 'fare', 'defter']]},
    's2-saymadi': {c: ['Zombi de sayılmadı, bir bekçi onu da çeviriyor. Sorduğun sayfanın adı defterdeki gün sayfasıyla aynı mı?'], i: [['@0:bekçi', 'isaret', '$yer'], ['@0:defterdeki', 'fare', 'defter']]},
    's2-sohbet': {c: ['Sayı doğru, ama yanlış yerde görünüyor. Aksiyon çubuğuna yazan emri kullan.'], i: [['@0', 'isaret', '$yer']]},
    's2-aksiyon': {c: ['İki bekçi de görevde! Geriye sayıyı göstermek kaldı. En alta, aksiyon çubuğuna yazan satırı koy.'], i: [['@0:sayıyı', 'fare', '$yer'], ['@0:aksiyon', 'fare', 'hotbar']]},
    's2-bicim': {c: ['Az kaldı. Çubukta ad, iki nokta, sayı, eğik çizgi ve istenen adet olmalı, aralarında birer boşluk.'], i: [['@0:çubukta', 'fare', 'hotbar'], ['@0:ad', 'isaret', '$yer']]},
    's2-ipucu': {c: ['İki bekçi de kapıdakine benzer. Biri ölenin türünü tablodakiyle karşılaştırır, öteki defterde gün sayfası var mı diye bakar.'], i: [['@0:kapıdakine', 'fare', '8:return'], ['@0:tablodakiyle', 'fare', '1:tur'], ['@0:defterde', 'fare', '10:defter']]},
    's2-ipucu2': {c: ['Artıran satır yeni sayıyı bu kutuya koyuyor. Aksiyon çubuğunda onu göster, yanına tablodaki adedi yaz.'], i: [['@0:kutuya', 'fare', '12:sayi'], ['@0:tablodaki', 'fare', '1:adet']]},
    's2-goster': {gosteri: true, kod: B2, ortam: G(2), c: [
      ['İlk bekçi türe bakıyor. Tablodaki tür değilse bitir.', null, 0.2], ['İkincisi deftere. Gün sayfası yoksa görev de yok.', null, 0.2], ['En altta sayıyı aksiyon çubuğuna yazıyorum.', null, 0.2], ['Bir zombi indiriyorum, üç bölü beş. Bir inek, sayı kıpırdamadı.', null, 0.2],
    ], i: [['@0:türe', 'ekle', 8, '    ' + TUR], ['@1:gün', 'ekle', 12, '    ' + VARMI + '\n'], ['@2:sayıyı', 'ekle', 15, '\n    ' + CUBUK], ['@3', 'duzen', 'oyun'], ['@3:zombi', 'panelbas', VUR], ['@3:üç', 'fare', 'hotbar'], ['@3:inek', 'olay', {tur: 'oldur', varlik: 'cow'}], ['@3:sayı', 'fare', 'defter']]},
    // 3: tam bitince, bir kez
    's3-dogru': {c: ['Oldu! Beşinci zombide bir kez kutluyor, sonra susuyor. Oyunun altındaki düğmeyle birkaç zombi daha indir, kendin gör.'], i: [['@0', 'kutla', 'oyun'], ['@0:düğmeyle', 'fare', 'panel:tetik/oldur']]},
    's3-ayni': {c: ['Sayaç hâlâ beşi geçiyor. Artıran satırın üstüne bekçiyi yazarak başla, sayı dolduysa bitir.'], i: [['@0:artıran', 'isaret', '$yer']]},
    's3-esittir': {c: ['Tek eşittir kutuya koymak demek, soru sormuyor. Üç tane yan yana yaz.'], i: [['@0', 'isaret', '$yer']]},
    's3-tablosuz': {c: ['Adet tablonun içinde, tek başına bilinmiyor. Başına tablonun adını ve noktayı koy.'], i: [['@0', 'isaret', '$yer'], ['@0:tablonun', 'fare', '1:GOREV']]},
    's3-erken': {c: ['Bu satırda sayı kutusu daha boş, çünkü aşağıda doluyor. Burada sayıyı defterden oku.'], i: [['@0', 'isaret', '$yer'], ['@0:defterden', 'fare', 'defter']]},
    's3-ters': {c: ['Bekçi ters. Daha dolmamış olanı çeviriyor, sayaç yerinde sayıyor. Büyük ya da eşit mi diye sor.'], i: [['@0', 'isaret', '$yer']]},
    's3-gec': {c: ['Bekçi artıran satırdan sonra gelmiş, geç kalıyor. Onu yukarı, artırmadan önceye taşı.'], i: [['@0', 'isaret', '$yer']]},
    's3-her': {c: ['Kutlama daha dördüncü zombide çıktı. Onu bir şartın içine al, sayı istenen adede eşit mi?'], i: [['@0', 'isaret', '$yer']]},
    's3-kucuk': {c: ['Bir fazla saydı, altıda durdu. Tam beşte de çevirmesi için büyüktürün yanına eşittir ekle.'], i: [['@0:bir', 'fare', 'defter'], ['@0:tam', 'isaret', '$yer']]},
    's3-sohbet': {c: ['Yazı doğru, yeri başka. Bu büyük bir an, ekranın ortasına başlık olarak yaz.'], i: [['@0', 'isaret', '$yer']]},
    's3-baslik': {c: ['Sayı artık beşte duruyor! Sıra kutlamada. En alta, sayı tam dolduysa başlık gösteren şartı yaz.'], i: [['@0:sayı', 'fare', 'defter'], ['@0:en', 'isaret', '$yer']]},
    's3-yazi': {c: ['Beşinci zombide başlık çıkmadı. Şartın sayı kutusuna mı bakıyor, bir de yazı görevdekiyle aynı mı?'], i: [['@0:şartın', 'isaret', '$yer'], ['@0:görevdekiyle', 'fare', 'gorev']]},
    's3-buyuk': {c: ['Beşten sonra her zombide yeniden kutluyor. Şartı tam eşite çevir, üste de dolmuş sayıyı çeviren bekçiyi koy.'], i: [['@0:şartı', 'isaret', '$yer'], ['@0:üste', 'fare', '15:']]},
    's3-kapi': {c: ['Kutlama tek kaldı, güzel! Ama sayı yine beşi geçiyor. Artırmadan önce, dolmuş mu diye sor.'], i: [['@0:sayı', 'fare', 'defter'], ['@0:artırmadan', 'isaret', '$yer']]},
    's3-ipucu': {c: ['İki parça var. Artırmadan önce bir bekçi, defterdeki sayı istenen kadar olduysa bitirsin.'], i: [['@0:artırmadan', 'fare', '15:add'], ['@0:bekçi', 'fare', '13:return']]},
    's3-ipucu2': {c: ['En altta da bir şart. Yeni sayı istenen adede tam eşitse, başlığı göster.'], i: [['@0:yeni', 'fare', '15:sayi'], ['@0:adede', 'fare', '1:adet']]},
    's3-goster': {gosteri: true, kod: C2, ortam: G(3), c: [
      ['Artırmadan önce bekçi. Defterdeki sayı dolduysa bitir.', null, 0.2], ['En alta kutlama. Sayı tam eşitse süre, başlık ve ses.', null, 0.2], ['Bir zombi, dört. Bir daha, görev tamam! Bir tane daha, artık ses yok.', null, 0.3],
    ], i: [['@0:bekçi', 'ekle', 13, '    ' + DOLU], ['@1:kutlama', 'ekle', 18, BLOK().map((x) => (x ? '    ' + x : x)).join('\n')], ['@2', 'duzen', 'oyun'], ['@2:zombi', 'panelbas', VUR], ['@2:bir#2', 'panelbas', VUR], ['@2:bir#3', 'panelbas', VUR], ['@2:artık', 'fare', 'defter']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-subject', K1(P1, BEKCI, '')], ['s1-takas', M('var olen = c.getObject(),', P1, '', BEKCI, '', YAZ)], ['s1-parantez', K1B('if (!p || !p.isPlayer) return;')], ['s1-ters', K1B('if (!p || p.isPlayer()) return;')], ['s1-sira', K1B('if (!p.isPlayer() || !p) return;')], ['s1-ve', K1B('if (!p && !p.isPlayer()) return;')],
      ['s1-oyuncu', K1B('if (!p) return;')], ['s1-yalniz', K1B('if (!p.isPlayer()) return;')], ['s1-kapisiz', K1(P2)], ['s1-mesaj', C1.map((x) => x.replace(' öldürdün', 'öldürdün'))], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [
      ['s2-ayni', B2], ['s2-tablosuz', K2(TUR.replace('GOREV.', ''), VARMI, CUBUK)], ['s2-id', K2(TUR.replace('olen', 'p'), VARMI, CUBUK)], ['s2-parantez', K2(TUR.replace('getEntityId()', 'getEntityId'), VARMI, CUBUK)], ['s2-tirnak', K2(TUR.replace('GOREV.tur', '"GOREV.tur"'), VARMI, CUBUK)], ['s2-onek', K2(TUR.replace('GOREV.tur', '"zombie"'), VARMI, CUBUK)], ['s2-ad', K2(TUR.replace('getEntityId() !== GOREV.tur', 'getName() !== "Zombie"'), VARMI, CUBUK)],
      ['s2-ters', K2(TUR.replace('!==', '==='), VARMI, CUBUK)], ['s2-hasters', K2(TUR, VARMI.replace('!', ''), CUBUK)], ['s2-tur', K2(null, VARMI, CUBUK)], ['s2-iki', [...C2.slice(0, 16), '    p.sendActionBar("§e" + GOREV.ad + ": §f" + defter.add("gunluk_sayi", 1) + " / " + GOREV.adet);', '}']], ['s2-gec', [...B2.slice(0, 8), '    ' + TUR, ...B2.slice(8, 12), '', '    ' + VARMI, '', '    ' + CUBUK, '}']], ['s2-gorev', K2(TUR, null, CUBUK)], ['s2-saymadi', K2(TUR, VARMI.replace('gunluk_gun', 'gorev_gun'), CUBUK)],
      ['s2-sohbet', K2(TUR, VARMI, CUBUK.replace('sendActionBar', 'send'))], ['s2-aksiyon', K2(TUR, VARMI)], ['s2-bicim', K2(TUR, VARMI, 'p.sendActionBar("§e" + GOREV.ad + " " + sayi);')], ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', C2],
    ],
    3: [
      ['s3-ayni', C2], ['s3-esittir', K3(DOLU, BLOK('if (sayi = GOREV.adet)'))], ['s3-tablosuz', K3(DOLU, BLOK('if (sayi === adet)'))], ['s3-erken', K3('if (sayi >= GOREV.adet) return;', BLOK())], ['s3-ters', K3(DOLU.replace('>=', '<'), BLOK())], ['s3-gec', K3(null, BLOK(), ['    ' + DOLU])], ['s3-her', K3(DOLU, ['', BAS])], ['s3-kucuk', K3(DOLU.replace('>=', '>'), BLOK())],
      ['s3-sohbet', K3(DOLU, ['', TAMSA + ' p.send("§aGörev tamam!");'])], ['s3-baslik', K3(DOLU)], ['s3-yazi', K3(DOLU, ['', TAMSA + ' p.sendTitle("§aBitti!");'])], ['s3-buyuk', K3(null, BLOK('if (sayi >= GOREV.adet)'))], ['s3-kapi', K3(null, BLOK())], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
