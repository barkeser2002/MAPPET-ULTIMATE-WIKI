// 51. ders: günlük görev 1, tasarla. İki liste (ayar, defter), görevi başlatmak, dört hal. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
/** Bir fonksiyonun satırları */
const F = (bas, ...ic) => [`function ${bas}`, '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'];
// ---- Dersin kodu: günlük görev ----
const TABLO = 'var GOREV = { tur: "minecraft:zombie", ad: "Zombi", adet: 5 };', AL = 'var defter = p.getStates();', KAPI = 'if (String(c.getValue("message") || "").trim() !== "!gorev") return;';
const BUGUN = F('bugun()', 'var t = new Date();', '', 'return t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate();');
const GUN = 'defter.setString("gunluk_gun", bugun());', SAYI = 'defter.setNumber("gunluk_sayi", 0);', ODUL = 'defter.setNumber("gunluk_odul", 0);', MESAJ = 'p.send("§6Yeni görev: §f" + GOREV.adet + " " + GOREV.ad + " öldür");';
const BASLA = (...s) => F('basla(p)', AL, '', ...s), ANA = (...s) => F('main(c)', 'var p = c.getSubject();', '', KAPI, '', 'c.cancel();', ...s);
// 1. kod: görevi başlat
const K2 = (...s) => [TABLO, '', ...BUGUN, '', ...BASLA(...s), '', ...ANA('basla(p);')], B2 = K2(), C2 = K2(GUN, SAYI, ODUL, MESAJ);
// 2. kod: dört hal
const D1 = 'if (defter.getString("gunluk_gun") !== bugun()) return "yok";', D2 = 'if (defter.getNumber("gunluk_odul") === 1) return "alindi";', D3 = 'if (defter.getNumber("gunluk_sayi") >= GOREV.adet) return "hazir";', D4 = 'return "yolda";', YOK = 'return "yok";';
const SOYLE = ['if (d === "yok") basla(p);', 'if (d === "alindi") p.send("§7Bugünkü görev bitti, yarın gel.");', 'if (d === "hazir") p.send("§aÖdülün hazır!");', 'if (d === "yolda") p.send("§e" + GOREV.ad + ": §f" + p.getStates().getNumber("gunluk_sayi") + " / " + GOREV.adet);'];
const K3 = (...s) => [TABLO, '', ...BUGUN, '', ...F('durum(p)', AL, '', ...s), '', ...BASLA(GUN, SAYI, ODUL, MESAJ), '', ...ANA('', 'var d = durum(p);', '', ...SOYLE)], B3 = K3(YOK), C3 = K3(D1, D2, D3, '', D4);
const O = {tetik: 'sohbet', mesaj: '!gorev', defterGoster: true};
// ---- Örnek: balık görevi ----
const TABLO_B = ['var BALIK = {', '    ad: "Balık",', '    adet: 3,', '    tutulan: 0', '};', '', ...F('main(c)', 'c.getSubject().send("§bGörev: §f" + BALIK.adet + " " + BALIK.ad);')];
const BALIK = 'var BALIK = { ad: "Balık", adet: 3 };', BB = [BALIK, '', ...F('basla(p)', AL, ''), '', ...F('main(c)', 'basla(c.getSubject());')];
const H1 = 'if (defter.getNumber("balik_sayi") >= BALIK.adet) return "hazir";', H2 = 'if (defter.getNumber("balik_odul") === 1) return "alindi";';
const HAL = (...s) => [BALIK, '', ...F('hal(p)', AL, '', ...s, '', D4), '', ...F('main(c)', 'var p = c.getSubject();', '', 'p.send("§eDurum: §f" + hal(p));')];
// ---- Tahta ----
const ZOM = (x, z, bit) => ({tur: 'zombie', x, z, yon: 180, bit}), BES = [[-2.4, 7.4], [-0.9, 6.2], [0.6, 7.6], [2, 6.3], [3.4, 7.3]], TOZ = (an, x, z) => [an, 'cloud', x, 64.9, z, 16, 0.4, 0.2];
const KUTU3 = [['gunluk_gun', '"2026-5-14"', 'turuncu'], ['gunluk_sayi', '0', 'mavi'], ['gunluk_odul', '0', 'yesil']];

