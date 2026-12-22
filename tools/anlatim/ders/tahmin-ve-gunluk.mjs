// 65. ders: tahmin et, ölç. typeof, günlük satırı, düğmeli günlük. Sahne: sorgu odası ve dedektifin telsizi. Biçim: ../OKU.md
import {GIRIS, K, KOY3, OZET, ders} from './sahne/arac.mjs';
const ic = (l) => l.map((x) => (x ? '    ' + x : x)), DEG = (dizi, a, b) => dizi.map((x) => x.replace(a, b));
// ---- 1. adım: türünü de yaz ----
const PARCA = ['var p = c.getSubject(),', '    parca = String(c.getValue("message")).split(" ");'], KAPI = 'if (parca[0] !== "!al") return;';
const ANA = (...l) => ['function main(c)', '{', ...ic([...PARCA, '', KAPI, '', 'c.cancel();', '', ...l]), '}'];
const ADET = 'var adet = parca[1];', SAYI = 'var adet = Number(parca[1]);', TOPLA = 'var toplam = adet + HEDIYE;', YAZ = 'p.send("§aToplam elma: §f" + toplam);';
const LOG = 'mappet.getLogger().info("adet=" + adet + " (" + typeof adet + ")");';
const K1 = (...l) => ['var HEDIYE = 5;', '', ...ANA(...l)], B1 = K1(ADET, TOPLA, '', YAZ), L1 = (satir) => K1(ADET, '', satir, '', TOPLA, '', YAZ), C1 = L1(LOG);
// ---- 3. adım: düğmeli günlük ----
const IZLE = (satir = 'if (AYIKLA) mappet.getLogger().info(ad + "=" + deger + " (" + typeof deger + ")");') => ['function izle(ad, deger)', '{', '    ' + satir, '}'];
const K3 = (izle, l, dugme = 'false') => [`var AYIKLA = ${dugme},`, '    HEDIYE = 5;', '', ...(izle.length ? [...izle, ''] : []), ...ANA(...l)];
const IZ = (adet = SAYI, bir = 'izle("adet", adet);', iki = 'izle("toplam", toplam);') => [adet, ...(bir ? ['', bir, ''] : []), TOPLA, ...(iki ? ['', iki] : ['']), YAZ];
const B3 = K3([], [ADET, TOPLA, '', YAZ]), C3 = K3(IZLE(), IZ()), ACIK = DEG(C3, 'AYIKLA = false', 'AYIKLA = true');
const S1 = {tetik: 'sohbet', mesaj: '!al 10', defterGoster: true}, S3 = {tetik: 'sohbet', mesaj: '!al 10'};
// ---- Örnekler: ikizler ve notlar ----
const IKIZ = K('var a = 10,', '    b = "10";', '', 'mappet.getLogger().info("a=" + a);', 'mappet.getLogger().info("b=" + b);'), KIMLIK = DEG(DEG(IKIZ, '+ a);', '+ a + " (" + typeof a + ")");'), '+ b);', '+ b + " (" + typeof b + ")");');
const YAS = K('var yas = "7";', '', 'p.send("Seneye: " + (yas + 1));', 'p.send("Beş yıl sonra: " + (yas + 5));');
const NOT = ['var SES = false;', '', 'function not(yazi)', '{', '    if (SES) mappet.getLogger().info("Not: " + yazi);', '}', '', 'function main(c)', '{', '    var p = c.getSubject();', '', '    not("can=" + p.getHp());', '    p.send("§aMerhaba!");', '    not("selam verildi");', '}'];
const BAK = [[0, 0.3, 0.8, 0, 5]];

