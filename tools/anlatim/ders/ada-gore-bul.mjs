// 20. ders: tabloya elindeki adla sormak. Biçim: ../OKU.md
import {GIRIS, K, KOY3, OZET, ders} from './sahne/arac.mjs';
const ic = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...l) => [`function ${bas}`, '{', ...ic(l), '}'], T = (ad, ...l) => [`var ${ad} = {`, ...ic(l), '};', ''];
// ---- 1. adım: fiyat tablosu ----
const T1 = ['elma: 2,', 'ekmek: 3,', 'elmas: 20'], T1S = ['elma: 2,', 'ekmek: 3,', 'elmas: 20,', 'altin: 8'], IFLER = ['elma|2', 'ekmek|3', 'elmas|20'].map((x) => x.split('|')).map(([a, n]) => `if (ad === "${a}") return ${n};`);
const K1 = (govde, t = T1S) => [...T('FIYAT', ...t), ...F('fiyatiBul(ad)', ...govde), '', ...K('p.send("Elma: " + fiyatiBul("elma"));', 'p.send("Altın: " + fiyatiBul("altin"));')], BAS1 = K1(IFLER, T1), COZ1 = K1(['return FIYAT[ad];']);
// ---- 2. adım: market ----
const VER = ['p.giveItem(mappet.createItem(urun.id, 1));', 'p.send("§a" + urun.ad + " aldın, fiyatı " + urun.fiyat + ".");'], BUL = 'var urun = MARKET[ad];';
const K2 = (...govde) => [...T('MARKET', 'elma: { ad: "Elma", id: "minecraft:apple", fiyat: 2 },', 'ekmek: { ad: "Ekmek", id: "minecraft:bread", fiyat: 3 },', 'elmas: { ad: "Elmas", id: "minecraft:diamond", fiyat: 20 }'), ...F('urunAl(p, ad)', ...govde), '', ...K('urunAl(p, "elma");', 'urunAl(p, "uzay gemisi");')];
const BEKCI = (kosul = '!urun', ...l) => [`if (${kosul})`, '{', ...ic(l.length ? l : ['p.send("§cBöyle bir ürün yok: " + ad);', 'return;']), '}'], BAS2 = K2(BUL, '', ...VER), S2 = (b) => K2(BUL, '', ...b, '', ...VER), COZ2 = S2(BEKCI());
// ---- 3. adım: hepsini listele ----
const T3 = ['elma: { ad: "Elma", fiyat: 2 },', 'ekmek: { ad: "Ekmek", fiyat: 3 },', 'elmas: { ad: "Elmas", fiyat: 20 }'], K3 = (...l) => [...T('MARKET', ...T3), ...K('p.send("§6Market");', '', ...l)], S3 = (...l) => K3('for (var ad in MARKET)', '{', ...ic(l), '}');
const BAS3 = S3('p.send(ad);'), YAZ3 = 'p.send("§e" + urun.ad + ": §f" + urun.fiyat + " seviye");', COZ3 = S3(BUL, '', YAZ3);
// Kutunun adı tırnağın içinde mi (sans-kutusu.mjs ile aynı kalıp)
const TIRNAK = (ad) => `\\n[^"\\n]*(?:"[^"\\n]*"[^"\\n]*)*"[^"\\n]*(?:${ad})`;
// ---- Anlatım kodları: hayvan sesleri ----
const HT = T('SES', 'inek: "Möö!",', 'kedi: "Miyav!",', 'kurbaga: "Vırak!"'), HAYVAN = [...HT, ...F('sesi(hayvan)', 'return "?";'), '', ...K('p.send("İnek: " + sesi("inek"));', 'p.send("Kurbağa: " + sesi("kurbaga"));')], GEZ = [...HT, ...K('for (var hayvan in SES)', '{', '    p.send("§e" + hayvan);', '}')];
const SOR = [['elma', 'mavi'], ['ekmek', 'turuncu'], ['elmas', 'yesil']];

