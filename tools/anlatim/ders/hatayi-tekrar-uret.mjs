// 64. ders: "bazen çalışmıyor" ile işe başlanmaz. Doğru soruyu sor, hatayı istediğin an çıkar, düzelt, aynı denemeyi yeniden yap. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
const ic = (s, n = 1) => s.map((x) => (x ? '    '.repeat(n) + x : x));
const DEG = (l, a, b) => l.map((x) => x.replace(a, () => b));
/** Bir fonksiyonun satırları */
const F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'];
// ---- Ödül kodu ----
const SART = 'if (p.getStates().getNumber("altin") > 0 && p.getMainItem().isEmpty())', ELE = 'p.setMainItem(mappet.createItem("minecraft:iron_sword", 1));', VERILDI = 'p.send("§aGünlük ödülün verildi!");';
const ODUL = F('odul(p)', SART, '{', '    ' + ELE, '}', '', VERILDI);
// ---- 2. adım: şartı bul ----
const NOT = '// Hatayı çıkaran durumu buraya kur', SOPA = 'p.setMainItem(mappet.createItem("minecraft:stick", 1));';
const K2 = (...h) => [...ODUL, '', ...F('hazirla(p)', ...h), '', ...F('main(c)', 'var p = c.getSubject();', '', 'p.setMainItem(mappet.createItem("minecraft:air", 1));', 'p.getStates().setNumber("altin", 100);', '', 'hazirla(p);', 'odul(p);')];
const B2 = K2(NOT), C2 = K2(SOPA);
// ---- 3. adım: düzelt ----
const ANA3 = ['', ...F('main(c)', 'odul(c.getSubject());')], K3 = (...s) => [...F('odul(p)', ...s, '', VERILDI), ...ANA3];
const KILIC = 'var kilic = mappet.createItem("minecraft:iron_sword", 1);', BOSSA = 'if (p.getMainItem().isEmpty()) p.setMainItem(kilic);', DEGILSE = 'else p.giveItem(kilic);';
const B3 = [...ODUL, ...ANA3], C3 = K3(KILIC, '', BOSSA, DEGILSE);
const O2 = {defterGoster: true, defter: {altin: 100}, elde: 'stick'}, O3 = {elde: 'stick'};
// ---- Gösterilerin çeşmesi ----
const CESME = (sart = 'if (p.getHunger() > 6) ') => F('cesme(p)', sart + 'p.setHp(20);', '', 'p.send("§bÇeşmeden içtin! Canın: §f" + p.getHp());');
const HAZIRLA = (aclik) => F('hazirla(p)', 'p.setHp(6);', `p.setHunger(${aclik});`), CB = [...CESME(), '', ...F('main(c)', 'var p = c.getSubject();', '', 'cesme(p);')];
const CH = (aclik) => [...CESME(), '', ...HAZIRLA(aclik), '', ...F('main(c)', 'var p = c.getSubject();', '', 'hazirla(p);', 'cesme(p);')];
const FIRIN = F('main(c)', 'var p = c.getSubject();', '', 'p.setMainItem(mappet.createItem("minecraft:bread", 1));');
// ---- Tahta: araba ve lastik ----
const ALAN = []; for (let x = -13; x <= 13; x++) for (let z = 0; z <= 10; z++) for (let y = 64; y <= 67; y++) ALAN.push(['air', x, y, z]);
const SIRA = (ad, a, b, y, z, meta) => Array.from({length: b - a + 1}, (_, i) => [ad, a + i, y, z, meta]);
const ARABA = [...ALAN, ...[7, 8].flatMap((z) => [['coal_block', -2, 64, z], ['coal_block', 2, 64, z], ...SIRA('wool', -3, 3, 65, z, 14), ...SIRA('glass', -2, 0, 66, z), ...SIRA('wool', -2, 0, 67, z, 14)]), ['glowstone', 3, 65, 7]];
const HALKA = [[-1, 2], [0, 2], [1, 2], [2, 1], [2, 0], [2, -1], [1, -2], [0, -2], [-1, -2], [-2, -1], [-2, 0], [-2, 1]];
const LASTIK = (y, yama) => HALKA.map(([a, b]) => (yama && a === 0 && b === -2 ? ['wool', 0, y + b, 8, 5] : ['wool', a, y + b, 8, 15])), SIL = (y) => HALKA.map(([a, b]) => [y + b < 66 ? 'water' : 'air', a, y + b, 8]);
const LEGEN = [...ALAN, ...[64, 65].flatMap((y) => [...SIRA('planks', -4, 4, y, 9), ...SIRA('glass', -4, 4, y, 7), ['planks', -4, y, 8], ['planks', 4, y, 8], ...SIRA('water', -3, 3, y, 8)])];