export default ders({
  slug: 'tahmin-ve-gunluk', no: 65, seviye: 'zor', baslik: 'Tahmin et, ölç',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: ACIK, ortam: S3, duzen: 'esit', on: 0.9, art: 1.1, c: [
      'Bu dersin sonunda kodun sana kendini anlatacak. On elma istiyorum, beş de hediye.',
      ['On beş! Günlükte adet de toplam da yazılı, yanlarında türleri.', null, 0.3],
      ['Şimdi tek sözcüğü değiştiriyorum. Aynı komut, günlükten çıt çıkmıyor.', null, 0.2],
    ], i: [
      ['@0:elma', 'sohbetyaz', '!al 10'], ['@1:beş', 'kutla', 'oyun'], ['@1:günlükte', 'fare', 'sohbet'], ['@2:tek', 'degistir', 1, 'true', 'false'], ['@2:aynı', 'sohbetyaz', '!al 10'], ['@2:çıt', 'fare', 'sohbet'],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: S1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste hatayı istediğin an çıkarmayı öğrendin. Şimdi sıra suçluyu bulmakta.',
      'Tahminini ölçeceksin, bir değerin türünü soracaksın, sonra günlüğüne bir düğme takacaksın.',
    ], perde: {gorsel: GIRIS(65, 'Zor', 'Tahmin et, ölç', [['Tahmin et, tek satırla ölç', '@1:tahminini'], ['Değerin türünü sor', '@1:türünü'], ['Günlüğe düğme tak', '@1:günlüğüne']])}},
    {ad: 'vaka', kisim: 'anlat', bolum: 'Vaka: 105 elma', gosteri: true, adim: 1, kod: B1, ortam: S1, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Vakamız bir manavda geçiyor. Ne alırsan al, beş elma hediye.',
      ['On elma istiyorum, on beş gelmeli. Yüz beş yazdı! Müşteri sevindi, manav batıyor.', null, 0.2],
      ['Koda bakıyorum. Adet artı hediye, tertemiz duruyor. Göz bir şey bulamayınca ölçmek gerekir.', null, 0.3],
    ], i: [
      ['@0:beş', 'fare', '1:HEDIYE'], ['@1:elma', 'sohbetyaz', '!al 10'], ['@1:yüz', 'fare', 'sohbet'], ['@2:adet', 'fare', '13:adet'], ['@2:adet', 'odak', [13]], ['@2:hediye', 'fare', '13:HEDIYE'], ['@2:tertemiz', 'etiket', '13:adet + HEDIYE', '10 + 5 değil mi?', 'sari', '@son'],
    ]},
    {ad: 'defter', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: S1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Acemi burada kodu kurcalar, belki düzelir diye.',
      'Dedektif ise defterini açar, tahminini yazar. Bence adet bir sayı değil, yazı.',
      'Sonra bu tahmini ölçen tek bir satır koyar. Neye baktığını bildiği için cevabı da hemen anlar.',
      'Yanlış çıkarsa da kazandı. Bir şüpheli elendi.',
    ], perde: {gorsel: [
      ...['adet + HEDIYE', 'HEDIYE + adet', '(adet) + HEDIYE', 'adet + 5'].map((s, i) => ({t: 'kod', x: 260, y: 140 + i * 200, w: 1400, punto: 74, r: 'pembe', an: 4 + i * 16, son: '@1-6', satirlar: [`var toplam = ${s};`]})),
      {t: 'kagit', x: 110, y: 150, w: 900, baslik: 'Dedektifin defteri', gir: '@1', goster: '@1', isler: [['Tahmin: adet bir yazı', '@1:bence'], ['Ölç: tek satır', '@2:ölçen'], ['Sonuca bak', '@3']], okuma: [[2, '@2:satır'], [3, '@3:yanlış']]},
      {t: 'kod', x: 1090, y: 330, w: 740, punto: 62, r: 'sari', an: '@2:ölçen', son: '@3-20', satirlar: ['adet=10 (türü?)']},
      ...[['adet', '@3-14'], ['HEDIYE', '@3-10'], ['toplam', '@3-6']].map(([ad, an], i) => ({t: 'kod', x: 1130, y: 150 + i * 190, w: 640, punto: 84, r: 'mavi', an, son: i === 1 ? '@3:bir' : undefined, satirlar: [ad]})),
      {t: 'buyuk', x: 1130, w: 640, y: 355, yazi: 'Biri elendi!', punto: 96, r: 'yesil', an: '@3:bir'},
    ]}},
    {ad: 'ikiz', kisim: 'anlat', bolum: 'İkiz şüpheliler', gosteri: true, adim: 1, kod: B1, ortam: S1, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Sorgu odasında iki şüpheli oturuyor. İkisi de ben on’um diyor, yüzleri bile aynı.',
      'Kimliklerine bakınca iş değişiyor. Biri sayı, öteki yazı.',
      'İkisine de beş ekleyelim. Sayı toplanır, on beş olur. Yazı ise yapışır, yüz beş olur.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 330, y: 190, boy: 440, ad: 'Bir', r: 'mavi', gir: 4, deger: [['@0:ben', '10'], ['@2:toplanır', '15']]}, {t: 'kutu', x: 1150, y: 190, boy: 440, ad: 'İki', r: 'mavi', gir: 12, deger: [['@0:ben+8', '10'], ['@1:öteki', '"10"'], ['@2:yapışır', '"105"']]},
      {t: 'buyuk', x: 130, w: 840, y: 840, yazi: 'number: sayı', punto: 96, r: 'mor', an: '@1:sayı'}, {t: 'buyuk', x: 950, w: 840, y: 840, yazi: 'string: yazı', punto: 96, r: 'sari', an: '@1:yazı'},
      {t: 'buyuk', y: 50, yazi: 'ikisine de + 5 ekle', punto: 110, r: 'pembe', an: '@2'},
    ]}},
    {ad: 'kimlik', kisim: 'anlat', gosteri: true, adim: 1, kod: IKIZ, ortam: {}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Burada da iki şüphelim var. Değerlerini günlüğe yazdırıyorum. Oyuncu onu görmez, sen görürsün. Burada köşeli parantezle başlayan satırlar odur.', null, 0.2],
      ['İkisi de on. Ayıramadım!', null, 0.3],
      ['Kimliği soran sözcük typeof. İki satıra da ekliyorum.', 'Kimliği soran sözcük tayp of. İki satıra da ekliyorum.', 0.2],
      ['Yakalandı. Biri number, yani sayı. Öteki string, yani yazı.', 'Yakalandı. Biri nambır, yani sayı. Öteki string, yani yazı.', 0.3],
    ], i: [
      ['@0:iki', 'fare', '5:a = 10'], ['@0:değerlerini', 'fare', '8:info'], ['@0:oyuncu', 'tikla', 'calistir'], ['@1:ikisi', 'fare', 'sohbet'], ['@2:kimliği', 'duzen', 'kod'], ['@2:typeof', 'arasina', 8, ');', ' + " (" + typeof a + ")"'], ['@2:ekliyorum', 'kod', KIMLIK], ['@3', 'duzen', 'esit'], ['@3', 'tikla', 'calistir'], ['@3:öteki', 'fare', 'sohbet'], ['@3:öteki', 'kutla', 'sohbet'],
    ]},
    {ad: 'yeri', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: S1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Peki sorguyu nereye koyacaksın? Suç, toplama satırında işleniyor.',
      'Ondan sonra bakarsan iş işten geçmiş olur. Kutu dolduktan sonra, suçtan hemen önce sor.',
    ], perde: {gorsel: [
      {t: 'kod', x: 260, y: 150, w: 1400, punto: 80, r: 'mavi', an: 4, satirlar: ['var adet = parca[1];']}, {t: 'kod', x: 260, y: 650, w: 1400, punto: 80, r: 'pembe', an: 10, satirlar: ['var toplam = adet + HEDIYE;']},
      {t: 'buyuk', y: 840, yazi: 'Suç bu satırda işleniyor', punto: 84, r: 'pembe', an: '@0:suç'}, {t: 'kod', x: 260, y: 400, w: 1400, punto: 80, r: 'yesil', an: '@1:kutu', satirlar: ['// sorgu: değeri ve türü']},
    ]}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende, dedektif. Toplamadan hemen önce adeti sorguya çek.',
      'Günlüğe adını, değerini ve türünü yaz. Kodu henüz düzeltme, suçluyu iş üstünde görelim.',
    ], i: [['@0:toplamadan', 'fare', '13:toplam'], ['@0:adeti', 'fare', '12:adet'], ['@0:adeti', 'isaret', '12:' + ADET], ['@1:günlüğe', 'fare', 'gorev']]},
    {ad: 'soru2', soru: 2, duzen: 'soru', bolum: 'Hangi düzeltme?', c: ['Tahmin doğru çıktı, adet bir yazıymış. Önünde üç düzeltme var, üçüne de iyi bak. Hangisi en iyisi?']},
    {ad: 'yas', kisim: 'anlat', bolum: 'Kapıda çevir', gosteri: true, adim: 1, kod: YAS, ortam: {}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Aynı suçlu her yerde karşına çıkar. Bu yaş da bir yazı. Çalıştırıyorum, yedi yaşındaki Ece seneye yetmiş bir oluyor!', null, 0.2],
      ['Kutunun dolduğu yerde sayıya çeviriyorum. Kapı orası.', null, 0.3],
      ['Yeniden çalıştırıyorum. Sekiz ve on iki. Tek yeri düzelttim, iki satır birden iyileşti.', null, 0.2],
    ], i: [
      ['@0:yaş', 'fare', '5:"7"'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:yetmiş', 'fare', 'sohbet'], ['@1:sayıya', 'degistir', 5, '"7"', 'Number("7")'], ['@2:yeniden', 'tikla', 'calistir'], ['@2:sekiz', 'fare', 'sohbet'], ['@2:iki', 'oku', [7, 8], 0.6], ['@2:iyileşti', 'kutla', 'sohbet'],
    ]},
    // ---- Düğmeli günlük ----
    {ad: 'sel', kisim: 'anlat', bolum: 'Düğmeli günlük', gosteri: true, adim: 3, kod: B3, ortam: S3, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Vaka kapandı. Peki günlük satırları ne olacak? Silersen, yarınki vakada yeniden yazarsın.',
      'Bırakırsan kırk oyuncu günlüğü doldurur. Asıl hata da kalabalığın içinde akıp gider.',
    ], perde: {gorsel: [
      {t: 'kod', x: 200, y: 90, w: 1520, punto: 62, r: 'mavi', an: 4, son: '@0:silersen', satirlar: ['mappet.getLogger().info("adet=" + ...']}, {t: 'kod', x: 200, y: 90, w: 1520, punto: 62, r: 'pembe', an: '@0:yeniden', satirlar: ['mappet.getLogger().info("adet=" + ...']},
      {t: 'buyuk', y: 460, yazi: 'silindi', punto: 150, r: 'mavi', an: '@0:silersen+6', son: '@0:yeniden'},
      {t: 'oyun', x: 200, y: 280, w: 1520, h: 740, ad: 'Sunucu günlüğü', gir: '@1', goster: '@1', bak: BAK, canlilar: KOY3, sohbet: [
        ...[3, 12, 1, 7, 20, 4, 9].map((n, i) => [`@1:kırk+${i * 5}`, `§f[BİLGİ] adet=${n} (number)`]), ['@1:asıl', '§c[HATA] Kasa bozuldu!'], ...[2, 15, 6, 8, 11, 5, 30].map((n, i) => [`@1:kalabalığın+${i * 7}`, `§f[BİLGİ] adet=${n} (number)`]),
      ]},
    ]}},
    {ad: 'telsiz', kisim: 'anlat', gosteri: true, adim: 3, kod: B3, ortam: S3, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Üçüncü yol, dedektifin telsizi. Satırlar yerinde durur, üstlerine bir düğme takılır. Her satıra ayrı düğme gerekmez, hepsi aynı telsizden konuşur.',
      'Düğme açıkken anlatır. Kapalıyken susar, ama hep cebindedir.',
      ['Kodda düğme bir kutu. İçinde true varsa açık, false varsa kapalı.', 'Kodda düğme bir kutu. İçinde tru varsa açık, fols varsa kapalı.'],
    ], perde: {gorsel: [
      {t: 'kutu', x: 200, y: 200, boy: 480, ad: 'AYIKLA', r: 'yesil', gir: 4, deger: [['@0:düğme', 'false'], ['@1:açıkken', 'true'], ['@1:kapalıyken', 'false'], ['@2:true', 'true'], ['@2:false', 'false']]},
      {t: 'kod', x: 860, y: 170, w: 900, punto: 80, r: 'yesil', an: '@0:satırlar', satirlar: ['if (AYIKLA) ...']},
      ...[['@1:açıkken', '@1:kapalıyken'], ['@2:true', '@2:false']].flatMap(([a, b]) => ['adet=10 (number)', 'toplam=15 (number)'].map((s, i) => ({t: 'kod', x: 860, y: 420 + i * 170, w: 900, punto: 72, r: 'mavi', an: `${a}+${i * 6}`, son: b, satirlar: [s]}))),
      {t: 'buyuk', x: 860, w: 900, y: 480, yazi: 'çıt yok', punto: 130, r: 'pembe', an: '@1:kapalıyken+8', son: '@2-6'}, {t: 'buyuk', x: 860, w: 900, y: 480, yazi: 'çıt yok', punto: 130, r: 'pembe', an: '@2:false+8'},
    ]}},
    {ad: 'notlar', kisim: 'anlat', gosteri: true, adim: 3, kod: NOT, ortam: {}, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Bu script iki yerde not tutuyor. Çalıştırıyorum. Merhaba geldi, notlardan ses yok.', null, 0.2],
      'Çünkü iki not da bu fonksiyondan geçiyor, o da düğmeye bakıyor.',
    ], i: [
      ['@0:iki', 'oku', [12, 14], 0.6], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:merhaba', 'fare', 'sohbet'], ['@1:fonksiyondan', 'fare', '3:not'], ['@1:düğmeye', 'fare', '5:SES'], ['@1:düğmeye', 'etiket', '5:if (SES)', 'düğme açık mı?', 'yesil', '@son'],
    ]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 3, kod: NOT, ortam: {}, duzen: 'kod', c: ['Küçük bir deneme. Notların hepsini, tek bir sözcüğü değiştirerek açacaksın. Hangisi o? Üstüne dokun.'],
      dokun: {dogru: ['1:false'], yakin: ['1:var SES =', '5:if (SES)'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'acik', kisim: 'anlat', gosteri: true, adim: 3, kod: NOT, ortam: {}, duzen: 'esit', on: 0.3, art: 0.8, c: [
      ['Kapalıyı açığa çeviriyorum. Çalıştır, işte iki not da konuştu.', null, 0.2],
      'Öteki satırlara elimi bile sürmedim. Sunucunda biri şikâyet edince açarsın, bakarsın, sonra yine kapatırsın.',
    ], i: [['@0:kapalıyı', 'degistir', 1, 'false', 'true'], ['@0:çalıştır', 'tikla', 'calistir'], ['@0:işte', 'fare', 'sohbet'], ['@0:konuştu', 'kutla', 'sohbet'], ['@1:satırlara', 'oku', [12, 14], 0.6]]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. İzle adında bir fonksiyon yaz, bir ad ve bir değer alsın. Düğme açıksa günlüğe adı, değeri ve türü yazsın.',
      'Onu adet ve toplam için çağır, yapışan toplamı da düzelt. Düğme kapalı kalsın.',
    ], i: [['@0:izle', 'fare', '3:'], ['@0:düğme', 'fare', '1:AYIKLA'], ['@1:adet', 'fare', '13:adet'], ['@1:toplam', 'fare', '14:toplam'], ['@1:kapalı', 'fare', '1:false']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: S3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Tahminini yaz, sonra onu tek satırla ölç.',
      ['Değerin yanına türünü de koy. Bunu typeof söyler.', 'Değerin yanına türünü de koy. Bunu tayp of söyler.'],
      'Yazıyı, koda girdiği kapıda sayıya çevir.',
      'Günlüğünü bir düğmeye bağla.',
      'Bir de, aynı anda iki şeyi değiştirme. Düzelirse hangisi işe yaradı, bilemezsin.',
    ], perde: {gorsel: OZET([['Tahmin et, tek satırla ölç.', '@0:tahminini'], ['Türünü de yaz: typeof', '@1'], ['Kapıda çevir: Number(...)', '@2'], ['Günlüğe düğme: if (AYIKLA)', '@3'], ['Her seferinde tek değişiklik.', '@4']], 66)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Vaka çözüldü, eline sağlık! Bugün şüpheli bir taneydi. Peki on altı şüpheli olsa? Sıradaki derste hepsini dört soruda eleyeceğiz.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', baska: false, tani: {degismedi: 's1-ayni', eksik: 's1-bicim', hicsohbet: 's1-ayni'},
      durum: [
        {hata: true, kod: 'mappet\\s*\\.\\s*(info|log)', ad: 's1-gunluksuz', yer: '~mappet.', yazi: 'Günlüğü isteyen emir eksik: mappet.getLogger().info(...)'}, {hata: true, kod: 'getLogger\\s*\\.', ad: 's1-parantez', yer: '~getLogger', yazi: 'getLogger bir emir, ardından () gelir.'},
        {hata: true, kod: 'getLogger\\(\\)\\s*\\.\\s*(log|send|write|yaz)\\b', ad: 's1-log', yer: '~getLogger()', yazi: 'Bilgi satırının emri: info'}, {hata: true, kod: 'typeOf|TypeOf|Typeof', ad: 's1-harf', yer: '~getLogger', yazi: 'Hepsi küçük harf: typeof'},
        {yok: 'getLogger', kod: 'send\\([^\\n]*(typeof|adet=)', ad: 's1-sohbet', yer: '~typeof'}, {yok: 'getLogger', ad: 's1-ayni', yer: '~var adet'}, {neden: 'info kaydı yok', kod: '\\.\\s*(warning|error|debug)\\s*\\(', ad: 's1-duzey', yer: '~getLogger'},
        {neden: 'undefined', ad: 's1-erken', yer: '~getLogger'}, {neden: 'Kayıt', kod: 'Number\\s*\\(|parseInt|parca\\[1\\]\\s*\\*', ad: 's1-duzelttin', yer: '~var adet'}, {neden: 'typeof', ad: 's1-tirnak', yer: '~getLogger'}, {neden: 'object', ad: 's1-parca', yer: '~getLogger'},
        {kod: 'typeof\\s+toplam', ad: 's1-toplam', yer: '~typeof toplam'}, {yok: 'typeof', ad: 's1-turyok', yer: '~getLogger', iyi: true}, {yok: '["\']\\s*adet\\s*=', kod: 'typeof', ad: 's1-adsiz', yer: '~getLogger', iyi: true},
      ],
    },
    2: {soru: ['s2-carpi', 's2-dogru', 's2-gec']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni', eksik: 's3-bicim', hicsohbet: 's3-ayni'},
      durum: [
        {hata: true, kod: 'izle\\s*\\(', yok: 'function\\s+izle|izle\\s*=\\s*function', ad: 's3-tanimsiz', yer: '~izle(', yazi: 'izle adında bir fonksiyon henüz yok.'}, {hata: null, kod: 'if\\s*\\(\\s*AYIKLA\\s*=[^=]', ad: 's3-esittir', yer: '~if (AYIKLA', yazi: 'Tek eşittir kutuyu değiştirir. if (AYIKLA) yeter.'},
        {neden: '15 olmalı', kod: '(Number|parseInt)\\s*\\(\\s*(adet\\s*\\+|toplam)', ad: 's3-gec', yer: '~Number('}, {neden: '15 olmalı', yok: 'izle', kod: 'var AYIKLA', ad: 's3-ayni', yer: '~HEDIYE = 5'}, {neden: '15 olmalı', ad: 's3-yapisik', yer: '~var adet', iyi: true}, {yok: 'izle', ad: 's3-fonkyok', yer: '~HEDIYE = 5', iyi: true},
        {neden: 'AYIKLA false iken', kod: 'AYIKLA\\s*=\\s*true', ad: 's3-acik', yer: '~AYIKLA =', iyi: true}, {neden: 'AYIKLA false iken', kod: 'if\\s*\\(\\s*!\\s*AYIKLA\\s*\\)', ad: 's3-ters', yer: '~!AYIKLA'}, {neden: 'AYIKLA false iken', ad: 's3-dugmesiz', yer: '~getLogger'},
        {neden: 'izle fonksiyonunu main', kod: 'function main[\\s\\S]*izle\\s*\\(', ad: 's3-teki', yer: '~izle("', iyi: true}, {neden: 'izle fonksiyonunu main', ad: 's3-cagirmadi', yer: '~var toplam', iyi: true},
        {neden: 'AYIKLA true olunca', kod: 'izle\\s*\\(\\s*(adet|toplam)\\s*,', ad: 's3-adtirnak', yer: '~main', yazi: 'Ad tırnak içinde: izle("adet", adet);'}, {neden: 'AYIKLA true olunca', kod: 'izle\\s*\\(\\s*"\\w+"\\s*,\\s*"', ad: 's3-degertirnak', yer: '~main', yazi: 'Değer tırnaksız: izle("adet", adet);'},
        {neden: 'undefined', ad: 's3-erken', yer: '~var toplam'}, {neden: 'AYIKLA true olunca', yok: 'typeof', ad: 's3-tur', yer: '~getLogger', iyi: true}, {neden: 'hiçbir şey', ad: 's3-suskun', yer: '~if ('}, {neden: 'AYIKLA true olunca', ad: 's3-bicim', yer: '~getLogger'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Tam orası! Tek sözcük, bütün notları birden açar.'], i: [['@0:bütün', 'oku', [12, 14], 0.5]]},
    'dokun-yakin': {c: ['Yaklaştın. Orada düğmenin adı var, sen düğmenin kendisini çevir. Değeri nerede yazıyor?'], i: [['@0:değeri', 'fare', '1:SES']]},
    'dokun-uzak': {c: ['Orası değil. En üstte, düğmenin açık mı kapalı mı olduğunu söyleyen sözcüğü ara.'], i: [['@0:üstte', 'fare', '1:var']]},
    // 1: türünü de yaz
    's1-dogru': {c: [['İtiraf geldi! Adet on, ama kimliğinde string yazıyor. Tahmin doğrulandı.', null]], i: [['@0', 'kutla', 'sohbet'], ['@0:string', 'fare', 'sohbet']]},
    's1-ayni': {c: ['Adet daha sorguya çekilmedi. Doldurulduğu satırın altına, günlüğe yazan bir satır koy.'], i: [['@0:doldurulduğu', 'isaret', '$yer'], ['@0:doldurulduğu', 'fare', '12:adet']]},
    's1-sohbet': {c: ['Tür doğru, yeri başka. Sohbeti oyuncu da görür. Aynı satırı günlüğe yazdır.'], i: [['@0', 'isaret', '$yer'], ['@0:sohbeti', 'fare', 'sohbet']]},
    's1-gunluksuz': {c: ['Araya bir emir girecek. Mappet’ten günlüğü iste, sonra ona yazdır.'], i: [['@0', 'isaret', '$yer']]},
    's1-parantez': {c: ['Günlüğü isteyen emrin sonunda parantez eksik. Aç, kapa, sonra nokta.'], i: [['@0', 'isaret', '$yer']]},
    's1-log': {c: ['Günlüğü istedin, güzel. Bilgi satırı yazan emrin adı ise info.'], i: [['@0', 'isaret', '$yer']]},
    's1-harf': {c: [['Türü soran sözcük baştan sona küçük harfle yazılır, typeof.', 'Türü soran sözcük baştan sona küçük harfle yazılır, tayp of.']], i: [['@0', 'isaret', '$yer']]},
    's1-duzey': {c: ['Yazdın, ama başka bir çekmeceye. Bu bir uyarı değil, bilgi satırı. Emrin adı info olsun.'], i: [['@0', 'isaret', '$yer']]},
    's1-erken': {c: ['Kutu o satırda daha boş. Sorguyu, adetin doldurulduğu satırın altına taşı.'], i: [['@0', 'isaret', '$yer'], ['@0:adetin', 'fare', '12:adet']]},
    's1-duzelttin': {c: ['Sen suçluyu düzeltmişsin bile! Ama tahminin hâlâ kanıtsız. Çevirmeyi geri al, önce suçüstü yakalayalım.'], i: [['@0', 'isaret', '$yer'], ['@0:suçüstü', 'fare', 'sohbet']]},
    's1-tirnak': {c: ['Soru tırnağın içinde kalmış, harfi harfine yazıldı. Onu tırnağın dışına çıkar, artıyla bağla.'], i: [['@0', 'isaret', '$yer'], ['@0:harfi', 'fare', 'sohbet']]},
    's1-parca': {c: ['Bütün dizinin türünü sormuşsun. Bize yalnız adet kutusunun türü lazım.'], i: [['@0', 'isaret', '$yer']]},
    's1-toplam': {c: ['Toplam suçun sonucu, suçlunun kendisi değil. Sorguya adeti çek.'], i: [['@0', 'isaret', '$yer'], ['@0:adeti', 'fare', '12:adet']]},
    's1-turyok': {c: [['Değer geldi, ama ikizleri hâlâ ayıramıyoruz. Yanına typeof ile türünü de ekle.', 'Değer geldi, ama ikizleri hâlâ ayıramıyoruz. Yanına tayp of ile türünü de ekle.']], i: [['@0:değer', 'fare', 'sohbet'], ['@0:yanına', 'isaret', '$yer']]},
    's1-adsiz': {c: ['Tür geldi! Ama yarın bu satıra bakınca kimin olduğunu anlamazsın. Başına adet ve eşittir koy.'], i: [['@0:satıra', 'fare', 'sohbet'], ['@0:başına', 'isaret', '$yer']]},
    's1-bicim': {c: ['Günlük konuştu, bir parçası eksik. Satırda adet, eşittir, değer ve tür olsun.'], i: [['@0:günlük', 'fare', 'sohbet'], ['@0:satırda', 'fare', 'gorev']]},
    's1-ipucu': {c: ['İkizleri ayırdığımız satırı hatırla. Günlüğü iste, bilgi yazdır. Yeri, adetin hemen altı.'], i: [['@0:yeri', 'fare', '12:adet'], ['@0:yeri', 'isaret', '12:' + ADET]]},
    's1-ipucu2': {c: ['Dört parça, artılarla bağlı. Tırnakta adet eşittir, adetin kendisi, parantez, bir de tür.'], i: [['@0:adetin', 'fare', '12:adet']]},
    's1-goster': {gosteri: true, kod: B1, ortam: S1, c: [
      ['Adet dolar dolmaz sorguluyorum. Adı, değeri, türü.', null, 0.2], ['On elma istiyorum. Günlük söyledi, adet bir string.', null, 0.3],
    ], i: [['@0:sorguluyorum', 'ekle', 12, `\n    ${LOG}\n`], ['@1:elma', 'sohbetyaz', '!al 10'], ['@1:günlük', 'fare', 'sohbet']]},
    // 2: hangi düzeltme
    's2-carpi': {c: ['Çalışır. Ama okuyan, neden birle çarptın der. Üstelik adet kutusu hâlâ yazı. Başka bir satır onu kullanırsa yine yapışır.']},
    's2-dogru': {c: ['Doğru! Yazıyı kapıda durdurup sayıya çevirdin. İçeride onu kullanan her satır artık rahat.']},
    's2-gec': {c: ['Geç kaldı. Yapıştırıp yüz beş yapar, sonra yüz beşi sayıya çevirir. Çevirme toplamadan önce olmalı.']},
    // 3: düğmeli günlük
    's3-dogru': {c: ['Toplam on beş, günlük sessiz. Bir dahaki vakada tek sözcük değiştir, bütün kod konuşsun.'], i: [['@0', 'kutla', 'sohbet'], ['@0:tek', 'fare', '1:false']]},
    's3-ayni': {c: ['Toplam hâlâ yapışık, izle de ortada yok. En üstteki kutuların altına, izle fonksiyonunu yazarak başla.'], i: [['@0:üstteki', 'isaret', '$yer']]},
    's3-tanimsiz': {c: ['İzleyi çağırdın, ama onu daha kimse yazmadı. Ana fonksiyonun üstüne, izle fonksiyonunu ekle.'], i: [['@0', 'isaret', '$yer'], ['@0:üstüne', 'fare', '2:HEDIYE']]},
    's3-esittir': {c: ['Tek eşittir düğmeye bakmaz, onu kendi eliyle açar. Parantezde yalnız düğmenin adı kalsın.'], i: [['@0', 'isaret', '$yer']]},
    's3-gec': {c: ['Çevirme geç kalmış, yüz beş çoktan oluşmuş. Onu adetin doldurulduğu satıra al.'], i: [['@0', 'isaret', '$yer'], ['@0:satıra', 'fare', 'gorev']]},
    's3-yapisik': {c: ['Telsiz kuruluyor, güzel. Ama toplam hâlâ yüz beş. Adeti kapıda sayıya çevir.'], i: [['@0:toplam', 'fare', 'sohbet'], ['@0:adeti', 'isaret', '$yer']]},
    's3-fonkyok': {c: ['Toplam düzeldi, on beş! Şimdi telsiz kaldı. En üstteki kutuların altına izle fonksiyonunu yaz.'], i: [['@0:toplam', 'fare', 'sohbet'], ['@0:üstteki', 'isaret', '$yer']]},
    's3-acik': {c: [['Hepsi çalışıyor! Denedin, şimdi telsizi kapat. Düğmeyi false yap.', 'Hepsi çalışıyor! Denedin, şimdi telsizi kapat. Düğmeyi fols yap.']], i: [['@0:düğmeyi', 'isaret', '$yer']]},
    's3-ters': {c: ['Düğme ters bağlanmış, kapalıyken konuşuyor. Başındaki ünlemi sil.'], i: [['@0', 'isaret', '$yer']]},
    's3-dugmesiz': {c: ['Düğme kapalı, günlük yine de konuşuyor. Bu satır ona hiç bakmıyor. Başına, düğme açıksa şartını koy.'], i: [['@0:günlük', 'fare', 'sohbet'], ['@0:satır', 'isaret', '$yer']]},
    's3-teki': {c: ['Birini izliyorsun, öteki kaçıyor. Hem adet hem toplam için birer çağrı yaz.'], i: [['@0', 'isaret', '$yer']]},
    's3-cagirmadi': {c: ['Fonksiyon hazır, ama onu çağıran yok. Adet dolunca bir kez, toplam dolunca bir kez çağır.'], i: [['@0:toplam', 'isaret', '$yer']]},
    's3-adtirnak': {c: ['Çağırırken iki kez değeri vermişsin. İlki yalnız bir ad, o yüzden tırnak içinde olsun.'], i: [['@0:tırnak', 'fare', 'gorev']]},
    's3-degertirnak': {c: ['İkinci bilgi de tırnakta kalmış, içindeki değer değil kendi adı gidiyor. İkincinin tırnaklarını sil.'], i: [['@0:ikincinin', 'fare', 'gorev']]},
    's3-erken': {c: ['Bir çağrı erken gelmiş, kutu o satırda daha boş. Onu, kutunun doldurulduğu satırın altına al.'], i: [['@0:kutunun', 'isaret', '$yer']]},
    's3-tur': {c: [['Düğmeyi açtım, konuşuyor. Ama türü söylemiyor. Değerin ardına typeof ile türünü ekle.', 'Düğmeyi açtım, konuşuyor. Ama türü söylemiyor. Değerin ardına tayp of ile türünü ekle.']], i: [['@0:değerin', 'isaret', '$yer']]},
    's3-suskun': {c: [['Düğmeyi açtım, yine de ses yok. Şart, düğmenin kendisine baksın. İçinde true varsa zaten açıktır.', 'Düğmeyi açtım, yine de ses yok. Şart, düğmenin kendisine baksın. İçinde tru varsa zaten açıktır.']], i: [['@0:şart', 'isaret', '$yer']]},
    's3-bicim': {c: ['Düğmeyi açınca konuşuyor, biçimi biraz farklı. Ad, eşittir, değer, boşluk, parantez içinde tür.'], i: [['@0:ad', 'isaret', '$yer'], ['@0:parantez', 'fare', 'gorev']]},
    's3-ipucu': {c: ['Not tutan örneği hatırla. Fonksiyonun içinde, düğme açıksa günlüğe yaz. Bu sefer iki bilgi alıyor, ad ve değer.'], i: [['@0:düğme', 'fare', '1:AYIKLA']]},
    's3-ipucu2': {c: ['Çağırırken ad tırnak içinde, değer tırnaksız gider. Toplamın düzelmesi için de adeti kapıda sayıya çevir.'], i: [['@0:adeti', 'fare', '13:parca[1]'], ['@0:adeti', 'isaret', '13:' + ADET]]},
    's3-goster': {gosteri: true, kod: B3, ortam: S3, c: [
      ['İzle fonksiyonu. Düğme açıksa ad, değer ve tür.', null, 0.2], ['Adeti kapıda sayıya çeviriyorum, hemen izletiyorum.', null, 0.2], ['Toplamı da.', null, 0.2], ['On elma istiyorum. Toplam on beş, günlük sessiz.', null, 0.2],
    ], i: [['@0:izle', 'ekle', 2, '\n' + IZLE().join('\n')], ['@1:kapıda', 'degistir', 18, 'parca[1]', 'Number(parca[1])'], ['@1:hemen', 'ekle', 18, '\n    izle("adet", adet);\n'], ['@2', 'arasina', 24, 'p.send', 'izle("toplam", toplam);\n    '], ['@3:elma', 'sohbetyaz', '!al 10'], ['@3:toplam', 'fare', 'sohbet']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-gunluksuz', L1(LOG.replace('getLogger().', ''))], ['s1-parantez', L1(LOG.replace('getLogger()', 'getLogger'))], ['s1-log', L1(LOG.replace('.info', '.log'))], ['s1-harf', L1(LOG.replace('typeof', 'typeOf'))], ['s1-sohbet', L1(LOG.replace('mappet.getLogger().info', 'p.send'))], ['s1-duzey', L1(LOG.replace('.info', '.warning'))],
      ['s1-erken', K1(LOG, '', ADET, TOPLA, '', YAZ)], ['s1-duzelttin', K1(SAYI, '', LOG, '', TOPLA, '', YAZ)], ['s1-tirnak', L1('mappet.getLogger().info("adet=" + adet + " (typeof adet)");')], ['s1-parca', L1(LOG.replace('typeof adet', 'typeof parca'))], ['s1-toplam', K1(ADET, TOPLA, '', 'mappet.getLogger().info("toplam=" + toplam + " (" + typeof toplam + ")");', '', YAZ)],
      ['s1-turyok', L1('mappet.getLogger().info("adet=" + adet);')], ['s1-adsiz', L1('mappet.getLogger().info(adet + " (" + typeof adet + ")");')], ['s1-bicim', L1('mappet.getLogger().info("adet= (" + typeof adet + ")");')], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [['s2-carpi', 0], ['s2-gec', 2], ['s2-dogru', 1]],
    3: [
      ['s3-ayni', B3], ['s3-tanimsiz', K3([], IZ())], ['s3-esittir', K3(IZLE('if (AYIKLA = true) mappet.getLogger().info(ad + "=" + deger + " (" + typeof deger + ")");'), IZ())], ['s3-gec', K3(IZLE(), DEG(IZ(ADET), 'adet + HEDIYE', 'Number(adet + HEDIYE)'))], ['s3-yapisik', K3(IZLE(), IZ(ADET))], ['s3-fonkyok', K3([], [SAYI, TOPLA, '', YAZ])], ['s3-acik', ACIK],
      ['s3-ters', DEG(C3, 'if (AYIKLA)', 'if (!AYIKLA)')], ['s3-dugmesiz', DEG(C3, 'if (AYIKLA) ', '')], ['s3-teki', K3(IZLE(), IZ(SAYI, undefined, ''))], ['s3-cagirmadi', K3(IZLE(), IZ(SAYI, '', ''))], ['s3-adtirnak', K3(IZLE(), IZ(SAYI, 'izle(adet, adet);', 'izle(toplam, toplam);'))], ['s3-degertirnak', K3(IZLE(), IZ(SAYI, 'izle("adet", "adet");', 'izle("toplam", "toplam");'))],
      ['s3-erken', K3(IZLE(), [SAYI, '', 'izle("adet", adet);', 'izle("toplam", toplam);', '', TOPLA, YAZ])], ['s3-tur', K3(IZLE('if (AYIKLA) mappet.getLogger().info(ad + "=" + deger);'), IZ())], ['s3-suskun', DEG(C3, 'if (AYIKLA)', 'if (AYIKLA === "true")')], ['s3-bicim', DEG(C3, 'ad + "="', 'ad + ": "')], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
