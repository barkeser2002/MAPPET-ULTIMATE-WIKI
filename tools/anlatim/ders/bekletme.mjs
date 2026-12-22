// 16. ders: bekletme, işi sonraya bırakmak. Biçim: ../OKU.md
import {GIRIS, K, KOY3, OZET, UCLU, ders} from './sahne/arac.mjs';
// Zamanlanmış iş: Z(40, 'p.send("...");') dört satırlık kalıbı verir
const Z = (t, ...s) => [`c.scheduleScript(${t}, function (c2)`, '{', ...s.map((x) => (x ? '    ' + x : x)), '});'];
const ZIL = K('p.send("§7Kapı çalınıyor...");', 'p.send("§eKim o?");');
const B0 = 'p.send("§7Birazdan bir şey olacak...");', B1 = 'p.send("§dBÖÖ!");', BOO = K(B0, B1);
const MAIN = ['', 'function main(c)', '{', '    var ad = String(c.getSubject().getName());', '', '    soyle(c, ad, 0, "Dur bakalım!");', '    soyle(c, ad, 40, "Bu kapıdan herkes geçemez.");', '    soyle(c, ad, 90, "Neyse, geç. Ama kimseye söyleme.");', '}'];
const BUL = 'var p = c.getServer().getPlayer(ad);', YAZ = 'p.send("§6[Bekçi] §f" + yazi);', C2 = BUL.replace('c.', 'c2.');
const SOYLE = (l) => ['function soyle(c, ad, tick, yazi)', '{', ...l.map((x) => (x ? '    ' + x : x)), '}', ...MAIN], BIRDEN = SOYLE([BUL, '', YAZ]), SIRAYLA = SOYLE(Z('tick', C2, '', YAZ));
const ADLI = (ilk, ...s) => ['function main(c)', '{', '    var p = c.getSubject();', '', '    if (!p || !p.isPlayer()) return;', '', '    var ad = String(p.getName());', '', '    ' + ilk, '', ...Z(60, 'var o = c2.getServer().getPlayer(ad);', '', ...s).map((x) => (x ? '    ' + x : x)), '}'];
const CAY = ADLI('p.send("§7Çayın demleniyor...");', 'o.send("§6Çayın hazır!");');
const H0 = 'p.send("§7Hediyen hazırlanıyor...");', H1 = 'o.giveItem(mappet.createItem("minecraft:diamond", 1));', H2 = 'o.send("§bİşte bir elmas!");', HEDIYE = ADLI(H0, H1, H2), BEKCI = 'if (!o) return;', HEDIYE2 = ADLI(H0, BEKCI, '', H1, H2);
const D0 = 'p.send("§7Sayaç başladı.");', D1 = 'p.send("§aSüre doldu.");', DON = K(D0, '', 'var bitis = Date.now() + 2000;', 'while (Date.now() < bitis) { }', '', D1);
const tur = (z, l) => l.map((v, i) => [`${z}+${i * 2}`, String(v)]), yirmi = Array.from({length: 20}, (_, i) => i + 1);
const YAKIN = {bak: [[0, 1.4, 4.2, -8, 6]]}, R1 = '§6[Bekçi] §fDur bakalım!', R2 = '§6[Bekçi] §fHerkes geçemez.', R3 = '§6[Bekçi] §fNeyse, geç.';
// Donma sahnesi: aynı köy, biri `dur` anında kıpırtısız kalır
const KOYDE = (dur) => [{tur: 'villager', x: 2.3, z: 8.6, yon: 165}, {tur: 'pig', x: -3, z: 7, yol: dur ? [[0, -3.6, 7.4], [dur, -1.6, 6.6]] : [[0, -3.6, 7.4], [240, 0.6, 5.8], [500, -3, 7]]}, {tur: 'player', ad: 'Can', x: 0, z: 12, yol: dur ? [[0, 0.4, 13], [dur, 0, 8]] : [[0, 0.4, 13], [240, 0, 7], [520, 0.4, 12]]}];

