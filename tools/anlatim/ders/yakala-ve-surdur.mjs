// 60. ders: try, catch, finally. Sigorta, bantlanan lamba, deneme kabini. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
const ic = (s) => s.map((x) => (x ? '    ' + x : x));
/** Bir fonksiyonun satırları */
const F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'];
/** try, catch, finally: BLOK('catch (e)', satırlar) */
const BLOK = (bas, ...s) => [bas, '{', ...ic(s), '}'];
const DEG = (dizi, a, b) => dizi.map((x) => x.replace(a, b));
// ---- 1. kod: üç efekt ----
const CAGIR = 'efekt(c, EFEKTLER[i]);', KAYIT = 'mappet.getLogger().error("Efekt bozuk: " + EFEKTLER[i] + " (" + e.message + ")");', DONGU = 'for (var i = 0; i < EFEKTLER.length; i++)';
const K1 = (...s) => ['var EFEKTLER = ["flame", "yildizcik", "heart"];', '', ...F('efekt(c, ad)', 'var pos = c.getSubject().getPosition();', '', 'c.getWorld().spawnParticles(mappet.getParticleType(ad), true, pos.x, pos.y + 1, pos.z, 10, 0.3, 0.5, 0.3, 0.02);'), '', ...F('main(c)', ...s, '', 'c.getSubject().send("§aEfektler bitti.");')];
const B1 = K1(...BLOK(DONGU, CAGIR)), S1 = (...yakala) => K1(...BLOK(DONGU, ...BLOK('try', CAGIR), ...yakala)), C1 = S1(...BLOK('catch (e)', KAYIT));
// ---- 3. kod: meşgul kilidi ----
const VER = 'odulVer(p);', AC = 's.reset("mesgul");', YAZ = 'mappet.getLogger().error("Ödül verilemedi: " + e.message);', SOYLE = 'p.send("§cBir sorun oldu, biraz sonra yeniden dene.");';
const K3 = (...s) => [...F('odulVer(p)', 'var tablo = null;                      // ödül tablosu yüklenememiş', '', 'p.giveItem(mappet.createItem(tablo.odul, 1));'), '', ...F('main(c)', 'var p = c.getSubject(),', '    s = p.getStates();', '', ...BLOK('if (s.has("mesgul"))', 'p.send("§cBiraz bekle.");', 'return;'), '', 's.setNumber("mesgul", 1);', ...s)];
const B3 = K3(VER, AC), DENE = BLOK('try', VER), YAKALA = BLOK('catch (e)', YAZ, SOYLE), SON = BLOK('finally', AC), C3 = K3('', ...DENE, ...YAKALA, ...SON);
const O3 = {defterGoster: true, tetik: 'sagtik', elde: 'clock'};
// ---- Örnekler: üç lamba, sessiz ödül, sandık odası ----
const LAMBALI = (...s) => ['var LAMBALAR = [{ x: 2 }, null, { x: -2 }];', '', ...F('yak(c, lamba)', 'var isik = mappet.createBlockState("glowstone", 0);', '', 'c.getWorld().setBlock(isik, lamba.x, 66, 5);'), '', ...F('main(c)', ...s)];
const HEPSI = BLOK('for (var i = 0; i < LAMBALAR.length; i++)', 'yak(c, LAMBALAR[i]);'), LAMBA = LAMBALI(...HEPSI), DISTAN = LAMBALI(...BLOK('try', ...HEPSI), ...BLOK('catch (e)', 'mappet.getLogger().error(e.message);'));
const SESSIZ = [...F('odulVer(p)', 'var tablo = null;', '', 'p.giveItem(tablo.odul);'), '', ...F('main(c)', ...BLOK('try', 'odulVer(c.getSubject());', 'c.send("§aÖdülün verildi!");'), ...BLOK('catch (e)'))];
const KAPAT = 'p.send("§7Işığı kapattım.");', ODA = F('main(c)', 'var p = c.getSubject(),', '    sandik = null;', '', 'p.send("§eIşığı yaktım.");', '', ...BLOK('try', 'sandik.ac();', KAPAT), ...BLOK('catch (e)', 'mappet.getLogger().error("Sandık: " + e.message);'));

