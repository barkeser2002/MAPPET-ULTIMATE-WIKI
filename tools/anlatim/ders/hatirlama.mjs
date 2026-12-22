// 13. ders: state defteri. Biçim: ../OKU.md
import {B, GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
const DEF = {defterGoster: true}, ECE = {defterGoster: true, oyuncular: ['Ece']};
// 1. adım: puan
const YAZ1 = 'p.send("§aPuanın: §f" + puan);', AL = 'var defter = p.getStates();', OKU1 = 'var puan = defter.getNumber("ders_puan");', KOY1 = 'defter.setNumber("ders_puan", puan);', ART = 'puan = puan + 10;';
const PUAN = B('var puan = 0;', '', ART, '', YAZ1), PUAN2 = B(AL, OKU1, '', ART, '', KOY1, YAZ1);
const PARA = B('var para = 0;', '', 'para = para + 50;', '', 'p.send("§eParan: §f" + para);');
// 2. adım: bir kerelik hediye
const VER = 'p.giveItem(mappet.createItem("minecraft:cake", 1));', AF = 'p.send("§dAfiyet olsun!");', DAHA = 'p.send("§cBunu daha önce aldın.");', SAY = 'defter.setNumber("pasta_aldi", 1);';
const VARSA = ['if (defter.has("pasta_aldi"))', '{', '    ' + DAHA, '    return;', '}'];
const PASTA = B(AL, '', VER, AF), PASTA2 = B(AL, '', ...VARSA, '', SAY, '', VER, AF);
const ELMA = B(AL, '', 'p.giveItem(mappet.createItem("minecraft:apple", 3));', 'p.send("§aÜç elma senin!");');
// 3. adım: ortak defter
const BUT = 'p.send("§7Bu buton toplam §f" + toplam + " §7kez kullanıldı");', SUN = 'var defter = c.getServer().getStates();', EKLE = 'var toplam = defter.add("ders_toplam", 1);';
const TOP = B(AL, 'var toplam = 0;', '', BUT), TOP2 = B(SUN, EKLE, '', BUT);
const BAGIS = B(AL, 'var toplam = 0;', '', 'p.send("§6Toplam bağış: §f" + toplam);');

export default ders({
  slug: 'hatirlama', no: 13, seviye: 'kolay', baslik: 'Hatırlama: state defteri',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 1, kod: PUAN2, ortam: DEF, duzen: 'oyun', on: 0.9, art: 0.5, c: [
      'Bu derste scriptin hatırlamayı öğreniyor. Oyuncu çıkıp girse de puanı silinmeyecek.',
      ['Çalıştırıyorum, on puan.', null, 0.2],
      ['Bir daha. Yirmi oldu, üstelik deftere de yazıldı!', null, 0.3],
    ], i: [
      ['@0:puanı', 'duzen', 'esit'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:puan', 'fare', 'sohbet'], ['@2:bir', 'tikla', 'calistir'], ['@2:yirmi', 'fare', 'sohbet'], ['@2:deftere', 'fare', 'defter'], ['@2:yazıldı', 'kutla', 'sohbet'],
    ]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 2, kod: PASTA2, ortam: DEF, duzen: 'esit', art: 0.7, c: [
      ['Aynı defterle bir kerelik hediye de verilir. İşte pastan.', null, 0.2],
      ['İkinci kez istiyorum. Bunu daha önce aldın diyor.', null, 0.3],
    ], i: [['@0:hediye', 'tikla', 'calistir'], ['@0:pastan', 'fare', 'hotbar'], ['@1:ikinci', 'tikla', 'calistir'], ['@1:bunu', 'fare', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: PUAN, ortam: DEF, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste oyuncunun defterine komutla yazmıştın. Bugün deftere scriptin kendisi yazacak.',
      'Puan tutacağız, bir kerelik ödül vereceğiz, bir de herkesin paylaştığı sayacı kuracağız.',
    ], perde: {gorsel: GIRIS(13, 'Kolay', 'Hatırlama: state defteri', [['Unutulmayan puan', '@1:puan'], ['Bir kerelik ödül', '@1:bir'], ['Herkesin ortak sayacı', '@1:herkesin']])}},
    {ad: 'unutan', kisim: 'anlat', bolum: 'Kutular unutur', gosteri: true, adim: 1, kod: PUAN, ortam: DEF, duzen: 'esit', on: 0.5, art: 0.6, c: [
      'Şu script puana on ekliyor. Çalıştırıyorum, on.',
      ['Bir daha çalıştırıyorum. Yine on! Neden yirmi olmadı?', null, 0.3],
    ], i: [['@0:puana', 'fare', '6:puan'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:on#2', 'fare', 'sohbet'], ['@1:bir', 'tikla', 'calistir'], ['@1:yine', 'fare', 'sohbet'], ['@1:neden', 'fare', '4:var puan'], ['@1:neden', 'odak', [4]]]},
    {ad: 'neden', kisim: 'anlat', gosteri: true, adim: 1, kod: PUAN, ortam: DEF, duzen: 'tahta', art: 0.9, c: [
      'var ile açtığın kutu, yalnız script çalışırken yaşar.',
      'İçine on girer, script biter ve kutu yok olur.',
      'Sonraki çalıştırmada yepyeni bir kutu açılır. İçinde yine sıfır vardır, yine on olur.',
    ], perde: {gorsel: [
      {t: 'kod', x: 130, y: 330, w: 820, punto: 64, an: 4, satirlar: ['var puan = 0;', 'puan = puan + 10;']},
      {t: 'kutu', x: 1230, y: 200, boy: 420, ad: 'puan', deger: [[8, '0'], ['@1:on', '10']], gir: 4, gizle: '@1:yok'},
      {t: 'buyuk', x: 1060, w: 760, y: 420, yazi: 'Script bitti', punto: 84, an: '@1:yok+6', son: '@2:yepyeni-6', r: 'pembe', alt: 'kutu silindi', altAn: '@1:yok+10'},
      {t: 'kutu', x: 1230, y: 200, boy: 420, ad: 'puan', deger: [['@2:yepyeni', '0'], ['@2:yine#2', '10']], gir: '@2:yepyeni', goster: '@2:yepyeni', r: 'mavi'},
    ]}},
    {ad: 'defter', kisim: 'anlat', bolum: 'Defter unutmaz', gosteri: true, adim: 1, kod: PUAN, ortam: DEF, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Oyuncunun defteri ise silinmez. Scriptte onu bu satırla isteriz.',
      'Defterin sayfaları vardır, her sayfanın bir adı. Bu emir o sayfadaki sayıyı okur.',
      'Sayfa hiç yazılmadıysa cevap sıfırdır.',
      'Bu emir de yazar. Sayfanın adını ve yeni sayıyı ister.',
      'Okurken de yazarken de ad birebir aynı olmalı. Bir harf farklıysa, başka bir sayfa açılmış olur.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 100, y: 80, w: 1140, punto: 54, gir: 4, parcalar: [['var defter = '], ['p.getStates()', 'oyuncunun defteri', '@0:isteriz', 'turuncu'], [';']]},
      {t: 'parcali', x: 100, y: 410, w: 1140, punto: 54, gir: '@1:emir', goster: '@1:emir', parcalar: [['defter.'], ['getNumber', 'oku', '@1:okur', 'yesil'], ['('], ['"para"', 'sayfanın adı', '@1:sayfadaki', 'sari', 'ust'], [')']]},
      {t: 'parcali', x: 100, y: 740, w: 1140, punto: 54, gir: '@3', goster: '@3', parcalar: [['defter.'], ['setNumber', 'yaz', '@3:yazar', 'pembe'], ['('], ['"para"', 'sayfanın adı', '@3:adını', 'sari', 'ust'], [', '], ['50', 'yeni sayı', '@3:sayıyı', 'mor'], [')']]},
      {t: 'buyuk', x: 1260, w: 620, y: 860, yazi: 'Aynı ad, aynı sayfa', punto: 58, an: '@4:aynı', r: 'yesil'},
      {t: 'kutu', x: 1370, y: 250, boy: 380, ad: 'para', gir: '@1', goster: '@1', r: 'yesil', deger: [['@2:cevap', '0'], ['@3:sayıyı', '50']], not: 'defterde bir sayfa'},
    ]}},
    {ad: 'canli1', kisim: 'anlat', bolum: 'Oku, değiştir, geri yaz', gosteri: true, adim: 1, kod: PARA, ortam: DEF, duzen: 'kod', on: 0.5, art: 0.9, c: [
      'Para sayan bir scriptle yapalım. İlk iş, oyuncunun defterini almak.',
      ['Sıfır yerine, defterde ne yazıyorsa onu okuyorum.', null, 0.2],
      ['Toplama aynen kalıyor. Sonra yeni sayıyı aynı sayfaya geri yazıyorum.', null, 0.2],
      ['Çalıştırıyorum, elli.', null, 0.2],
      ['Bir daha, yüz! Artık unutmuyor.', null, 0.3],
    ], i: [
      ['@0:oyuncunun', 'ekle', 3, '    ' + AL], ['@1:sıfır', 'degistir', 5, '0', 'defter.getNumber("para")'], ['@2:toplama', 'fare', '7:para + 50'], ['@2:geri', 'ekle', 8, '    defter.setNumber("para", para);'],
      ['@3', 'duzen', 'esit'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:elli', 'fare', 'sohbet'], ['@4:bir', 'tikla', 'calistir'], ['@4:yüz', 'fare', 'defter'], ['@4:yüz', 'kutla', 'sohbet'],
    ], perde: {yer: 'yan', gorsel: [{t: 'kagit', x: 100, y: 130, w: 760, baslik: 'Üç adım', gir: '@1', goster: '@1', gizle: '@3-6', isler: [['Defterden oku', '@1:okuyorum'], ['Sayıyı değiştir', '@2:toplama'], ['Deftere geri yaz', '@2:geri']]}]}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      ['Sıra sende. Puan, deftere ders_puan adıyla yazılsın.', 'Sıra sende. Puan, deftere ders puan adıyla yazılsın.'],
      'Oku, on ekle, geri yaz. Üst üste çalıştırınca on, yirmi, otuz görmelisin.',
    ], i: [['@0:puan', 'fare', '4:var puan'], ['@0:puan', 'isaret', '4:var puan = 0;'], ['@1:geri', 'fare', '7:'], ['@1:çalıştırınca', 'fare', 'calistir']]},
    {ad: 'pasta', bolum: 'Bir kerelik hediye', gosteri: true, adim: 2, kod: PASTA, ortam: DEF, duzen: 'esit', on: 0.5, art: 0.6, c: [
      'Bu script pasta veriyor. İsteyene, istediği kadar!',
      ['Oyuncular çok sever, sen sevmezsin. Herkese bir tane yeter.', null, 0.3],
    ], i: [['@0:pasta', 'tikla', 'calistir'], ['@0:istediği', 'tikla', 'calistir'], ['@0:kadar', 'tikla', 'calistir'], ['@1:oyuncular', 'fare', 'hotbar'], ['@1:bir', 'fare', '6:p.giveItem']]},
    {ad: 'birkez', gosteri: true, adim: 2, kod: PASTA, ortam: DEF, duzen: 'tahta', art: 0.9, c: [
      'Çözüm tek bir soru. Bu oyuncunun defterinde pasta sayfası var mı?',
      'Yoksa pastayı ver ve sayfayı yaz. Sayfa artık bir işaret, bu oyuncu hediyesini aldı.',
      'Bir dahaki gelişinde sayfa vardır. Mesajı yaz ve orada bitir.',
    ], perde: {gorsel: [
      {t: 'kod', x: 460, y: 90, w: 1000, punto: 62, an: '@0:defterinde', satirlar: ['defter.has("pasta_aldi")'], r: 'sari'},
      {t: 'buyuk', y: 420, yazi: 'Daha önce aldı mı?', punto: 130, an: 6, son: '@1-6', r: 'sari'},
      {t: 'oyun', x: 180, y: 280, w: 720, h: 520, ad: 'İlk gelişi', bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3, goster: '@1', esyalar: [[1, 'cake', '@1:pastayı']], sohbet: [['@1:pastayı', '§dAfiyet olsun!']]},
      {t: 'oyun', x: 1020, y: 280, w: 720, h: 520, ad: 'İkinci gelişi', bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3, goster: '@2', esyalar: [[1, 'cake', 0]], sohbet: [['@2:mesajı', '§cBunu daha önce aldın.']]},
      {t: 'buyuk', x: 180, w: 720, y: 820, yazi: 'yok: ver ve yaz', punto: 62, an: '@1:yaz', r: 'yesil'}, {t: 'buyuk', x: 1020, w: 720, y: 820, yazi: 'var: söyle ve bitir', punto: 62, an: '@2:orada', r: 'pembe'},
    ]}},
    {ad: 'canli2', gosteri: true, adim: 2, kod: ELMA, ortam: DEF, duzen: 'kod', on: 0.5, art: 0.9, c: [
      'Elma dağıtan bir scriptte kuralım. Elmayı vermeden önce soruyorum, sayfa var mı?',
      ['Varsa haber ver ve bitir. return, aşağısı çalışmasın demek.', 'Varsa haber ver ve bitir. Ritörn, aşağısı çalışmasın demek.', 0.2],
      ['Yoksa buraya iner. Sayfayı yazıyorum ki bir dahaki sefere bulsun.', null, 0.2],
      ['Çalıştırıyorum, üç elma geldi.', null, 0.2],
      ['Bir daha istiyorum. Bu kez vermedi!', null, 0.3],
      'Deftere bak, elma sayfası orada duruyor. Oyuncu yarın gelse de script bunu bilecek.',
    ], i: [
      ['@0:soruyorum', 'ekle', 5, '    if (defter.has("elma_aldi"))'], ['@1:haber', 'ekle', 6, '    {\n        p.send("§cElmanı zaten aldın.");\n        return;\n    }\n'], ['@1:aşağısı', 'fare', '9:return'],
      ['@2:buraya', 'fare', '12:p.giveItem'], ['@2:yazıyorum', 'ekle', 11, '    defter.setNumber("elma_aldi", 1);'], ['@3', 'duzen', 'esit'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:üç', 'fare', 'hotbar'],
      ['@4:bir', 'tikla', 'calistir'], ['@4:vermedi', 'fare', 'sohbet'], ['@5:deftere', 'fare', 'defter'], ['@5:elma', 'isaret', 'defter', '@son'],
    ], perde: {yer: 'yan', gorsel: [{t: 'kagit', x: 100, y: 130, w: 760, baslik: 'Sayfa var mı?', gir: '@0:soruyorum', goster: '@0:soruyorum', gizle: '@3-6', isler: [['Varsa söyle, bitir', '@1'], ['Yoksa sayfayı yaz', '@2:yazıyorum'], ['Hediyeyi ver', '@2:bulsun']]}]}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      ['Sıra sende. Pasta herkese yalnız bir kez verilsin, sayfanın adı pasta_aldi olsun.', 'Sıra sende. Pasta herkese yalnız bir kez verilsin, sayfanın adı pasta aldı olsun.'],
      'İkinci kez isteyene, bunu daha önce aldın yazılsın.',
    ], i: [['@0:pasta', 'fare', '6:p.giveItem'], ['@0:sayfanın', 'fare', '5:'], ['@1:bunu', 'fare', 'sohbet']]},
    {ad: 'ortak', bolum: 'Ortak defter', gosteri: true, adim: 3, kod: TOP, ortam: ECE, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Şimdiye kadar herkesin kendi defteri vardı. Sunucunun da bir defteri var, onu herkes paylaşır.',
      'Sen düğmeye basarsın, sayı bir olur. Ece basar, aynı sayı iki olur.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 150, w: 580, h: 540, olcek: 0.94, ad: 'Sen', bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3, goster: 0, sohbet: [['@1:bir', '§7Toplam §f1']], vur: ['@1:basarsın']},
      {t: 'oyun', x: 1250, y: 150, w: 580, h: 540, olcek: 0.94, ad: 'Ece', bak: [[0, -1.5, -2, 14, 4]], canlilar: KOY3, goster: 0, sohbet: [['@1:iki', '§7Toplam §f2']], vur: ['@1:basar#2']},
      {t: 'kutu', x: 780, y: 170, boy: 360, ad: 'toplam', r: 'mavi', gir: '@0:sunucunun', goster: '@0:sunucunun', deger: [['@0:sunucunun', '0'], ['@1:bir', '1'], ['@1:iki', '2']], not: 'sunucunun defteri'},
      {t: 'buyuk', y: 790, yazi: 'Herkes aynı sayfaya yazar', punto: 84, an: '@0:herkes', r: 'mavi'},
    ]}},
    {ad: 'ekle', gosteri: true, adim: 3, kod: TOP, ortam: ECE, duzen: 'tahta', art: 0.9, c: [
      'Sayıya eklemek o kadar sık gerekir ki tek satırlık bir yolu var.',
      'Bu emir okur, ekler ve geri yazar. Üstüne bir de yeni sayıyı cevap verir.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 110, y: 340, w: 1700, punto: 78, gir: 4, parcalar: [['var yeni', 'cevap buraya', '@1:cevap', 'turuncu'], [' = defter.'], ['add', 'oku, ekle, geri yaz', '@1:okur', 'yesil', 'ust'], ['('], ['"sayfa"', 'hangi sayfa', '@0:tek', 'sari'], [', '], ['1', 'kaç eklensin', '@0:yolu', 'pembe'], [');']]},
      {t: 'buyuk', y: 770, yazi: 'Üç adım, tek satır', punto: 84, an: '@1:geri', r: 'yesil'},
    ]}},
    {ad: 'canli3', gosteri: true, adim: 3, kod: BAGIS, ortam: ECE, duzen: 'esit', on: 0.5, art: 0.8, c: [
      'Bağış sayan bir script. Defteri oyuncudan değil, sunucudan istiyorum.',
      ['Toplam kutusuna da ekleme emrinin cevabını koyuyorum.', null, 0.2],
      ['Çalıştırıyorum, beş.', null, 0.2],
      ['Bir daha, on. Kim çalıştırırsa çalıştırsın aynı sayfa artar.', null, 0.3],
    ], i: [
      ['@0:oyuncudan', 'fare', '4:p.getStates'], ['@0:sunucudan', 'degistir', 4, 'p.getStates()', 'c.getServer().getStates()'], ['@1:toplam', 'degistir', 5, '0', 'defter.add("bagis", 5)'],
      ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:beş', 'fare', 'sohbet'], ['@3:bir', 'tikla', 'calistir'], ['@3:aynı', 'fare', 'defter'], ['@3:aynı', 'isaret', 'defter', '@son'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Bu butonu kim kullanırsa kullansın, ortak sayı bir artsın.',
      ['Sayfanın adı ders_toplam olsun. Yalnızca iki satır değişecek.', 'Sayfanın adı ders toplam olsun. Yalnızca iki satır değişecek.'],
    ], i: [['@0:ortak', 'fare', 'sohbet'], ['@1:iki', 'fare', '4:var defter'], ['@1:iki', 'isaret', '4:var defter = p.getStates();'], ['@1:değişecek', 'fare', '5:var toplam'], ['@1:değişecek', 'isaret', '5:var toplam = 0;']]},
    {ad: 'soru', bolum: 'Kısa soru', soru: 4, duzen: 'soru', on: 0.5, c: ['Son bir soru. Bu üç işten hangisi için defter gerekir?']},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 1, kod: PUAN2, ortam: DEF, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Kutular script bitince unutur, defter unutmaz.',
      'Oku, değiştir ve mutlaka geri yaz.',
      'Sayfa var mı sorusu, bir kerelik ödülün anahtarıdır.',
      'Oyuncunun defteri kişisel, sunucunun defteri ortaktır.',
    ], perde: {gorsel: OZET([['var unutur, state unutmaz.', '@0:kutular'], ['Oku, değiştir, geri yaz.', '@1'], ['has: bir kerelik ödülün anahtarı.', '@2'], ['Oyuncunun kişisel, sunucunun ortak.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Scriptlerin artık hatırlıyor, eline sağlık! Sıradaki derste düğmeye sen basmayacaksın, scriptini oyundaki olaylar çalıştıracak.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni'},
      durum: [
        {hata: true, kod: '\\bp\\s*\\.\\s*[gs]etNumber', ad: 's1-defterden'}, {hata: true, kod: 'Number\\s*\\(\\s*[a-z]\\w*\\s*[,)]', ad: 'o-tirnak', yer: '~Number('}, {hata: null, kod: 'setNumber\\s*\\(\\s*"[^"]*"\\s*\\)', ad: 'o-ikibilgi', yer: '~setNumber'},
        {hata: true, kod: '\\bdefter\\s*\\.', yok: 'var\\s+defter', ad: 's1-acmadin', yer: '~defter.'},
        {kod: 'setNumber[^\\n]*\\n[\\s\\S]*puan\\s*=\\s*puan\\s*\\+', ad: 's1-sira', yer: '~setNumber'}, {kod: 'getNumber\\s*\\(', yok: 'setNumber|\\.add\\s*\\(', ad: 's1-yazma'}, {kod: 'setNumber', yok: 'getNumber', ad: 's1-okuma', yer: '~var puan'},
        {kod: 'getNumber\\(\\s*"([^"]*)"[\\s\\S]*setNumber\\(\\s*"(?!\\1")', ad: 'o-ikiad', yer: '~setNumber'}, {kod: 'Number\\(\\s*"(?!ders_puan")', ad: 's1-ad', yer: '~etNumber'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni'},
      durum: [
        {hata: true, kod: '(has|setNumber)\\s*\\(\\s*pasta', ad: 'o-tirnak', yer: '~(pasta'}, {hata: null, kod: 'setNumber\\s*\\(\\s*"[^"]*"\\s*\\)', ad: 'o-ikibilgi', yer: '~setNumber'},
        {kod: 'has\\([^)]*\\)\\s*\\)\\s*p\\s*\\.\\s*send[^\\n]*\\n\\s*return', neden: 'İlk çalıştırmada 0', ad: 's2-suslu', yer: '~defter.has'}, {kod: 'has\\([^{]*\\{[^}]*setNumber', ad: 's2-icinde', yer: '~setNumber'},
        {kod: 'setNumber[\\s\\S]*\\.has\\s*\\(', neden: 'İlk çalıştırmada 0', ad: 's2-once', yer: '~setNumber'}, {kod: '!\\s*(defter|p\\.getStates\\(\\))\\s*\\.\\s*has', neden: 'İlk çalıştırmada 0', ad: 's2-unlem', yer: '~!'},
        {kod: '\\.has\\s*\\(', yok: 'setNumber|setString|\\.add\\s*\\(', ad: 's2-yazma', yer: '~p.giveItem'}, {kod: 'has\\(\\s*"([^"]*)"[\\s\\S]*setNumber\\(\\s*"(?!\\1")', ad: 'o-ikiad', yer: '~setNumber'},
        {kod: '\\.has\\s*\\(', yok: '\\breturn\\b|\\belse\\b', ad: 's2-return', yer: '~defter.has'}, {kod: 'setNumber', yok: '\\.has\\s*\\(|getNumber', ad: 's2-sormadin', yer: '~setNumber'}, {neden: 'daha önce aldın', ad: 's2-mesaj'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni'},
      durum: [
        {hata: true, kod: '(add|Number)\\s*\\(\\s*ders', ad: 'o-tirnak', yer: '~(ders'}, {hata: null, kod: '(add|setNumber)\\s*\\(\\s*("[^"]*"|\\d+)\\s*\\)', ad: 'o-ikibilgi'}, {hata: true, kod: '\\bc\\s*\\.\\s*getStates', ad: 's3-sunucu', yer: '~getStates'},
        {kod: '\\.add\\s*\\([\\s\\S]*', neden: 'toplam 0', ad: 's3-cevap', yer: '~var toplam'}, {kod: 'getNumber', yok: 'setNumber|\\.add\\s*\\(', ad: 's1-yazma'}, {kod: '\\.add\\s*\\(\\s*"(?!ders_toplam")', ad: 's3-ad', yer: '~.add('},
        {kod: '\\.add\\s*\\(|setNumber', yok: 'getServer', ad: 's3-kisisel', yer: '~getStates'}, {kod: 'getServer', yok: '\\.add\\s*\\(|setNumber', ad: 's3-eklemedin', yer: '~var toplam'},
      ],
    },
    4: {soru: ['s4-ad', 's4-dogru', 's4-hesap'], ipucu: ['s4-ipucu']},
  },
  tepki: {
    // Üç görevin ortak yanlışları
    'o-tirnak': {c: ['Sayfanın adı bir yazıdır. Onu iki tırnağın arasına al.'], i: [['@0', 'isaret', '$yer']]},
    'o-ikibilgi': {c: ['Burada iki bilgi gerekir. Sayfanın adı, sonra virgül ve sayı.'], i: [['@0', 'isaret', '$yer']]},
    'o-ikiad': {c: ['İki yerde iki ayrı ad yazmışsın. Bir sayfaya bakıp ötekine yazarsan script aradığını bulamaz. İkisi aynı olsun.'], i: [['@0', 'isaret', '$yer']]},
    // 1: puan
    's1-dogru': {c: ['On, yirmi, otuz! Puan artık defterden okunuyor, oyuncu çıksa da yerinde duracak.'], i: [['@0', 'kutla', 'sohbet'], ['@0:defterden', 'fare', 'defter']]},
    's1-ayni': {c: ['Puan her seferinde on, çünkü kutu hep sıfırdan açılıyor. Dördüncü satırdaki sıfırın yerine defterdeki sayıyı oku.'], i: [['@0:puan', 'fare', 'sohbet'], ['@0:dördüncü', 'fare', '4:0;'], ['@0:dördüncü', 'isaret', '4:var puan = 0;']]},
    's1-yazma': {c: ['Defterden okudun, güzel. Ama yeni sayıyı geri yazmadın, defter hâlâ boş.'], i: [['@0:okudun', 'fare', 'editor'], ['@0:defter', 'fare', 'defter']]},
    's1-okuma': {c: ['Deftere yazıyorsun, ama kutu hâlâ sıfırdan başlıyor. Sıfırın yerine defterdeki sayıyı oku.'], i: [['@0:deftere', 'fare', 'defter'], ['@0:kutu', 'isaret', '$yer']]},
    's1-sira': {c: ['Toplamadan önce yazmışsın, deftere eski sayı gidiyor. Yazan satırı toplamanın altına taşı.'], i: [['@0', 'isaret', '$yer']]},
    's1-ad': {c: [['Defter çalışıyor, ama sayfanın adı başka. Görevde istenen ad ders_puan.', 'Defter çalışıyor, ama sayfanın adı başka. Görevde istenen ad ders puan.']], i: [['@0:defter', 'fare', 'defter'], ['@0:sayfanın', 'isaret', '$yer']]},
    's1-defterden': {c: ['Sayıyı oyuncudan istemişsin. O sayı oyuncunun defterinde, araya defteri isteyen emri koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-acmadin': {c: ['defter adında bir kutu açmamışsın. Oyuncu satırının altına, defteri alan satırı ekle.'], i: [['@0:defter', 'isaret', '$yer'], ['@0:oyuncu', 'fare', '3:var p']]},
    's1-ipucu': {c: ['Üç iş var. Defterden oku, on ekle, geri yaz. On ekleyen satır zaten hazır.'], i: [['@0:hazır', 'fare', '6:puan']]},
    's1-ipucu2': {c: ['Oyuncu satırının altına defteri alan satırı yaz. Sonra sıfırı silip yerine okuyan emri koy.'], i: [['@0:oyuncu', 'fare', '3:var p'], ['@0:sıfırı', 'fare', '4:0;'], ['@0:sıfırı', 'isaret', '4:0;']]},
    's1-goster': {gosteri: true, kod: PUAN, ortam: DEF, c: [
      ['Defteri alıyorum.', null, 0.2], ['Sıfırın yerine o sayfayı okuyorum.', null, 0.2], ['Toplamadan sonra geri yazıyorum.', null, 0.2], ['Çalıştırıyorum, on.', null, 0.2], ['Bir daha, yirmi.', null, 0.2],
    ], i: [
      ['@0:defteri', 'ekle', 3, '    ' + AL], ['@1:sıfırın', 'degistir', 5, '0', 'defter.getNumber("ders_puan")'], ['@2:geri', 'ekle', 8, '    ' + KOY1],
      ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@4:bir', 'tikla', 'calistir'], ['@4:yirmi', 'fare', 'defter'],
    ]},
    // 2: bir kerelik pasta
    's2-dogru': {c: ['Bir oyuncu, bir pasta! Daha önce aldı mı sorusu, sunucunu hileden koruyan en basit satır.'], i: [['@0', 'kutla', 'hotbar']]},
    's2-ayni': {c: ['Pasta her istendiğinde geliyor. Pastayı veren satırın üstüne, sayfa var mı sorusunu ekle.'], i: [['@0:pasta', 'fare', 'hotbar'], ['@0:pastayı', 'fare', '6:p.giveItem'], ['@0:pastayı', 'isaret', '6:p.giveItem']]},
    's2-yazma': {c: ['Soruyu sordun, ama sayfayı hiç yazmadın. Yazılmayan sayfa hep yok görünür. Pastadan önce sayfayı yaz.'], i: [['@0:sayfayı', 'fare', 'defter'], ['@0:pastadan', 'isaret', '$yer']]},
    's2-sormadin': {c: ['Sayfa yazılıyor, ama kimse bakmıyor. Pastadan önce, sayfa var mı diye sor.'], i: [['@0:sayfa', 'fare', 'defter'], ['@0:pastadan', 'isaret', '$yer']]},
    's2-return': {c: [['Mesaj geldi, ama pasta da geldi. Mesajdan sonra return yaz ki script orada bitsin.', 'Mesaj geldi, ama pasta da geldi. Mesajdan sonra ritörn yaz ki script orada bitsin.']], i: [['@0:mesaj', 'fare', 'sohbet'], ['@0:mesajdan', 'isaret', '$yer']]},
    's2-icinde': {c: ['Sayfayı yazan satır, süslü parantezin içinde kalmış. Orası yalnız sayfa varsa çalışır, onu parantezin altına al.'], i: [['@0', 'isaret', '$yer']]},
    's2-once': {c: ['Sayfayı sorudan önce yazmışsın, script ilk gelene bile aldın diyor. O satırı sorunun altına al.'], i: [['@0', 'isaret', '$yer']]},
    's2-unlem': {c: ['Ünlem soruyu tersine çevirdi. Sayfası olmayan geri dönüyor, olan pasta alıyor. Ünlemi sil.'], i: [['@0', 'isaret', '$yer']]},
    's2-suslu': {c: ['Süslü parantez olmayınca şart yalnız ilk satırı tutar, script herkes için bitiyor. İki satırı süslü parantezin içine al.'], i: [['@0', 'isaret', '$yer']]},
    's2-mesaj': {c: ['Pasta tek kaldı, harika. İkinci gelişte yazan mesaj istediğimiz gibi değil, görevdeki cümleye bak.'], i: [['@0:pasta', 'fare', 'hotbar'], ['@0:görevdeki', 'fare', 'gorev']]},
    's2-ipucu': {c: ['Elma örneğini hatırla. Sayfa varsa mesaj ver ve bitir, yoksa sayfayı yaz, sonra hediyeyi ver.'], i: [['@0:sayfa', 'fare', '5:']]},
    's2-ipucu2': {c: [['Yeni satırların hepsi, pastayı veren satırın üstüne gelecek. İlki if ile başlar, sorusu defter.has.', 'Yeni satırların hepsi, pastayı veren satırın üstüne gelecek. İlki if ile başlar, sorusu defter nokta hez.']], i: [['@0:pastayı', 'fare', '6:p.giveItem'], ['@0:pastayı', 'isaret', '6:p.giveItem']]},
    's2-goster': {gosteri: true, kod: PASTA, ortam: DEF, c: [
      ['Pastadan önce soruyorum, sayfa var mı? Varsa mesaj ve bitir.', null, 0.2], ['Yoksa sayfayı yazıyorum.', null, 0.2], ['Çalıştırıyorum, pasta geldi.', null, 0.2], ['İkincide gelmedi.', null, 0.3],
    ], i: [['@0:soruyorum', 'ekle', 5, VARSA.map((x) => '    ' + x).join('\n') + '\n'], ['@1:sayfayı', 'ekle', 11, '    ' + SAY + '\n'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:pasta', 'fare', 'hotbar'], ['@3:ikincide', 'tikla', 'calistir'], ['@3:gelmedi', 'fare', 'sohbet']]},
    // 3: ortak sayaç
    's3-dogru': {c: ['Kim basarsa bassın sayı ortak! Bağış, açılan kapı, etkinlik, hepsi bu deftere yazılır.'], i: [['@0', 'kutla', 'sohbet'], ['@0:deftere', 'fare', 'defter']]},
    's3-ayni': {c: ['Sayı hep sıfır. Toplam kutusuna ekleme emrinin cevabını koy, defteri de sunucudan iste.'], i: [['@0:sayı', 'fare', 'sohbet'], ['@0:toplam', 'isaret', '5:var toplam = 0;'], ['@0:defteri', 'isaret', '4:var defter = p.getStates();']]},
    's3-kisisel': {c: ['Sayı artıyor, ama herkes kendi defterini dolduruyor. Defteri oyuncudan değil, sunucudan iste.'], i: [['@0:sayı', 'fare', 'sohbet'], ['@0:defteri', 'isaret', '$yer']]},
    's3-sunucu': {c: ['Olayın kendisinde defter yok. Araya sunucuyu isteyen emri koy, sonra onun defterini al.'], i: [['@0', 'isaret', '$yer']]},
    's3-cevap': {c: ['Defter doluyor, ama toplam kutusu hâlâ sıfır. Ekleme emrinin cevabını o kutuya koy.'], i: [['@0:defter', 'fare', 'defter'], ['@0:toplam', 'isaret', '$yer']]},
    's3-ad': {c: [['Sayı doğru artıyor, yalnız sayfanın adı başka. İstenen ad ders_toplam.', 'Sayı doğru artıyor, yalnız sayfanın adı başka. İstenen ad ders toplam.']], i: [['@0:sayfanın', 'isaret', '$yer']]},
    's3-eklemedin': {c: ['Ortak defteri aldın, güzel. Şimdi toplam kutusundaki sıfırın yerine ekleme emrini yaz.'], i: [['@0:toplam', 'isaret', '$yer']]},
    's3-ipucu': {c: ['İki satır değişecek. Dördüncüde sunucunun defteri, beşincide ekleme emrinin cevabı.'], i: [['@0:dördüncüde', 'fare', '4:var defter'], ['@0:beşincide', 'fare', '5:var toplam']]},
    's3-ipucu2': {c: ['Bağış örneğindeki iki satırı hatırla. Onda beş ekliyorduk, burada bir ekleyeceğiz.'], i: [['@0:iki', 'fare', '4:var defter'], ['@0:burada', 'fare', '5:var toplam']]},
    's3-goster': {gosteri: true, kod: TOP, ortam: ECE, c: [['Defteri sunucudan istiyorum.', null, 0.2], ['Toplam kutusuna ekleme emrinin cevabını koyuyorum.', null, 0.2], ['Çalıştırıyorum, bir.', null, 0.2], ['Bir daha, iki.', null, 0.2]], i: [
      ['@0:istiyorum', 'degistir', 4, 'p.getStates()', 'c.getServer().getStates()'], ['@1:ekleme', 'degistir', 5, '0', 'defter.add("ders_toplam", 1)'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@3:bir', 'tikla', 'calistir'], ['@3:iki', 'fare', 'sohbet'],
    ]},
    // 4: soru
    's4-dogru': {c: ['Doğru! Her zombide script yeniden başlar, sayı arada bir yerde beklemeli.']},
    's4-ad': {c: ['Adı yazıp bitiriyorsun, sonra lazım değil. Bunun için bir kutu yeter.']},
    's4-hesap': {c: ['Hesap script içinde başlar ve orada biter. Saklanacak bir şey kalmaz.']},
    's4-ipucu': {c: ['Hangisinde script defalarca çalışır ve öncekini bilmesi gerekir?']},
  },
  dene: {
    1: [
      ['s1-ayni', PUAN], ['s1-yazma', B(AL, OKU1, '', ART, '', YAZ1)], ['s1-okuma', B(AL, 'var puan = 0;', '', ART, '', KOY1, YAZ1)], ['s1-sira', B(AL, OKU1, KOY1, '', ART, '', YAZ1)],
      ['o-ikiad', B(AL, OKU1, '', ART, '', 'defter.setNumber("puan", puan);', YAZ1)], ['s1-ad', B(AL, 'var puan = defter.getNumber("para");', '', ART, '', 'defter.setNumber("para", puan);', YAZ1)],
      ['s1-defterden', B('var puan = p.getNumber("ders_puan");', '', ART, '', 'p.setNumber("ders_puan", puan);', YAZ1)], ['s1-acmadin', B(OKU1, '', ART, '', KOY1, YAZ1)], ['o-tirnak', B(AL, 'var puan = defter.getNumber(ders_puan);', '', ART, '', KOY1, YAZ1)],
      ['o-ikibilgi', B(AL, OKU1, '', ART, '', 'defter.setNumber("ders_puan");', YAZ1)], ['harf', B(AL, 'var puan = defter.getnumber("ders_puan");', '', ART, '', KOY1, YAZ1)], ['s1-dogru', PUAN2],
    ],
    2: [
      ['s2-ayni', PASTA], ['s2-yazma', B(AL, '', ...VARSA, '', VER, AF)], ['s2-return', B(AL, '', ...VARSA.filter((x) => !/return/.test(x)), '', SAY, '', VER, AF)], ['s2-icinde', B(AL, '', ...VARSA.slice(0, 3), '    ' + SAY, ...VARSA.slice(3), '', VER, AF)],
      ['s2-once', B(AL, SAY, '', ...VARSA, '', VER, AF)], ['s2-unlem', B(AL, '', VARSA[0].replace('defter', '!defter'), ...VARSA.slice(1), '', SAY, '', VER, AF)], ['s2-suslu', B(AL, '', VARSA[0], VARSA[2], VARSA[3], '', SAY, '', VER, AF)],
      ['o-ikiad', B(AL, '', ...VARSA, '', 'defter.setNumber("pasta", 1);', '', VER, AF)], ['s2-sormadin', B(AL, SAY, '', VER, AF)], ['s2-mesaj', B(AL, '', ...VARSA.map((x) => x.replace('Bunu daha önce aldın.', 'Olmaz!')), '', SAY, '', VER, AF)],
      ['o-tirnak', B(AL, '', ...VARSA.map((x) => x.replace('"pasta_aldi"', 'pasta_aldi')), '', SAY, '', VER, AF)], ['suslu', B(AL, '', ...VARSA.slice(0, 4), '', SAY, '', VER, AF)], ['s2-dogru', PASTA2],
    ],
    3: [
      ['s3-ayni', TOP], ['s3-kisisel', B(AL, EKLE, '', BUT)], ['s3-eklemedin', B(SUN, 'var toplam = 0;', '', BUT)], ['s3-cevap', B(SUN, 'var toplam = 0;', 'defter.add("ders_toplam", 1);', '', BUT)], ['s1-yazma', B(SUN, 'var toplam = defter.getNumber("ders_toplam");', '', BUT)],
      ['s3-ad', B(SUN, 'var toplam = defter.add("sayfa", 1);', '', BUT)], ['s3-sunucu', B('var defter = c.getStates();', EKLE, '', BUT)], ['o-tirnak', B(SUN, 'var toplam = defter.add(ders_toplam, 1);', '', BUT)], ['o-ikibilgi', B(SUN, 'var toplam = defter.add("ders_toplam");', '', BUT)], ['s3-dogru', TOP2],
    ],
    4: [['s4-ad', 0], ['s4-hesap', 2], ['s4-dogru', 1]],
  },
});
