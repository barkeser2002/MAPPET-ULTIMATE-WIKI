// 19. ders: ayarlar tepede, tek nesnede. Biçim: ../OKU.md
import {GIRIS, K, KOY3, OZET, ders} from './sahne/arac.mjs';
// ---- Dersin kodu: şifa scripti ----
const TABLO = (...l) => ['var AYAR = {', ...l.map((x) => '    ' + x), '};', ''], T1 = ['ucret: 5,', 'sifa: 10'], T2 = ['ucret: 5,', 'sifa: 10,', 'ustSinir: 15'];
/** k: if satırındaki ücret, m: mesajdaki, o: ödenen, s: verilen can, t: tablo satırları, ust: en baştaki kontrol */
const SIFA = ({k = 'AYAR.ucret', m = '" + AYAR.ucret + "', o = 'AYAR.ucret', s = 'AYAR.sifa', t = T1, ust = [], ara = [], tablo = true} = {}) => [...(tablo ? TABLO(...t) : []), ...K(...ust, `if (p.getXpLevel() < ${k})`, '{', `    p.send("§cBunun için ${m} seviye gerekir.");`, '    return;', '}', '', `p.setXp(p.getXpLevel() - ${o}, 0);`, ...ara, `p.setHp(p.getHp() + ${s});`, 'p.send("§aİyileştin.");')];
const ELLE = {k: '5', m: '5', o: '5', s: '10'}, BAS1 = SIFA(ELLE), COZ1 = SIFA(), ESKI = SIFA({...ELLE, tablo: false});
const NOT = '// canı ustSinir ya da üstündeyse burada bitir', IYI = 'p.send("§7Zaten iyisin.");', EGER = (k = 'p.getHp() >= AYAR.ustSinir', ...ic) => [`if (${k})`, '{', ...(ic.length ? ic : [IYI, 'return;']).map((x) => '    ' + x), '}'];
const S2 = (ust, t = T2, ek = {}) => SIFA({t, ust: ust.length ? [...ust, ''] : [], ...ek}), BAS2 = S2([NOT], T1), COZ2 = S2(EGER());
// ---- Anlatım kodu: zıplama ----
const ZIP = [...TABLO('guc: 1'), ...K('p.setMotion(0, 1, 0);', 'p.send("§eGücün 1, hop!");')], ZIP2 = [...TABLO('guc: 1'), ...K('p.setMotion(0, AYAR.guc, 0);', 'p.send("§eGücün " + AYAR.guc + ", hop!");')], AZ = EGER('p.getXpLevel() < AYAR.enAz', 'p.send("§cBiraz daha büyümelisin.");', 'return;').map((x) => '    ' + x).join('\n') + '\n';
const VIRGUL = [...TABLO('ucret: 5,', 'sifa: 10', 'bekleme: 60'), ...K('p.send("§eÜcret: " + AYAR.ucret);')];
const O = {kontrol: ['can', 'seviye']}, O1 = {...O, can: 6, seviye: 7}, O2 = {...O, can: 12, seviye: 7};
const GARSON = [['kontrol', 760], ['mesaj', 1130], ['ödeme', 1500]];