export default ders({
  slug: 'ada-gore-bul', no: 20, seviye: 'orta', baslik: 'Ada göre bul',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: COZ3, duzen: 'esit', on: 0.9, art: 0.8, c: [
      'Bu dersin sonunda, bütün marketi tek bir tablodan yazdıracaksın.',
      ['Şimdi tabloya bir satır ekliyorum, altın sekiz seviye.', null, 0.2],
      ['Çalıştırıyorum. Koda hiç dokunmadım, ama market büyüdü!', null, 0.2],
    ], i: [
      ['@0:bütün', 'tikla', 'calistir'], ['@0:tablodan', 'fare', 'sohbet'], ['@1:tabloya', 'yaz', 4, ','], ['@1:satır', 'ekle', 4, '    altin: { ad: "Altın", fiyat: 8 }'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:koda', 'fare', '14:for'], ['@2:market', 'fare', 'sohbet'], ['@2:büyüdü', 'kutla', 'sohbet'],
    ]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 2, kod: COZ2, duzen: 'esit', art: 0.8, c: [
      ['Biri marketten uzay gemisi isterse de script dağılmıyor, kibarca yok diyor.', null, 0.2],
    ], i: [['@0:uzay', 'fare', '26:uzay gemisi'], ['@0:script', 'tikla', 'calistir'], ['@0:kibarca', 'fare', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: BAS1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste ayarları bir tabloya koyduk. Hangi satırı istediğimizi kodu yazarken biliyorduk.',
      'Bugün adı biz değil, oyuncu söyleyecek. Tabloya o adla soracağız, olmayan adı yakalayacağız, sonra bütün tabloyu gezeceğiz.',
    ], perde: {gorsel: GIRIS(20, 'Orta', 'Ada göre bul', [['Tabloya elindeki adla sormak', '@1:tabloya'], ['Olmayan adı yakalamak', '@1:olmayan'], ['Bütün tabloyu gezmek', '@1:bütün']])}},
    {ad: 'zincir', kisim: 'anlat', bolum: 'Uzayan if zinciri', gosteri: true, adim: 1, kod: BAS1, duzen: 'esit', on: 0.5, art: 0.6, c: [
      'Bu fonksiyona eşyanın adını veriyorsun, fiyatını söylüyor. Her eşya için ayrı bir satır yazılmış.',
      ['Çalıştırıyorum. Elma iki, ama altının fiyatı boş. Onun satırı unutulmuş.', null, 0.2],
      'Kırk eşya olsa kırk satır gerekirdi. Oysa fiyatlar yukarıdaki tabloda zaten yazılı.',
    ], i: [
      ['@0:fonksiyona', 'fare', '7:fiyatiBul'], ['@0:her', 'oku', [9, 10, 11], 0.5], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:altının', 'fare', 'sohbet'], ['@2:kırk', 'fare', '10:if'], ['@2:oysa', 'odak', [1, 2, 3, 4, 5]], ['@2:oysa', 'fare', '3:ekmek'],
    ]},
    {ad: 'sozluk', gosteri: true, adim: 1, kod: BAS1, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Sözlükte bir kelimeyi baştan sona okuyarak aramazsın. Kelimeyi bulur, karşısına bakarsın.',
      'Tablo da öyle çalışır. Elindeki kutuda ekmek yazıyorsa, karşısındaki üç gelir.',
      'Kutuya elmas koyarsan yirmi gelir. Kod aynı kaldı, yalnız soru değişti.',
    ], perde: {gorsel: [
      {t: 'kod', x: 700, y: 120, w: 560, punto: 74, an: 4, r: 'turuncu', satirlar: ['elma:   2', 'ekmek:  3', 'elmas: 20']},
      {t: 'buyuk', x: 700, w: 560, y: 40, yazi: 'FIYAT', punto: 56, kod: true, an: 4, r: 'turuncu'},
      {t: 'kutu', x: 180, y: 170, boy: 340, ad: 'ad', gir: '@0:kelimeyi', goster: '@0:kelimeyi', deger: [['@1:ekmek', 'ekmek'], ['@2:elmas', 'elmas']]},
      {t: 'kutu', x: 1430, y: 170, boy: 340, ad: 'cevap', r: 'yesil', gir: '@0:karşısına', goster: '@0:karşısına', deger: [['@1:üç', '3'], ['@2:yirmi', '20']]},
      {t: 'parcali', x: 460, y: 720, w: 1000, punto: 100, gir: '@1:tablo', goster: '@1:tablo', parcalar: [['FIYAT[', 'tablo', '@1:öyle', 'turuncu'], ['ad', 'aranan', '@1:elindeki', 'sari', 'ust'], [']']]},
    ]}},
    {ad: 'nokta', bolum: 'Nokta mı, köşeli mi?', gosteri: true, adim: 1, kod: BAS1, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'İki okuma yolu var. Adı kodu yazarken biliyorsan, nokta yeter.',
      'Ad bir kutunun içindeyse, köşeli parantez kullanırsın. Tırnaksız yazarsın, çünkü kutunun içindekini istiyorsun.',
      'Nokta koyup kutunun adını yazsaydın, tablo adı ad olan bir satır arardı. Öyle bir satır yok.',
    ], perde: {gorsel: [
      {t: 'kod', x: 140, y: 180, w: 720, punto: 78, an: 4, r: 'mavi', satirlar: ['FIYAT.elma']}, {t: 'buyuk', x: 140, w: 720, y: 380, yazi: 'Adı sen yazıyorsun', punto: 56, an: '@0:adı', r: 'mavi'},
      {t: 'kod', x: 1060, y: 180, w: 720, punto: 78, an: '@1', r: 'yesil', satirlar: ['FIYAT[ad]']}, {t: 'buyuk', x: 1060, w: 720, y: 380, yazi: 'Ad bir kutuda', punto: 56, an: '@1:köşeli', r: 'yesil'},
      {t: 'duzelt', x: 260, y: 600, w: 1400, baslik: 'Kutunun içindekini soracaksan', yanlis: 'return FIYAT.ad;      // "ad" adlı satır yok', dogru: 'return FIYAT[ad];', an: '@2', duzelt: '@2:öyle', punto: 44},
    ]}},
    {ad: 'canli', gosteri: true, adim: 1, kod: HAYVAN, ortam: {can: 20}, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Hayvan sesleriyle deneyelim. Bilerek nokta koyuyorum, çalıştırıyorum. İkisi de boş geldi.', null, 0.2],
      ['Noktayı köşeli paranteze çeviriyorum. Kutunun içinde ne varsa onu arayacak.', null, 0.3],
      ['Yeniden çalıştırıyorum. İnek mö dedi, kurbağa vırak!', 'Yeniden çalıştırıyorum. İnek möö dedi, kurbağa vırak!', 0.2],
    ], i: [
      ['@0:nokta', 'degistir', 9, '"?"', 'SES.hayvan'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:boş', 'fare', 'sohbet'], ['@1:noktayı', 'degistir', 9, '.hayvan', '[hayvan]'], ['@1:kutunun', 'fare', '7:hayvan'], ['@2:yeniden', 'tikla', 'calistir'], ['@2:inek', 'fare', 'sohbet'], ['@2:vırak', 'kutla', 'sohbet'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Altını tabloya ekle, fiyatı sekiz.',
      'Sonra fonksiyondaki üç satırı sil, yerine cevabı tablodan veren tek satır yaz.',
    ], i: [['@0:altını', 'fare', '4:elmas'], ['@0:altını', 'isaret', '4:elmas: 20'], ['@1:üç', 'fare', '9:if'], ['@1:üç', 'odak', [9, 10, 11]]]},
    {ad: 'icice', bolum: 'Tablo içinde tablo', gosteri: true, adim: 2, kod: BAS2, duzen: 'tahta', on: 0.6, art: 0.7, c: [
      'Fiyat tek başına yetmez. Ürünün görünen adı ve eşya kimliği de lazım.',
      'O zaman satırın karşısına sayı değil, küçük bir tablo koyarız. Ekmek dedin mi, üç bilgisi birden gelir.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 130, y: 170, w: 560, baslik: 'MARKET', gir: 4, isler: [['elma', 4], ['ekmek', 8], ['elmas', 12]], okuma: [[2, '@1:ekmek']]},
      {t: 'buyuk', x: 820, w: 960, y: 90, yazi: 'ekmek', punto: 84, r: 'pembe', an: '@1:karşısına'},
      {t: 'kod', x: 820, y: 240, w: 960, punto: 62, an: '@1:küçük', r: 'pembe', satirlar: ['ad: "Ekmek"', 'id: "minecraft:bread"', 'fiyat: 3']},
      {t: 'buyuk', x: 820, w: 960, y: 200, yazi: 'Görünen adı?', punto: 88, an: '@0:görünen', son: '@1-6'}, {t: 'buyuk', x: 820, w: 960, y: 360, yazi: 'Eşya kimliği?', punto: 88, an: '@0:eşya', son: '@1-6'},
      {t: 'parcali', x: 260, y: 740, w: 1400, punto: 76, gir: '@1:üç', goster: '@1:üç', parcalar: [['urun'], ['.'], ['fiyat', 'içinden birini al', '@1:üç+10', 'yesil']]},
    ]}},
    {ad: 'gemi', bolum: 'Tabloda olmayan ad', gosteri: true, adim: 2, kod: BAS2, duzen: 'esit', on: 0.5, art: 0.7, c: [
      'Bu scriptte iki alışveriş var. Biri elma, öteki uzay gemisi. Çalıştırıyorum.',
      ['Elma geldi, sonra kırmızı bir hata. Çünkü markette uzay gemisi yok, ürün kutusu boş kaldı.', null, 0.3],
      'Dikkat et, arama satırı hata vermedi. Hata, boş kutudan kimlik istediğimiz satırda çıktı.',
    ], i: [
      ['@0:elma', 'fare', '19:elma'], ['@0:uzay', 'fare', '20:uzay gemisi'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@1:elma', 'fare', 'hotbar'], ['@1:kırmızı', 'fare', 'hata'], ['@1:ürün', 'fare', '9:urun'],
      ['@2:arama', 'odak', [9]], ['@2:arama', 'fare', '9:MARKET[ad]'], ['@2:boş', 'odak', [11]], ['@2:boş', 'fare', '11:urun.id'], ['@2:boş', 'etiket', '11:urun.id', 'boş kutu', 'pembe', '@son'],
    ]},
    {ad: 'bekci', gosteri: true, adim: 2, kod: BAS2, duzen: 'tahta', on: 0.5, art: 0.7, c: [
      'Çözümü tanıyorsun, kapıya bir bekçi koyarız. Tabloda ara, boşsa söyle ve bitir, doluysa eşyayı ver.',
      'Boş mu diye sormak için başına ünlem koyarız. Oyuncu yoksa bitir derken de böyle yapmıştık.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 130, y: 120, w: 800, baslik: 'urunAl', gir: 4, isler: [['Tabloda ara', 4], ['Boşsa söyle ve bitir', '@0:boşsa'], ['Eşyayı ver', '@0:doluysa']], okuma: [[1, '@0:tabloda'], [2, '@0:boşsa'], [3, '@0:doluysa'], [2, '@1']]},
      {t: 'oyun', x: 1030, y: 100, w: 760, h: 560, ad: 'Oyun', bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3, goster: 4, sohbet: [['@0:söyle', '§cBöyle bir ürün yok: uzay gemisi'], ['@0:ver', '§aElma aldın, fiyatı 2.']], esyalar: [[0, 'apple', '@0:ver', 1]]},
      {t: 'parcali', x: 460, y: 740, w: 1000, punto: 100, gir: '@1', goster: '@1', parcalar: [['if (', ''], ['!', 'boşsa', '@1:ünlem', 'pembe', 'ust'], ['kutu', 'bakılan kutu', '@1:koyarız', 'mavi'], [')']]},
    ]}},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 2, kod: BAS2, ortam: {can: 20}, duzen: 'kod', c: ['Küçük bir deneme. Bekçi, hangi satırın hemen altında durmalı? O satıra dokun.'],
      dokun: {dogru: ['9:var urun = MARKET[ad];'], yakin: ['11:p.giveItem(mappet.createItem(urun.id, 1));', '12:p.send'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-gec', baska: 'dokun-uzak'}}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Ürün kutusu boşsa, böyle bir ürün yok yaz ve bitir.',
      'Mesajın sonunda, oyuncunun sorduğu ad da görünsün.',
    ], i: [['@0:ürün', 'fare', '9:urun'], ['@0:ürün', 'isaret', '9:' + BUL], ['@1:sorduğu', 'fare', '7:ad)']]},
    {ad: 'forin', bolum: 'Bütün tabloyu gez', gosteri: true, adim: 3, kod: BAS3, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Dizide sıra numarasıyla geziyordun. Tabloda numara yok, adlar var.',
      'Bu döngü her turda bir ad getirir. Elma, sonra ekmek, sonra elmas.',
      'Ama gelen yalnız addır. Fiyatını istiyorsan, tabloya o adla yeniden sorarsın.',
    ], perde: {gorsel: [
      ...SOR.map(([ad, r], i) => ({t: 'kutu', x: 330 + i * 460, y: 40, boy: 340, ad, r, gir: 4 + i * 5, deger: [[`@2:fiyatını+${i * 8}`, ['2', '3', '20'][i]]]})),
      {t: 'etiket', x: 500, y: 510, yazi: '1. tur', an: '@1:elma', son: '@1:ekmek', yer: 'alt', uzak: 40, r: 'pembe', punto: 54}, {t: 'etiket', x: 960, y: 510, yazi: '2. tur', an: '@1:ekmek', son: '@1:elmas', yer: 'alt', uzak: 40, r: 'pembe', punto: 54}, {t: 'etiket', x: 1420, y: 510, yazi: '3. tur', an: '@1:elmas', son: '@2-6', yer: 'alt', uzak: 40, r: 'pembe', punto: 54},
      {t: 'buyuk', y: 530, yazi: 'MARKET[ad]', punto: 84, kod: true, r: 'yesil', an: '@2:tabloya'},
      {t: 'parcali', x: 260, y: 790, w: 1400, punto: 84, gir: '@1', goster: '@1', parcalar: [['for (var '], ['ad', 'sıradaki ad', '@1:ad', 'sari'], [' in '], ['MARKET', 'gezilen tablo', '@1:sonra', 'turuncu', 'ust'], [')']]},
    ]}},
    {ad: 'gez', gosteri: true, adim: 3, kod: GEZ, ortam: {can: 20}, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Seslerin tablosunu geziyorum. Üç ad geldi, ama sesleri yok.', null, 0.2],
      ['Mesaja ekliyorum. Adın yanına, tablodan o adın karşılığı.', null, 0.2],
      ['İşte bütün hayvanlar konuştu!', null, 0.2],
    ], i: [
      ['@0:geziyorum', 'tikla', 'calistir'], ['@0:üç', 'fare', 'sohbet'], ['@1:ekliyorum', 'degistir', 13, 'hayvan', 'hayvan + ": §f" + SES[hayvan]'], ['@1:karşılığı', 'fare', '13:SES[hayvan]'], ['@2:işte', 'tikla', 'calistir'], ['@2:hayvanlar', 'kutla', 'sohbet'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Şu an yalnız adlar yazılıyor.',
      'Her ürünün görünen adı, iki nokta, fiyatı ve seviye kelimesi yan yana gelsin.',
    ], i: [['@0:adlar', 'fare', '15:p.send(ad)'], ['@0:adlar', 'isaret', '15:p.send(ad);'], ['@1:görünen', 'fare', '2:ad: "Elma"'], ['@1:fiyatı', 'fare', '2:fiyat']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: COZ3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Ad bir kutudaysa, tabloya köşeli parantezle sorarsın.',
      'Olmayan ad boş gelir, aramanın hemen altına bekçi koyarsın.',
      'Tablonun tamamını gezen döngü sana adları verir, kaydı yine tablodan alırsın.',
      'Uzayan bir if zinciri görürsen kendine sor. Bu aslında bir tablo mu?',
    ], perde: {gorsel: OZET([['Ad kutudaysa: TABLO[ad]', '@0:ad'], ['Aramadan sonra: if (!urun) return;', '@1'], ['Hepsi için: for (var ad in TABLO)', '@2'], ['Uzun if zinciri mi? Tablo yap.', '@3']], 66)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık kırk ürünlük bir market bile gözünü korkutmaz. Eline sağlık! Sıradaki derste bir listeyi süzüp sıralayacak, lider tablosu yapacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', baska: false, tani: {degismedi: 's1-ayni'},
      durum: [
        {hata: true, kod: 'elmas\\s*:\\s*20\\s*\\n+\\s*alt', ad: 's1-virgul', yer: '~elmas: 20', yazi: 'elmas: 20 satırının sonuna virgül koy.'}, {hata: true, kod: 'FIYAT\\s*\\(', ad: 's1-yuvarlak', yer: '~FIYAT(', yazi: 'Tabloya köşeli parantezle sorulur: FIYAT[ad]'}, {hata: true, kod: 'FIYAT\\s*\\[\\s*(?!ad\\b)\\p{L}+\\s*\\]', ad: 's1-kutu', yer: '~FIYAT[', yazi: 'Fonksiyonun kutusunun adı: ad'},
        {kod: 'FIYAT\\s*\\.\\s*ad\\b', ad: 's1-nokta', yer: '~FIYAT.ad'}, {kod: 'FIYAT\\s*\\[\\s*"', ad: 's1-tirnak', yer: '~FIYAT["'}, {kod: 'FIYAT\\s*\\[\\s*ad\\s*\\]', yok: 'return\\s+FIYAT', ad: 's1-return', yer: '~FIYAT[ad]'}, {kod: 'ad\\s*={2,3}\\s*"altin"', ad: 's1-dorduncu', yer: '~"altin") return'},
        {kod: '\\n\\s*"?altın"?\\s*:', ad: 's1-harf', yer: '~altın:'}, {kod: 'if\\s*\\([\\s\\S]*FIYAT\\s*\\[', ad: 's1-kalan', yer: '~if ('}, {kod: 'altin\\s*:[\\s\\S]*if\\s*\\(', ad: 's1-if', yer: '~if ('}, {kod: 'FIYAT\\s*\\[', yok: 'altin\\s*:', ad: 's1-altin'}, {kod: 'altin\\s*:(?!\\s*8\\b)', ad: 's1-deger', yer: '~altin:'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', baska: false, tani: {eksik: 's2-mesaj'},
      durum: [
        {hata: true, kod: 'MARKET\\[ad\\];\\s*p\\.giveItem\\(mappet\\.createItem\\(urun\\.id, 1\\)\\);\\s*p\\.send\\("§a" \\+ urun\\.ad \\+ " aldın, fiyatı " \\+ urun\\.fiyat \\+ "\\."\\);\\s*\\}', ad: 's2-ayni', yer: '~urun.id', yazi: 'uzay gemisi tabloda yok: urun boş.'},
        {hata: null, kod: 'giveItem[\\s\\S]*if\\s*\\(\\s*!\\s*urun', ad: 's2-gec', yer: '~if (!urun'}, {hata: null, kod: 'if\\s*\\(\\s*!\\s*urun[\\s\\S]*var\\s+urun', ad: 's2-erken', yer: '~if (!urun'}, {hata: null, kod: 'yok[^\\n]*urun\\s*\\.\\s*ad', ad: 's2-urunad', yer: '~urun.ad'},
        {hata: null, kod: 'if\\s*\\(\\s*!\\s*(ad|MARKET)\\s*\\)', ad: 's2-baska', yer: '~if (!'}, {hata: null, kod: 'urun\\s*={2,3}\\s*("|\')|urun\\s*===\\s*null', ad: 's2-bos', yer: '~urun =='}, {hata: null, kod: 'if\\s*\\(\\s*urun\\s*\\)\\s*\\{?\\s*(return|p\\s*\\.\\s*send\\s*\\([^\\n]*yok)', ad: 's2-ters', yer: '~if (urun)'},
        {hata: null, kod: 'if\\s*\\(\\s*!\\s*urun\\s*\\)\\s*(p\\s*\\.|\\{(?:(?!return)[^}])*\\})', ad: 's2-durmuyor', yer: '~if (!urun'}, {kod: 'if\\s*\\(\\s*!\\s*urun\\s*\\)\\s*\\{?\\s*return', ad: 's2-sessiz', yer: '~if (!urun'}, {kod: TIRNAK('yok[^"\\n]*\\bad\\b'), ad: 's2-tirnak', yer: '~yok'}, {kod: 'if\\s*\\(\\s*!\\s*urun[^}]*yok[^"\\n]*"\\s*\\)', ad: 's2-adsiz', yer: '~yok'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni', eksik: 's3-bicim'},
      durum: [
        {kod: '\\{\\s*p\\.send\\(ad\\);\\s*\\}', ad: 's3-ayni'}, {hata: null, kod: 'MARKET\\s*\\.\\s*ad\\b', ad: 's3-nokta', yer: '~MARKET.ad'}, {hata: null, kod: 'MARKET\\s*\\[\\s*"ad', ad: 's3-tirnak', yer: '~MARKET["ad'}, {hata: null, kod: 'var\\s+urun[^\\n]*\\n[\\s\\S]*for\\s*\\(', ad: 's3-disarida', yer: '~var urun'}, {hata: true, kod: 'urun\\s*\\.', yok: 'var\\s+urun', ad: 's3-kutu', yer: '~urun.', yazi: 'Döngünün başına: var urun = MARKET[ad];'},
        {kod: '[^.\\p{L}]ad\\s*\\.\\s*(ad|fiyat)\\b', ad: 's3-ad', yer: '~ad.'}, {kod: TIRNAK('urun\\s*\\.\\s*(ad|fiyat)|MARKET\\['), ad: 's3-icinde', yer: '~p.send("'}, {kod: '[(+]\\s*(urun|MARKET\\s*\\[\\s*ad\\s*\\])\\s*[+)]', ad: 's3-hepsi', yer: '~  p.send('}, {neden: 'döngüsü yok', ad: 's3-dongu'},
        {yok: '\\.\\s*fiyat', ad: 's3-fiyat', yer: '~  p.send('}, {yok: '\\.\\s*ad\\b|[(+]\\s*ad\\b', ad: 's3-isim', yer: '~fiyat +'}, {yok: '"[^"\\n]*seviye', ad: 's3-seviye', yer: '~.fiyat'}, {kod: 'fiyat\\s*\\+\\s*"(§.)?seviye|":(§.)?"', ad: 's3-bosluk', yer: '~  p.send("'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Kutu dolar dolmaz, boş mu diye bakarız.'], i: [['@0:boş', 'fare', '10:']]},
    'dokun-gec': {c: ['Orada çok geç, eşya çoktan verilmeye çalışıldı. Biraz yukarı bak.'], i: [['@0:yukarı', 'fare', '9:var urun']]},
    'dokun-uzak': {c: ['Orası değil. Ürün kutusunun dolduğu satırı ara.'], i: [['@0:ürün', 'fare', '9:var urun']]},
    's1-dogru': {c: ['Üç satır gitti, bir satır geldi, üstelik altın da çalışıyor! Yeni eşya artık tek satır.'], i: [['@0', 'kutla', 'sohbet'], ['@0:yeni', 'fare', '5:altin']]},
    's1-ayni': {c: ['Altının fiyatı hâlâ boş. Tablodan başla, elmasın altına onu ekle.'], i: [['@0:altının', 'fare', 'sohbet'], ['@0:elmasın', 'fare', '4:elmas'], ['@0:elmasın', 'isaret', '4:elmas: 20']]},
    's1-virgul': {c: ['Altın satırı tamam, ama üstündeki elmasın sonunda virgül yok.'], i: [['@0', 'isaret', '$yer']]},
    's1-yuvarlak': {c: ['Yuvarlak parantez bir işi çağırır, tablo ise bir iş değil. Yerine köşeli parantez koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-kutu': {c: ['Köşeli parantezin içindeki adı kimse tanımıyor. Fonksiyonun kutusunun adını yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:fonksiyonun', 'fare', '8:']]},
    's1-nokta': {c: ['Noktayla sorunca tablo, adı ad olan bir satır arıyor. Kutunun içindekini sormak için köşeli parantez kullan.'], i: [['@0', 'isaret', '$yer']]},
    's1-tirnak': {c: ['Tırnak koyunca hep aynı kelimeyi arar. Tırnakları sil, kutunun içindekine baksın.'], i: [['@0', 'isaret', '$yer']]},
    's1-return': {c: [['Doğru satırı buldun, ama cevabı geri vermiyorsun. Başına return yaz.', 'Doğru satırı buldun, ama cevabı geri vermiyorsun. Başına riturn yaz.']], i: [['@0', 'isaret', '$yer']]},
    's1-dorduncu': {c: ['Altın geldi! Ama kırk eşya olsa kırk satır yazacaktın. Hepsini sil, cevabı tablodan ver.'], i: [['@0', 'isaret', '$yer']]},
    's1-harf': {c: ['Tabloda altın Türkçe harfle yazılmış, soran satır ise noktalı i ile soruyor. İkisi aynı olsun.'], i: [['@0', 'isaret', '$yer'], ['@0:soran', 'fare', 'sohbet']]},
    's1-kalan': {c: ['Tablodan cevap veren satır tamam! Eski kontroller artık boşuna duruyor, onları sil.'], i: [['@0', 'isaret', '$yer']]},
    's1-if': {c: ['Altın tabloda, güzel. Ama fonksiyon tabloya bakmıyor, hâlâ tek tek soruyor.'], i: [['@0:fonksiyon', 'isaret', '$yer']]},
    's1-altin': {c: ['Fonksiyon tam istediğimiz gibi! Geriye altının satırı kaldı, onu tabloya ekle.'], i: [['@0:altının', 'fare', '4:elmas']]},
    's1-deger': {c: ['Altın bulundu, yalnız fiyatı farklı. Sekiz olmalı.'], i: [['@0', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Tabloda son satırın sonuna virgül koy, altına altını yaz. Harfleri sorandaki gibi olsun.'], i: [['@0:son', 'fare', '4:elmas'], ['@0:son', 'isaret', '4:elmas: 20']]},
    's1-ipucu2': {c: ['Fonksiyonda tek satır kalacak. Geri ver, tablonun adı, köşeli parantezde kutunun adı.'], i: [['@0:fonksiyonda', 'fare', '9:if'], ['@0:kutunun', 'fare', '7:ad)']]},
    's1-goster': {gosteri: true, kod: BAS1, c: [
      ['Tabloya altını ekliyorum.', null, 0.2], ['Üç kontrolün yerine tek satır geliyor. Tablodan, bu adın karşılığını ver.', null, 0.2], ['Çalıştırıyorum. Altın da geldi.', null, 0.2],
    ], i: [['@0:tabloya', 'yaz', 4, ','], ['@0:altını', 'ekle', 4, '    altin: 8'], ['@1:üç', 'sec', 10, 12], ['@1:yerine', 'kod', K1([''], T1S)], ['@1:tek', 'yaz', 10, '    return FIYAT[ad];'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:altın', 'fare', 'sohbet']]},
    's2-dogru': {c: ['Uzay gemisi yok ama script ayakta! Bekçin ilk işini yaptı.'], i: [['@0', 'kutla', 'sohbet']]},
    's2-ayni': {c: ['Uzay gemisinde hâlâ hata var, ürün kutusu boş. Aramanın hemen altına bekçiyi koy.'], i: [['@0', 'isaret', '$yer'], ['@0:aramanın', 'fare', '9:var urun']]},
    's2-gec': {c: ['Bekçi geç kalmış, eşya ondan önce verilmeye çalışılıyor. Onu aramanın hemen altına taşı.'], i: [['@0', 'isaret', '$yer'], ['@0:aramanın', 'fare', '9:var urun']]},
    's2-erken': {c: ['Bekçi aramadan önce soruyor, kutu o an hep boş. Onu bir satır aşağı al.'], i: [['@0', 'isaret', '$yer']]},
    's2-urunad': {c: ['Boş kutunun adını okuyamazsın. Mesajda oyuncunun sorduğu adı kullan, o elinde hazır.'], i: [['@0', 'isaret', '$yer'], ['@0:oyuncunun', 'fare', '7:ad)']]},
    's2-baska': {c: ['Sorulan ad da tablo da dolu. Boş kalan, ürün kutusu, ona bakmalısın.'], i: [['@0', 'isaret', '$yer'], ['@0:ürün', 'fare', '9:urun']]},
    's2-bos': {c: ['Bu karşılaştırma boş kutuyu kaçırıyor. En kolayı, kutunun başına ünlem koymak.'], i: [['@0', 'isaret', '$yer']]},
    's2-ters': {c: ['Tam ters çalışıyor, elma varken yok diyor. Kutunun başına ünlem koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-durmuyor': {c: [['Mesajı yazıyor ama durmuyor, aşağıda yine boş kutuya çarpıyor. Mesajın altına return ekle.', 'Mesajı yazıyor ama durmuyor, aşağıda yine boş kutuya çarpıyor. Mesajın altına riturn ekle.']], i: [['@0', 'isaret', '$yer']]},
    's2-sessiz': {c: ['Hata bitti, güzel! Ama oyuncu neden bir şey gelmediğini bilmiyor. Bitirmeden bir mesaj yaz.'], i: [['@0', 'isaret', '$yer']]},
    's2-tirnak': {c: ['Mesajda kutunun adı tırnağın içinde kalmış. Tırnağı ondan önce kapat, artıyla ekle.'], i: [['@0', 'isaret', '$yer']]},
    's2-adsiz': {c: ['Bekçi çalışıyor! Mesajın sonuna, sorulan adı da artıyla ekle.'], i: [['@0', 'isaret', '$yer'], ['@0:sorulan', 'fare', '7:ad)']]},
    's2-mesaj': {c: ['Az kaldı. Mesajda yok kelimesi ve hemen ardından sorulan ad geçmeli.'], i: [['@0:mesajda', 'fare', 'gorev']]},
    's2-ipucu': {c: ['Ürün kutusu dolduktan hemen sonra, ilk kullanıldığı yerden önce. Bekçinin yeri orası.'], i: [['@0:ürün', 'fare', '9:var urun'], ['@0:bekçinin', 'isaret', '9:' + BUL]]},
    's2-ipucu2': {c: ['Eğer kutu boşsa, mesajı yaz ve bitir. Mesaj, tırnaklı yazı artı sorulan ad.'], i: [['@0:kutu', 'fare', '9:urun'], ['@0:sorulan', 'fare', '7:ad)']]},
    's2-goster': {gosteri: true, kod: BAS2, c: [
      ['Aramanın altına bekçiyi koyuyorum. Kutu boşsa söyle ve bitir.', null, 0.2], ['Çalıştırıyorum. Elma geldi, uzay gemisi için de yalnız bir mesaj.', null, 0.2],
    ], i: [['@0:bekçiyi', 'ekle', 9, '\n' + ic(BEKCI()).join('\n')], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:elma', 'fare', 'hotbar'], ['@1:mesaj', 'fare', 'sohbet']]},
    's3-dogru': {c: ['Market listesi hazır! Tabloya ne eklersen, bu döngü onu da yazar.'], i: [['@0', 'kutla', 'sohbet'], ['@0:tabloya', 'fare', '4:elmas']]},
    's3-ayni': {c: ['Şimdilik yalnız adlar geliyor. Döngünün içinde, tabloya bu adla sorup kaydı bir kutuya koy.'], i: [['@0:adlar', 'fare', 'sohbet'], ['@0:döngünün', 'fare', '15:p.send'], ['@0:döngünün', 'isaret', '15:p.send(ad);']]},
    's3-nokta': {c: ['Noktayla sorunca adı ad olan bir ürün arıyor. Köşeli parantez kullan.'], i: [['@0', 'isaret', '$yer']]},
    's3-tirnak': {c: ['Tırnak, kutuyu düz yazıya çeviriyor. Köşeli parantezin içindeki tırnakları sil.'], i: [['@0', 'isaret', '$yer']]},
    's3-disarida': {c: ['Kaydı döngünün dışında almışsın, orada ad kutusu daha boş. O satırı döngünün içine taşı.'], i: [['@0', 'isaret', '$yer']]},
    's3-kutu': {c: ['Ürün kutusu daha açılmamış. Döngünün başında tabloya bu adla sor ve cevabı o kutuya koy.'], i: [['@0', 'isaret', '$yer'], ['@0:döngünün', 'fare', '14:{']]},
    's3-ad': {c: ['Gelen ad düz bir yazı, içinde fiyat yok. Kaydı tablodan al, fiyatı ondan oku.'], i: [['@0', 'isaret', '$yer'], ['@0:tablodan', 'fare', '1:MARKET']]},
    's3-icinde': {c: ['Kutunun adı tırnağın içinde kalmış, kelime olarak yazılıyor. Dışarı çıkar, artıyla ekle.'], i: [['@0', 'isaret', '$yer']]},
    's3-hepsi': {c: ['Kaydın tamamını yazdırmışsın, o yüzden garip görünüyor. İçinden adını ve fiyatını noktayla al.'], i: [['@0:garip', 'fare', 'sohbet'], ['@0:içinden', 'isaret', '$yer']]},
    's3-dongu': {c: ['Satırlar geldi, ama elle yazılmış. Yarın ürün eklenince unutulur, işi tabloyu gezen döngüye bırak.'], i: [['@0:tabloyu', 'fare', 'basaal']]},
    's3-fiyat': {c: ['Adlar güzel görünüyor. Yanına her ürünün fiyatını da ekle.'], i: [['@0:yanına', 'isaret', '$yer']]},
    's3-isim': {c: ['Fiyatlar geldi, ama hangisi neyin? Başına ürünün görünen adını koy.'], i: [['@0:başına', 'isaret', '$yer']]},
    's3-seviye': {c: ['Neredeyse tamam. Fiyatın ardına bir boşluk ve seviye kelimesini ekle.'], i: [['@0:fiyatın', 'isaret', '$yer']]},
    's3-bosluk': {c: ['Parçalar birbirine yapışmış. Tırnağın içinde bir boşluk bırak.'], i: [['@0:parçalar', 'fare', 'sohbet'], ['@0:tırnağın', 'isaret', '$yer']]},
    's3-bicim': {c: ['Az kaldı, satırlar istenen biçimde değil. Ad, iki nokta, boşluk, fiyat ve seviye.'], i: [['@0:satırlar', 'fare', 'sohbet'], ['@0:ad', 'fare', 'gorev']]},
    's3-ipucu': {c: ['İki satır yazacaksın. İlki, tabloya bu adla sorup kaydı bir kutuya koysun.'], i: [['@0:tabloya', 'fare', '15:p.send'], ['@0:tabloya', 'isaret', '15:p.send(ad);']]},
    's3-ipucu2': {c: ['Mesaj dört parça. Görünen ad, iki nokta, fiyat, seviye. Hepsini artıyla birleştir.'], i: [['@0:görünen', 'fare', '2:ad: "Elma"'], ['@0:fiyat', 'fare', '2:fiyat']]},
    's3-goster': {gosteri: true, kod: BAS3, c: [
      ['Döngünün içinde, bu adın kaydını kutuya koyuyorum.', null, 0.2], ['Sonra parçaları birleştiriyorum. Ad, iki nokta, fiyat, seviye.', null, 0.2], ['Çalıştırıyorum. İşte market listesi.', null, 0.2],
    ], i: [['@0:kaydını', 'ekle', 14, '        ' + BUL + '\n'], ['@1:parçaları', 'degistir', 17, 'p.send(ad);', YAZ3], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:market', 'fare', 'sohbet']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', BAS1], ['s1-virgul', K1(['return FIYAT[ad];'], ['elma: 2,', 'ekmek: 3,', 'elmas: 20', 'altin: 8'])], ['s1-yuvarlak', K1(['return FIYAT(ad);'])], ['s1-kutu', K1(['return FIYAT[elma];'])], ['s1-nokta', K1(['return FIYAT.ad;'])], ['s1-tirnak', K1(['return FIYAT["ad"];'])], ['s1-return', K1(['FIYAT[ad];'])],
      ['s1-dorduncu', K1([...IFLER, 'if (ad === "altin") return 8;'], T1)], ['s1-harf', K1(['return FIYAT[ad];'], ['elma: 2,', 'ekmek: 3,', 'elmas: 20,', 'altın: 8'])], ['s1-kalan', K1([...IFLER, 'return FIYAT[ad];'])], ['s1-if', K1(IFLER)], ['s1-altin', K1(['return FIYAT[ad];'], T1)], ['s1-deger', K1(['return FIYAT[ad];'], ['elma: 2,', 'ekmek: 3,', 'elmas: 20,', 'altin: 80'])], ['s1-dogru', COZ1],
    ],
    2: [
      ['s2-ayni', BAS2], ['s2-gec', K2(BUL, '', ...VER, ...BEKCI())], ['s2-erken', K2(...BEKCI(), BUL, ...VER)], ['s2-urunad', S2(BEKCI('!urun', 'p.send("§cBöyle bir ürün yok: " + urun.ad);', 'return;'))], ['s2-baska', S2(BEKCI('!ad'))], ['s2-bos', S2(BEKCI('urun === "undefined"'))], ['s2-ters', S2(BEKCI('urun'))],
      ['s2-durmuyor', S2(BEKCI('!urun', 'p.send("§cBöyle bir ürün yok: " + ad);'))], ['s2-sessiz', S2(['if (!urun) return;'])], ['s2-tirnak', S2(BEKCI('!urun', 'p.send("§cBöyle bir ürün yok: ad");', 'return;'))], ['s2-adsiz', S2(BEKCI('!urun', 'p.send("§cBöyle bir ürün yok.");', 'return;'))], ['s2-mesaj', S2(BEKCI('!urun', 'p.send("§cBulamadım: " + ad);', 'return;'))], ['s2-dogru', COZ2],
    ],
    3: [
      ['s3-ayni', BAS3], ['s3-nokta', S3('var urun = MARKET.ad;', YAZ3)], ['s3-tirnak', S3('var urun = MARKET["ad"];', YAZ3)], ['s3-disarida', K3(BUL, 'for (var ad in MARKET)', '{', '    ' + YAZ3, '}')], ['s3-kutu', S3(YAZ3)], ['s3-ad', S3('p.send(ad.ad + ": " + ad.fiyat + " seviye");')], ['s3-icinde', S3(BUL, 'p.send("urun.ad: urun.fiyat seviye");')], ['s3-hepsi', S3(BUL, 'p.send(ad + ": " + urun + " seviye");')],
      ['s3-dongu', K3('p.send("Elma: 2 seviye");', 'p.send("Ekmek: 3 seviye");', 'p.send("Elmas: 20 seviye");')], ['s3-fiyat', S3(BUL, 'p.send(urun.ad);')], ['s3-isim', S3(BUL, 'p.send(urun.fiyat + " seviye");')], ['s3-seviye', S3(BUL, 'p.send(urun.ad + ": " + urun.fiyat);')], ['s3-bosluk', S3(BUL, 'p.send(urun.ad + ": " + urun.fiyat + "seviye");')], ['s3-bicim', S3(BUL, 'p.send(urun.ad + " = " + urun.fiyat + " seviye");')], ['s3-dogru', COZ3],
    ],
  },
});