export default ders({
  slug: 'yakala-ve-surdur', no: 60, seviye: 'zor', baslik: 'Yakala ve sürdür',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 1, kod: C1, duzen: 'esit', on: 0.9, art: 0.7, c: [
      'Bu dersin sonunda, bir satır bozulunca scriptin geri kalanı çalışmaya devam edecek.',
      ['Üç efekt çağırıyorum. Ateş çıktı, kalpler çıktı! Ortadaki bozuktu, ama kimseyi durdurmadı.', null, 0.2],
      ['Üstelik bozulanın adı günlükte yazıyor.', null, 0.2],
    ], i: [['@0:satır', 'fare', '1:yildizcik'], ['@0:satır', 'isaret', '1:"yildizcik"', '@1'], ['@1:çağırıyorum', 'tikla', 'calistir'], ['@1:kalpler', 'kutla', 'oyun'], ['@1:ortadaki', 'fare', '1:yildizcik'], ['@2:adı', 'fare', 'sohbet']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'oyun', art: 0.9, c: [
      'Bu ödül de bozuk. Ama oyuncu haber alıyor, sonra yeniden deneyebiliyor.',
      ['Kapıda takılıp kalan yok.', null, 0.3],
    ], i: [['@0:ödül', 'tikla', 'calistir'], ['@0:haber', 'fare', 'sohbet'], ['@0:yeniden', 'tikla', 'calistir'], ['@1:takılıp', 'kutla', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Kodun artık düzenli, modüllerin hazır. Bugün yeni bir bölüm başlıyor, hata yönetimi.',
      'Hatayı yakalayacağız, onu susturmak yerine günlüğe yazacağız. Bir de ne olursa olsun çalışan bir satırımız olacak.',
    ], perde: {gorsel: GIRIS(60, 'Zor', 'Yakala ve sürdür', [['Hatayı yakala, devam et', '@1:yakalayacağız'], ['Susturma, günlüğe yaz', '@1:susturmak'], ['Ne olursa olsun çalışan satır', '@1:ne']])}},
    {ad: 'lamba', kisim: 'anlat', bolum: 'Bir satır bozulunca', gosteri: true, adim: 1, kod: LAMBA, ortam: {varliklar: []}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Havaya üç lamba asan bir script. Ortadakinin yerini yazmayı unutmuşlar, boş kalmış.',
      ['Çalıştırıyorum. İlk lamba yandı, sonra hata. Üçüncü ortada yok!', null, 0.3],
      'Çünkü Mappet hatayı gördüğü satırda bırakır. Üçüncü lambanın hiçbir suçu yoktu.',
    ], i: [
      ['@0:üç', 'fare', '1:LAMBALAR'], ['@0:ortadakinin', 'fare', '1:null'], ['@0:ortadakinin', 'isaret', '1:null', '@1'], ['@1', 'duzen', 'oyun'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:üçüncü', 'fare', 'oyun'], ['@2', 'duzen', 'esit'], ['@2:gördüğü', 'odak', [7]], ['@2:gördüğü', 'fare', '7:lamba.x'], ['@2:üçüncü', 'fare', '1:-2'],
    ]},
    {ad: 'sigorta', kisim: 'anlat', bolum: 'Sigorta', gosteri: true, adim: 1, kod: LAMBA, ortam: {varliklar: []}, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Evde tek bir sigorta olsa, mutfaktaki kısa devre bütün evi karanlıkta bırakırdı.',
      'O yüzden her odanın kendi sigortası var. Mutfağınki atar, salonda film devam eder.',
      ['Kodda sigortanın adı try. Riskli işi içine koyarsın. Hata çıkarsa catch onu eline alır, script yaşar.', 'Kodda sigortanın adı tıray. Riskli işi içine koyarsın. Hata çıkarsa keç onu eline alır, script yaşar.'],
    ], perde: {gorsel: [
      {t: 'buyuk', y: 60, yazi: 'Tek sigorta', punto: 100, r: 'pembe', an: 6, son: '@1-4'}, {t: 'buyuk', y: 60, yazi: 'Her odaya bir sigorta', punto: 100, r: 'yesil', an: '@1:her'},
      ...['salon', 'mutfak', 'yatak odası'].map((ad, i) => ({t: 'kutu', x: 260 + i * 540, y: 220, boy: 320, ad, r: ['mavi', 'turuncu', 'sari'][i], gir: 4 + i * 2, deger: [[8, 'ışıklı'], [i === 1 ? '@0:kısa' : '@0:bütün', i === 1 ? 'attı!' : 'karanlık'], ['@1:her+' + i * 3, 'ışıklı'], ...(i === 1 ? [['@1:mutfağınki', 'attı!']] : [])]})),
      {t: 'parcali', x: 160, y: 800, w: 1600, punto: 64, gir: '@2', goster: '@2', parcalar: [['try', 'sigorta', '@2:sigortanın', 'yesil', 'ust'], [' { '], ['riskliIs();', 'riskli iş', '@2:riskli', 'mavi'], [' } '], ['catch (e)', 'hata buraya düşer', '@2:hata', 'pembe', 'ust'], [' { ... }']]},
    ]}},
    {ad: 'distan', kisim: 'anlat', bolum: 'Sigortanın yeri', gosteri: true, adim: 1, kod: DISTAN, ortam: {varliklar: [], can: 20}, duzen: 'esit', on: 0.5, art: 0.7, c: [
      'İnsanın aklına ilk gelen, döngünün tamamını tek sigortaya sarmak. Bir bakalım yetiyor mu.',
      ['Script bu kez kırmızı hata vermedi, günlüğe yazdı. Ama üçüncü lamba yine yok!', null, 0.3],
      'Hata çıkınca sigortanın içindeki her şey yarıda kalır. Döngü de içerideydi, o da bitti.',
    ], i: [['@0:döngünün', 'fare', '14:for'], ['@0:tek', 'isaret', '12:try', '@1'], ['@1', 'duzen', 'oyun'], ['@1:bu', 'tikla', 'calistir'], ['@1:günlüğe', 'fare', 'sohbet'], ['@1:üçüncü', 'fare', 'oyun'], ['@2', 'duzen', 'esit'], ['@2:içindeki', 'odak', [13, 14, 15, 16, 17, 18]], ['@2:döngü', 'fare', '14:for'], ['@2:bitti', 'odak', null]]},
    {ad: 'sar', kisim: 'anlat', gosteri: true, adim: 1, kod: LAMBA, ortam: {varliklar: []}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Baştan alıyorum. Bu kez sigorta döngünün içinde, her lambanın kendi sigortası oluyor.', null, 0.2],
      ['Parantezdeki e, hatanın düştüğü kutu. İçinde mesajı var. Günlüğe hangi lamba, ne olmuş, ikisini de yazıyorum.', 'Parantezdeki e, hatanın düştüğü kutu. İçinde mesajı var. Günlüğe hangi lamba, ne olmuş, ikisini de yazıyorum.', 0.3],
      ['Çalıştırıyorum. Üçüncü lamba da yandı! Ortadakinin derdi günlükte duruyor.', null, 0.3],
    ], i: [
      ['@0:sigorta', 'ekle', 13, '        try\n        {'], ['@0:sigorta', 'arasina', 16, 'yak', '    '], ['@0:her', 'ekle', 16, '        }\n        catch (e)\n        {'], ['@1:kutu', 'isaret', '18:(e)', '@1:günlüğe'], ['@1:günlüğe', 'ekle', 19, '            mappet.getLogger().error("Lamba " + i + ": " + e.message);\n        }'],
      ['@2', 'duzen', 'oyun'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:üçüncü', 'kutla', 'oyun'], ['@2:ortadakinin', 'fare', 'sohbet'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Üç efekt var, ortadakinin adı yanlış yazılmış. Onu düzeltme, her efekti kendi sigortasına al.',
      'Yakaladığın hatayı da günlüğe yaz. Efektin adı ve hatanın mesajı.',
    ], i: [['@0:ortadakinin', 'fare', '1:yildizcik'], ['@0:her', 'fare', '14:efekt'], ['@0:her', 'isaret', '14:' + CAGIR], ['@1:günlüğe', 'fare', 'gorev']]},
    // ---- Boş catch ----
    {ad: 'sessiz', kisim: 'anlat', bolum: 'Sessiz hata', gosteri: true, adim: 1, kod: SESSIZ, ortam: {can: 20}, duzen: 'esit', on: 0.5, art: 0.6, c: [
      ['Bir arkadaşın da bütün scriptini sarmış. Ama catch bloğunun içi bomboş.', 'Bir arkadaşın da bütün scriptini sarmış. Ama keç bloğunun içi bomboş.'],
      ['Çalıştırıyorum. Ödül yok, mesaj yok, hata da yok.', null, 0.3],
    ], i: [['@0:sarmış', 'fare', '10:try'], ['@0:bomboş', 'fare', '16:{'], ['@0:bomboş', 'isaret', '15:catch (e)', '@1'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:ödül', 'fare', 'hotbar'], ['@1:mesaj', 'fare', 'sohbet']]},
    {ad: 'soru', soru: 2, duzen: 'soru', c: ['Kısa bir soru. Bir haftadır ödüller verilmiyor, ama hiçbir yerde hata görünmüyor. Sence ne oldu?']},
    {ad: 'bant', kisim: 'anlat', gosteri: true, adim: 1, kod: SESSIZ, ortam: {can: 20}, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Arabada arıza lambası yanıyor. Sinirine dokundu, üstüne bant yapıştırdın.',
      'Lamba görünmüyor, ama motor hâlâ bozuk. Bir hafta sonra yolda kalıyorsun, nedenini de bilmiyorsun.',
      ['Boş catch o banttır. İçine en az bir satır koy, günlüğe yazsın.', 'Boş keç o banttır. İçine en az bir satır koy, günlüğe yazsın.'],
    ], perde: {gorsel: [
      {t: 'kutu', x: 420, y: 90, boy: 400, ad: 'gösterge', r: 'sari', gir: 4, deger: [[8, 'ARIZA!'], ['@0:bant', 'bantlı'], ['@2:günlüğe', 'ARIZA!']]}, {t: 'kutu', x: 1080, y: 90, boy: 400, ad: 'motor', r: 'pembe', gir: 8, deger: [[12, 'bozuk'], ['@1:yolda', 'durdu!'], ['@2:günlüğe', 'bozuk']]},
      {t: 'buyuk', y: 760, yazi: 'Görmemek, düzeltmek değildir', punto: 96, r: 'sari', an: '@1:görünmüyor', son: '@2-6'},
      {t: 'duzelt', x: 210, y: 700, w: 1500, baslik: 'Hatayı yakaladın. Şimdi?', yanlis: 'catch (e) { }', dogru: 'catch (e) { mappet.getLogger().error(...); }', an: '@2', duzelt: '@2:içine', punto: 50},
    ]}},
    // ---- Ne olursa olsun ----
    {ad: 'kilit', kisim: 'anlat', bolum: 'Takılan kilit', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Sırada sağ tıkla ödül veren bir saat var. İşe başlarken deftere meşgul yazıyor, bitince siliyor. Art arda basan beklesin diye.',
      ['Basıyorum. Ödül bozukmuş, hata çıktı. Meşgul yazısı defterde kaldı, silen satıra hiç gelinmedi.', null, 0.3],
      ['Bir daha basıyorum. Biraz bekle diyor. Yarın da bassam, yine bekleyeceğim!', null, 0.3],
    ], i: [
      ['@0:saat', 'fare', 'hotbar'], ['@0:deftere', 'fare', '19:setNumber'], ['@0:bitince', 'fare', '21:reset'], ['@1:basıyorum', 'tikla', 'calistir'], ['@1:hata', 'fare', 'hata'], ['@1:meşgul', 'fare', 'defter'], ['@1:meşgul', 'etiket', 'defter', 'kilit takıldı', 'pembe', '@2'], ['@1:silen', 'odak', [21]],
      ['@2:bir', 'tikla', 'calistir'], ['@2:biraz', 'fare', 'sohbet'], ['@2:yarın', 'odak', null],
    ]},
    {ad: 'kabin', kisim: 'anlat', bolum: 'Deneme kabini', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Mağazadaki deneme kabinini düşün. Girerken kapısına meşgul yazısını asarsın, içeride kıyafeti denersin.',
      'Kıyafet olsa da olmasa da, çıkarken yazıyı indirirsin. İndirmezsen boş kabinin önünde kuyruk uzar.',
      ['Kodda bu son işin yeri finally bloğu. İş yürüse de bozulsa da, orası her durumda çalışır.', 'Kodda bu son işin yeri faynıli bloğu. İş yürüse de bozulsa da, orası her durumda çalışır.'],
      ['Yarı yolda return yazıp çıksan bile, kapıdan geçmeden oraya uğrarsın.', 'Yarı yolda ritörn yazıp çıksan bile, kapıdan geçmeden oraya uğrarsın.'],
    ], perde: {gorsel: [
      {t: 'kutu', x: 150, y: 190, boy: 430, ad: 'kabin', r: 'turuncu', gir: 4, deger: [[8, 'bomboş'], ['@0:meşgul', 'MEŞGUL'], ['@1:indirirsin', 'bomboş']]},
      {t: 'kagit', x: 700, y: 170, w: 780, baslik: 'Deneme kabini', gir: 8, gizle: '@2', isler: [['Meşgul yazısını as', '@0:meşgul'], ['Kıyafeti dene', '@0:kıyafeti'], ['Olmadıysa söyle', '@1:olmasa'], ['Yazıyı indir', '@1:indirirsin']]},
      {t: 'kagit', x: 700, y: 170, w: 780, baslik: 'Kodda', gir: '@2', goster: '@2', isler: [['Kilidi koy', '@2'], ['İşi dene', '@2+3'], ['Hatayı günlüğe yaz', '@2+6'], ['Kilidi aç', '@2+9']], okuma: [[4, '@2:son']]},
      ...[['try', '@2', 'mavi'], ['catch', '@2+6', 'pembe'], ['finally', '@2+12', 'yesil']].map(([yazi, an, r], i) => ({t: 'etiket', x: 1480, y: 425 + i * 96, yazi, an, r, yer: 'sag', uzak: 50, punto: 54})),
      {t: 'buyuk', y: 850, yazi: 'finally her durumda çalışır', punto: 92, r: 'yesil', an: '@2:orası', son: '@3-4'}, {t: 'buyuk', y: 850, yazi: 'return bile onu atlayamaz', punto: 92, r: 'mavi', an: '@3:return'},
    ]}},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 1, kod: ODA, ortam: {can: 20}, duzen: 'kod', c: ['Küçük bir deneme. Burada sandık boş, onuncu satır hata verecek. O zaman hangi satıra hiç sıra gelmez? Üstüne dokun.'],
      dokun: {dogru: ['11:' + KAPAT], yakin: ['15:mappet.getLogger().error("Sandık: " + e.message);'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-kayit', baska: 'dokun-uzak'}}},
    {ad: 'isik', kisim: 'anlat', gosteri: true, adim: 1, kod: ODA, ortam: {can: 20}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Bakalım. Işığı yaktı, hatayı yazdı, ama ışık açık kaldı.', null, 0.2],
      ['Kapatma satırını finally bloğuna taşıyorum.', 'Kapatma satırını faynıli bloğuna taşıyorum.', 0.3],
      ['Yine çalıştırıyorum. Hata aynı hata, bu sefer ışık kapandı!', null, 0.3],
      'Bir şeyi açıyor, kilitliyor ya da başlatıyorsan, geri alan satırın yeri orasıdır.',
    ], i: [
      ['@0:bakalım', 'tikla', 'calistir'], ['@0:hatayı', 'fare', 'sohbet'], ['@1:kapatma', 'degistir', 11, KAPAT, ''], ['@1:taşıyorum', 'ekle', 16, ic(BLOK('finally', KAPAT)).join('\n')], ['@2:yine', 'tikla', 'calistir'], ['@2:hata', 'fare', 'sohbet'], ['@2:kapandı', 'kutla', 'sohbet'], ['@3:geri', 'odak', [17, 18, 19, 20]], ['@3:yeri', 'fare', '17:finally'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      ['Sıra sende. Kilidi kaldıran satırı finally bloğuna al ki, ödül bozulsa da kilit açılsın.', 'Sıra sende. Kilidi kaldıran satırı faynıli bloğuna al ki, ödül bozulsa da kilit açılsın.'],
      'Hatayı da sakın yutma, yakala ve günlüğe yaz.',
    ], i: [['@0:kilidi', 'fare', '21:reset'], ['@0:kilidi', 'isaret', '21:' + AC], ['@0:ödül', 'fare', '20:odulVer'], ['@1:günlüğe', 'fare', 'gorev']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      ['Toparlayalım. try riskli işi sarar, catch hatayı eline alır.', 'Toparlayalım. Tıray riskli işi sarar, keç hatayı eline alır.'],
      'Döngüde her elemana ayrı sigorta.',
      'Yakaladığın hatayı susturma, en az bir satır günlük yaz.',
      ['finally de her durumda çalışır.', 'Faynıli de her durumda çalışır.'],
    ], perde: {gorsel: OZET([['try riskli işi sarar, catch hatayı alır.', '@0:try'], ['Döngüde her elemana ayrı try.', '@1'], ['Boş catch yok, günlük var.', '@2'], ['finally her durumda çalışır.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık bir satır bozulunca bütün script karanlıkta kalmıyor. Eline sağlık! Sıradaki derste işler tersine dönüyor, hatayı bilerek sen fırlatacaksın.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-yok', hicsohbet: 's1-yok'},
      durum: [
        {hata: null, yok: '\\btry\\b', kod: '"yildizcik"', ad: 's1-ayni', yer: '~efekt(c, E'}, {hata: null, yok: '"yildizcik"', ad: 's1-duzelttin', yer: '~var EFEKTLER', yazi: 'Bu derste "yildizcik" bozuk kalsın.'}, {hata: null, kod: '\\btry\\b', yok: '\\bcatch\\b', ad: 's1-catchsiz', yer: '~try'}, {hata: true, kod: 'catch\\s*\\{', ad: 's1-eksiz', yer: '~catch', yazi: 'catch (e)'},
        {hata: null, kod: 'mappet\\s*\\.\\s*error|getLogger\\s*\\.', ad: 's1-cagri', yer: '~mappet.', yazi: 'mappet.getLogger().error("...")'}, {hata: true, kod: 'catch\\s*\\(\\s*(?!e\\s*\\))\\w+\\s*\\)[\\s\\S]*\\be\\.message', ad: 's1-kutu', yer: '~e.message'},
        {kod: 'try\\s*\\{?\\s*for\\b', ad: 's1-dis', yer: '~try'}, {neden: 'Çıkan efektler', kod: 'catch[^}]*\\b(return|break)\\b', ad: 's1-durdu', yer: '~catch'}, {neden: 'Günlükte 0', kod: 'catch\\s*\\(\\w+\\)\\s*\\{\\s*\\}', ad: 's1-bos', yer: '~catch', iyi: true}, {neden: 'Günlükte 0', kod: '\\.(warning|info|debug)\\(', ad: 's1-duzey', yer: '~getLogger', yazi: 'Bu bir hata: error'}, {neden: 'Günlükte 0', kod: 'catch[^}]*\\.send\\(', ad: 's1-send', yer: '~.send('},
        {neden: 'adı geçmiyor', ad: 's1-adsiz', yer: '~getLogger', iyi: true, yazi: 'Efektin adı: EFEKTLER[i]'}, {neden: 'Çıkan efektler|Günlükte', ad: 's1-yok', yer: '~catch'},
      ],
    },
    2: {dogru: ['s2-dogru'], soru: ['s2-duzeldi', 's2-dogru', 's2-calismaz']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni', eksik: 's3-takili', hicsohbet: 's3-takili'},
      durum: [
        {hata: null, yok: '\\b(try|finally)\\b', ad: 's3-ayni', yer: '~odulVer(p);'}, {hata: null, yok: 'tablo\\s*=\\s*null', ad: 's3-duzelttin', yer: '~var tablo', yazi: 'Bu derste tablo bozuk kalsın.'}, {hata: true, kod: 'finally[\\s\\S]*\\bcatch\\b', ad: 's3-sira', yer: '~finally', yazi: 'try, catch, finally'}, {hata: true, yok: '\\btry\\b', ad: 's3-trysiz', yer: '~odulVer(p);'},
        {hata: null, yok: '\\.reset\\(', kod: 'setNumber\\(\\s*"mesgul"\\s*,\\s*0', ad: 's3-sifir', yer: '~"mesgul", 0', yazi: 's.reset("mesgul");'}, {hata: null, yok: '\\.reset\\(', ad: 's3-silinmis', yer: '~setNumber("mesgul"'}, {hata: null, kod: '\\bfinally\\b', yok: '\\bcatch\\b', ad: 's3-catchsiz', yer: '~finally', iyi: true},
        {hata: null, kod: 'mappet\\s*\\.\\s*error|getLogger\\s*\\.', ad: 's3-cagri', yer: '~mappet.', yazi: 'mappet.getLogger().error("...")'}, {neden: 'defterde kaldı', yok: '\\bfinally\\b', kod: 'try\\s*\\{[^}]*\\.reset\\(', ad: 's3-icte', yer: '~.reset('}, {neden: 'defterde kaldı', ad: 's3-takili', yer: '~.reset('},
        {neden: 'error olarak yazılmalı', kod: '\\.(warning|info|debug)\\(', ad: 's3-duzey', yer: '~getLogger', yazi: 'Bu bir hata: error'}, {neden: 'error olarak yazılmalı', ad: 's3-bos', yer: '~catch', iyi: true}, {neden: 'finally bloğunda', kod: 'catch\\s*\\(\\w+\\)\\s*\\{[^}]*\\.reset\\(', ad: 's3-catchte', yer: '~.reset('}, {neden: 'finally bloğunda', ad: 's3-altta', yer: '~.reset(', iyi: true},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Hata çıkınca sigortanın kalanı atlanır, doğruca yakalayan bloğa geçilir.'], i: [['@0:kalanı', 'fare', '11:p.send'], ['@0:yakalayan', 'fare', '13:catch']]},
    'dokun-kayit': {c: ['Bu satır tam da hata çıkınca çalışır. Hatanın hemen altında kalan satırı ara.'], i: [['@0:hatanın', 'odak', [10, 11]]]},
    'dokun-uzak': {c: ['Orası çalışır. Aynı sigortanın içinde, hata veren satırdan sonra ne var?'], i: [['@0:hata', 'fare', '10:sandik.ac']]},
    // 1: her efekte ayrı sigorta
    's1-dogru': {c: ['Üçüncü efekt de geldi! Ortadaki bozuldu, adını günlüğe bıraktı, kimseyi durdurmadı.'], i: [['@0', 'kutla', 'oyun'], ['@0:günlüğe', 'fare', 'sohbet']]},
    's1-ayni': {c: ['İkinci efekt bozulunca script durdu, kalpler gelmedi. Efekti çağıran satırı bir sigortanın içine al.'], i: [['@0:efekti', 'isaret', '$yer']]},
    's1-duzelttin': {c: ['Listedeki adla oynamışsın. Güzel ama yarın başka bir ad bozulur. Eski adı geri koy, script buna rağmen ayakta kalsın.'], i: [['@0', 'isaret', '$yer']]},
    's1-catchsiz': {c: ['Sigorta var, ama hatayı eline alan yok. Altına yakalayan bloğu da yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-eksiz': {c: ['Mappet hatayı koyacak bir kutu istiyor. Yakalayan sözcüğün yanına, parantez içinde e yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-cagri': {c: ['Günlüğü eline almadan yazamazsın. Araya günlüğü getiren emri koy, parantezleriyle.'], i: [['@0', 'isaret', '$yer']]},
    's1-kutu': {c: ['Hatanın kutusuna başka bir ad vermişsin, aşağıda ise e yazıyor. İkisi aynı olsun.'], i: [['@0', 'isaret', '$yer']]},
    's1-dis': {c: ['Bu, bütün eve tek sigorta. İkinci efekt bozulunca döngü bitiyor. Sigortayı döngünün içine taşı.'], i: [['@0:sigortayı', 'isaret', '$yer']]},
    's1-durdu': {c: ['Hatayı yakaladın, sonra döngüyü kendin bitirdin. O satırı sil, sıra üçüncü efekte gelsin.'], i: [['@0', 'isaret', '$yer']]},
    's1-bos': {c: ['Kalpler geldi! Ama hata sessizce kayboldu. Yakalayan bloğun içine bir günlük satırı koy.'], i: [['@0:yakalayan', 'isaret', '$yer']]},
    's1-duzey': {c: ['Günlükte, ama başka düzeyde. Bir şey gerçekten bozuldu, onu hata olarak yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-send': {c: ['Bu mesaj oyuncuya gidiyor, onun yapabileceği bir şey yok. Hatayı günlüğe yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:oyuncuya', 'fare', 'sohbet']]},
    's1-adsiz': {c: ['Az kaldı! Kayıtta hangi efektin bozulduğu yok. Listeden o sıradaki adı da ekle.'], i: [['@0', 'isaret', '$yer'], ['@0:listeden', 'fare', '1:EFEKTLER']]},
    's1-yok': {c: ['Üç efekt sırayla çağrılmalı. Bozulan bir kez günlüğe düşmeli, öteki ikisi görünmeli.'], i: [['@0', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Lambalardaki gibi. Sigorta döngünün içinde, tek satırın çevresinde duruyor.'], i: [['@0:döngünün', 'fare', '12:for'], ['@0:tek', 'fare', '14:efekt']]},
    's1-ipucu2': {c: ['Yakalayan blokta tek satır yeter. Günlüğü al, hata olarak yaz. İçine efektin adını ve hatanın mesajını koy.'], i: [['@0:içine', 'fare', 'gorev'], ['@0:adını', 'fare', '14:EFEKTLER[i]']]},
    's1-goster': {gosteri: true, kod: B1, duzen: 'esit', c: [
      ['Efekti çağıran satırı sigortanın içine alıyorum.', null, 0.2], ['Altına yakalayan blok. Hata e kutusuna düşecek.', null, 0.2], ['İçine günlük satırı. Efektin adı ve mesaj.', null, 0.2], ['Çalıştırıyorum. Ateş, kalpler, bir de kayıt!', null, 0.2],
    ], i: [['@0:satırı', 'ekle', 13, '        try\n        {'], ['@0:satırı', 'arasina', 16, 'efekt', '    '], ['@1:altına', 'ekle', 16, '        }\n        catch (e)\n        {'], ['@2:günlük', 'ekle', 19, '            ' + KAYIT + '\n        }'], ['@3', 'duzen', 'oyun'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:kalpler', 'kutla', 'oyun'], ['@3:kayıt', 'fare', 'sohbet']]},
    // 2: boş catch sorusu
    's2-duzeldi': {c: ['Yakalamak düzeltmek değildir. Hata eline geçer, ama bozuk olan yer hâlâ bozuktur.']},
    's2-dogru': {c: ['Evet. Hata her seferinde çıkıyor, boş blok da onu sessizce yutuyor.']},
    's2-calismaz': {c: ['O satırlar çalışır, hatanın çıktığı yere kadar. İş yarım kalır. Peki neden kimsenin haberi olmuyor?']},
    // 3: ne olursa olsun
    's3-dogru': {c: ['Ödül bozuk ama kilit açılıyor! Hâlâ biraz bekle görüyorsan, o kilit eski denemenden kaldı. Dünyayı sıfırla, bir daha bas.'], i: [['@0', 'kutla', 'defter'], ['@0:hâlâ', 'fare', 'defter']]},
    's3-ayni': {c: ['Ödül bozulunca script durdu, kilit defterde kaldı. Ödül veren satırı sigortaya al.'], i: [['@0:kilit', 'fare', 'defter'], ['@0:ödül#2', 'isaret', '$yer']]},
    's3-duzelttin': {c: ['Ödül tablosunu değiştirmişsin. O bozuk kalsın, bu derste bozulunca ne olduğuna bakıyoruz.'], i: [['@0', 'isaret', '$yer']]},
    's3-sira': {c: ['Bloklar yer değiştirmiş. Sırası şöyle. Dene, yakala, en sonda her durumda çalışan.'], i: [['@0', 'isaret', '$yer']]},
    's3-trysiz': {c: ['Bu bloklar tek başına duramaz, başında sigorta olmalı. Ödül veren satırı onun içine al.'], i: [['@0:ödül', 'isaret', '$yer']]},
    's3-sifir': {c: ['Sıfır yazsan da sayfa defterde duruyor. Var mı diye sorulunca, yine var. Sayfayı silen emri kullan.'], i: [['@0:sayfa', 'fare', 'defter'], ['@0:sayfayı', 'isaret', '$yer']]},
    's3-silinmis': {c: ['Kilit konuyor, ama kaldıran satır gitmiş. Onu her durumda çalışan bloğa yaz.'], i: [['@0', 'isaret', '$yer']]},
    's3-catchsiz': {c: ['Kilit artık her durumda açılıyor! Ama hatayı kimse yakalamıyor. Araya yakalayan bloğu da koy, günlüğe yazsın.'], i: [['@0:araya', 'isaret', '$yer']]},
    's3-cagri': {c: ['Günlüğü eline almadan yazamazsın. Araya günlüğü getiren emri koy, parantezleriyle.'], i: [['@0', 'isaret', '$yer']]},
    's3-icte': {c: ['Kilidi açan satır, hatanın altında kalmış. Hata çıkınca oraya hiç gelinmiyor. Onu en sondaki bloğa taşı.'], i: [['@0', 'isaret', '$yer']]},
    's3-takili': {c: ['Kilit hâlâ defterde kalıyor. Onu silen satır, her durumda çalışan blokta olmalı.'], i: [['@0:kilit', 'fare', 'defter'], ['@0:onu', 'isaret', '$yer']]},
    's3-duzey': {c: ['Kayıt düştü, ama başka düzeyde. Ödül verilemedi, bu gerçek bir hata. Hata olarak yaz.'], i: [['@0', 'isaret', '$yer']]},
    's3-bos': {c: ['Kilit açılıyor, çok iyi! Ama hata sessizce yutuldu, lambanın üstünde bant var. Günlüğe bir satır yaz.'], i: [['@0:günlüğe', 'isaret', '$yer']]},
    's3-catchte': {c: ['Yalnız bozulunca açılıyor. Ödül bir gün düzelirse, kilit kapalı kalır. Satırı her durumda çalışan bloğa taşı.'], i: [['@0:satırı', 'isaret', '$yer']]},
    's3-altta': {c: ['Şimdilik çalışıyor. Ama yakalayan blokta da bir şey bozulursa bu satıra gelinmez. Onu her durumda çalışan bloğa al.'], i: [['@0:onu', 'isaret', '$yer']]},
    's3-ipucu': {c: ['Üç blok alt alta gelecek. Ödülü dene, hatayı yakala, en sonda kilidi aç.'], i: [['@0:ödülü', 'fare', '20:odulVer'], ['@0:kilidi', 'fare', '21:reset']]},
    's3-ipucu2': {c: ['Yakalayan blokta günlüğe hata yaz, istersen oyuncuya da haber ver. Silen satır ise yalnız son blokta dursun.'], i: [['@0:silen', 'fare', '21:reset']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, duzen: 'esit', c: [
      ['Ödül veren satırı sigortaya alıyorum.', null, 0.2], ['Yakalayan blok. Günlüğe hata, oyuncuya kısa bir haber.', null, 0.2], ['Kilidi açan satır da son bloğa giriyor.', null, 0.2], ['Basıyorum, haber geldi. Bir daha basıyorum, beklemiyor. Kilit açık!', null, 0.2],
    ], i: [
      ['@0:satırı', 'ekle', 19, '\n    try\n    {'], ['@0:satırı', 'arasina', 23, 'odulVer', '    '], ['@1:yakalayan', 'ekle', 23, ['    }', '    catch (e)', '    {', '        ' + YAZ, '        ' + SOYLE, '    }'].join('\n')], ['@2:kilidi', 'ekle', 29, '    finally\n    {'], ['@2:kilidi', 'arasina', 32, 's.reset', '    '], ['@2:kilidi', 'ekle', 32, '    }'],
      ['@3', 'duzen', 'oyun'], ['@3:basıyorum', 'tikla', 'calistir'], ['@3:haber', 'fare', 'sohbet'], ['@3:bir', 'tikla', 'calistir'], ['@3:kilit', 'fare', 'defter'],
    ]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-duzelttin', DEG(B1, 'yildizcik', 'cloud')], ['s1-catchsiz', S1()], ['s1-eksiz', S1(...BLOK('catch', KAYIT))], ['s1-cagri', S1(...BLOK('catch (e)', 'mappet.error(EFEKTLER[i]);'))], ['s1-kutu', S1(...BLOK('catch (hata)', KAYIT))], ['s1-dis', K1(...BLOK('try', ...BLOK(DONGU, CAGIR)), ...BLOK('catch (e)', KAYIT))], ['s1-durdu', S1(...BLOK('catch (e)', KAYIT, 'break;'))],
      ['s1-bos', S1(...BLOK('catch (e)'))], ['s1-duzey', S1(...BLOK('catch (e)', KAYIT.replace('error', 'warning')))], ['s1-send', S1(...BLOK('catch (e)', 'c.send("Bozuk: " + EFEKTLER[i]);'))], ['s1-adsiz', S1(...BLOK('catch (e)', 'mappet.getLogger().error("Hata: " + e.message);'))], ['s1-yok', S1(...BLOK('catch (e)', KAYIT, KAYIT))], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [['s2-duzeldi', 0], ['s2-calismaz', 2], ['s2-dogru', 1]],
    3: [
      ['s3-ayni', B3], ['s3-duzelttin', DEG(C3, 'tablo = null; ', 'tablo = { odul: "apple" }; ')], ['s3-sira', K3('', ...DENE, ...SON, ...YAKALA)], ['s3-trysiz', K3(VER, ...SON)], ['s3-sifir', DEG(C3, AC, 's.setNumber("mesgul", 0);')], ['s3-silinmis', K3('', ...DENE, ...YAKALA)], ['s3-catchsiz', K3('', ...DENE, ...SON)], ['s3-cagri', DEG(C3, '.getLogger()', '')], ['s3-icte', K3('', ...BLOK('try', VER, AC), ...YAKALA)],
      ['s3-takili', K3('', ...BLOK('try', VER, AC), ...YAKALA, ...BLOK('finally'))], ['s3-duzey', DEG(C3, '.error(', '.info(')], ['s3-bos', K3('', ...DENE, ...BLOK('catch (e)', SOYLE), ...SON)], ['s3-catchte', K3('', ...DENE, ...BLOK('catch (e)', YAZ, AC))], ['s3-altta', K3('', ...DENE, ...YAKALA, '', AC)], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