export default ders({
  slug: 'ayar-tablosu', no: 19, seviye: 'orta', baslik: 'Ayarları koddan ayır',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 1, kod: COZ1, ortam: {...O, can: 4, seviye: 4}, duzen: 'esit', on: 0.9, art: 0.8, c: [
      'Bu dersin sonunda, scriptinin bütün kuralları tepedeki küçük bir tabloda duracak.',
      ['Şifanın ücreti beş seviye. Tabloda üç yapıyorum, başka hiçbir yere dokunmuyorum.', null, 0.2],
      ['Çalıştırıyorum, iyileştim. Bir daha basıyorum, uyarı bile artık üç diyor!', null, 0.2],
    ], i: [
      ['@0:tepedeki', 'fare', '1:AYAR'], ['@0:tepedeki', 'odak', [1, 2, 3, 4]], ['@1', 'fare', '2:ucret'], ['@1:üç', 'degistir', 2, '5', '3'], ['@1:başka', 'odak', null],
      ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:iyileştim', 'fare', 'hotbar'], ['@2:basıyorum', 'tikla', 'calistir'], ['@2:uyarı', 'fare', 'sohbet'], ['@2:üç', 'kutla', 'sohbet'],
    ]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 2, kod: COZ2, ortam: {...O, can: 18, seviye: 7}, duzen: 'esit', art: 0.7, c: [
      ['Yeni kural eklemek de kolay. Canı zaten yüksek olan, boşuna seviye harcamıyor.', null, 0.2],
    ], i: [['@0:yeni', 'fare', '4:ustSinir'], ['@0:canı', 'tikla', 'calistir'], ['@0:boşuna', 'fare', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: BAS1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Orta seviyeye hoş geldin! Artık script yazabiliyorsun, sıra onları düzenli yazmakta.',
      'Bugün üç şey var. Kuralları bir tabloda toplamak, kodda o tablodan okumak ve tabloya yeni kural eklemek.',
    ], perde: {gorsel: GIRIS(19, 'Orta', 'Ayarları koddan ayır', [['Kuralları tabloda toplamak', '@1:kuralları'], ['Kodda tablodan okumak', '@1:kodda'], ['Yeni kural eklemek', '@1:tabloya']])}},
    {ad: 'sorun', kisim: 'anlat', bolum: 'Hangi beş?', gosteri: true, adim: 1, kod: ESKI, ortam: {...O, can: 6, seviye: 4}, duzen: 'esit', on: 0.5, art: 0.7, c: [
      'Bu script beş seviye alıp can veriyor. Bir arkadaşın, beş çok pahalı, üç olsun dedi.',
      ['Ödeme satırındaki beşi üç yapıyorum. Dört seviyem var, yetmesi lazım.', null, 0.2],
      ['Olmadı, hâlâ beş istiyor! Çünkü aynı beş, iki satırda daha yazılı.', null, 0.2],
    ], i: [
      ['@0:beş', 'fare', '11:5'], ['@0:can', 'fare', '12:10'], ['@1:beşi', 'degistir', 11, '5', '3'], ['@1:dört', 'fare', 'hotbar'], ['@1:yetmesi', 'tikla', 'calistir'], ['@2:hâlâ', 'fare', 'sohbet'],
      ['@2:iki', 'odak', [5, 7]], ['@2:iki', 'etiket', '5:5', 'burada', 'pembe', '@son'], ['@2:iki', 'fare', '5:5'], ['@2:daha', 'fare', '7:5 seviye'], ['@2:daha', 'etiket', '7:5 seviye', 'burada da', 'pembe', '@son'],
    ]},
    {ad: 'duvar', gosteri: true, adim: 1, kod: BAS1, ortam: O1, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Bir lokanta düşün. Fiyatı garsonlara tek tek ezberletmezsin, duvara bir liste asarsın.',
      'Fiyat değişince yalnız listeyi düzeltirsin. Herkes ona baktığı için, hepsi yeni fiyatı söyler.',
      'Ayar tablosu da kodun duvarındaki o listedir. Beşi bir yere yazarız, gereken her satır oradan okur.',
    ], perde: {gorsel: [
      {t: 'buyuk', x: 100, w: 500, y: 70, yazi: 'Duvardaki liste', punto: 58, an: 4, son: '@2-6', r: 'turuncu'}, {t: 'buyuk', x: 760, w: 1020, y: 70, yazi: 'Garsonlar', punto: 58, an: '@0:garsonlara', son: '@2-6'},
      {t: 'buyuk', x: 100, w: 500, y: 70, yazi: 'Ayar tablosu', punto: 58, an: '@2', r: 'turuncu'}, {t: 'buyuk', x: 760, w: 1020, y: 70, yazi: 'Koddaki satırlar', punto: 58, an: '@2:gereken'},
      {t: 'kutu', x: 130, y: 190, boy: 440, ad: 'ucret', gir: 4, deger: [['@0:liste', '5'], ['@1:değişince', '3']]},
      ...GARSON.map(([ad, x], i) => ({t: 'kutu', x, y: 260, boy: 290, ad, r: ['mavi', 'yesil', 'pembe'][i], gir: `@0:garsonlara+${i * 6}`, goster: `@0:garsonlara+${i * 6}`, deger: [[`@0:asarsın+${i * 5}`, '5'], [`@1:hepsi+${i * 9}`, '3']]})),
      {t: 'buyuk', y: 850, yazi: 'Bir yerde değişir, her yerde değişir', punto: 92, an: '@1:hepsi', r: 'sari'},
    ]}},
    {ad: 'yazim', bolum: 'Tablonun yazılışı', gosteri: true, adim: 1, kod: BAS1, ortam: O1, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Yazılışını biliyorsun, şans kutusundaki paketin aynısı. Süslü parantez açılır, her satırda bir ad ve değeri durur.',
      'Satırları virgül ayırır. En alttaki satırdan sonra virgül koymayız.',
      'Okumak için tablonun adı, nokta, satırın adı. Bu yazının yerine beş gelir.',
      'Tablonun adını büyük harfle yazdık. Kural değil, alışkanlık. Gören herkes, bu bir ayar der.',
    ], perde: {gorsel: [
      {t: 'kod', x: 130, y: 170, w: 760, punto: 64, an: 4, r: 'turuncu', satirlar: TABLO(...T1).slice(0, 4)},
      {t: 'parcali', x: 980, y: 260, w: 810, punto: 96, gir: '@0:şans', goster: '@0:şans', parcalar: [['ucret', 'adı', '@0:ad', 'mavi'], [': '], ['5', 'değeri', '@0:değeri', 'mor'], [',', 'altında satır var', '@1:virgül', 'sari', 'ust']]},
      {t: 'parcali', x: 130, y: 680, w: 1000, punto: 84, gir: '@2', goster: '@2', parcalar: [['AYAR', 'hangi tablo?', '@2:tablonun', 'turuncu'], ['.'], ['ucret', 'hangi satır?', '@2:satırın', 'mavi']]},
      {t: 'kutu', x: 1360, y: 610, boy: 290, ad: 'cevap', r: 'yesil', gir: '@2:yerine', goster: '@2:yerine', deger: [['@2:beş', '5']]},
      {t: 'etiket', x: 412, y: 196, yazi: 'Büyük harf: bu bir ayar', an: '@3:büyük', r: 'turuncu', uzak: 46},
    ]}},
    {ad: 'canli', bolum: 'Tablodan oku', gosteri: true, adim: 1, kod: ZIP, ortam: {can: 20, seviye: 7}, duzen: 'esit', on: 0.5, art: 0.8, c: [
      ['Canlı deneyelim. Zıplama gücü tabloda bir, ama kod kendi birini kullanıyor. Yerine tablodan okuyorum.', null, 0.2],
      ['Mesajdaki bir, tırnağın içinde. Tırnağı kapatıyorum, artıyla tablodan alıyorum, tırnağı yeniden açıyorum.', null, 0.3],
      ['Artık oyun benim elimde. Tabloda ikiye çıkarıyorum, çalıştırıyorum. Hop!', null, 0.3],
    ], i: [
      ['@0:tabloda', 'fare', '2:guc'], ['@0:kendi', 'fare', '9:1'], ['@0:yerine', 'degistir', 9, '1', 'AYAR.guc'], ['@1:tırnağın', 'fare', '10:1'], ['@1:kapatıyorum', 'degistir', 10, '1', '" + AYAR.guc + "'],
      ['@2:tabloda', 'degistir', 2, '1', '2'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:hop', 'kutla', 'oyun'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Şifa scriptinin tablosu hazır, ama kod ona hiç bakmıyor.',
      'Aşağıdaki üç beşin ve onun yerine tablodan oku. Script yine eskisi gibi çalışsın.',
    ], i: [['@0:tablosu', 'fare', '1:AYAR'], ['@0:tablosu', 'odak', [1, 2, 3, 4]], ['@1', 'odak', null], ['@1:üç', 'isaret', '10:5'], ['@1:üç', 'fare', '10:5'], ['@1:beşin', 'isaret', '12:5'], ['@1:beşin', 'isaret', '16:5'], ['@1:onun', 'fare', '17:10'], ['@1:onun', 'isaret', '17:10']]},
    {ad: 'israf', bolum: 'Yeni kural gelince', gosteri: true, adim: 2, kod: BAS2, ortam: {...O, can: 18, seviye: 7}, duzen: 'esit', on: 0.6, art: 0.6, c: [
      ['Canım on sekiz, neredeyse dolu. Yine de şifa alıyorum. Bir kalp için beş seviye gitti, yazık!', null, 0.2],
      'Yeni bir kural lazım. Bunun hep iki adımı var. Tabloya bir satır, koda da o satırın adı.',
    ], i: [
      ['@0:canım', 'fare', 'hotbar'], ['@0:alıyorum', 'tikla', 'calistir'], ['@0:beş', 'fare', 'hotbar'], ['@1:tabloya', 'fare', '3:sifa'], ['@1:tabloya', 'etiket', '3:sifa: 10', '1. tabloya satır', 'turuncu', '@son'], ['@1:koda', 'fare', '10:// canı'], ['@1:koda', 'etiket', '10:// canı', '2. kodda adı', 'mavi', '@son'],
    ]},
    {ad: 'virgul', gosteri: true, adim: 2, kod: ZIP2, ortam: {can: 20, seviye: 2}, duzen: 'esit', on: 0.4, art: 0.8, c: [
      ['Zıplama örneğine ekleyeyim. Seviyesi üçten az olan zıplamasın.', null, 0.2],
      ['Çalıştırıyorum, kırmızı! Üst satırın sonunda virgül yok, Mappet iki satırı ayıramadı.', null, 0.2],
      ['Virgülü koyuyorum. Sonra kodda soruyorum, seviyesi yetmeyene mesaj yazıp bitiriyorum.', null, 0.2],
      ['İki seviyem var. Çalıştırıyorum, kural tuttu.', null, 0.2],
    ], i: [
      ['@0:seviyesi', 'ekle', 2, '    enAz: 3'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:üst', 'fare', '2:1'], ['@1:üst', 'isaret', '2:guc: 1', '@2'], ['@2:virgülü', 'yaz', 2, ','], ['@2:kodda', 'ekle', 9, AZ],
      ['@3:iki', 'fare', 'hotbar'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:kural', 'fare', 'sohbet'],
    ]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 2, kod: VIRGUL, ortam: O2, duzen: 'kod', c: ['Küçük bir deneme. Bu tabloda bir virgül unutulmuş. Hangi satırın sonunda? O satıra dokun.'],
      dokun: {dogru: ['3:sifa: 10'], yakin: ['4:bekleme: 60'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-son', baska: 'dokun-uzak'}}},
    {ad: 'sinir', gosteri: true, adim: 2, kod: BAS2, ortam: O2, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Şifanın yeni kuralında sınır on beş. Canı on dört olan iyileşir.',
      'Tam on beş olan da, üstündekiler de geri döner. Seviyesi cebinde kalır.',
      'On beşin kendisi de sayıldığı için, büyüktürün yanına bir eşittir konur.',
    ], perde: {gorsel: [
      ...[[14, '@0:iyileşir', '§aİyileştin.', 'iyileşir', 'yesil'], [15, '@1:beş', '§7Zaten iyisin.', 'geri döner', 'pembe'], [18, '@1:geri', '§7Zaten iyisin.', 'geri döner', 'pembe']].flatMap(([can, an, soz, sonuc, r], i) => [
        {t: 'buyuk', x: 90 + i * 590, w: 560, y: 24, yazi: `Canı ${can}`, punto: 60, an: 4 + i * 5}, {t: 'oyun', x: 90 + i * 590, y: 110, w: 560, h: 560, olcek: 0.94, ad: 'Oyun', bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3, can, goster: 4 + i * 5, sohbet: [[an, soz]]}, {t: 'buyuk', x: 90 + i * 590, w: 560, y: 684, yazi: sonuc, punto: 66, r, an},
      ]),
      {t: 'parcali', x: 460, y: 890, w: 1000, punto: 78, gir: '@2', goster: '@2', parcalar: [['can '], ['>=', 'büyük ya da eşit', '@2:büyüktürün', 'yesil', 'ust'], [' 15']]},
    ]}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      ['Sıra sende. Tabloya üst sınır satırını ekle, değeri on beş olsun.', null],
      'Sonra notun yerine kontrolü yaz. Canı sınırda ya da üstünde olana, zaten iyisin de ve bitir.',
    ].map((x) => (Array.isArray(x) ? x[0] : x)), i: [['@0:tabloya', 'fare', '3:sifa: 10'], ['@0:tabloya', 'isaret', '3:sifa: 10'], ['@1:notun', 'fare', '10:// canı'], ['@1:notun', 'isaret', '10:' + NOT]]},
    {ad: 'soru', bolum: 'Kısa soru', soru: 3, duzen: 'soru', on: 0.5, c: ['Kısa bir soru. Hangisi ayar tablosuna girmeli? Şöyle düşün, hangisini ileride değiştirmek isteyebilirsin?']},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 2, kod: COZ2, ortam: O2, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Sonradan değişebilecek her sayı, süre ve mesaj tepedeki tabloya gider.',
      'Kod onu tablonun adı, nokta ve satırın adıyla okur.',
      'Yeni satır eklerken, üsttekinin virgülünü unutma.',
      'Aynı sayı iki yerde yazılıysa, bir gün mutlaka biri unutulur.',
    ], perde: {gorsel: OZET([['Değişecek her şey tepeye.', '@0:sonradan'], ['Okumak: AYAR.ucret', '@1'], ['Satırların arasına virgül.', '@2'], ['Bir sayı, tek yerde yazılır.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık scriptini başkasına verebilirsin, o yalnız tepeyi okur. Eline sağlık! Sıradaki derste tabloya bir ad verip karşılığını soracağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', baska: false, tani: {degismedi: 's1-ayni'},
      durum: [
        {yok: 'main[\\s\\S]*AYAR', ad: 's1-ayni'}, {hata: true, kod: '"\\s*AYAR|AYAR\\s*\\.\\s*[\\p{L}]+\\s*"', ad: 's1-arti', yer: '~p.send("§cBunun', yazi: 'Yazı + kutu + yazı: "..." + AYAR.ucret + "..."'}, {hata: true, kod: '[^.\\p{L}](ucret|sifa)\\b(?!\\s*:)', ad: 's1-adsiz', yazi: 'Başına tablonun adını yaz: AYAR.ucret'},
        {hata: null, kod: 'Hp\\(\\)\\s*\\+\\s*AYAR\\s*\\.\\s*ucret|Level\\(\\)\\s*[-<]\\s*AYAR\\s*\\.\\s*sifa', ad: 's1-karisik'}, {hata: null, neden: 'NaN|undefined', ad: 's1-bos', yazi: 'Tabloda böyle bir satır yok. Adı harfi harfine yaz.'},
        {kod: 'için[^"\\n]*AYAR', ad: 's1-tirnak', yer: '~AYAR.ucret seviye', yazi: 'Tırnağı kapat, artıyla ekle, yeniden aç.'}, {kod: 'için\\s*"\\s*\\+\\s*AYAR\\s*\\.\\s*ucret\\s*\\+\\s*"\\S|için"\\s*\\+', ad: 's1-bosluk', yer: '~+ AYAR.ucret +'},
        {kod: 'Hp\\(\\)\\s*\\+\\s*10', ad: 's1-on', yer: '~+ 10'}, {kod: 'Level\\(\\)\\s*<\\s*5', ad: 's1-kapi', yer: '~< 5'}, {kod: 'Level\\(\\)\\s*-\\s*5', ad: 's1-odeme', yer: '~- 5'}, {kod: 'için 5', ad: 's1-mesaj', yer: '~5 seviye'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', baska: false, tani: {degismedi: 's2-ayni', eksik: 's2-mesaj'},
      durum: [
        {hata: true, kod: 'sifa\\s*:\\s*10\\s*(//[^\\n]*)?\\n+\\s*ust', ad: 's2-virgul', yer: '~sifa: 10', yazi: 'sifa: 10 satırının sonuna virgül koy.'}, {hata: true, kod: 'sifa\\s*:\\s*10\\s*;|ustSinir\\s*:\\s*15\\s*;', ad: 's2-noktali', yazi: 'Tablonun içinde noktalı virgül olmaz, virgül olur.'}, {hata: true, kod: '\\n\\s*ustSinir\\s*=', ad: 's2-esittir', yer: '~ustSinir =', yazi: 'Tabloda eşittir değil, iki nokta: ustSinir: 15'},
        {hata: true, kod: '[^.\\p{L}]ustSinir\\b(?!\\s*:)', ad: 's2-adsiz', yazi: 'Başına tablonun adını yaz: AYAR.ustSinir'}, {hata: null, kod: 'ustS(ı|in[ı])|üstS', ad: 's2-harf', yazi: 'Adı Türkçe harfsiz: ustSinir'},
        {kod: 'Hp\\(\\)\\s*>=?\\s*15', ad: 's2-ciplak', yer: '~getHp() >'}, {kod: 'AYAR\\s*\\.\\s*ustSinir', yok: 'ustSinir\\s*:', ad: 's2-satiryok', yer: '~AYAR.ustSinir'}, {kod: 'ustSinir\\s*:', yok: 'AYAR\\s*\\.\\s*ustSinir', ad: 's2-kontrol'},
        {kod: 'ustSinir\\s*:(?!\\s*15\\b)', ad: 's2-deger', yer: '~ustSinir:'}, {kod: 'setXp[\\s\\S]*AYAR\\s*\\.\\s*ustSinir', ad: 's2-gec', yer: '~AYAR.ustSinir'}, {kod: 'Hp\\(\\)\\s*<=?\\s*AYAR|ustSinir\\s*>=?\\s*p', ad: 's2-ters', yer: '~AYAR.ustSinir'}, {kod: 'Hp\\(\\)\\s*>\\s*AYAR|ustSinir\\s*<\\s*p', ad: 's2-esit', yer: '~AYAR.ustSinir'},
        {kod: 'AYAR\\s*\\.\\s*ustSinir\\s*\\)\\s*(p\\.|\\{(?:(?!return)[^}])*\\})', ad: 's2-durmuyor', yer: '~AYAR.ustSinir'}, {kod: 'AYAR\\s*\\.\\s*ustSinir\\s*\\)\\s*(\\{\\s*)?return', ad: 's2-sessiz', yer: '~AYAR.ustSinir'},
      ],
    },
    3: {soru: ['s3-kisi', 's3-dogru', 's3-can'], ipucu: ['s3-ipucu']},
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Altına yeni bir satır gelmiş, araya virgül lazım.'], i: [['@0:altına', 'fare', '4:bekleme']]},
    'dokun-son': {c: ['Orası son satır, ondan sonra virgül gerekmez. Bir üstüne bak.'], i: [['@0:bir', 'fare', '3:sifa']]},
    'dokun-uzak': {c: ['Orası değil. Tablonun içindeki üç satırın sonlarına bak.'], i: [['@0:tablonun', 'fare', '3:sifa']]},
    's1-dogru': {c: ['Aynı script, ama artık kuralları tek yerden okuyor! Dengeyi değiştirmek için tepeye bakman yeter.'], i: [['@0', 'kutla', 'hotbar'], ['@0:tepeye', 'fare', '2:ucret']]},
    's1-ayni': {c: ['Script çalışıyor ama tabloya hiç bakmıyor. İlk beşin yerine tablodaki ücreti yaz.'], i: [['@0:ilk', 'fare', '10:5'], ['@0:ilk', 'isaret', '10:5']]},
    's1-arti': {c: ['Yazı ile tablo yan yana kalmış. Aralarına artı koy, iki yanına da.'], i: [['@0', 'isaret', '$yer']]},
    's1-adsiz': {c: ['Bu ad tek başına bilinmiyor, o tablonun içinde. Başına tablonun adını ve noktayı koy.'], i: [['@0:tablonun', 'fare', '1:AYAR']]},
    's1-karisik': {c: ['İki ayar yer değiştirmiş. Ödenen seviye ücret, verilen can şifa.'], i: [['@0:ücret', 'fare', '2:ucret'], ['@0:şifa', 'fare', '3:sifa']]},
    's1-bos': {c: ['Tablodan boş cevap geldi, orada bu adda bir satır yok. Adı tepedekiyle harfi harfine aynı yaz.'], i: [['@0:tepedekiyle', 'fare', '2:ucret']]},
    's1-tirnak': {c: ['Mesajda ayarın adı tırnağın içinde kalmış, oyuncu adını okur, sayıyı değil. Tırnağı kapat, artıyla ekle, yeniden aç.'], i: [['@0', 'isaret', '$yer']]},
    's1-bosluk': {c: ['Neredeyse tamam, sayı yanındaki kelimeye yapışmış. Tırnağın içinde bir boşluk bırak.'], i: [['@0', 'isaret', '$yer']]},
    's1-on': {c: ['Verilen can hâlâ elle yazılmış bir on. Onu da tablodan oku.'], i: [['@0', 'isaret', '$yer'], ['@0:tablodan', 'fare', '3:sifa']]},
    's1-kapi': {c: ['Seviyeye bakan satırda hâlâ elle yazılmış bir beş var. Yerine tablodaki ücreti koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-odeme': {c: ['Bir beş daha kaldı, seviyeyi düşüren satırda. Orası da tablodan okusun.'], i: [['@0', 'isaret', '$yer']]},
    's1-mesaj': {c: ['Son bir beş kaldı, uyarının içinde. Ücret değişirse mesaj yalan söyler, onu da tablodan al.'], i: [['@0', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Tablonun adını yaz, nokta koy, satırın adını yaz. Kodda beş yazan her yere bu gelecek.'], i: [['@0:tablonun', 'fare', '1:AYAR'], ['@0:satırın', 'fare', '2:ucret'], ['@0:kodda', 'fare', '10:']]},
    's1-ipucu2': {c: ['Mesajdaki beş tırnağın içinde. Önünde tırnağı kapat, artıyla ekle, ardından yeniden aç.'], i: [['@0:mesajdaki', 'fare', '12:Bunun'], ['@0:mesajdaki', 'isaret', '12:p.send']]},
    's1-goster': {gosteri: true, kod: BAS1, ortam: O1, c: [
      ['İlk beşin yerine tablodaki ücreti yazıyorum.', null, 0.2], ['Mesajda tırnağı kapatıp artıyla ekliyorum.', null, 0.2], ['Ödeme de ücretten, can da şifadan okusun.', null, 0.2], ['Çalıştırıyorum. İyileştim, her şey eskisi gibi.', null, 0.2],
    ], i: [['@0:ilk', 'degistir', 10, '5', 'AYAR.ucret'], ['@1:mesajda', 'degistir', 12, '5', '" + AYAR.ucret + "'], ['@2:ödeme', 'degistir', 16, '5', 'AYAR.ucret'], ['@2:can', 'degistir', 17, '10', 'AYAR.sifa'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:iyileştim', 'fare', 'hotbar']]},
    's2-dogru': {c: ['Yeni kural, tek satır! Tabloyu okuyan biri artık bütün kuralları beş saniyede görür.'], i: [['@0', 'kutla', 'editor'], ['@0:tabloyu', 'fare', '4:ustSinir']]},
    's2-ayni': {c: ['Kural daha yazılmadı. Tablodan başla, son satırın altına üst sınırı ekle.'], i: [['@0:tablodan', 'fare', '3:sifa'], ['@0:tablodan', 'isaret', '3:sifa: 10']]},
    's2-virgul': {c: ['Yeni satır doğru, ama üstündeki satırın sonunda virgül yok. Oraya bir virgül koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-noktali': {c: ['Tablonun içinde noktalı virgül kalmış. Satırları burada yalnız virgül ayırır.'], i: [['@0:tablonun', 'fare', '3:sifa']]},
    's2-esittir': {c: ['Tablonun içinde eşittir olmaz. Adla değerin arasına iki nokta koy.'], i: [['@0', 'isaret', '$yer'], ['@0:adla', 'fare', '2::']]},
    's2-adsiz': {c: ['Üst sınır tablonun içinde duruyor, tek başına bulunamaz. Başına tablonun adını ve noktayı koy.'], i: [['@0:tablonun', 'fare', '1:AYAR']]},
    's2-harf': {c: ['Üst sınır Türkçe harflerle yazılmış. Görevdeki gibi harfi harfine yaz, iki yerde de.'], i: [['@0:görevdeki', 'fare', 'gorev']]},
    's2-ciplak': {c: ['Kural çalışıyor! Ama on beş yine kodun içine yazılmış. Orada tablodaki üst sınırı oku.'], i: [['@0', 'isaret', '$yer']]},
    's2-satiryok': {c: ['Kod üst sınırı soruyor, ama tabloda öyle bir satır yok. Onu tepeye ekle.'], i: [['@0:tabloda', 'fare', '3:sifa'], ['@0:tabloda', 'isaret', '3:sifa']]},
    's2-kontrol': {c: ['Tablo tamam! Ama kod bu satıra hiç bakmıyor. Notun yerine can kontrolünü yaz.'], i: [['@0:tablo', 'fare', '4:'], ['@0:notun', 'fare', '11:'], ['@0:notun', 'isaret', '11:']]},
    's2-deger': {c: ['Kural kurulmuş, yalnız sınır farklı. Değeri on beş olmalı.'], i: [['@0', 'isaret', '$yer']]},
    's2-gec': {c: ['Kontrol geç kalmış, seviye çoktan alınmış. Onu ödeme satırının üstüne, en başa taşı.'], i: [['@0', 'isaret', '$yer'], ['@0:en', 'fare', '9:']]},
    's2-ters': {c: ['İşaret ters dönmüş. Canı az olan geri dönüyor, dolu olan seviye harcıyor.'], i: [['@0', 'isaret', '$yer']]},
    's2-esit': {c: ['Çok yakın! Canı tam on beş olan hâlâ seviye harcıyor. Büyüktürün yanına bir eşittir ekle.'], i: [['@0', 'isaret', '$yer']]},
    's2-durmuyor': {c: [['Mesaj geliyor ama script durmuyor, seviye yine gidiyor. Mesajın altına return koy.', 'Mesaj geliyor ama script durmuyor, seviye yine gidiyor. Mesajın altına riturn koy.']], i: [['@0', 'isaret', '$yer'], ['@0:seviye', 'fare', 'hotbar']]},
    's2-sessiz': {c: ['Duruyor, güzel. Ama oyuncu nedenini bilmiyor. Bitirmeden ona zaten iyisin yaz.'], i: [['@0', 'isaret', '$yer']]},
    's2-mesaj': {c: ['Az kaldı, kural çalışıyor. Yalnız mesaj görevdeki gibi değil, zaten iyisin yazmalı.'], i: [['@0:görevdeki', 'fare', 'gorev']]},
    's2-ipucu': {c: ['Tabloda son satırın sonuna virgül koy, altına yeni satırı yaz. Ad, iki nokta, on beş.'], i: [['@0:son', 'fare', '3:sifa: 10'], ['@0:son', 'isaret', '3:sifa: 10']]},
    's2-ipucu2': {c: ['Aşağıdaki seviye kontrolüne bak, aynı kalıp. Bu kez canı soruyorsun, büyük ya da eşit işaretiyle.'], i: [['@0:aşağıdaki', 'fare', '12:if'], ['@0:aşağıdaki', 'odak', [12, 13, 14, 15, 16]]]},
    's2-goster': {gosteri: true, kod: BAS2, ortam: {...O, can: 16, seviye: 7}, c: [
      ['Virgülü koyup üst sınırı ekliyorum.', null, 0.2], ['Notun yerine kontrol. Can sınırda ya da üstündeyse, mesaj yaz ve bitir.', null, 0.2], ['Canım on altı. Çalıştırıyorum, seviyem yerinde duruyor.', null, 0.2],
    ], i: [['@0:virgülü', 'yaz', 3, ','], ['@0:üst', 'ekle', 3, '    ustSinir: 15'], ['@1:notun', 'degistir', 11, NOT, EGER()[0]], ['@1:mesaj', 'ekle', 11, EGER().slice(1).map((x) => '    ' + x).join('\n')], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:seviyem', 'fare', 'hotbar']]},
    's3-dogru': {c: ['Doğru! Biri yarın otuz olsun derse, tek sayıyı değiştirirsin.']},
    's3-kisi': {c: ['Oyuncu her çalışmada değişir, onu oyundan alırız. Tabloya senin koyduğun kurallar girer.']},
    's3-can': {c: ['Can her an değişir, o bir kural değil. Sen karar verdiğin sayıyı ara.']},
    's3-ipucu': {c: ['İkisi oyundan gelen bilgi, biri senin koyduğun kural. Kural olan hangisi?']},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', BAS1], ['s1-arti', SIFA({m: '" AYAR.ucret "'})], ['s1-adsiz', SIFA({k: 'ucret'})], ['s1-karisik', SIFA({s: 'AYAR.ucret'})], ['s1-bos', SIFA({o: 'AYAR.ücret'})], ['s1-tirnak', SIFA({m: 'AYAR.ucret'})], ['s1-bosluk', COZ1.map((x) => x.replace('" seviye', '"seviye'))],
      ['s1-on', SIFA({s: '10'})], ['s1-kapi', SIFA({k: '5'})], ['s1-odeme', SIFA({o: '5'})], ['s1-mesaj', SIFA({m: '5'})], ['harf', SIFA({k: 'ayar.ucret'})], ['s1-dogru', COZ1],
    ],
    2: [
      ['s2-ayni', BAS2], ['s2-virgul', S2(EGER(), ['ucret: 5,', 'sifa: 10', 'ustSinir: 15'])], ['s2-noktali', S2(EGER(), ['ucret: 5,', 'sifa: 10;', 'ustSinir: 15'])], ['s2-esittir', S2(EGER(), ['ucret: 5,', 'sifa: 10,', 'ustSinir = 15'])], ['s2-adsiz', S2(EGER('p.getHp() >= ustSinir'))], ['s2-harf', S2(EGER('p.getHp() >= AYAR.ustSınır'), ['ucret: 5,', 'sifa: 10,', 'ustSınır: 15'])],
      ['s2-ciplak', S2(EGER('p.getHp() >= 15'))], ['s2-satiryok', S2(EGER(), T1)], ['s2-kontrol', S2([NOT])], ['s2-deger', S2(EGER(), ['ucret: 5,', 'sifa: 10,', 'ustSinir: 20'])], ['s2-gec', SIFA({t: T2, ara: EGER()})], ['s2-ters', S2(EGER('p.getHp() <= AYAR.ustSinir'))], ['s2-esit', S2(EGER('p.getHp() > AYAR.ustSinir'))],
      ['s2-durmuyor', S2(EGER(undefined, IYI))], ['s2-sessiz', S2(EGER(undefined, 'return;'))], ['s2-mesaj', S2(EGER(undefined, 'p.send("§7Canın yüksek.");', 'return;'))], ['s2-dogru', COZ2],
    ],
    3: [['s3-kisi', 0], ['s3-can', 2], ['s3-dogru', 1]],
  },
});