export default ders({
  slug: 'hatayi-tekrar-uret', no: 64, seviye: 'zor', baslik: 'Hatayı tekrar üret',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'oyun', on: 0.9, art: 0.6, c: [
      'Bir oyuncu, günlük ödül bazen çalışmıyor diye yazdı. Elimde sopayla deniyorum. Mesaj geldi, kılıç yok!',
      ['Şimdi düzelttiğimiz kodla aynı denemeyi yapıyorum. Sopa elimde, kılıç çantamda!', null, 0.4],
    ], i: [['@0:elimde', 'fare', 'hotbar'], ['@0:deniyorum', 'tikla', 'calistir'], ['@0:mesaj', 'fare', 'sohbet'], ['@0:kılıç', 'fare', 'hotbar'], ['@1:düzelttiğimiz', 'kod', C3], ['@1:denemeyi', 'tikla', 'calistir'], ['@1:sopa', 'fare', 'hotbar'], ['@1:çantamda', 'kutla', 'hotbar']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Bu dersle yeni bir bölüm açılıyor, adı hata ayıklama yöntemi. Artık hatanın peşine şansla değil, sırayla düşeceğiz.',
      'Bugün doğru soruyu soracak, hatayı istediğin an çıkaracaksın. Sonra düzeltip aynı denemeyi yeniden yapacaksın.',
    ], perde: {gorsel: GIRIS(64, 'Zor', 'Hatayı tekrar üret', [['Doğru soruyu sor', '@1:doğru'], ['Hatayı istediğin an çıkar', '@1:hatayı'], ['Düzelt, aynı denemeyi yap', '@1:düzeltip']])}},
    {ad: 'cesme', kisim: 'anlat', bolum: 'Bende çalışıyor', gosteri: true, adim: 2, kod: CB, ortam: {can: 6}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Köyün şifalı bir çeşmesi var. Canım üç kalbe düşmüş, içiyorum. Hepsi doldu!', null, 0.2],
      ['Ama bir oyuncu, çeşme bazen çalışmıyor diyor. Bir daha içiyorum, yine tamam. Bende çalışıyor işte!', null, 0.3],
      'Bu cümle hatayı kovmaz. Onda olan bir şart bende yok, bütün söylediği bu.',
    ], i: [['@0:canım', 'fare', 'hotbar'], ['@0:içiyorum', 'tikla', 'calistir'], ['@0:hepsi', 'fare', 'sohbet'], ['@1:daha', 'tikla', 'calistir'], ['@1:yine', 'fare', 'sohbet'], ['@1:bende', 'etiket', 'sohbet', 'Bende çalışıyor!', 'sari', '@2:onda'], ['@2:onda', 'etiket', 'sohbet', 'Bilmediğim bir şart var', 'pembe', '@son']]},
    {ad: 'usta', kisim: 'anlat', gosteri: true, adim: 2, kod: CB, ortam: {can: 6}, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Arabanı tamirciye götürdün, bazen ses yapıyor dedin. Usta çalıştırdı, çıt yok.',
      'Sesi duymadan motoru sökerse, neyi onardığını nereden bilecek? İyi usta anahtarı bırakır, sorar.',
      'Soğukta mı oluyor, yokuşta mı, gaza basınca mı? Bastı, işte ses! Artık istediği an duyabiliyor.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 60, w: 1000, h: 730, olcek: 1, ad: 'Tamirci', gir: 2, bak: [[0, 0.5, 1, 0, 14, 3]], canlilar: [{tur: 'villager', x: 4.6, z: 6.5, yon: 120}], ek: [[0, ARABA]], parcacik: [['@0:usta', 'cloud', -3.6, 64.6, 7.4, 10, 0.2, 0.05], ...['@2:bastı', '@2:işte', '@2:ses', '@2:artık'].flatMap((an) => [[an, 'largesmoke', 2.2, 65.4, 6.5, 14, 0.4, 0.05], [an, 'note', 1.6, 65.8, 6.4, 5, 0.5, 0.5]])]},
      {t: 'buyuk', x: 1130, w: 720, y: 330, yazi: 'Bazen?', punto: 190, r: 'sari', an: '@0:bazen', son: '@1:iyi-2'},
      {t: 'kagit', x: 1140, y: 170, w: 700, baslik: 'Ustanın soruları', gir: '@1:iyi', goster: '@1:iyi', isler: [['Soğukta mı?', '@2:soğukta'], ['Yokuşta mı?', '@2:yokuşta'], ['Gaza basınca mı?', '@2:gaza']], okuma: [[3, '@2:bastı']]},
      {t: 'buyuk', x: 90, w: 1000, y: 830, yazi: 'İşte ses!', punto: 130, r: 'yesil', an: '@2:işte'},
    ]}},
    {ad: 'soru', soru: 1, duzen: 'soru', bolum: 'İlk sorun ne olurdu?', on: 0.4, c: ['Şimdi usta sensin. Günlük ödül bazen çalışmıyor diyen oyuncuya ilk ne sorarsın?']},
    // ---- Şartı bul ----
    {ad: 'cevap', kisim: 'anlat', bolum: 'Farkı bul', gosteri: true, adim: 2, kod: CB, ortam: {can: 6}, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Çeşmedeki oyuncuya da aynısını sordum. Zindandan çıkmış, çeşmeden içmiş. Canı dolacak sanmış, ama yalnız yazı çıkmış.',
      'Bir de üstünü, halini sordum. Saatlerdir yemek yememiş, karnı zil çalıyormuş.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 440, y: 130, w: 1040, baslik: 'Oyuncunun cevabı', gir: 4, isler: [['Ne yaptın? Çeşmeden içtim', '@0:sordum'], ['Ne bekliyordun? Canım dolacaktı', '@0:canı'], ['Ne oldu? Yalnız yazı çıktı', '@0:yalnız'], ['Halin nasıldı? Karnım çok açtı', '@1:saatlerdir']], okuma: [[4, '@1:karnı']]},
    ]}},
    {ad: 'fark', kisim: 'anlat', gosteri: true, adim: 2, kod: CB, ortam: {can: 6}, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'İkimizi yan yana koyuyorum. Can aynı, eldeki aynı, saat bile aynı.',
      'Bende olup onda da olan bir şey, farkı açıklayamaz. Onları siliyorum. Geriye tek satır kaldı, tokluk!',
    ], perde: {gorsel: [
      {t: 'kod', x: 260, y: 90, w: 1400, punto: 80, r: 'sari', an: 4, satirlar: ['           ben      o']},
      ...[['can         6       6', '@0:can', 'mavi', 1], ['elinde     boş     boş', '@0:eldeki', 'mavi', 2], ['saat       öğle    öğle', '@0:saat', 'mavi', 3]].map(([s, an, r, i]) => ({t: 'kod', x: 260, y: 90 + i * 165, w: 1400, punto: 80, r, an, son: `@1:siliyorum+${i * 6}`, satirlar: [s]})),
      {t: 'kod', x: 260, y: 750, w: 1400, punto: 80, r: 'pembe', an: '@0:aynı#3+14', satirlar: ['tokluk     20       3']},
      {t: 'buyuk', y: 380, yazi: 'Fark burada', punto: 170, r: 'pembe', an: '@1:geriye', alt: 'bazen = açken', altAn: '@1:tokluk'},
    ]}},
    {ad: 'tekrar', kisim: 'anlat', bolum: 'İstediğin an çıkar', gosteri: true, adim: 2, kod: CB, ortam: {can: 20}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bu hali koda yazıyorum. Küçük bir hazırlık işi, canı altıya, tokluğu üçe indiriyor.',
      ['Çeşmeden hemen önce çağırıyorum. Çalıştır. Yazı çıktı, can altıda kaldı!', null, 0.3],
      ['Bir daha, yine altı. Bir daha, yine altı. Bazen çalışmıyor gitti, bu durumda hiç çalışmıyor geldi.', null, 0.3],
      'İlk kez bir hataya sevindik! Buna tekrar üretmek denir.',
    ], i: [
      ['@0:küçük', 'ekle', 7, [...HAZIRLA(3), ''].join('\n')], ['@0:canı', 'fare', '10:setHp'], ['@0:tokluğu', 'fare', '11:setHunger'], ['@1:çeşmeden', 'ekle', 17, '    hazirla(p);'], ['@1:çalıştır', 'tikla', 'calistir'], ['@1:yazı', 'fare', 'sohbet'],
      ['@2:daha', 'tikla', 'calistir'], ['@2:daha#2', 'tikla', 'calistir'], ['@2:bazen', 'fare', 'sohbet'], ['@3:ilk', 'kutla', 'oyun'], ['@3:buna', 'fare', '8:hazirla'], ['@3:buna', 'odak', [8, 9, 10, 11, 12]],
    ]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'kod', c: ['Küçük bir deneme. Bu bizim ödül kodumuz. Kılıcın gelip gelmeyeceğine hangi satır karar veriyor? Üstüne dokun.'],
      dokun: {dogru: ['3:' + SART], yakin: ['5:' + ELE], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-ver', baska: 'dokun-uzak'}}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Oyuncunun mesajı gelmiş, kılıcı gelmemiş. Arkadaşınınki gelmiş. Aradaki fark ne olabilir?',
      'O hali, boş duran hazırlık işinin içine kur. Ödül işine dokunma, onu henüz düzeltmiyoruz.',
    ], i: [['@0:mesajı', 'fare', '8:p.send'], ['@0:fark', 'fare', '3:if ('], ['@1:hazırlık', 'fare', '13:' + NOT], ['@1:hazırlık', 'isaret', '13:' + NOT], ['@1:ödül', 'fare', '1:odul']]},
    // ---- Düzelt ve aynı denemeyi yap ----
    {ad: 'yol', kisim: 'anlat', bolum: 'Düzelt, aynı denemeyi yap', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Ustaların yolu hep aynıdır. Hatayı tekrar üretir, küçültür, nedenini tahmin edip ölçerler.',
      'En son düzeltirler. Bitti mi? Bitmedi. En baştaki denemeyi bir daha yaparlar.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 480, y: 110, w: 960, baslik: 'Ustaların yolu', gir: 4, isler: [['Tekrar üret', '@0:hatayı'], ['Küçült', '@0:küçültür'], ['Tahmin et ve ölç', '@0:nedenini'], ['Düzelt', '@1:düzeltirler'], ['İlk denemeyi yeniden yap', '@1:baştaki']], okuma: [[5, '@1:daha']]},
    ]}},
    {ad: 'lastik', kisim: 'anlat', gosteri: true, adim: 3, kod: B3, ortam: O3, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Bisikletin lastiği iniyor. Tamirci onu suya sokar, baloncuk nereden çıkıyorsa delik oradadır.',
      'Çıkarıp yamayı yapıştırır. Peki tuttu mu? Lastiği aynı suya yeniden sokar.',
      'Baloncuk yok, iş tamam. Kuru lastiğe bakıp düzelmiştir demek ise, yalnızca ummaktır.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 50, w: 1740, h: 740, ad: 'Lastikçi', gir: 2, bak: [[0, 0.5, 1.4, 0, 4, 3.4]], canlilar: [{tur: 'villager', x: 5.8, z: 7.2, yon: 150}],
        ek: [[0, [...LEGEN, ...LASTIK(69)]], ['@0:suya', [...SIL(69), ...LASTIK(66)]], ['@1:çıkarıp', [...SIL(66), ...LASTIK(69)]], ['@1:yamayı', LASTIK(69, true)], ['@1:aynı', [...SIL(69), ...LASTIK(66, true)]]],
        parcacik: ['@0:suya+8', '@0:baloncuk', '@0:nereden', '@0:çıkıyorsa', '@0:delik', '@0:oradadır'].flatMap((an) => [[an, 'cloud', 0.5, 65.2, 6.8, 12, 0.18, 0.12], [an, 'splash', 0.5, 66.2, 7.6, 14, 0.4, 0.3]])},
      {t: 'buyuk', y: 830, yazi: 'Delik burada!', punto: 120, r: 'pembe', an: '@0:delik', son: '@1:yamayı-2'}, {t: 'buyuk', y: 830, yazi: 'Yama tamam. Tuttu mu?', punto: 120, r: 'sari', an: '@1:yamayı', son: '@2-2'}, {t: 'buyuk', y: 830, yazi: 'Aynı su, baloncuk yok', punto: 120, r: 'yesil', an: '@2'},
    ]}},
    {ad: 'tok', kisim: 'anlat', gosteri: true, adim: 3, kod: CH(20), ortam: {can: 6}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Çeşmeye dönelim. Hiçbir şeyi düzeltmedim, yalnız oyuncunun karnı bu sefer tok. Çalıştır. Can doldu!', null, 0.3],
      'Kod hâlâ bozuk, deneme yine de geçti. Demek başka bir deneme, düzeldi mi sorusuna cevap veremez.',
      ['Şimdi açlık şartını siliyorum. Karnı da eskisi gibi aç olsun.', null, 0.2],
      ['İlk denemenin aynısı. Doldu! İşte şimdi düzeldi diyebilirim.', null, 0.2],
    ], i: [
      ['@0:tok', 'fare', '11:setHunger'], ['@0:çalıştır', 'tikla', 'calistir'], ['@0:doldu', 'fare', 'sohbet'], ['@1:bozuk', 'fare', '3:getHunger'], ['@1:bozuk', 'isaret', '3:if (p.getHunger() > 6)', '@2'],
      ['@2:açlık', 'degistir', 3, 'if (p.getHunger() > 6) ', ''], ['@2:karnı', 'degistir', 11, '20', '3'], ['@3:ilk', 'tikla', 'calistir'], ['@3:doldu', 'fare', 'sohbet'], ['@3:işte', 'kutla', 'oyun'],
    ]},
    {ad: 'firin', kisim: 'anlat', gosteri: true, adim: 3, kod: FIRIN, ortam: {elde: 'torch'}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Düzeltirken yeni bir hata doğurma. Elimde meşale var, fırıncı elime ekmek tutuşturuyor. Meşale nereye gitti?', null, 0.3],
      'Yok oldu! Ele koymak, eldekinin üstüne yazar. Çantaya vermekse boş bir göz arar.',
      ['Bu sefer elma olsun, çantaya verilsin. Ekmek elimde, elma yanında!', null, 0.2],
    ], i: [
      ['@0:meşale', 'fare', 'hotbar'], ['@0:fırıncı', 'fare', '5:p.setMainItem'], ['@0:ekmek', 'tikla', 'calistir'], ['@0:nereye', 'fare', 'hotbar'], ['@1:ele', 'fare', '5:setMainItem'], ['@1:ele', 'etiket', '5:setMainItem', 'eldekinin üstüne', 'pembe', '@1:çantaya'],
      ['@2:elma', 'degistir', 5, 'bread', 'apple'], ['@2:çantaya', 'degistir', 5, 'setMainItem', 'giveItem'], ['@2:ekmek', 'tikla', 'calistir'], ['@2:elma#2', 'fare', 'hotbar'], ['@2:yanında', 'kutla', 'hotbar'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Oyuncunun elinde yine sopa var, deneme hazır. Şimdi ödül işini düzelt.',
      'El boşsa kılıç ele gelsin, doluysa çantaya. Sopa yerinde kalsın. Altın şartını da kaldır, ödülle ilgisi yok.',
    ], i: [['@0:sopa', 'fare', 'hotbar'], ['@0:ödül', 'fare', '1:odul'], ['@1:boşsa', 'fare', '3:p.getMainItem'], ['@1:boşsa', 'isaret', '3:p.getMainItem().isEmpty()'], ['@1:altın', 'fare', '3:getNumber'], ['@1:altın', 'isaret', '3:p.getStates().getNumber("altin") > 0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: O3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Üç soru sor. Ne yaptın, ne bekliyordun, ne oldu?',
      'Bazen demek, bilmediğim bir şart var demektir. İki oyuncu arasındaki farkı ara.',
      'Hatayı istediğin an çıkar, düzelt, sonra aynı denemeyi yeniden yap.',
      'O küçük hazırlık işini de sakla. Hata bir ay sonra dönerse, saatlerini kurtarır.',
    ], perde: {gorsel: OZET([['Ne yaptın, ne bekliyordun, ne oldu?', '@0:üç'], ['Bazen = bilmediğim bir şart', '@1'], ['Çıkar, düzelt, aynı denemeyi yap', '@2'], ['Hazırlığı sakla', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık bazen çalışmıyor sözü seni korkutmuyor, eline sağlık! Sıradaki derste nedeni tahmin edecek, tek bir satırla ölçeceğiz.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {soru: ['s1-gir', 's1-dogru', 's1-surum'], ipucu: ['s1-ipucu']},
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-ayni', hicsohbet: 's2-mesaj', yorumda: 's2-yorum'},
      durum: [
        {hata: true, kod: 'Item\\(\\s*"', ad: 's2-adiyla', yer: '~Item("'}, {hata: null, kod: '//[^\\n]*(setMainItem|setNumber|giveItem)', ad: 's2-yorum', yer: '~//'}, {hata: null, neden: 'odul fonksiyonunu', ad: 's2-odul', yer: '~getMainItem'}, {neden: 'Ödül mesajı', ad: 's2-mesaj', yer: '~hazirla(p);'},
        {neden: 'Kılıç geldi:', yok: '[;\\s]hazirla\\(p\\);', ad: 's2-cagri', yer: '~    odul(p);'}, {neden: 'Kılıç geldi:', kod: 'function hazirla[\\s\\S]*iron_sword', ad: 's2-kilic', yer: '~iron_sword'}, {kod: 'Math\\.random', ad: 's2-bazen', yer: '~Math.random'},
        {neden: 'Kılıç geldi:', kod: 'function hazirla[\\s\\S]*(set|give)\\w*Item[\\s\\S]*function main', ad: 's2-bosesya', yer: '~function hazirla'}, {neden: 'Kılıç geldi:', kod: 'function hazirla[\\s\\S]*(setNumber|add)\\("altin"\\s*,(?!\\s*0\\s*\\))[\\s\\S]*function main', ad: 's2-altin', yer: '~> 0'},
        {neden: 'Kılıç geldi:', kod: 'function hazirla[\\s\\S]*(setNumber|setString|add)\\([\\s\\S]*function main', ad: 's2-ad', yer: '~"altin"'}, {neden: 'Kılıç geldi:', kod: 'function hazirla[\\s\\S]*p\\.set(Hp|Hunger|Position|Motion|Experience|Game)\\w*\\([\\s\\S]*function main', ad: 's2-ilgisiz', yer: '~if ('},
        {neden: 'Kılıç geldi:', ad: 's2-ayni', yer: '~function hazirla'}, {neden: 'Üç denemeden', ad: 's2-bazen', yer: '~function hazirla', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-el'},
      durum: [
        {hata: true, kod: '(give|setMain)Item\\(\\s*"', ad: 's3-adiyla', yer: '~Item("'}, {neden: 'Kılıç sayısı: [2-9]', ad: 's3-iki', yer: '~giveItem'}, {neden: 'gelmedi', yok: '\\.(giveItem|setMainItem)\\(', ad: 's3-vermedin', yer: '~createItem'}, {neden: 'gelmedi', yok: '"minecraft:iron_sword"', ad: 's3-kimlik', yer: '~createItem('},
        {kod: 'isEmpty(?!\\s*\\()', ad: 's3-parantez', yer: '~isEmpty'}, {neden: 'kayboldu', kod: '"altin"[\\s\\S]*\\|\\|', ad: 's3-veya', yer: '~||'}, {neden: 'kayboldu', kod: '!\\s*p\\.getMainItem\\(\\)\\.isEmpty|isEmpty\\(\\)\\s*(===?\\s*false|!==?\\s*true)', ad: 's3-ters', yer: '~isEmpty'},
        {neden: 'kayboldu', ad: 's3-ezdi', yer: '~setMainItem'}, {neden: 'Altını olmayan', yok: '"altin"', ad: 's3-el', yer: '~isEmpty', iyi: true}, {neden: 'Elinde sopa', kod: '"altin"', ad: 's3-ayni', yer: '~if ('}, {neden: 'Altını olmayan', ad: 's3-altin', yer: '~"altin"', iyi: true},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! İki şart var, altın ve boş el. İkisi birden tutmazsa kılıç gelmiyor, ama mesaj yine geliyor.'], i: [['@0:altın', 'fare', '3:getNumber'], ['@0:boş', 'fare', '3:getMainItem'], ['@0:mesaj', 'fare', '8:p.send']]},
    'dokun-ver': {c: ['Kılıç orada veriliyor, doğru. Ama o satıra girilip girilmeyeceğini soran başka bir satır var. Biraz yukarı bak.'], i: [['@0:biraz', 'odak', [3, 4, 5, 6]]]},
    'dokun-uzak': {c: ['Orası karar vermiyor. Eğer diye soran satırı ara.'], i: [['@0:eğer', 'odak', [3, 4, 5, 6]]]},
    // 1: doğru soruyu sor
    's1-dogru': {c: ['Evet! Üç cevap yan yana gelince hatayı kendin çıkarabilirsin. Üstündekiler de gizli şartı ele verir.']},
    's1-gir': {c: ['Belki o an düzelir, ama nedenini öğrenemezsin. Yarın yine yazar. Hatayı kendin çıkarabilmek için ne bilmen gerekir?']},
    's1-surum': {c: ['İşe yarayabilir, ama daha ne olduğunu bile bilmiyoruz. Olayı baştan sona anlattıracak soruyu seç.']},
    's1-ipucu': {c: ['Ustayı hatırla. Sesin hangi durumda çıktığını öğrenmeden anahtara dokunmamıştı.']},
    // 2: şartı bul
    's2-dogru': {c: ['Mesaj var, kılıç yok. Hatayı yakaladın! Artık onu istediğin an çıkarabiliyorsun.'], i: [['@0:mesaj', 'fare', 'sohbet'], ['@0:yakaladın', 'kutla', 'sohbet']]},
    's2-ayni': {c: ['Kılıç geldi, yani hata saklandı. Hazırlık işinin içinde, kılıcın gelmeyeceği bir durum kur.'], i: [['@0', 'fare', 'hotbar'], ['@0:hazırlık', 'isaret', '$yer']]},
    's2-odul': {c: ['Ödül işini değiştirmişsin. Hatayı görmeden düzeltirsek, düzeldiğini de bilemeyiz. Onu eski haline getir, yalnız hazırlığı yaz.'], i: [['@0:ödül', 'isaret', '$yer'], ['@0:hazırlığı', 'fare', '11:hazirla']]},
    's2-yorum': {c: ['Yazdığın satırın başında iki eğik çizgi kalmış, Mappet onu not sanıp geçti. Çizgileri sil.'], i: [['@0', 'isaret', '$yer']]},
    's2-adiyla': {c: ['Oyuncuya adı değil, eşyanın kendisini vermelisin. Kılıç satırındaki gibi, eşyayı oluşturup koy.'], i: [['@0', 'isaret', '$yer'], ['@0:kılıç', 'fare', '5:mappet.createItem']]},
    's2-mesaj': {c: ['Kılıç yok, ama mesaj da yok. Oyuncu mesajı görmüştü. Hazırlıktan sonra ödül işi yine çağrılsın.'], i: [['@0:mesaj', 'fare', 'sohbet'], ['@0:hazırlıktan', 'isaret', '$yer']]},
    's2-cagri': {c: ['Hazırlık yazılı, ama onu çağıran satır kaybolmuş. Ana işte, ödülden hemen önce çağır.'], i: [['@0:ödülden', 'isaret', '$yer']]},
    's2-kilic': {c: ['Kılıcı sen vermiş oldun! Eline kılıçtan başka bir şey koy, mesela bir sopa.'], i: [['@0', 'isaret', '$yer']]},
    's2-bosesya': {c: ['Eli hâlâ boş. Oluşturduğun eşya ya hava, ya da oyunda öyle bir ad yok. Bildiğin bir eşya adı yaz.'], i: [['@0:eli', 'fare', 'hotbar'], ['@0:oluşturduğun', 'isaret', '$yer']]},
    's2-altin': {c: ['Doğru iz! Yalnız altın hâlâ sıfırdan büyük, şart tutuyor. Şartı bozacak bir sayı yaz.'], i: [['@0:sıfırdan', 'isaret', '$yer']]},
    's2-ad': {c: ['Deftere başka bir adla yazdın. Ödül işi hangi ada bakıyorsa, harfi harfine onu kullan.'], i: [['@0:ödül', 'isaret', '$yer']]},
    's2-ilgisiz': {c: ['Durumu değiştirdin, kılıç yine geldi. Çünkü ödül işi buna bakmıyor. Şart satırı iki şey soruyor, birini boz.'], i: [['@0:kılıç', 'fare', 'hotbar'], ['@0:şart', 'isaret', '$yer']]},
    's2-bazen': {c: ['Bir denemede kılıç gelmedi, ötekinde geldi. Yani hâlâ bazen diyoruz! Aynı durumu her seferinde, sormadan kur.'], i: [['@0:aynı', 'isaret', '$yer']]},
    's2-ipucu': {c: ['Şart satırında iki soru var. Altın sıfırdan büyük mü, el boş mu? Birinin cevabı hayır olsa yeter.'], i: [['@0:altın', 'fare', '3:getNumber'], ['@0:el', 'fare', '3:getMainItem']]},
    's2-ipucu2': {c: ['Hazırlık işinde oyuncunun eline bir sopa koy. Ana işte eli boşaltan satır var, ondan örnek al.'], i: [['@0:hazırlık', 'fare', '11:hazirla'], ['@0:ana', 'isaret', '20:p.setMainItem(mappet.createItem("minecraft:air", 1));']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, c: [
      ['Hazırlık işinde oyuncunun eline bir sopa koyuyorum.', null, 0.2], ['Çalıştırıyorum. Ödülün verildi diyor, kılıç yok!', null, 0.3], ['Bir daha, yine yok. Bu hata artık benden kaçamaz.', null, 0.2],
    ], i: [['@0:hazırlık', 'degistir', 13, NOT, SOPA], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:ödülün', 'fare', 'sohbet'], ['@1:kılıç', 'fare', 'hotbar'], ['@2:daha', 'tikla', 'calistir'], ['@2:yine', 'fare', 'hotbar']]},
    // 3: düzelt ve aynı denemeyi yap
    's3-dogru': {c: ['Sopa elinde, kılıç çantada. Aynı deneme bu kez geçti! Düzeldi galiba demek yok, düzeldi.'], i: [['@0:sopa', 'fare', 'hotbar'], ['@0:aynı', 'kutla', 'hotbar']]},
    's3-ayni': {c: ['Elinde sopa var, kılıç yine gelmedi. Denemen işini yapıyor, hatayı gösteriyor. Şimdi şart satırını değiştir.'], i: [['@0:elinde', 'fare', 'hotbar'], ['@0:şart', 'isaret', '$yer']]},
    's3-adiyla': {c: ['Oyuncuya adı değil, eşyanın kendisini vermelisin. Kılıcı oluşturup bir kutuya koy, sonra kutuyu ver.'], i: [['@0', 'isaret', '$yer']]},
    's3-iki': {c: ['Birden çok kılıç geldi! El boşsa eline, değilse çantasına. İki yoldan yalnız biri çalışsın.'], i: [['@0:kılıç', 'fare', 'hotbar'], ['@0:iki', 'isaret', '$yer']]},
    's3-vermedin': {c: ['Kılıç hazır, ama kimseye verilmedi. El boşsa eline, doluysa çantasına ver.'], i: [['@0:kılıç', 'isaret', '$yer']]},
    's3-kimlik': {c: ['Eşyanın adı değişmiş, Mappet onu tanımıyor. Kılıcın adını başa al düğmesindeki ilk koddan kopyala.'], i: [['@0:adı', 'isaret', '$yer'], ['@0:başa', 'fare', 'basaal']]},
    's3-parantez': {c: ['Boş mu diye yazdın ama sormadın, cevap hep evet sayıldı. Sonuna aç kapa parantez koy.'], i: [['@0', 'isaret', '$yer']]},
    's3-veya': {c: ['Veya deyince, altını olanın eli dolu bile olsa kılıç üstüne yazılıyor, sopa gidiyor. Altın sorusunu bütünüyle sil.'], i: [['@0:sopa', 'fare', 'hotbar'], ['@0:altın#2', 'isaret', '$yer']]},
    's3-ters': {c: ['Şart ters. El doluyken eline koyuyor, sopa gidiyor. Baştaki ünlemi sil.'], i: [['@0:sopa', 'fare', 'hotbar'], ['@0:baştaki', 'isaret', '$yer']]},
    's3-ezdi': {c: ['Kılıç geldi, ama sopa yok oldu! Eldeki eşyanın üstüne yazdın. El doluysa kılıcı çantaya ver.'], i: [['@0:sopa', 'fare', 'hotbar'], ['@0:üstüne', 'isaret', '$yer']]},
    's3-el': {c: ['Altın sorusu gitti, güzel! Eli dolu oyuncu hâlâ kılıçsız. Şart tutmazsa ne olacağını da yaz.'], i: [['@0:eli', 'fare', 'hotbar'], ['@0:şart', 'isaret', '$yer']]},
    's3-altin': {c: ['Eli dolu olan artık alıyor, güzel! Altını olmayan hâlâ alamıyor. Şarttan altın sorusunu sil.'], i: [['@0:şarttan', 'isaret', '$yer']]},
    's3-ipucu': {c: ['Kılıcı en başta bir kutuya koy. Sonra tek soru sor, el boş mu?'], i: [['@0:kılıcı', 'fare', '5:mappet.createItem'], ['@0:el', 'isaret', '3:p.getMainItem().isEmpty()']]},
    's3-ipucu2': {c: ['Boşsa eline koy. Değilse, görevde adı geçen verme satırıyla çantasına gönder.'], i: [['@0:görevde', 'fare', 'gorev']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O3, c: [
      ['Kılıcı baştan bir kutuya koyuyorum, altın sorusu da gidiyor.', null, 0.2], ['El boşsa eline, değilse çantasına.', null, 0.2], ['Aynı deneme, elimde sopa. Kılıç geldi, sopa yerinde!', null, 0.2],
    ], i: [['@0:kılıcı', 'degistir', 3, SART, KILIC], ['@0:gidiyor', 'degistir', 4, '    {', ''], ['@1:boşsa', 'degistir', 5, '        ' + ELE, '    ' + BOSSA], ['@1:değilse', 'degistir', 6, '}', DEGILSE], ['@2:aynı', 'tikla', 'calistir'], ['@2:kılıç', 'fare', 'hotbar'], ['@2:yerinde', 'kutla', 'hotbar']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [['s1-gir', 0], ['s1-ipucu', [['ipucu']]], ['s1-surum', 2], ['s1-dogru', 1]],
    2: [
      ['s2-ayni', B2], ['s2-yorum', K2('// ' + SOPA)], ['s2-adiyla', K2('p.setMainItem("minecraft:stick");')], ['s2-odul', DEG(B2, SART, 'if (p.getMainItem().isEmpty())')], ['s2-mesaj', K2(SOPA).filter((x) => !/^ {4}odul\(p\);/.test(x))],
      ['s2-cagri', K2(SOPA).filter((x) => !/^ {4}hazirla\(p\);/.test(x))], ['s2-kilic', K2(ELE)], ['s2-bosesya', K2('p.setMainItem(mappet.createItem("minecraft:sopa", 1));')], ['s2-altin', K2('p.getStates().setNumber("altin", 50);')], ['s2-ad', K2('p.getStates().setNumber("altın", 0);')], ['s2-ilgisiz', K2('p.setHp(5);')],
      ['s2-bazen', K2('var s = p.getStates();', '', 's.add("deneme", 1);', 'if (s.getNumber("deneme") < 2) ' + SOPA)], ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', C2],
    ],
    3: [
      ['s3-ayni', B3], ['s3-adiyla', K3('p.giveItem("minecraft:iron_sword");')], ['s3-iki', K3(KILIC, '', 'p.giveItem(kilic);', 'p.giveItem(kilic);')], ['s3-vermedin', K3(KILIC)], ['s3-kimlik', DEG(C3, 'iron_sword', 'demir_kilic')], ['s3-parantez', DEG(C3, 'isEmpty()', 'isEmpty')], ['s3-veya', DEG(B3, '&&', '||')],
      ['s3-ters', DEG(C3, 'p.getMainItem().isEmpty()', '!p.getMainItem().isEmpty()')], ['s3-ezdi', K3(ELE)], ['s3-el', K3(KILIC, '', BOSSA)], ['s3-altin', K3(KILIC, '', 'if (p.getStates().getNumber("altin") > 0)', '{', '    ' + BOSSA, '    ' + DEGILSE, '}')], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