export default ders({
  slug: 'gorev-tasarimi', no: 51, seviye: 'orta', baslik: 'Günlük görev 1: tasarla',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: C3, ortam: {...O, kontrol: ['gun']}, duzen: 'oyun', on: 0.9, art: 0.6, c: [
      'Bu dersin sonunda, her gün yenilenen bir görevin iskeleti ayakta olacak.',
      ['Sohbete görev komutunu yazıyorum. Görev geldi, defterde de üç sayfa açıldı.', null, 0.2],
      ['Bir daha yazıyorum. Baştan başlatmadı, nerede kaldığımı söyledi.', null, 0.3],
    ], i: [
      ['@0:görevin', 'fare', 'sohbetKutusu'], ['@1:sohbete', 'sohbetyaz', '!gorev'], ['@1:geldi', 'fare', 'sohbet'], ['@1:defterde', 'fare', 'defter'], ['@1:üç', 'isaret', 'defter', '@1!'], ['@2:bir', 'sohbetyaz', '!gorev'], ['@2:nerede', 'fare', 'sohbet'],
    ]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 3, kod: C3, ortam: {...O, kontrol: ['gun']}, duzen: 'oyun', art: 0.9, c: [
      ['Şimdi ertesi güne geçiyorum. Aynı komut, yepyeni bir görev!', null, 0.2],
    ], i: [['@0:ertesi', 'panelbas', 'gun'], ['@0:aynı', 'sohbetyaz', '!gorev'], ['@0:yepyeni', 'fare', 'sohbet'], ['@0:görev', 'kutla', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 2, kod: B2, ortam: O, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste ekrana kendi amblemini koymuştun. Şimdi üç gün sürecek bir proje başlıyor, günlük görev.',
      'Bugün plan günü. Hangi bilgi nerede duracak, görev nasıl başlayacak ve hangi hallerde olabilir.',
    ], perde: {gorsel: GIRIS(51, 'Orta', 'Günlük görev 1: tasarla', [['Hangi bilgi nerede durur', '@1:hangi'], ['Görevi başlatmak', '@1:görev'], ['Görevin dört hali', '@1:hangi#2']])}},
    {ad: 'proje', kisim: 'anlat', bolum: 'Üç günlük proje', gosteri: true, adim: 2, kod: B2, ortam: O, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Oyuncu sohbete görev yazacak, beş zombi öldürecek, ödülünü alacak. Ertesi gün hepsi baştan.',
      'Bunu üç günde kuracağız. Bugün planı çizip görevi başlatıyoruz. Sonra zombileri sayacağız, en son ödülü vereceğiz.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 90, w: 940, h: 880, ad: 'Köy', gir: 4, bak: [[0, 0.5, 0.2, 0, 6]], elde: [[0, 'iron_sword']], vur: BES.map((_, i) => `@0:zombi+${i * 8}`), canlilar: [...KOY3.slice(2), ...BES.map(([x, z], i) => ZOM(x, z, `@0:zombi+${4 + i * 8}`))], parcacik: BES.map(([x, z], i) => TOZ(`@0:zombi+${4 + i * 8}`, x, z)),
        sohbet: [['@0:görev', '§6Yeni görev: §f5 Zombi öldür'], ['@0:ödülünü', '§aÖdülün verildi!']], aksiyon: BES.map((_, i) => [`@0:zombi+${4 + i * 8}`, `§eZombi: §f${i + 1} / 5`]), esyalar: [[1, 'diamond', '@0:ödülünü', 3]]},
      {t: 'kagit', x: 1110, y: 190, w: 700, baslik: 'Günlük görev', gir: 10, isler: [['Planla, başlat', '@1:planı'], ['Zombileri say', '@1:zombileri'], ['Ödülü ver, yenile', '@1:ödülü']], okuma: [[1, '@1:planı'], [2, '@1:zombileri'], [3, '@1:ödülü'], [1, '@1:vereceğiz+10']]},
      {t: 'buyuk', x: 1110, w: 700, y: 700, yazi: 'Bugün: 1. gün', punto: 84, r: 'yesil', an: '@1:vereceğiz'},
    ]}},
    {ad: 'liste', kisim: 'anlat', bolum: 'İki liste', gosteri: true, adim: 2, kod: B2, ortam: O, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Hemen koda dalan, ikinci gün kaybolur. Biz koddan önce iki liste yapacağız.',
      'Lokantayı düşün. Menü duvarda asılıdır, herkes için aynı. Adisyon ise her masaya ayrı yazılır.',
      'Bizim menümüz ayar tablosu. Hangi yaratık, adı ne, kaç tane. Oyuncuya göre değişmez.',
      'Adisyon da oyuncunun defteri. Görevi hangi gün aldı, kaç tane öldürdü, ödülünü aldı mı.',
    ], perde: {gorsel: [
      {t: 'buyuk', y: 380, yazi: 'Plan: iki liste', punto: 190, an: 4, son: '@1:menü-6', r: 'sari'},
      {t: 'buyuk', x: 100, w: 820, y: 90, yazi: 'Menü', punto: 110, an: '@1:menü', son: '@2-6', r: 'turuncu'}, {t: 'buyuk', x: 100, w: 820, y: 90, yazi: 'Ayar tablosu', punto: 110, an: '@2', r: 'turuncu'},
      {t: 'buyuk', x: 1000, w: 820, y: 90, yazi: 'Adisyon', punto: 110, an: '@1:adisyon', son: '@3-6', r: 'yesil'}, {t: 'buyuk', x: 1000, w: 820, y: 90, yazi: 'Oyuncunun defteri', punto: 76, an: '@3', r: 'yesil'},
      {t: 'kagit', x: 130, y: 290, w: 760, baslik: 'Herkes için aynı', gir: '@1:duvarda', goster: '@1:duvarda', isler: [['tur: zombi', '@2:hangi'], ['ad: "Zombi"', '@2:adı'], ['adet: 5', '@2:kaç']]},
      {t: 'kagit', x: 1030, y: 290, w: 760, baslik: 'Her oyuncuda ayrı', gir: '@1:masaya', goster: '@1:masaya', isler: [['gunluk_gun', '@3:hangi'], ['gunluk_sayi', '@3:kaç'], ['gunluk_odul', '@3:ödülünü']]},
      {t: 'buyuk', x: 100, w: 820, y: 850, yazi: 'değişmez', punto: 84, an: '@2:değişmez', r: 'turuncu'}, {t: 'buyuk', x: 1000, w: 820, y: 850, yazi: 'değişir', punto: 84, an: '@3:aldı#2', r: 'yesil'},
    ]}},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 2, kod: TABLO_B, ortam: {defterGoster: true}, duzen: 'kod', c: ['Küçük bir deneme. Bu balık görevinin ayar tablosuna yanlışlıkla bir defter bilgisi girmiş. Hangi satır? Üstüne dokun.'],
      dokun: {dogru: ['4:tutulan: 0'], yakin: ['3:adet: 3,', '2:ad: "Balık",'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-ayni', baska: 'dokun-uzak'}}},
    {ad: 'soru', bolum: 'Kısa soru', soru: 1, duzen: 'soru', on: 0.4, c: ['Şimdi kendi görevimize bakalım. Bunlardan hangisi oyuncunun defterinde durmalı?']},
    {ad: 'sayfalar', kisim: 'anlat', bolum: 'Görevi başlat', gosteri: true, adim: 2, kod: B2, ortam: O, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Görev başlarken defterde üç sayfa açılır. Gün, sayı ve ödül.',
      ['Gün bir yazı. Onu hazır duran bugün fonksiyonu veriyor, yıl, ay ve gün yan yana.'],
      'Sayı sıfırdan başlar. Ödül de sıfır, yani daha alınmadı.',
      'Üçünün adı da günlük diye başlıyor. Böylece başka scriptlerin sayfalarıyla karışmaz.',
    ].map((x) => (Array.isArray(x) ? x[0] : x)), perde: {gorsel: [
      ...KUTU3.map(([ad, d, r], i) => ({t: 'kutu', x: 130 + i * 610, y: 110, boy: 440, ad, r, gir: ['@0:gün', '@0:sayı', '@0:ödül'][i], goster: ['@0:gün', '@0:sayı', '@0:ödül'][i], deger: [[['@1:yıl', '@2:sıfırdan', '@2:sıfır#2'][i], d]]})),
      {t: 'buyuk', y: 380, yazi: 'Defter açılıyor', punto: 150, an: 4, son: '@0:gün-6', r: 'sari'},
      {t: 'kod', x: 460, y: 790, w: 1000, punto: 64, an: '@1:hazır', son: '@2-6', r: 'turuncu', satirlar: ['bugun()  // "2026-5-14"']}, {t: 'buyuk', y: 800, yazi: '0: daha alınmadı', punto: 90, an: '@2:ödül', son: '@3-6', r: 'yesil'},
      {t: 'parcali', x: 510, y: 790, w: 900, punto: 84, gir: '@3', goster: '@3', parcalar: [['gunluk_', 'bizim proje', '@3:günlük', 'pembe'], ['sayi', 'hangi bilgi', '@3:başka', 'mavi', 'ust']]},
    ]}},
    {ad: 'canli1', kisim: 'anlat', gosteri: true, adim: 2, kod: BB, ortam: {defterGoster: true}, duzen: 'esit', on: 0.5, art: 0.8, c: [
      ['Balık göreviyle deneyelim. Yazıyla sayıyı deftere ayrı emirler koyar. Göl bir yazı, sıfır ise bir sayı.', null, 0.1],
      ['Mesajda üçü elle yazmıyorum, tablodan okuyorum.', null, 0.3],
      ['Çalıştırıyorum. Mesaj geldi, sayfalar açıldı.', null, 0.3],
      ['Tabloda üçü sekiz yapıyorum. Mesaj da kendiliğinden değişti!', null, 0.2],
      'Elle yazsaydım, tablo sekiz derken mesaj hâlâ üç derdi.',
    ], i: [
      ['@0:yazıyla', 'ekle', 6, '    defter.setString("balik_yer", "göl");'], ['@0:göl', 'fare', '7:"göl"'], ['@0:sıfır', 'ekle', 7, '    defter.setNumber("balik_sayi", 0);'], ['@1:mesajda', 'ekle', 8, '    p.send("§bGörev: §f" + BALIK.adet + " " + BALIK.ad);'], ['@1:tablodan', 'fare', '1:adet'],
      ['@2', 'duzen', 'oyun'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:mesaj', 'fare', 'sohbet'], ['@2:sayfalar', 'fare', 'defter'], ['@3', 'duzen', 'esit'], ['@3:üçü', 'degistir', 1, '3', '8'], ['@3:mesaj', 'duzen', 'oyun'], ['@3:mesaj', 'tikla', 'calistir'], ['@3:kendiliğinden', 'fare', 'sohbet'], ['@3:değişti', 'kutla', 'sohbet'], ['@4:tablo', 'fare', 'defter'], ['@4:mesaj', 'fare', 'sohbet'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Başlatan fonksiyon üç sayfayı açsın. Güne bugünün yazısı, sayıya ve ödüle sıfır.',
      'Sonra görevi duyursun. Kaç tane ve ne öldürüleceği tablodan gelsin.',
    ], i: [['@0:başlatan', 'fare', '10:basla'], ['@0:üç', 'isaret', '12:' + AL], ['@0:üç', 'fare', '12:defter'], ['@0:güne', 'fare', '3:bugun'], ['@1:duyursun', 'fare', 'gorev'], ['@1:tablodan', 'fare', '1:GOREV']]},
    // ---- Dört hal ----
    {ad: 'bastan', kisim: 'anlat', bolum: 'Dört hal', gosteri: true, adim: 2, kod: C2, ortam: {...O, defter: {gunluk_sayi: 3, gunluk_odul: 0}}, duzen: 'oyun', on: 0.5, art: 0.9, c: [
      'Görev başlıyor, ama bir sorun var. Defterime bak, üç zombi öldürmüşüm.',
      ['Kaç tane kaldı diye merak edip komutu bir daha yazıyorum. Eyvah, sayı sıfırlandı!', null, 0.3],
      'Demek ki başlatmadan önce sormalıyız, bu görev şu an ne halde?',
    ], i: [['@0:defterime', 'fare', 'defter'], ['@0:üç', 'isaret', 'defter'], ['@1:komutu', 'sohbetyaz', '!gorev'], ['@1:sayı', 'fare', 'defter'], ['@1:sıfırlandı', 'isaret', 'defter'], ['@2:ne', 'fare', 'sohbet']]},
    {ad: 'haller', kisim: 'anlat', gosteri: true, adim: 3, kod: B3, ortam: O, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Bir kargo düşün. Ya sipariş yok, ya yolda, ya kapıda, ya da teslim edildi. Beşinci bir hali yok.',
      'Görev de öyle. Bugün almadıysan yok, zombi peşindeysen yolda, sayı dolunca hazır, ödülü alınca alındı.',
      'Halleri baştan yazarsan, unutulan bir durum kalmaz.',
    ], perde: {gorsel: [
      ...[['Sipariş yok', '@0:sipariş', 'pembe'], ['Yolda', '@0:yolda', 'sari'], ['Kapıda', '@0:kapıda', 'yesil'], ['Teslim edildi', '@0:teslim', 'mavi']].map(([yazi, an, r], i) => ({t: 'buyuk', x: 110 + (i % 2) * 860, w: 840, y: 250 + Math.floor(i / 2) * 300, yazi, punto: 120, r, an, son: '@1-6'})),
      {t: 'buyuk', y: 60, yazi: 'Kargon nerede?', punto: 110, an: 4, son: '@1-6'},
      {t: 'oyun', x: 100, y: 90, w: 940, h: 760, ad: 'Köy', gir: '@1-2', goster: '@1-2', bak: [[0, 0.5, 0.2, 0, 6]], elde: [[0, 'iron_sword']], vur: ['@1:zombi', '@1:peşindeysen', '@1:sayı'], canlilar: [...KOY3.slice(2), ZOM(-1.2, 6.4, '@1:peşindeysen'), ZOM(0.8, 7.4, '@1:yolda'), ZOM(2.6, 6.2, '@1:dolunca')], parcacik: [TOZ('@1:peşindeysen', -1.2, 6.4), TOZ('@1:yolda', 0.8, 7.4), TOZ('@1:dolunca', 2.6, 6.2)],
        sohbet: [['@1:almadıysan', '§6Yeni görev: §f5 Zombi öldür'], ['@1:hazır', '§aÖdülün hazır!'], ['@1:alındı', '§7Yarın gel.']], aksiyon: [['@1:peşindeysen', '§eZombi: §f3 / 5'], ['@1:yolda', '§eZombi: §f4 / 5'], ['@1:dolunca', '§eZombi: §f5 / 5']], esyalar: [[1, 'diamond', '@1:ödülü', 3]]},
      {t: 'kutu', x: 1200, y: 170, boy: 480, ad: 'durum', r: 'turuncu', gir: '@1', goster: '@1', deger: [['@1:yok', '"yok"'], ['@1:yolda', '"yolda"'], ['@1:hazır', '"hazir"'], ['@1:alındı', '"alindi"']]},
      {t: 'buyuk', y: 885, yazi: 'Dört hal, dört cevap', punto: 100, r: 'yesil', an: '@2'},
    ]}},
    {ad: 'sirali', kisim: 'anlat', bolum: 'Soruların sırası', gosteri: true, adim: 3, kod: HAL(H1, H2), ortam: {defterGoster: true, defter: {balik_sayi: 3, balik_odul: 1}}, duzen: 'esit', on: 0.5, art: 0.8, c: [
      'Bu fonksiyon da balık görevinin halini söylüyor. Soruları sırayla sorar, ilk evet cevabı verip çıkar.',
      ['Üç balığı tuttum, ödülümü de aldım. Çalıştırıyorum. Hazır diyor, ödülü yine verecek!', null, 0.2],
      ['Çünkü ödülünü alanın sayısı da dolu. İki satırın yerini değiştiriyorum, ödül sorusu öne geçti.', null, 0.2],
      ['Şimdi alındı diyor. Aynı sorular, doğru sıra.', null, 0.2],
    ], i: [
      ['@0:fonksiyon', 'fare', '3:hal'], ['@0:soruları', 'oku', [7, 8, 10], 0.6], ['@1', 'duzen', 'oyun'], ['@1:üç', 'fare', 'defter'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:hazır', 'fare', 'sohbet'], ['@2', 'duzen', 'esit'], ['@2:sayısı', 'fare', '7:balik_sayi'], ['@2:sayısı', 'odak', [7, 8]], ['@2:değiştiriyorum', 'kod', HAL(H2, H1)], ['@2:ödül', 'fare', '7:balik_odul'],
      ['@3', 'odak', null], ['@3', 'duzen', 'oyun'], ['@3', 'tikla', 'calistir'], ['@3:diyor', 'fare', 'sohbet'], ['@3:doğru', 'kutla', 'sohbet'],
    ]},
    {ad: 'gun', kisim: 'anlat', gosteri: true, adim: 3, kod: B3, ortam: O, duzen: 'tahta', on: 0.4, art: 0.8, c: [
      'Ödülden de önce sorulan bir şey var, gün. Defterde dünün tarihi yazıyorsa, sayılar da dünden kalmadır.',
      'Bugünle aynı değilse, bugün görev almamış demektir.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 260, y: 130, boy: 480, ad: 'gunluk_gun', r: 'turuncu', gir: 4, deger: [['@0:dünün', '"2026-5-13"']], not: 'defterdeki gün'}, {t: 'kutu', x: 1180, y: 130, boy: 480, ad: 'bugun()', r: 'mavi', gir: '@0:gün', goster: '@0:gün', deger: [['@0:tarihi', '"2026-5-14"']], not: 'takvimdeki gün'},
      {t: 'buyuk', x: 760, w: 400, y: 330, yazi: '!==', punto: 190, r: 'pembe', an: '@1:aynı'}, {t: 'buyuk', y: 900, yazi: '"yok"', punto: 110, kod: true, r: 'sari', an: '@1:almamış'},
    ]}},
    {ad: 'ikikisi', kisim: 'anlat', bolum: 'Karar ve konuşma', gosteri: true, adim: 3, kod: B3, ortam: O, duzen: 'kod', on: 0.5, art: 0.8, c: [
      'Hastanede tahlili laboratuvar yapar, sonucu sana doktor söyler. Burada da iş ikiye bölünmüş.',
      ['Durum fonksiyonu laboratuvar. Yalnız deftere bakar, tek kelimeyle cevap verir.', null, 0.1],
      'Aşağısı doktor. Cevaba göre konuşur, gerekirse görevi başlatır. O kısım hazır, sen laboratuvarı yazacaksın.',
    ], i: [['@0:tahlili', 'fare', '10:durum'], ['@0:doktor', 'fare', '35:durum'], ['@1:durum', 'odak', [10, 11, 12, 13, 14, 15]], ['@1:deftere', 'fare', '12:defter'], ['@1:tek', 'fare', '14:"yok"'], ['@2:aşağısı', 'odak', [35, 37, 38, 39, 40]], ['@2:cevaba', 'oku', [37, 38, 39, 40], 0.5], ['@2:laboratuvarı', 'odak', [10, 11, 12, 13, 14, 15]], ['@2:laboratuvarı', 'fare', '10:durum']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Durum fonksiyonu şimdilik herkese yok diyor. Dört halden doğrusunu söylesin.',
      'Sorma sırası şöyle. Gün, ödül, sayı. Hiçbiri tutmadıysa, yolda.',
    ], i: [['@0:durum', 'fare', '10:durum'], ['@0:yok', 'fare', '14:"yok"'], ['@0:yok', 'isaret', '14:' + YOK], ['@1:gün', 'fare', '21:gunluk_gun'], ['@1:ödül', 'fare', '23:gunluk_odul'], ['@1:sayı', 'fare', '22:gunluk_sayi'], ['@1:yolda', 'fare', '40:yolda']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: O, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Değişmeyenler ayar tablosuna, oyuncuya göre değişenler deftere.',
      'Hallerin hepsini baştan yaz.',
      'Soruların sırası önemli, ilk evet kazanır.',
      'Karar veren fonksiyon ayrı, konuşan ayrı.',
    ], perde: {gorsel: OZET([['Değişmeyen ayara, değişen deftere.', '@0:değişmeyenler'], ['Önce halleri yaz.', '@1'], ['İlk evet kazanır.', '@2'], ['durum karar verir, main konuşur.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Projenin ilk günü bitti, eline sağlık! Görev başlıyor ama sayı hep sıfırda. Sıradaki derste soracağız, zombiyi öldüren kim?'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {soru: ['s1-bes', 's1-dogru', 's1-odul'], ipucu: ['s1-ipucu']},
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', baska: false, tani: {degismedi: 's2-ayni', hicsohbet: 's2-mesaj', eksik: 's2-bicim', bostirnak: 's2-bicim'},
      durum: [
        {yok: 'gunluk_|send\\(', ad: 's2-ayni', yer: '~defter = p'},
        {hata: null, kod: 'setNumber\\(\\s*"gunluk_gun"', ad: 's2-gunsayi', yer: '~"gunluk_gun"', yazi: 'Gün bir yazı: setString kullan.'}, {hata: null, kod: '"gunluk_gun"\\s*,\\s*["\']\\s*bugun', ad: 's2-tirnak', yer: '~"gunluk_gun"', yazi: 'bugun() tırnaksız yazılır.'}, {hata: null, kod: '"gunluk_gun"\\s*,\\s*bugun\\s*\\)', ad: 's2-parantez', yer: '~"gunluk_gun"', yazi: 'Fonksiyonun adından sonra () gelir: bugun()'},
        {hata: true, kod: 'set(String|Number)\\(\\s*gunluk_', ad: 's2-adtirnak', yer: '~(gunluk_', yazi: 'Sayfanın adı tırnak içinde: "gunluk_gun"'}, {hata: true, kod: '\\bp\\s*\\.\\s*set(String|Number)', ad: 's2-p', yer: '~p.set', yazi: 'Yazan emirler defterde: defter.setNumber(...)'}, {hata: true, kod: '\\+\\s*(adet|ad)\\b', ad: 's2-tablosuz', yer: '~p.send(', yazi: 'Başına tablonun adını yaz: GOREV.adet'},
        {neden: 'gunluk_gun sayfasında ""', kod: 'gunluk_|send\\(', yok: 'setString', ad: 's2-gun', yer: '~defter = p'}, {neden: 'gunluk_gun sayfasında ""', ad: 's2-ad', yer: '~setString('}, {neden: 'gunluk_gun sayfasında', ad: 's2-elle', yer: '~setString('},
        {neden: 'gunluk_(sayi|odul) 0', kod: '"gunluk_(sayi|odul)"\\s*,\\s*[1-9G]', ad: 's2-sifir', yer: '~defter.setNumber('}, {neden: 'gunluk_sayi 0', ad: 's2-sayi', iyi: true}, {neden: 'gunluk_odul 0', ad: 's2-odul', iyi: true},
        {neden: 'Gelen mesaj: ""', ad: 's2-mesaj', iyi: true}, {kod: '(send\\(|\\+\\s*)"[^"\\n]*GOREV\\.', ad: 's2-icinde', yer: '~GOREV.ad', yazi: 'Tırnağı kapat, artıyla ekle, yeniden aç.'}, {neden: 'Sayı ve ad GOREV', ad: 's2-sabit', yer: '~p.send('}, {neden: 'Gelen mesaj', kod: 'adet\\s*\\+\\s*GOREV|ade?t?\\s*\\+\\s*"\\S', ad: 's2-bosluk', yer: '~p.send('},
        {neden: 'Sıradan bir mesaj', ad: 's2-kapi', yer: '~basla(p);'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni', hicsohbet: 's3-cevapsiz', eksik: 's3-ipucu'},
      durum: [
        {yok: 'return\\s+"[\\s\\S]*return\\s+"|return\\s+"[^y]|return\\s+"yolda', ad: 's3-ayni', yer: '~return "yok"'},
        {hata: null, kod: '==?\\s*bugun\\s*\\)', ad: 's3-parantez', yer: '~bugun)', yazi: 'Fonksiyonun adından sonra () gelir: bugun()'}, {hata: true, kod: '"\\)\\s*=\\s*(1|bugun|GOREV)', ad: 's3-esittir', yazi: 'Eşit mi diye sormak için ==='}, {hata: true, kod: 'return\\s+(yok|hazir|alindi|yolda)\\b', ad: 's3-tirnak', yazi: 'Cevap bir yazı: return "yolda";'}, {hata: true, kod: '>=?\\s*adet', ad: 's3-tablosuz', yer: '~adet)', yazi: 'Başına tablonun adını yaz: GOREV.adet'},
        {kod: 'return\\s+"(hazır|alındı)', ad: 's3-harf', yer: '~ır"', yazi: 'Türkçe harfsiz: "hazir", "alindi"'}, {neden: 'cevap "undefined"', ad: 's3-cevapsiz', yer: '~function durum'},
        {neden: 'Boş defterde', kod: '[^!=]==?=?\\s*bugun\\(\\)\\s*\\)\\s*\\{?\\s*return\\s*"yok"', ad: 's3-ters', yer: '~bugun()) '}, {neden: 'Boş defterde', ad: 's3-gun', yer: '~defter = p'},
        {neden: '3 zombi[^\\n]*"yok"', kod: '(return\\s+"(yok|hazir|alindi)"[\\s\\S]*){2}', yok: 'return\\s+"yolda"', ad: 's3-yolda', yer: '~return "yok";', iyi: true}, {neden: '3 zombi[^\\n]*"yok"', kod: 'return\\s+"yolda"', ad: 's3-hepyok', yer: '~return "yok";'}, {neden: '3 zombi[^\\n]*"hazir"', ad: 's3-kucuk', yer: '~return "hazir"'}, {neden: '3 zombi[^\\n]*"alindi"', ad: 's3-odulters', yer: '~return "alindi"'},
        {neden: '5 zombi', kod: '>\\s*(GOREV|5)', ad: 's3-esit', yer: '~return "hazir"'}, {neden: '5 zombi', ad: 's3-sayi', yer: '~return "yolda"', iyi: true}, {neden: 'Ödül alınmışken', kod: 'getNumber\\("gunluk_sayi"\\)[\\s\\S]*getNumber\\("gunluk_odul"\\)', ad: 's3-sira', yer: '~return "hazir"'}, {neden: 'Ödül alınmışken', ad: 's3-odul', yer: '~return "hazir"', iyi: true}, {neden: 'eski bir gün', ad: 's3-dun', yer: '~return "yok"'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Tutulan balık her oyuncuda ayrı. Onun yeri defter.'], i: [['@0:onun', 'fare', '4:tutulan']]},
    'dokun-ayni': {c: ['O herkes için aynı, tabloda kalsın. Oyuncudan oyuncuya değişeni ara.'], i: [['@0:tabloda', 'odak', [2, 3, 4]]]},
    'dokun-uzak': {c: ['Orası değil. Tablonun içindeki üç satıra bak, biri her oyuncuda farklı olur.'], i: [['@0:tablonun', 'odak', [2, 3, 4]]]},
    's1-dogru': {c: ['Doğru! Oyuncudan oyuncuya değişiyor, script bitince de unutulmamalı.']},
    's1-bes': {c: ['Beş herkes için aynı. Deftere yazarsan, yarın on yapmak için bütün oyuncuları tek tek düzeltmen gerekir.']},
    's1-odul': {c: ['Ödülün adı da herkes için aynı, o ayar tablosuna gider.']},
    's1-ipucu': {c: ['Ece ile Kaan’ı düşün. Hangisi ikisinde farklı olabilir?']},
    // 2: görevi başlat
    's2-dogru': {c: ['Üç sayfa da açıldı, görev duyuruldu! Projenin bundan sonrası bu sayfaları okuyup değiştirecek.'], i: [['@0', 'kutla', 'sohbet'], ['@0:sayfaları', 'fare', 'defter']]},
    's2-ayni': {c: ['Komut çalıştı ama başlatan fonksiyon daha boş. Gün sayfasını yazarak başla.'], i: [['@0:başlatan', 'fare', '10:basla'], ['@0:gün', 'isaret', '12:' + AL]]},
    's2-gunsayi': {c: ['Gün bir sayı değil, yazı. Onu yazı koyan emirle yaz.'], i: [['@0', 'isaret', '$yer']]},
    's2-tirnak': {c: ['Tırnağın içinde kalınca deftere tarih değil, fonksiyonun adı yazılıyor. Tırnakları sil.'], i: [['@0', 'isaret', '$yer'], ['@0:deftere', 'fare', 'defter']]},
    's2-parantez': {c: ['Bugün fonksiyonunu göstermişsin ama çağırmamışsın. Adının sonuna aç kapa parantez koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-adtirnak': {c: ['Sayfanın adı bir yazı, o da tırnak ister.'], i: [['@0', 'isaret', '$yer']]},
    's2-p': {c: ['Bu emirler oyuncuda değil, onun defterinde. Satıra defterin adıyla başla.'], i: [['@0', 'isaret', '$yer'], ['@0:defterin', 'fare', '12:defter']]},
    's2-tablosuz': {c: ['Bu ad tek başına bilinmiyor, o tablonun içinde. Başına tablonun adını ve noktayı koy.'], i: [['@0', 'isaret', '$yer'], ['@0:tablonun', 'fare', '1:GOREV']]},
    's2-gun': {c: ['Gün sayfası daha yazılmadı. Oraya bugünün yazısını koy, yazı koyan emirle.'], i: [['@0:gün', 'fare', 'defter'], ['@0:bugünün', 'fare', '3:bugun'], ['@0:yazı', 'isaret', '$yer']]},
    's2-ad': {c: ['Bir sayfa yazdın ama adı başka. Görevdeki adı harfi harfine yaz, altındaki çizgiyle birlikte.'], i: [['@0', 'isaret', '$yer'], ['@0:görevdeki', 'fare', 'gorev']]},
    's2-elle': {c: ['Elle yazılan tarih yarın yanlış olur. Onun yerine bugün fonksiyonunu çağır.'], i: [['@0', 'isaret', '$yer'], ['@0:bugün', 'fare', '3:bugun']]},
    's2-sifir': {c: ['Sayfa açıldı ama içi sıfır değil. Görev yeni başlıyor, sayı da ödül de sıfır olmalı.'], i: [['@0:sayfa', 'fare', 'defter'], ['@0:içi', 'isaret', '$yer']]},
    's2-sayi': {c: ['Gün tamam! Şimdi sayı sayfasını aç, içine sıfır yaz.'], i: [['@0:gün', 'fare', 'defter'], ['@0:sayı', 'fare', 'gorev']]},
    's2-odul': {c: ['İki sayfa tamam. Üçüncüsü ödül, onu da sıfırla aç.'], i: [['@0:iki', 'fare', 'defter'], ['@0:üçüncüsü', 'fare', 'gorev']]},
    's2-mesaj': {c: ['Üç sayfa da hazır! Geriye oyuncuya yeni görevi duyurmak kaldı.'], i: [['@0:üç', 'fare', 'defter'], ['@0:oyuncuya', 'fare', 'sohbet']]},
    's2-icinde': {c: ['Tablonun adı tırnağın içinde kalmış, oyuncu sayıyı değil o yazıyı görür. Tırnağı kapat, artıyla ekle.'], i: [['@0', 'isaret', '$yer']]},
    's2-sabit': {c: ['Mesaj doğru, ama sayı ve ad elle yazılmış. Tabloyu değiştirince mesaj yalan söyler. İkisini de tablodan oku.'], i: [['@0:sayı', 'isaret', '$yer'], ['@0:tablodan', 'fare', '1:GOREV']]},
    's2-bosluk': {c: ['Neredeyse tamam, kelimeler birbirine yapışmış. Tırnakların içinde birer boşluk bırak.'], i: [['@0:kelimeler', 'fare', 'sohbet'], ['@0:tırnakların', 'isaret', '$yer']]},
    's2-bicim': {c: ['Az kaldı. Mesajda sırayla sayı, yaratığın adı ve öldür kelimesi olmalı.'], i: [['@0:mesajda', 'fare', 'sohbet'], ['@0:sırayla', 'fare', 'gorev']]},
    's2-kapi': {c: ['Kapıdaki kontrol gitmiş, artık her mesaj görevi başlatıyor. Başa al düğmesi onu geri getirir.'], i: [['@0', 'isaret', '$yer'], ['@0:başa', 'fare', 'basaal']]},
    's2-ipucu': {c: ['Defter kutusunun altına üç satır yaz. Gün için yazı koyan emir, öteki ikisi için sayı koyan emir.'], i: [['@0:defter', 'fare', '12:defter'], ['@0:defter', 'isaret', '12:' + AL]]},
    's2-ipucu2': {c: ['Mesaj, balık örneğindeki gibi. Yazı, artı, tablodan sayı, artı, bir boşluk, artı, tablodan ad.'], i: [['@0:mesaj', 'fare', 'gorev'], ['@0:tablodan', 'fare', '1:adet']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O, c: [
      ['Gün sayfasına bugünün yazısını koyuyorum.', null, 0.2], ['Sayı ve ödül sıfırdan başlıyor.', null, 0.2], ['Sonra görevi duyuruyorum, sayı ve ad tablodan.', null, 0.2], ['Sohbete yazıyorum. Üç sayfa açıldı, görev geldi.', null, 0.2],
    ], i: [['@0:gün', 'ekle', 13, '    ' + GUN], ['@1:sayı', 'ekle', 14, '    ' + SAYI], ['@1:ödül', 'ekle', 15, '    ' + ODUL], ['@2:görevi', 'ekle', 16, '    ' + MESAJ], ['@3', 'duzen', 'oyun'], ['@3:sohbete', 'sohbetyaz', '!gorev'], ['@3:üç', 'fare', 'defter'], ['@3:görev', 'fare', 'sohbet']]},
    // 3: dört hal
    's3-dogru': {c: ['Tek komut, dört hal! Oyuncu ne zaman sorarsa sorsun, doğru cevabı alacak.'], i: [['@0', 'kutla', 'sohbet']]},
    's3-ayni': {c: ['Fonksiyon herkese yok diyor, görev her seferinde baştan başlıyor. İlk soruyu bu satıra ekle, gün bugün mü?'], i: [['@0:fonksiyon', 'fare', '10:durum'], ['@0:ilk', 'isaret', '14:' + YOK]]},
    's3-parantez': {c: ['Bugün fonksiyonunu çağırmamışsın, o yüzden hiçbir şeye eşit olmuyor. Sonuna aç kapa parantez koy.'], i: [['@0', 'isaret', '$yer']]},
    's3-esittir': {c: ['Tek eşittir, kutuya koymak demek. Aynı mı diye sormak için üç tane yan yana yaz.'], i: [['@0', 'isaret', '$yer']]},
    's3-tirnak': {c: ['Cevap bir yazı, tırnak ister. Tırnaksız olunca Mappet onu bir kutu sanıyor.'], i: [['@0', 'isaret', '$yer']]},
    's3-tablosuz': {c: ['Adet tek başına bilinmiyor, o tablonun içinde. Başına tablonun adını ve noktayı koy.'], i: [['@0', 'isaret', '$yer'], ['@0:tablonun', 'fare', '1:GOREV']]},
    's3-harf': {c: ['Bu cevabı aşağıdaki satırlar noktalı i ile bekliyor. İkisi harfi harfine aynı olsun.'], i: [['@0', 'isaret', '$yer'], ['@0:aşağıdaki', 'fare', 'gorev']]},
    's3-cevapsiz': {c: [['Fonksiyon bazen hiç cevap vermiyor. Her yolun sonunda bir return olsun, en altta da yolda.', 'Fonksiyon bazen hiç cevap vermiyor. Her yolun sonunda bir riturn olsun, en altta da yolda.']], i: [['@0', 'isaret', '$yer']]},
    's3-ters': {c: ['Soru ters dönmüş. Bugün alana yok diyorsun, hiç almayanı geçiriyorsun. Eşittirin başındaki işareti ünlem yap.'], i: [['@0', 'isaret', '$yer']]},
    's3-gun': {c: ['Hiç görev almamış oyuncu aradan kaçıyor. En üstte günü sor, defterdeki gün bugün değilse cevap yok olsun.'], i: [['@0:en', 'isaret', '$yer'], ['@0:günü', 'fare', '3:bugun']]},
    's3-yolda': {c: ['Güzel başladın. Ama görevi alana da yok diyorsun. En alttaki cevap artık yolda olmalı.'], i: [['@0:görevi', 'fare', 'sohbet'], ['@0:en', 'fare', '10:durum']]},
    's3-hepyok': {c: ['Bugün görev alan da yok cevabını alıyor. Okuduğun sayfanın adına bak, başlatan fonksiyondakiyle aynı olmalı.'], i: [['@0:okuduğun', 'isaret', '$yer']]},
    's3-kucuk': {c: ['Üç zombiyle ödül hazır çıktı. İşaret ters duruyor, sayı istenene eşit ya da ondan büyük olmalı.'], i: [['@0', 'isaret', '$yer']]},
    's3-odulters': {c: ['Ödülünü almamış olana alındı dedin. Alındı işareti bir, sıfır değil.'], i: [['@0', 'isaret', '$yer']]},
    's3-esit': {c: ['Çok yakın! Tam beş zombide hâlâ yolda diyor. Büyüktürün yanına bir eşittir ekle.'], i: [['@0', 'isaret', '$yer']]},
    's3-sayi': {c: ['Güzel gidiyor. Beş zombiyi bitiren hâlâ yolda. Sayı doldu mu diye de sor, cevabı hazır olsun.'], i: [['@0:sayı', 'isaret', '$yer']]},
    's3-sira': {c: ['Bütün sorular var, yalnız sıraları karışmış. Ödülünü alanın sayısı da dolu, o yüzden ödül sorusu sayıdan önce gelsin.'], i: [['@0:ödül', 'isaret', '$yer']]},
    's3-odul': {c: ['Bir hal eksik. Ödülünü alana hâlâ hazır diyorsun. Bu satırdan önce, ödül alındı mı diye sor.'], i: [['@0:bu', 'isaret', '$yer']]},
    's3-dun': {c: ['Hiç almamış olanı yakaladın! Ama dün alan da bugün almamış sayılır. Sayfa var mı diye değil, içindeki gün bugün mü diye sor.'], i: [['@0:sayfa', 'isaret', '$yer'], ['@0:gün', 'fare', '3:bugun']]},
    's3-ipucu': {c: ['Üç soru, sonunda tek cevap. Gün bugün değilse yok, ödül bir ise alındı, sayı dolduysa hazır.'], i: [['@0:üç', 'fare', '14:return'], ['@0:üç', 'isaret', '14:' + YOK]]},
    's3-ipucu2': {c: ['Günü okurken yazı okuyan emri, ödülü ve sayıyı okurken sayı okuyan emri kullan. En altta yolda kalsın.'], i: [['@0:günü', 'fare', '21:gunluk_gun'], ['@0:ödülü', 'fare', '23:gunluk_odul'], ['@0:en', 'fare', '14:']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O, c: [
      ['Bu cevabın önüne soruyu koyuyorum. Defterdeki gün bugün değilse, yok.', null, 0.2], ['Sonra ödül, sonra sayı.', null, 0.2], ['Hiçbiri tutmadıysa yolda.', null, 0.2], ['Yazıyorum, görev başladı. Bir daha yazıyorum, yolda. Sıfır bölü beş.', null, 0.2],
    ], i: [['@0:soruyu', 'arasina', 14, 'return', D1.replace(YOK, '')], ['@1:ödül', 'ekle', 14, '    ' + D2], ['@1:sayı', 'ekle', 15, '    ' + D3], ['@2:hiçbiri', 'ekle', 16, '\n    ' + D4], ['@3', 'duzen', 'oyun'], ['@3:yazıyorum', 'sohbetyaz', '!gorev'], ['@3:başladı', 'fare', 'sohbet'], ['@3:bir', 'sohbetyaz', '!gorev'], ['@3:sıfır', 'fare', 'sohbet']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [['s1-bes', 0], ['s1-odul', 2], ['s1-dogru', 1]],
    2: [
      ['s2-ayni', B2], ['s2-gunsayi', K2('defter.setNumber("gunluk_gun", bugun());', SAYI, ODUL, MESAJ)], ['s2-tirnak', K2('defter.setString("gunluk_gun", "bugun()");', SAYI, ODUL, MESAJ)], ['s2-parantez', K2('defter.setString("gunluk_gun", bugun);', SAYI, ODUL, MESAJ)], ['s2-adtirnak', K2(GUN, 'defter.setNumber(gunluk_sayi, 0);', ODUL, MESAJ)], ['s2-p', K2(GUN, 'p.setNumber("gunluk_sayi", 0);', ODUL, MESAJ)],
      ['s2-tablosuz', K2(GUN, SAYI, ODUL, 'p.send("§6Yeni görev: §f" + adet + " " + ad + " öldür");')], ['s2-gun', K2(SAYI, ODUL, MESAJ)], ['s2-ad', K2('defter.setString("gunlukgun", bugun());', SAYI, ODUL, MESAJ)], ['s2-elle', K2('defter.setString("gunluk_gun", "2020-1-5");', SAYI, ODUL, MESAJ)], ['s2-sifir', K2(GUN, 'defter.setNumber("gunluk_sayi", GOREV.adet);', ODUL, MESAJ)],
      ['s2-sayi', K2(GUN)], ['s2-odul', K2(GUN, SAYI)], ['s2-mesaj', K2(GUN, SAYI, ODUL)], ['s2-icinde', K2(GUN, SAYI, ODUL, 'p.send("§6Yeni görev: GOREV.adet GOREV.ad öldür");')], ['s2-sabit', K2(GUN, SAYI, ODUL, 'p.send("§6Yeni görev: §f5 Zombi öldür");')], ['s2-bosluk', K2(GUN, SAYI, ODUL, 'p.send("§6Yeni görev: §f" + GOREV.adet + GOREV.ad + "öldür");')],
      ['s2-bicim', K2(GUN, SAYI, ODUL, 'p.send("§6Yeni görev: §f" + GOREV.ad + " " + GOREV.adet);')], ['s2-kapi', C2.filter((x) => !x.includes('!gorev'))], ['harf', K2(GUN, SAYI, 'defter.setnumber("gunluk_odul", 0);', MESAJ)], ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', C2],
    ],
    3: [
      ['s3-ayni', B3], ['s3-parantez', K3(D1.replace('bugun()', 'bugun'), D2, D3, '', D4)], ['s3-esittir', K3(D1, D2.replace('===', '='), D3, '', D4)], ['s3-tirnak', K3(D1, D2, D3, '', 'return yolda;')], ['s3-tablosuz', K3(D1, D2, D3.replace('GOREV.', ''), '', D4)], ['s3-harf', K3(D1, D2, D3.replace('hazir', 'hazır'), '', D4)], ['s3-cevapsiz', K3(D1, D2, D3)],
      ['s3-ters', K3(D1.replace('!==', '==='), D2, D3, '', D4)], ['s3-gun', K3(D2, D3, '', D4)], ['s3-yolda', K3(D1, D2, D3, '', YOK)], ['s3-hepyok', K3(D1.replace('gunluk_gun', 'gunluk'), D2, D3, '', D4)], ['s3-kucuk', K3(D1, D2, D3.replace('>=', '<='), '', D4)], ['s3-odulters', K3(D1, D2.replace('1)', '0)'), D3, '', D4)],
      ['s3-esit', K3(D1, D2, D3.replace('>=', '>'), '', D4)], ['s3-sayi', K3(D1, D2, '', D4)], ['s3-sira', K3(D1, D3, D2, '', D4)], ['s3-odul', K3(D1, D3, '', D4)], ['s3-dun', K3('if (!defter.has("gunluk_gun")) return "yok";', D2, D3, '', D4)], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