export default ders({
  slug: 'bekletme', no: 16, seviye: 'kolay', baslik: 'Bekletme: 3 saniye sonra',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 2, kod: SIRAYLA, duzen: 'oyun', on: 0.9, art: 0.9, c: [
      'Bu dersin sonunda, oyundaki biri seninle sırayla konuşacak.',
      ['Çalıştır düğmesine basıyorum. İlk söz hemen geldi, dinle.', null, 0.2],
      'Ötekiler de sırası gelince söylendi. Üstelik oyun bir an bile donmadı.',
    ], i: [
      ['@0:oyundaki', 'kamera', {x: 1.6, z: 4, yon: -8, egim: 4}, 1.8], ['@0:sırayla', 'duzen', 'esit'], ['@1:çalıştır', 'tikla', 'calistir'], ['@1:ilk', 'fare', 'sohbet'],
      ['@2:ötekiler', 'kutla', 'sohbet'], ['@2:üstelik', 'duzen', 'oyun'],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: BOO, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Şimdiye kadar yazdığın her satır anında çalıştı. Bugün bir işi sonraya bırakacağız.',
      ['Dört şey öğreneceksin. Zamanı tick ile saymak, ileriye not bırakmak, sırayla konuşturmak ve sunucuyu dondurmamak.', 'Dört şey öğreneceksin. Zamanı tik ile saymak, ileriye not bırakmak, sırayla konuşturmak ve sunucuyu dondurmamak.'],
    ], perde: {gorsel: GIRIS(16, 'Kolay', 'Bekletme: 3 saniye sonra', [['Zamanı tick ile saymak', '@1:zamanı'], ['İleriye not bırakmak', '@1:ileriye'], ['Sırayla konuşturmak', '@1:sırayla'], ['Sunucuyu dondurmamak', '@1:sunucuyu']])}},
    {ad: 'tick', kisim: 'anlat', bolum: 'Tick nedir', gosteri: true, adim: 1, kod: BOO, duzen: 'tahta', on: 0.5, art: 0.7, c: [
      ['Sunucu saniyede yirmi kez tur atar. Her tura tick denir.', 'Sunucu saniyede yirmi kez tur atar. Her tura tik denir.'],
      'Bir turda oyuncular, yaratıklar ve scriptler sırayla işlenir.',
      'Bir script orada durup üç saniye oyalanırsa, sıra kimseye gelmez. Oyun herkes için donar.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 250, y: 100, boy: 440, ad: 'tick', deger: [[0, '0'], ...tur('@0:yirmi', yirmi)], gir: 4, not: '20 tur = 1 saniye'},
      {t: 'kagit', x: 960, y: 130, w: 800, baslik: 'Bir tur', gir: '@1', goster: '@1', isler: [['Oyuncular', '@1:oyuncular'], ['Yaratıklar', '@1:yaratıklar'], ['Scriptler', '@1:scriptler']], okuma: [[3, '@2:script']]},
      {t: 'etiket', x: 1360, y: 565, yazi: 'Burada takıldı', an: '@2:oyalanırsa', yer: 'alt', uzak: 70, r: 'pembe', punto: 52},
      {t: 'buyuk', y: 800, yazi: 'Oyun herkes için donar', punto: 110, r: 'pembe', an: '@2:herkes'},
    ]}},
    {ad: 'not', kisim: 'anlat', gosteri: true, adim: 1, kod: BOO, duzen: 'tahta', art: 0.8, c: [
      ['Bu yüzden Mappet’te beklenmez, ileriye not bırakılır. Kırk tick sonra şunu yap diye.', 'Bu yüzden Mappet’te beklenmez, ileriye not bırakılır. Kırk tik sonra şunu yap diye.'],
      'Script notu bırakır ve hemen biter. Zamanı gelince sunucu notu bulur ve işi yapar.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 120, y: 130, w: 720, baslik: 'Not', gir: '@0:not-6', goster: '@0:not-6', isler: [['40 tick sonra', '@0:kırk'], ['“Kim o?” yaz', '@0:şunu']], okuma: [[1, '@1:zamanı'], [2, '@1:işi']]},
      {t: 'buyuk', x: 120, w: 720, y: 560, yazi: 'Script bitti', punto: 84, r: 'yesil', an: '@1:biter', alt: 'Oyun devam ediyor', altAn: '@1:biter+8'},
      {t: 'oyun', x: 960, y: 110, w: 840, h: 760, ad: 'Oyun', canlilar: KOY3, ...YAKIN, sohbet: [['@0:bırakılır', '§7Kapı çalınıyor...'], ['@1:yapar', '§eKim o?']]},
    ]}},
    {ad: 'satir', kisim: 'anlat', gosteri: true, adim: 1, kod: BOO, duzen: 'tahta', art: 0.8, c: [
      ['Kodda da böyle okunur. Sonraya bırak, kaç tick sonra, ve zamanı gelince bunu yap.', 'Kodda da böyle okunur. Sonraya bırak, kaç tik sonra, ve zamanı gelince bunu yap.'],
      'Yapılacak iş süslü parantezlerin içinde durur.',
      ['Yirmi tick bir saniye eder. Demek ki bu not iki saniye sonrası için.', 'Yirmi tik bir saniye eder. Demek ki bu not iki saniye sonrası için.'],
    ], perde: {gorsel: [
      {t: 'parcali', x: 130, y: 210, w: 1660, punto: 68, gir: 4, parcalar: [['c.'], ['scheduleScript', 'sonraya bırak', '@0:sonraya', 'mavi', 'ust'], ['('], ['40', 'kaç tick', '@0:kaç', 'sari', 'ust'], [', '], ['function (c2)', 'bunu yap', '@0:yap', 'yesil', 'ust']]},
      {t: 'kod', x: 130, y: 370, w: 1660, punto: 68, an: 4, satirlar: ['{', '    p.send("§eKim o?");', '});']},
      {t: 'buyuk', y: 760, yazi: '20 tick = 1 saniye', punto: 130, r: 'sari', an: '@2'},
    ]}},
    {ad: 'kur', kisim: 'anlat', bolum: 'Sonraya bırak', gosteri: true, adim: 1, kod: ZIL, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Burada iki mesaj var. Çalıştırınca ikisi aynı anda geliyor.', null, 0.2],
      ['Cevabı sonraya bırakıyorum, kırk tick sonraya.', 'Cevabı sonraya bırakıyorum, kırk tik sonraya.', 0.2],
      ['Mesaj içeride kaldı. Sonunu da kapatıyorum. Süslü parantez, normal parantez, noktalı virgül.', null, 0.2],
      ['Çalıştırıyorum. Kapı çalındı, bekliyoruz.', null, 0.2],
      'Ve iki saniye sonra cevap geldi!',
    ], i: [
      ['@0:iki', 'fare', '5:p.send'], ['@0:çalıştırınca', 'tikla', 'calistir'], ['@0:aynı', 'fare', 'sohbet'],
      ['@1:cevabı', 'fare', '6:p.send'], ['@1:bırakıyorum', 'ekle', 5, '\n    c.scheduleScript(40, function (c2)\n    {'], ['@2:mesaj', 'arasina', 9, 'p.send', '    '], ['@2:sonunu', 'ekle', 9, '    });'], ['@2:normal', 'fare', '10:)'],
      ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:kapı', 'fare', 'sohbet'], ['@4:cevap', 'kutla', 'sohbet'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Korkutan mesaj hemen değil, üç saniye sonra gelsin.',
      ['Kaç tick edeceğini hesapla, aynı kalıbı kur ve çalıştır.', 'Kaç tik edeceğini hesapla, aynı kalıbı kur ve çalıştır.'],
    ], i: [['@0:korkutan', 'fare', '6:BÖÖ'], ['@0:korkutan', 'isaret', '6:p.send("§dBÖÖ!");'], ['@1:kalıbı', 'fare', 'metin'], ['@1:çalıştır', 'fare', 'calistir']]},
    {ad: 'bastan', bolum: 'Sırayla konuşan bekçi', gosteri: true, adim: 2, kod: BIRDEN, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'İstediğin kadar not bırakabilirsin. Yalnız sayıların hepsi baştan sayılır.',
      'İlk söz hemen, ikincisi iki saniyede, üçüncüsü dört buçuk saniyede gelsin.',
      'Üçüncüye elli yazarsan yanlış olur. Bir öncekinden değil, en baştan sayıyoruz. Doğrusu doksan.',
    ], perde: {gorsel: [...UCLU([
      ['Başlangıç', '0 tick', '@0:istediğin', {...YAKIN, sohbet: [['@1:hemen', R1]]}],
      ['2 saniye', '40 tick', '@0:kadar', {...YAKIN, sohbet: [['@1:hemen', R1], ['@1:iki', R2]]}],
      ['4,5 saniye', '90 tick', '@0:bırakabilirsin', {...YAKIN, sohbet: [['@1:hemen', R1], ['@1:iki', R2], ['@1:dört', R3]]}],
    ], 80), {t: 'buyuk', y: 850, yazi: 'Sayılar hep baştan', punto: 110, r: 'sari', an: '@2:baştan'}]}},
    {ad: 'yardimci', gosteri: true, adim: 2, kod: BIRDEN, duzen: 'esit', art: 0.7, c: [
      ['Aynı kalıbı üç kez yazmayalım diye bir yardımcı fonksiyon hazır. Ona kime, kaçıncı tickte ve ne diyeceğini veriyoruz.', 'Aynı kalıbı üç kez yazmayalım diye bir yardımcı fonksiyon hazır. Ona kime, kaçıncı tikte ve ne diyeceğini veriyoruz.'],
      ['Ama şu an sayıya hiç bakmıyor. Çalıştırıyorum, üçünü birden söyledi.', null, 0.2],
    ], i: [
      ['@0:yardımcı', 'fare', '1:soyle'], ['@0:yardımcı', 'odak', [1, 2, 3, 4, 5, 6]], ['@0:ona', 'odak', [12, 13, 14]], ['@0:kime', 'fare', '13:ad'], ['@0:kaçıncı', 'fare', '13:40'], ['@0:ne', 'fare', '13:Bu'],
      ['@1:ama', 'odak', null], ['@1:sayıya', 'fare', '1:tick'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:üçünü', 'fare', 'sohbet'],
    ]},
    {ad: 'c2', gosteri: true, adim: 2, kod: BIRDEN, duzen: 'tahta', art: 0.8, c: [
      'Onun içindeki iki satırı nota alacaksın. Bir küçük şey daha değişiyor.',
      ['Not okunduğunda o ilk an çoktan geçmiştir. Sunucu yeni bir olay verir, adını c2 koyduk.', 'Not okunduğunda o ilk an çoktan geçmiştir. Sunucu yeni bir olay verir, adını ce iki koyduk.'],
      'Bu yüzden notun içinde oyuncuyu yeni olaya sorarız.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 330, y: 80, boy: 400, ad: 'c', deger: [[-20, 'şimdi']], gir: 4, not: 'Script çalışırken'}, {t: 'kutu', x: 1190, y: 80, boy: 400, ad: 'c2', deger: [['@1:yeni', 'sonra']], gir: '@1:sunucu', goster: '@1:sunucu', not: 'Not okununca', r: 'yesil'},
      {t: 'duzelt', x: 260, y: 700, w: 1400, punto: 54, baslik: 'Notun içinde', yanlis: 'c.getServer().getPlayer(ad)', dogru: 'c2.getServer().getPlayer(ad)', an: '@2', duzelt: '@2:yeni'},
    ]}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      ['Sıra sende. Yardımcı fonksiyon yazıyı hemen değil, verilen tick kadar sonra göndersin.', 'Sıra sende. Yardımcı fonksiyon yazıyı hemen değil, verilen tik kadar sonra göndersin.'],
      'Oraya sayı değil, kutunun adını yaz. Çünkü her sözde başka bir sayı gelecek.',
    ], i: [['@0:yardımcı', 'fare', '3:var p'], ['@0:yardımcı', 'isaret', '3:var p = c.getServer().getPlayer(ad);'], ['@1:kutunun', 'fare', '1:tick'], ['@1:kutunun', 'isaret', '1:tick'], ['@1:her', 'fare', '13:40']]},
    {ad: 'cikti', bolum: 'Bu arada çıktıysa', gosteri: true, adim: 3, kod: HEDIYE, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Üç saniye uzun bir süredir. Oyuncu bu arada oyundan çıkmış olabilir.',
      'O zaman onu ararsın ama kutu boş gelir. Boş kutuya emir verirsen hata çıkar.',
      'İki alışkanlık edin. Dışarıda oyuncunun adını sakla, içeride onu adıyla yeniden bul.',
      'Bulduktan sonra da kapıya bekçiyi koy. Kutu boşsa dur.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 120, y: 100, w: 900, h: 640, ad: 'Oyun', bak: [[0, 0.5, 3.4, 0, 5]], canlilar: [{tur: 'player', ad: 'Ada', x: 0.6, z: 7, yon: 180, bit: '@0:çıkmış', salla: ['@0:süredir']}, ...KOY3.slice(1)], sohbet: [['@0:çıkmış', '§eAda oyundan ayrıldı']], parcacik: [['@0:çıkmış', 'cloud', 0.6, 65, 7, 14, 0.4, 0.04]], gizle: '@2-8'},
      {t: 'kutu', x: 1260, y: 130, boy: 400, ad: 'o', deger: [['@1:boş', 'boş']], gir: '@1:ararsın', goster: '@1:ararsın', gizle: '@2-8'},
      {t: 'hatamesaji', x: 260, y: 800, w: 1400, yazi: 'null has no such function "send"', turkce: 'Kutu boş, emri alacak kimse yok.', an: '@1:emir', cevir: '@1:hata', gizle: '@2-8'},
      {t: 'maddeler', x: 200, y: 170, w: 1560, baslik: 'Not bırakırken', r: 'mavi', punto: 72, an: '@2', goster: '@2-4', maddeler: [['Dışarıda adını sakla.', '@2:dışarıda'], ['İçeride adıyla yeniden bul.', '@2:içeride'], ['Boşsa dur: if (!o) return;', '@3:bekçiyi']]},
    ]}},
    {ad: 'bekci', gosteri: true, adim: 3, kod: CAY, duzen: 'esit', on: 0.5, art: 0.7, c: [
      'Burada ad dışarıda saklanmış, içeride de oyuncu yeniden bulunmuş. Tek eksik, bekçi.',
      ['Bulduğumuz satırın hemen altına koyuyorum. Oyuncu yoksa, işi bitir.', null, 0.2],
      ['Oyuncu yerindeyse hiçbir şey değişmez.', null, 0.2],
      'Bak, çayım yine geldi.',
    ], i: [
      ['@0:dışarıda', 'odak', [7]], ['@0:dışarıda', 'fare', '7:var ad'], ['@0:içeride', 'odak', [13]], ['@0:içeride', 'fare', '13:getPlayer'], ['@0:tek', 'odak', null], ['@0:tek', 'fare', '15:o.send'],
      ['@1:koyuyorum', 'ekle', 13, '\n        if (!o) return;'], ['@2:oyuncu', 'tikla', 'calistir'], ['@2:hiçbir', 'fare', 'sohbet'], ['@3:çayım', 'kutla', 'sohbet'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Bu kez hediye bir elmas. Oyuncu çıkarsa hata çıkmasın, kalırsa elmasını alsın.',
      'Eksik olan tek bir satır. Nereye koyacağına dikkat et.',
    ], i: [['@0:elmas', 'fare', '15:diamond'], ['@1:eksik', 'fare', '14:']]},
    {ad: 'donma', bolum: 'Donan sunucu', gosteri: true, adim: 4, kod: DON, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'İnternette bekletme diye şöyle bir satır da bulabilirsin. Süre dolana kadar boş boş döner.',
      'O dönerken sunucu başka hiçbir şeye bakamaz. İki saniye boyunca kimse kıpırdayamaz.',
      'Not bıraktığında ise herkes yürümeye devam eder.',
    ], perde: {gorsel: [
      {t: 'kod', x: 260, y: 60, w: 1400, punto: 66, an: 4, r: 'pembe', satirlar: ['while (Date.now() < bitis) { }']},
      {t: 'oyun', x: 100, y: 240, w: 820, h: 540, ad: 'Boş boş dönerken', goster: '@0:süre', bak: [[0, 0.5, 2.6, 0, 5]], canlilar: KOYDE('@1:başka')},
      {t: 'oyun', x: 1000, y: 240, w: 820, h: 540, ad: 'Not bırakınca', goster: '@2-4', bak: [[0, 0.5, 2.6, 0, 5]], canlilar: KOYDE()},
      {t: 'buyuk', x: 100, w: 820, y: 830, yazi: 'Herkes dondu', punto: 90, r: 'pembe', an: '@1:kimse'}, {t: 'buyuk', x: 1000, w: 820, y: 830, yazi: 'Oyun sürüyor', punto: 90, r: 'yesil', an: '@2:herkes'},
    ]}},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Bu kod tam da böyle bekliyor. İstersen çalıştır ve gör, bu sayfa seni durdurur.',
      'Sonra o iki satırı sil. Süre doldu mesajı iki saniye sonra, not ile gelsin.',
    ], i: [['@0:böyle', 'fare', '8:while'], ['@0:böyle', 'isaret', '8:while (Date.now() < bitis) { }'], ['@0:çalıştır', 'fare', 'calistir'], ['@1:iki', 'fare', '7:var bitis'], ['@1:süre', 'fare', '10:p.send']]},
    {ad: 'soru', bolum: 'Kısa soru', soru: 5, duzen: 'soru', on: 0.5, c: ['Son bir soru. Kapı beş saniye sonra kapansın istiyorsun. Hangisini yazarsın?']},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 4, kod: DON, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      ['Toparlayalım. Yirmi tick bir saniyedir.', 'Toparlayalım. Yirmi tik bir saniyedir.'],
      'Beklemek yok, ileriye not bırakmak var.',
      'Notun içinde oyuncuyu adıyla yeniden bul, yoksa dur.',
      'Boş boş dönerek bekleyen kod, herkesi dondurur.',
    ], perde: {gorsel: OZET([['20 tick = 1 saniye.', '@0:yirmi'], ['Bekleme yok, ileriye not var.', '@1:beklemek'], ['Adıyla yeniden bul, yoksa dur.', '@2:notun'], ['while ile beklemek herkesi dondurur.', '@3:boş']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık oyuna zaman katabiliyorsun, eline sağlık! Sıradaki derste öğrendiğin her şeyi birleştirip ilk projeni yapacağız, bir şans kutusu.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', baska: false, tani: {degismedi: 's1-ayni'},
      durum: [
        {hata: null, kod: 'scheduleScript\\s*\\(\\s*\\w+\\s*,\\s*p\\s*\\.', ad: 'hemen', yer: '~scheduleScript'}, {hata: true, kod: 'scheduleScript', yok: '\\}\\s*\\)', ad: 'kapanis', yer: '~scheduleScript', yazi: 'Notun sonu şöyle kapanır: });'}, {hata: true, kod: 'scheduleScript\\s*\\(\\s*\\w+\\s+function', ad: 'virgul', yer: '~scheduleScript'},
        {yok: 'BÖÖ', ad: 's1-silindi'}, {kod: 'BÖÖ[\\s\\S]*BÖÖ', ad: 's1-iki', yer: '~BÖÖ'}, {kod: 'scheduleScript[\\s\\S]*Birazdan', ad: 's1-ikisi', yer: '~Birazdan'}, {kod: '\\}\\s*\\)[\\s\\S]*BÖÖ|BÖÖ[\\s\\S]*scheduleScript', ad: 's1-disarida', yer: '~BÖÖ'},
        {kod: 'scheduleScript\\s*\\(\\s*3\\s*,', ad: 's1-uc', yer: '~scheduleScript'}, {kod: 'scheduleScript\\s*\\(\\s*3000\\s*,', ad: 'mili', yer: '~scheduleScript'}, {kod: 'scheduleScript\\s*\\(\\s*40\\s*,', ad: 's1-kirk', yer: '~scheduleScript'}, {kod: 'scheduleScript\\s*\\(\\s*\\d+\\s*,', ad: 's1-sayi', yer: '~scheduleScript'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', baska: false, tani: {degismedi: 's2-ayni'},
      durum: [
        {hata: null, kod: 'scheduleScript\\s*\\(\\s*\\w+\\s*,\\s*p\\s*\\.', ad: 'hemen', yer: '~scheduleScript'}, {hata: true, kod: 'scheduleScript', yok: '\\}\\s*\\)', ad: 'kapanis', yer: '~scheduleScript', yazi: 'Notun sonu şöyle kapanır: });'}, {hata: true, kod: 'scheduleScript\\s*\\(\\s*\\w+\\s+function', ad: 'virgul', yer: '~scheduleScript'},
        {hata: null, kod: 'function\\s*\\(\\s*\\)[\\s\\S]*c2\\s*\\.', ad: 's2-c2', yer: '~function ()'},
        {kod: 'main[\\s\\S]*scheduleScript', ad: 's2-main', yer: '~scheduleScript'}, {kod: 'scheduleScript\\s*\\(\\s*\\d', ad: 's2-sabit', yer: '~scheduleScript'}, {kod: '\\}\\s*\\)[\\s\\S]*yazi\\s*\\)', ad: 's2-disarida', yer: '~[Bekçi]'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni'},
      durum: [
        {hata: null, kod: '\\}\\s*\\)\\s*;?\\s*if\\s*\\(\\s*!\\s*o', ad: 's3-disarida', yer: '~if (!o'}, {hata: null, kod: 'if\\s*\\(\\s*!\\s*o\\b[\\s\\S]*var\\s+o\\b', ad: 's3-erken', yer: '~if (!o'}, {kod: 'giveItem[\\s\\S]*if\\s*\\(\\s*!\\s*o\\b', ad: 's3-gec', yer: '~if (!o'},
        {hata: null, kod: 'getPlayer[\\s\\S]*if\\s*\\(\\s*o\\s*\\)\\s*\\{?\\s*return', ad: 's3-ters', yer: '~if (o'}, {hata: null, kod: 'getPlayer[\\s\\S]*if\\s*\\(\\s*!\\s*(p|ad|c2?)\\b', ad: 's3-kutu', yer: '~if (!'},
        {kod: 'if\\s*\\(\\s*!\\s*o\\s*\\)', yok: 'if\\s*\\(\\s*!\\s*o\\s*\\)\\s*\\{?\\s*return', ad: 's3-durmuyor', yer: '~if (!o'}, {yok: 'giveItem', ad: 's3-elmas'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', baska: false, tani: {sonsuz: 's4-sonsuz'},
      durum: [
        {hata: true, kod: 'while[\\s\\S]*scheduleScript|scheduleScript[\\s\\S]*while', ad: 's4-ikisi', yer: '~while'}, {hata: null, kod: 'scheduleScript\\s*\\(\\s*\\w+\\s*,\\s*p\\s*\\.', ad: 'hemen', yer: '~scheduleScript'}, {hata: true, kod: 'scheduleScript', yok: '\\}\\s*\\)', ad: 'kapanis', yer: '~scheduleScript', yazi: 'Notun sonu şöyle kapanır: });'}, {hata: true, kod: 'scheduleScript\\s*\\(\\s*\\w+\\s+function', ad: 'virgul', yer: '~scheduleScript'},
        {yok: 'while|scheduleScript', ad: 's4-hemen', yer: '~Süre'}, {yok: 'Süre\\s+doldu', ad: 's4-silindi'}, {kod: '\\}\\s*\\)[\\s\\S]*Süre|Süre[\\s\\S]*scheduleScript', ad: 's4-disarida', yer: '~Süre'},
        {kod: 'scheduleScript\\s*\\(\\s*2000\\s*,', ad: 'mili', yer: '~scheduleScript'}, {kod: 'scheduleScript\\s*\\(\\s*\\d+\\s*,', ad: 's4-sayi', yer: '~scheduleScript'},
      ],
    },
    5: {soru: ['s5-bes', 's5-dogru', 's5-parantez'], ipucu: ['s5-ipucu']},
  },
  tepki: {
    // Birden çok görevde aynı olan yanlışlar
    'kapanis': {c: ['Not açılmış ama kapanmamış. Süslü parantezin hemen yanına normal parantezi ve noktalı virgülü koy.'], i: [['@0', 'isaret', '$yer']]},
    'virgul': {c: ['Sayı ile yapılacak iş arasında bir virgül eksik.'], i: [['@0', 'isaret', '$yer']]},
    'hemen': {c: ['Mesajı doğrudan notun içine yazmışsın, bu yüzden hemen gidiyor. Onu süslü parantezli bir fonksiyonun içine al.'], i: [['@0', 'isaret', '$yer'], ['@0:onu', 'fare', 'metin']]},
    'mili': {c: [['Bu sayı milisaniye olurdu. Burada tick sayıyoruz, bir saniye yirmi tick eder.', 'Bu sayı milisaniye olurdu. Burada tik sayıyoruz, bir saniye yirmi tik eder.']], i: [['@0', 'isaret', '$yer']]},
    's1-dogru': {c: ['İki satır peş peşe duruyor, ama aralarında üç saniye geçti!'], i: [['@0', 'kutla', 'sohbet']]},
    's1-ayni': {c: ['Mesajların ikisi de hâlâ aynı anda geliyor. İkincisini bir nota al, kalıp solda duruyor.'], i: [['@0:ikincisini', 'fare', '6:BÖÖ'], ['@0:kalıp', 'fare', 'metin']]},
    's1-silindi': {c: ['Korkutan mesaj kaybolmuş. Onu notun içine geri yaz.']},
    's1-iki': {c: ['Mesaj iki kez yazılmış, biri hemen geliyor. Notun dışında kalanı sil.'], i: [['@0', 'isaret', '$yer']]},
    's1-ikisi': {c: ['İkisini birden sonraya bırakmışsın. İlk mesaj notun dışında, yukarıda kalsın ve hemen gelsin.'], i: [['@0', 'isaret', '$yer']]},
    's1-disarida': {c: ['Not hazır ama mesaj onun dışında kalmış. Satırı süslü parantezlerin arasına taşı.'], i: [['@0', 'isaret', '$yer']]},
    's1-uc': {c: [['Üç yazınca neredeyse hemen geldi. Çünkü bu sayı saniye değil, tick.', 'Üç yazınca neredeyse hemen geldi. Çünkü bu sayı saniye değil, tik.']], i: [['@0', 'isaret', '$yer']]},
    's1-kirk': {c: ['Kalıp doğru! Yalnız kırk, iki saniye eder. Biz üç saniye istiyoruz.'], i: [['@0', 'isaret', '$yer']]},
    's1-sayi': {c: [['Kalıp doğru, sayı tutmadı. Bir saniye yirmi tick ise, üç saniye kaç eder?', 'Kalıp doğru, sayı tutmadı. Bir saniye yirmi tik ise, üç saniye kaç eder?']], i: [['@0', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Üç kere yirmi kaç eder? Notun sayısı o olacak.'], i: [['@0:notun', 'fare', 'metin']]},
    's1-ipucu2': {c: ['Görevin üstündeki kalıbı ilk mesajın altına yaz. İçine de korkutan mesajı koy.'], i: [['@0:kalıbı', 'fare', 'metin'], ['@0:ilk', 'fare', '5:p.send']]},
    's1-goster': {gosteri: true, kod: BOO, c: [
      ['İlk mesajın altına notu açıyorum, altmış yazıyorum.', null, 0.2], ['Mesajı içeri alıp notu kapatıyorum.', null, 0.2], ['Çalıştırıyorum ve bekliyorum.', null, 0.2], 'Üç saniye dolunca geldi.',
    ], i: [['@0:notu', 'ekle', 5, '\n    c.scheduleScript(60, function (c2)\n    {'], ['@1:mesajı', 'arasina', 9, 'p.send', '    '], ['@1:kapatıyorum', 'ekle', 9, '    });'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:bekliyorum', 'fare', 'sohbet']]},
    's2-dogru': {c: ['Bekçi artık sırayla konuşuyor! Oyunlardaki bütün ara sahneler böyle kurulur.'], i: [['@0', 'kutla', 'sohbet']]},
    's2-ayni': {c: ['Üç söz de birden geldi, fonksiyon sayıya hâlâ bakmıyor. İçindeki iki satırı nota al.'], i: [['@0:içindeki', 'fare', '3:var p'], ['@0:içindeki', 'isaret', '3:var p = c.getServer().getPlayer(ad);']]},
    's2-sabit': {c: ['Buraya sayı yazarsan üç söz de aynı anda gelir. Sayı yerine gelen kutunun adını yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:kutunun', 'fare', '1:tick']]},
    's2-main': {c: ['Notu aşağıdaki işe koymuşsun. Onu yukarıya, yardımcı fonksiyonun içine kur, böylece bir kez yazman yeter.'], i: [['@0:yukarıya', 'fare', '1:soyle']]},
    's2-c2': {c: [['Fonksiyonun parantezi boş kalmış, c2 tanınmıyor. Adını o parantezin içine yaz.', 'Fonksiyonun parantezi boş kalmış, ce iki tanınmıyor. Adını o parantezin içine yaz.']], i: [['@0', 'isaret', '$yer']]},
    's2-disarida': {c: ['Yazıyı gönderen satır notun dışında kalmış. Onu da süslü parantezlerin arasına al.'], i: [['@0', 'isaret', '$yer']]},
    's2-ipucu': {c: ['Yardımcı fonksiyonun içinde iki satır var. İkisini de az önceki kalıbın içine koy.'], i: [['@0:iki', 'fare', '3:var p'], ['@0:ikisini', 'fare', '5:p.send']]},
    's2-ipucu2': {c: ['Notun sayısı yerine fonksiyona gelen üçüncü kutunun adını yaz.'], i: [['@0:üçüncü', 'fare', '1:tick'], ['@0:üçüncü', 'isaret', '1:tick']]},
    's2-goster': {gosteri: true, kod: BIRDEN, c: [
      ['İki satırın üstüne notu açıyorum. Sayı yerine kutunun adı.', null, 0.2], ['Satırları içeri alıp notu kapatıyorum.', null, 0.2], ['İçeride oyuncuyu yeni olaya soruyorum.', null, 0.2], ['Çalıştırıyorum. Bak, sırayla konuşuyor.', null, 0.2],
    ], i: [
      ['@0:notu', 'ekle', 2, '    c.scheduleScript(tick, function (c2)\n    {'], ['@1:satırları', 'arasina', 5, 'var p', '    '], ['@1:içeri', 'arasina', 7, 'p.send', '    '], ['@1:kapatıyorum', 'ekle', 7, '    });'], ['@2:oyuncuyu', 'degistir', 5, 'c.getServer', 'c2.getServer'],
      ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:bak', 'fare', 'sohbet'],
    ]},
    's3-dogru': {c: ['Şimdi oyuncu çıksa da kod sakince duruyor. Her notun ilk işi budur, hâlâ burada mı?'], i: [['@0', 'kutla', 'hotbar']]},
    's3-ayni': {c: ['Oyuncu yerindeyken çalışıyor. Ama arada çıkarsa hata veriyor, bekçi satırını ekle.'], i: [['@0:bekçi', 'fare', '13:var o'], ['@0:bekçi', 'isaret', '13:var o = c2.getServer().getPlayer(ad);']]},
    's3-gec': {c: ['Bekçi geç kalmış, elmas ondan yukarıda veriliyor. Onu hediyenin üstüne taşı.'], i: [['@0', 'isaret', '$yer']]},
    's3-erken': {c: ['Bekçi oyuncuyu aramadan bakıyor, o yüzden kutu hep boş. Onu arama satırının altına al.'], i: [['@0', 'isaret', '$yer']]},
    's3-disarida': {c: ['Bekçi notun dışında kalmış. İçeride, oyuncuyu bulan satırın hemen altında durmalı.'], i: [['@0', 'isaret', '$yer']]},
    's3-ters': {c: ['Bekçi ters çalışıyor, oyuncu yerindeyken duruyor. Kutunun adının önüne ünlem koy.'], i: [['@0', 'isaret', '$yer']]},
    's3-kutu': {c: ['Bekçi yanlış kutuya bakıyor. Az önce bulduğumuz oyuncu hangi kutudaydı?'], i: [['@0', 'isaret', '$yer'], ['@0:az', 'fare', '13:var o']]},
    's3-durmuyor': {c: ['Soruyu sormuşsun ama cevabı yok. Kutu boşsa işi orada bitir.'], i: [['@0', 'isaret', '$yer']]},
    's3-elmas': {c: ['Elması veren satır kaybolmuş. Bekleyen oyuncu hediyesini almalı, başa al düğmesi onu geri getirir.'], i: [['@0:başa', 'fare', 'basaal']]},
    's3-ipucu': {c: ['Eski derslerdeki bekçiyi hatırla. Oyuncuyu bulduğun satırın hemen altına, o kutu boşsa dur diye yaz.'], i: [['@0:oyuncuyu', 'fare', '13:var o'], ['@0:oyuncuyu', 'isaret', '13:var o = c2.getServer().getPlayer(ad);']]},
    's3-goster': {gosteri: true, kod: HEDIYE, c: [
      ['Oyuncuyu bulduğumuz satırın altına geliyorum.', null, 0.2], ['Kutu boşsa, dur.', null, 0.2], ['Çalıştırıyorum.', null, 0.2], 'Oyuncu buradaydı, elmasını aldı.',
    ], i: [['@0:oyuncuyu', 'fare', '13:var o'], ['@1:kutu', 'ekle', 13, '\n        if (!o) return;'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@3:elmasını', 'fare', 'hotbar']]},
    's4-dogru': {c: ['Aynı iş oldu, üstelik kimseyi dondurmadan. İnternette o satırı görürsen artık ne yapacağını biliyorsun.'], i: [['@0', 'kutla', 'sohbet']]},
    's4-sonsuz': {c: ['İşte donma budur. Burada ben durdurdum, gerçek sunucu durdurmaz.', 'Şimdi iki satırı sil ve son mesajı nota al.'], i: [['@0', 'isaret', '$yer'], ['@1:iki', 'fare', '7:var bitis']]},
    's4-ikisi': {c: ['Notu kurmuşsun, güzel. Ama boş boş dönen satır da duruyor, onu tamamen sil.'], i: [['@0', 'isaret', '$yer']]},
    's4-hemen': {c: ['Donma gitti, ama süre doldu mesajı artık hiç beklemiyor. Onu iki saniyelik bir nota al.'], i: [['@0', 'isaret', '$yer']]},
    's4-silindi': {c: ['Süre doldu mesajı silinmiş. Onu notun içine geri yaz.']},
    's4-disarida': {c: ['Not hazır ama mesaj dışarıda kalmış, o yüzden beklemiyor. Onu süslü parantezlerin arasına taşı.'], i: [['@0', 'isaret', '$yer']]},
    's4-sayi': {c: [['Kalıp doğru, sayı tutmadı. İki saniye kaç tick eder?', 'Kalıp doğru, sayı tutmadı. İki saniye kaç tik eder?']], i: [['@0', 'isaret', '$yer']]},
    's4-ipucu': {c: ['Süreyi hesaplayan satırla boş boş dönen satırı sil. Geriye iki mesaj kalsın.'], i: [['@0:süreyi', 'fare', '7:var bitis'], ['@0:boş', 'fare', '8:while']]},
    's4-ipucu2': {c: [['Son mesajı bir notun içine al. İki saniye, iki kere yirmi tick eder.', 'Son mesajı bir notun içine al. İki saniye, iki kere yirmi tik eder.']], i: [['@0:son', 'fare', '10:p.send']]},
    's4-goster': {gosteri: true, kod: DON, c: [
      ['Bekleten iki satırı siliyorum.', null, 0.2], ['Yerine kırk ticklik bir not açıyorum.', 'Yerine kırk tiklik bir not açıyorum.', 0.2], ['Mesaj içeride, notu kapatıyorum.', null, 0.2], ['Çalıştırıyorum.', null, 0.2], 'Oyun donmadı ve mesaj zamanında geldi.',
    ], i: [
      ['@0:bekleten', 'odak', [7, 8]], ['@0:siliyorum', 'kod', K(D0, '', D1)], ['@0:siliyorum', 'odak', null], ['@1:kırk', 'ekle', 6, '    c.scheduleScript(40, function (c2)\n    {'], ['@2:mesaj', 'arasina', 9, 'p.send', '    '], ['@2:kapatıyorum', 'ekle', 9, '    });'],
      ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@4:mesaj', 'fare', 'sohbet'],
    ]},
    's5-dogru': {c: ['Doğru! Beş kere yirmi, yüz eder. İşi de parantezsiz verdik, çünkü şimdi değil sonra yapılacak.']},
    's5-bes': {c: [['Beş saniye değil, beş tick yazıyor. Kapı neredeyse hemen kapanır.', 'Beş saniye değil, beş tik yazıyor. Kapı neredeyse hemen kapanır.']]},
    's5-parantez': {c: ['Sayı doğru, sondaki paranteze bak. O, şimdi çalıştır demektir ve kapı hemen kapanır.']},
    's5-ipucu': {c: ['Beş kere yirmi kaç eder? Sonra iki şık arasındaki küçük farka bak.']},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', BOO], ['kapanis', K(B0, 'c.scheduleScript(60, function (c2)', '{', B1, '}')], ['virgul', K(B0, ...Z(60, B1)).map((x) => x.replace('60,', '60'))], ['hemen', K(B0, `c.scheduleScript(60, ${B1.slice(0, -1)});`)],
      ['s1-silindi', K(B0)], ['s1-iki', K(B0, B1, ...Z(60, B1))], ['s1-ikisi', K(...Z(60, B0, B1))], ['s1-disarida', K(B0, ...Z(60, ''), B1)], ['s1-uc', K(B0, ...Z(3, B1))], ['mili', K(B0, ...Z(3000, B1))], ['s1-kirk', K(B0, ...Z(40, B1))], ['s1-sayi', K(B0, ...Z(30, B1))],
      ['harf', K(B0, ...Z(60, B1)).map((x) => x.replace('scheduleScript', 'schedulescript'))], ['s1-dogru', K(B0, ...Z(60, B1))],
    ],
    2: [
      ['s2-ayni', BIRDEN], ['kapanis', SIRAYLA.map((x) => x.replace('});', '}'))], ['virgul', SIRAYLA.map((x) => x.replace('tick, function', 'tick function'))], ['hemen', SOYLE([BUL, '', `c.scheduleScript(tick, ${YAZ.slice(0, -1)});`])], ['s2-c2', SIRAYLA.map((x) => x.replace('(c2)', '()'))],
      ['s2-main', BIRDEN.flatMap((x) => (/^ {4}soyle/.test(x) ? ['    c.scheduleScript(40, function (c2)', '    {', '    ' + x, '    });'] : [x]))], ['s2-sabit', SOYLE(Z(40, C2, '', YAZ))], ['s2-disarida', SOYLE([BUL, '', ...Z('tick', ''), YAZ])],
      ['taninmadi', SIRAYLA.map((x) => x.replace('Script(tick', 'Script(tik'))], ['s2-dogru', SIRAYLA],
    ],
    3: [
      ['s3-ayni', HEDIYE], ['s3-gec', ADLI(H0, H1, H2, '', BEKCI)], ['s3-erken', HEDIYE.flatMap((x) => (/var o =/.test(x) ? ['        ' + BEKCI, x] : [x]))], ['s3-disarida', HEDIYE.flatMap((x) => (x === '    });' ? [x, '    ' + BEKCI] : [x]))],
      ['s3-ters', ADLI(H0, 'if (o) return;', '', H1, H2)], ['s3-kutu', ADLI(H0, 'if (!p) return;', '', H1, H2)], ['s3-durmuyor', ADLI(H0, 'if (!o) { }', '', H1, H2)], ['s3-elmas', ADLI(H0, BEKCI, '', H2)], ['s3-dogru', HEDIYE2],
    ],
    4: [
      ['s4-sonsuz', DON], ['s4-ikisi', K(D0, '', 'var bitis = Date.now() + 2000;', 'while (Date.now() < bitis) { }', '', ...Z(40, D1))], ['s4-hemen', K(D0, D1)], ['kapanis', K(D0, 'c.scheduleScript(40, function (c2)', '{', D1, '}')], ['s4-silindi', K(D0, ...Z(40, ''))],
      ['s4-disarida', K(D0, ...Z(40, ''), D1)], ['mili', K(D0, ...Z(2000, D1))], ['s4-sayi', K(D0, ...Z(2, D1))], ['hemen', K(D0, `c.scheduleScript(40, ${D1.slice(0, -1)});`)], ['s4-dogru', K(D0, ...Z(40, D1))],
    ],
    5: [['s5-bes', 0], ['s5-parantez', 2], ['s5-dogru', 1]],
  },
});
