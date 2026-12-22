// 63. ders: satın alma ya tamamen olur ya hiç. Önce denetle, bozulursa geri al, deftere not bırak. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
const ic = (s, n = 1) => s.map((x) => (x ? '    '.repeat(n) + x : x));
const DEG = (l, a, b) => l.map((x) => x.replace(a, () => b));
/** Bir fonksiyonun satırları */
const F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'];
// ---- 1. adım: önce sor ----
const TABLO = ['var URUNLER = {', '    elma:   { id: "minecraft:apple", fiyat: 10 },', '    kalkan: { id: "minecraft:kalkan", fiyat: 60 }', '};', ''];
const K1 = (...s) => [...TABLO, ...F('main(c)', 'var p = c.getSubject(),', '    s = p.getStates(),', '    parca = String(c.getValue("message")).split(" "),', '    urun = URUNLER[parca[1]];', '', 'if (parca[0] !== "!al") return;', '', 'c.cancel();', '', 'if (!urun) { p.send("§cÖyle bir ürün yok."); return; }', 'if (s.getNumber("altin") < urun.fiyat) { p.send("§cAltının yetmiyor."); return; }', '', ...s)];
const AL = 's.add("altin", -urun.fiyat);', VER = 'p.giveItem(esya);', ALDIN = 'p.send("§aSatın aldın!");', YAP = 'var esya = mappet.createItem(urun.id, 1);';
const OZUR = 'p.send("§cBu ürün şu an satılamıyor.");', BOZUK = 'mappet.getLogger().error("Bozuk ürün: " + parca[1] + " (" + urun.id + ")");', BOSSA = (sart = 'esya.isEmpty()', ...s) => [`if (${sart})`, '{', ...ic(s.length ? s : [OZUR, BOZUK, 'return;']), '}'];
const B1 = K1(AL, 'p.giveItem(mappet.createItem(urun.id, 1));', ALDIN), C1 = K1(YAP, '', ...BOSSA(), '', AL, VER, ALDIN);
// ---- 2. adım: geri al ----
const TESLIM = F('teslimEt(p)', 'var depo = null;', '', 'p.giveItem(depo.kilic);'), YET = 'if (s.getNumber("altin") < FIYAT) { p.send("§cAltının yetmiyor."); return; }', PARA = 's.add("altin", -FIYAT);', GERI = 's.add("altin", FIYAT);';
const OLDU = 'p.send("§aKılıç teslim edildi!");', OLMADI = 'p.send("§cTeslimat olmadı, paran iade edildi.");', YAZ = 'mappet.getLogger().error("Teslimat bozuldu: " + e.message);';
const K2 = (...s) => ['var FIYAT = 60;', '', ...TESLIM, '', ...F('main(c)', 'var p = c.getSubject(),', '    s = p.getStates();', '', YET, '', ...s)];
const TRY = (l, ...y) => ['try', '{', ...ic(l), '}', 'catch (e)', '{', ...ic(y), '}'];
const B2 = K2(PARA, 'teslimEt(p);', OLDU), C2 = K2(PARA, '', ...TRY(['teslimEt(p);', OLDU], GERI, OLMADI, YAZ));
// ---- Ortamlar ----
const O1 = {defter: {altin: 100}, defterGoster: true, tetik: 'sohbet', mesaj: '!al kalkan'}, O2 = {defter: {altin: 100}, defterGoster: true}, O2S = {defter: {altin: 200}, defterGoster: true};
// ---- Gösterilerin çileği, treni ve bekleyen ödülü ----
const CILEK = F('main(c)', 'var p = c.getSubject(),', '    esya = mappet.createItem("minecraft:cilek", 1);', '', 'p.send("Boş mu? " + esya.isEmpty());', 'p.giveItem(esya);');
const TREN = [...F('vagonGetir(p)', 'var ray = null;', '', 'p.giveItem(ray.vagon);'), '', ...F('main(c)', 'var p = c.getSubject(),', '    s = p.getStates();', '', 's.add("bilet", -1);', 'vagonGetir(p);')];
const HABER = 'p.send("§aVagon geldi, buyur!");', TREN2 = (l, ...alt) => [...TREN.slice(0, 13), '', ...ic(TRY(l, 's.add("bilet", 1);')), ...ic(alt), '}'];
const GIRIS_KODU = F('main(c)', 'var p = c.getSubject(),', '    s = p.getStates();', '', 'if (!s.has("odul_bekliyor")) return;', '', 'p.giveItem(mappet.createItem("minecraft:diamond", 3));', 's.reset("odul_bekliyor");', 'p.send("§aYarım kalan ödülün geldi!");');
// ---- Tahta ----
const BAK = [[0, 0.3, 0.8, 0, 5]];

export default ders({
  slug: 'yarim-kalan-is', no: 63, seviye: 'zor', baslik: 'Yarım kalan iş',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 2, kod: B2, ortam: O2S, duzen: 'oyun', on: 0.9, art: 0.6, c: [
      'Defterde iki yüz altın var, kılıç altmış. Satın alıyorum. Para gitti, kılıç gelmedi!',
      ['Şimdi bu dersin kodunu koyuyorum. Teslimat yine bozuldu, ama yüz kırk altın yerinde. Para geri geldi!', null, 0.4],
    ], i: [['@0:defterde', 'fare', 'defter'], ['@0:satın', 'tikla', 'calistir'], ['@0:para', 'fare', 'defter'], ['@0:kılıç#2', 'fare', 'hotbar'], ['@1:kodunu', 'kod', C2], ['@1:teslimat', 'tikla', 'calistir'], ['@1:yüz', 'fare', 'defter'], ['@1:geri', 'kutla', 'defter']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Satın alma iki adımdır. Parayı al, eşyayı ver. Tam arada bir şey bozulursa oyuncu zarar eder.',
      'Bugün dünyayı değiştirmeden her şeyi soracağız. Yine de bozulursa geri alacağız. Bir de sunucu ortada kapanırsa ne yapılır, ona bakacağız.',
    ], perde: {gorsel: GIRIS(63, 'Zor', 'Yarım kalan iş', [['Değiştirmeden önce sor', '@1:dünyayı'], ['Bozulursa geri al', '@1:geri'], ['Sunucu kapanırsa?', '@1:sunucu']])}},
    {ad: 'otomat', kisim: 'anlat', bolum: 'Ya hep ya hiç', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Otomata para attın, çikolata yarı yolda takıldı. Para içeride, elin boş. O otomatı bir daha kullanır mısın?',
      'Bankalar bu derdi çok eskiden çözdü. Bir işlem ya bütünüyle olur, ya da hiç olmamış gibi kalır.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 150, y: 90, boy: 400, ad: 'cebin', r: 'sari', gir: 4, deger: [[4, '10'], ['@0:attın', '0']]}, {t: 'kutu', x: 760, y: 90, boy: 400, ad: 'otomat', r: 'mavi', gir: 4, deger: [['@0:attın+8', '10']]}, {t: 'kutu', x: 1370, y: 90, boy: 400, ad: 'elin', r: 'pembe', gir: 4, deger: [['@0:boş', 'boş']]},
      {t: 'buyuk', y: 730, yazi: 'Ya hepsi, ya hiçbiri', punto: 150, r: 'yesil', an: '@1:bütünüyle', alt: 'yarım iş yok', altAn: '@1:hiç'},
    ]}},
    {ad: 'kalkan', kisim: 'anlat', bolum: 'Değiştirmeden önce sor', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'esit', on: 0.5, art: 0.8, c: [
      ['Köyün marketi sohbetten çalışıyor. Bir kalkan istiyorum.', null, 0.2],
      ['Satın aldın dedi, altmış altın gitti. Ama çanta bomboş!', null, 0.3],
      'Çünkü tabloda kalkanın adı yanlış yazılmış. Script bunu fark etmeden parayı almış bile.',
    ], i: [
      ['@0:bir', 'sohbetyaz', '!al kalkan'], ['@1:satın', 'fare', 'sohbet'], ['@1:altmış', 'fare', 'defter'], ['@1:çanta', 'fare', 'hotbar'], ['@2:tabloda', 'fare', '3:minecraft:kalkan'], ['@2:tabloda', 'isaret', '3:minecraft:kalkan', '@2:script'], ['@2:parayı', 'fare', '20:s.add'], ['@2:parayı', 'odak', [20]],
    ]},
    {ad: 'cilek', kisim: 'anlat', gosteri: true, adim: 1, kod: CILEK, ortam: {}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Oyunda çilek diye bir eşya yok, ben yine de istiyorum. Hata çıkmadı! Mappet elime boş bir eşya tutuşturdu.', null, 0.2],
      'Neyse ki eşyaya boş musun diye sorabiliyoruz. Bu soru, bozuk ürünü yakalar.',
      ['Elma yazınca cevap hayır, elma da geldi.', null, 0.2],
    ], i: [
      ['@0:çilek', 'fare', '4:cilek'], ['@0:istiyorum', 'tikla', 'calistir'], ['@0:hata', 'fare', 'sohbet'], ['@0:boş', 'fare', 'hotbar'], ['@1:eşyaya', 'fare', '6:isEmpty'], ['@1:eşyaya', 'etiket', '6:esya.isEmpty()', 'boş musun?', 'sari', '@2'],
      ['@2:elma', 'degistir', 4, 'cilek', 'apple'], ['@2:cevap', 'tikla', 'calistir'], ['@2:hayır', 'fare', 'sohbet'], ['@2:geldi', 'kutla', 'hotbar'],
    ]},
    {ad: 'bakkal', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'İyi bir bakkal parayı almadan rafa bakar. Ürün var mı, sağlam mı, paran yetiyor mu?',
      'Üçü de tamamsa para ve ürün aynı anda el değiştirir.',
      'Kodun da öyle olsun. Sorular yukarıda, dünyayı değiştiren satırlar en altta ve yan yana.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 120, y: 110, w: 900, baslik: 'Bakkalın sırası', gir: 4, isler: [['Ürün var mı?', '@0:ürün'], ['Eşya sağlam mı?', '@0:sağlam'], ['Para yetiyor mu?', '@0:paran'], ['Parayı al', '@1:para'], ['Eşyayı ver', '@1:ürün']], okuma: [[1, '@2:sorular'], [2, '@2:sorular+10'], [3, '@2:sorular+20'], [4, '@2:dünyayı'], [5, '@2:satırlar']]},
      {t: 'buyuk', x: 1080, w: 760, y: 250, yazi: 'Sorular', punto: 120, r: 'mavi', an: '@2:sorular', alt: 'hiçbir şey değişmez', altAn: '@2:sorular+8'}, {t: 'buyuk', x: 1080, w: 760, y: 600, yazi: 'Değişiklik', punto: 120, r: 'yesil', an: '@2:dünyayı', alt: 'yan yana, en sonda', altAn: '@2:altta'},
    ]}},
    {ad: 'dere', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Neden yan yana? Bir dereyi iki taşa basarak geçtiğini düşün. Taşlar yakınsa bir adımda karşıdasın.',
      'Araya ne kadar çok satır koyarsan, tam ortada düşme ihtimalin o kadar artar.',
    ], perde: {gorsel: [
      {t: 'kod', x: 260, y: 110, w: 1400, punto: 66, an: 4, r: 'sari', satirlar: ['parayı al;']}, {t: 'kod', x: 260, y: 270, w: 1400, punto: 66, an: '@0:iki', r: 'yesil', satirlar: ['eşyayı ver;'], son: '@1:araya'},
      {t: 'buyuk', y: 600, yazi: 'Bir adımda karşıda', punto: 110, r: 'yesil', an: '@0:yakınsa', son: '@1:araya'},
      ...['eşyayı oluştur;', 'efekt çıkar;', 'mesaj yaz;'].map((y, i) => ({t: 'kod', x: 340, y: 270 + i * 150, w: 1320, punto: 60, an: `@1:araya+${6 + i * 9}`, r: 'pembe', satirlar: [y]})),
      {t: 'kod', x: 260, y: 720, w: 1400, punto: 66, an: '@1:satır', r: 'yesil', satirlar: ['eşyayı ver;']}, {t: 'buyuk', y: 905, yazi: 'Tam ortada bozulursa?', punto: 92, r: 'pembe', an: '@1:tam'},
    ]}},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'kod', c: ['Küçük bir deneme. Bozuk kalkanı alan oyuncunun zararı tam hangi satırda başlıyor? Üstüne dokun.'],
      dokun: {dogru: ['20:' + AL], yakin: ['21:p.giveItem(mappet.createItem(urun.id, 1));'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-ver', baska: 'dokun-uzak'}}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Eşyayı paradan önce oluştur. Boş çıkarsa özür mesajını yaz, ürünün adını günlüğe hata olarak koy ve orada dur.',
      'Tablodaki adı düzeltme. Bozuk veri yarın yine gelir, kodun ona dayansın.',
    ], i: [['@0:eşyayı', 'fare', '21:createItem'], ['@0:paradan', 'fare', '20:s.add'], ['@0:paradan', 'isaret', '20:' + AL], ['@0:özür', 'fare', 'gorev'], ['@1:tablodaki', 'fare', '3:minecraft:kalkan']]},
    // ---- Geri al ----
    {ad: 'iade', kisim: 'anlat', bolum: 'Bozulursa geri al', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Her şeyi baştan soramazsın. Teslimatı başkası yazmıştır, bozulacağını ancak ortasında öğrenirsin.',
      'Sinemada film yarıda kesilirse ne olur? Gişe paranı geri verir. Olanı geri sarmak, ikinci yolun adı bu.',
      'Para eksilir, iş bozulur, aynı miktar geri eklenir. Defter, hiç alışveriş olmamış gibi kalır.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 120, y: 130, w: 980, baslik: 'Satın alma', gir: 4, isler: [['60 altın al', 10], ['Kılıcı teslim et', '@0:teslimatı'], ['Bozulursa 60 altın geri ver', '@1:gişe']], okuma: [[2, '@0:bozulacağını'], [3, '@1:geri'], [1, '@2:para'], [2, '@2:iş'], [3, '@2:aynı']]},
      {t: 'kutu', x: 1290, y: 110, boy: 440, ad: 'altin', r: 'sari', gir: 4, deger: [[4, '100'], ['@2:eksilir', '40'], ['@2:geri', '100']]},
      {t: 'buyuk', x: 120, w: 980, y: 660, yazi: 'Teslimat bozuldu!', punto: 96, r: 'pembe', an: '@0:ortasında', son: '@1-4'}, {t: 'buyuk', x: 120, w: 980, y: 660, yazi: 'Olanı geri sar', punto: 120, r: 'yesil', an: '@1:olanı'},
    ]}},
    {ad: 'tren', kisim: 'anlat', gosteri: true, adim: 2, kod: TREN, ortam: {defter: {bilet: 3}, defterGoster: true}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Bir tren istasyonu. Üç biletim var, vagon çağırıyorum. Vagon bozuk, bilet de gitti.', null, 0.2],
      ['Bozulabilecek işi try içine alıyorum. Yakalayınca, yaptığımın tersini yapıyorum.', 'Bozulabilecek işi tıray içine alıyorum. Yakalayınca, yaptığımın tersini yapıyorum.', 0.3],
      ['Bir daha çağırıyorum. Vagon yine yok, ama iki bilet yerinde!', null, 0.3],
      'Bileti alan satır dışarıda kaldı. Çünkü geri verilecek şey, gerçekten alınmış olmalı.',
    ], i: [
      ['@0:üç', 'fare', 'defter'], ['@0:çağırıyorum', 'tikla', 'calistir'], ['@0:vagon#2', 'fare', 'hata'], ['@0:bilet', 'fare', 'defter'], ['@1:bozulabilecek', 'degistir', 14, 'vagonGetir(p);', ['', '    try', '    {', '        vagonGetir(p);', '    }', '    catch (e)', '    {', '        s.add("bilet", 1);', '    }'].join('\n')], ['@1:tersini', 'fare', '21:s.add'],
      ['@2:bir', 'tikla', 'calistir'], ['@2:iki', 'fare', 'defter'], ['@2:yerinde', 'kutla', 'defter'], ['@3:bileti', 'fare', '13:s.add'], ['@3:bileti', 'isaret', '13:s.add("bilet", -1);'],
    ]},
    {ad: 'haber', kisim: 'anlat', gosteri: true, adim: 2, kod: TREN2(['vagonGetir(p);'], '', HABER), ortam: {defter: {bilet: 3}, defterGoster: true}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Bir de iyi haberi verelim, vagon geldi diye. En alta yazdım, çalıştırıyorum.', null, 0.2],
      ['Vagon yok, ama geldi diyor! Hata yakalanınca script aşağıya devam etti.', null, 0.3],
      ['Haberi işin hemen altına taşıyorum. Artık iş bozulursa o satıra hiç sıra gelmiyor.', null, 0.2],
    ], i: [
      ['@0:iyi', 'fare', '24:geldi'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@1:vagon', 'fare', 'sohbet'], ['@1:hata', 'fare', '19:catch'], ['@1:aşağıya', 'fare', '24:p.send'], ['@1:aşağıya', 'odak', [24]],
      ['@2:haberi', 'odak', null], ['@2:haberi', 'kod', TREN2(['vagonGetir(p);', HABER])], ['@2:hemen', 'fare', '18:p.send'], ['@2:hemen', 'odak', [18]], ['@2:artık', 'tikla', 'calistir'], ['@2:sıra', 'fare', 'sohbet'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Kılıcın teslimatı ortasında bozuluyor. Teslimatı ve başarı mesajını birlikte korumaya al.',
      'Bozulursa altını geri ver, oyuncuya görevdeki cümleyi yaz, hatayı da günlüğe koy.',
    ], i: [['@0:teslimatı', 'fare', '7:depo.kilic'], ['@0:teslimatı#2', 'fare', '18:teslimEt'], ['@0:teslimatı#2', 'isaret', '18:teslimEt(p);'], ['@0:başarı', 'fare', '19:p.send'], ['@0:başarı', 'isaret', '19:' + OLDU], ['@1:altını', 'fare', '17:s.add'], ['@1:görevdeki', 'fare', 'gorev']]},
    // ---- Sunucu ortada kapanırsa ----
    {ad: 'kapandi', kisim: 'anlat', bolum: 'Sunucu kapanırsa', gosteri: true, adim: 2, kod: C2, ortam: O2, duzen: 'tahta', on: 0.4, art: 0.8, c: [
      'En zor durum bu. Bir ödül sandığı var, para baştan alınıyor, sandık üç saniye dönüyor, sonra ödül çıkıyor.',
      'Tam ikinci saniyede sunucu kapandı. Zamanladığın iş de onunla birlikte yok oldu.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 120, y: 130, w: 900, baslik: 'Ödül sandığı', gir: 4, isler: [['0. saniye: para alındı', '@0:para'], ['Sandık dönüyor...', '@0:sandık'], ['3. saniye: ödül çıkar', '@0:sonra']], okuma: [[1, '@0:baştan'], [2, '@0:dönüyor'], [3, '@0:çıkıyor'], [2, '@1:tam']]},
      {t: 'oyun', x: 1110, y: 90, w: 720, h: 860, olcek: 1, ad: 'Oyun', gir: 4, gizle: '@1:kapandı', bak: BAK, canlilar: KOY3.slice(1), ek: [[0, [['chest', 0, 64, 5]]]], sohbet: [['@0:para', '§e-60 altın']], parcacik: [['@0:sandık', 0.6], ['@0:üç', 1], ['@0:dönüyor', 1.4], ['@1:tam', 1], ['@1:saniyede', 1.4]].map(([an, y]) => [an, 'crit', 0.5, 64 + y, 4.6, 22, 0.5, 0.5])},
      {t: 'buyuk', x: 1110, w: 720, y: 380, yazi: 'Bağlantı koptu', punto: 86, r: 'pembe', an: '@1:kapandı+6', alt: 'sunucu kapandı', altAn: '@1:zamanladığın'},
    ]}},
    {ad: 'soru', soru: 3, duzen: 'soru', on: 0.4, c: [['Kısa bir soru. Kodunda catch de var. Bu durumda çalışır mı, sen ne yapardın?', 'Kısa bir soru. Kodunda keç de var. Bu durumda çalışır mı, sen ne yapardın?']]},
    {ad: 'not', bolum: 'Kapıdaki not', gosteri: true, adim: 2, kod: GIRIS_KODU, ortam: {defter: {odul_bekliyor: 1}, defterGoster: true, tetik: 'giris'}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bunu canlı görelim. Para alınırken deftere ödül bekliyor notu düşülmüş. Sunucu kapandı, not kaldı.',
      ['Oyuncu yeniden giriyor. Not var mı? Var! Ödülü verildi, not silindi.', null, 0.3],
      'Silmeseydik, her girişinde bir ödül daha alırdı.',
    ], i: [
      ['@0:deftere', 'fare', 'defter'], ['@0:deftere', 'isaret', 'defter', '@1'], ['@1:oyuncu', 'panelbas', 'tetik/giris'], ['@1:not', 'fare', '6:odul_bekliyor'], ['@1:ödülü', 'fare', 'hotbar'], ['@1:not#2', 'fare', '9:s.reset'], ['@1:silindi', 'kutla', 'hotbar'], ['@2:silmeseydik', 'isaret', '9:s.reset("odul_bekliyor");'],
    ]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 2, kod: C2, ortam: O2, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Bütün sorular yukarıda, dünyayı değiştiren satırlar en altta ve yan yana.',
      'Yine de bozulursa yaptığını geri al, oyuncuya da söyle.',
      'Zamana yayılan işte deftere not bırak, girişte tamamla.',
      'Her satırda kendine şunu sor. Tam burada dursaydı, kim zarar ederdi?',
    ], perde: {gorsel: OZET([['Sorular üstte, değişiklik sonda', '@0:bütün'], ['Bozulursa geri al ve söyle', '@1'], ['Deftere not, girişte tamamla', '@2'], ['Burada dursa kim zarar ederdi?', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık senin sunucunda kimsenin parası havada kalmıyor, eline sağlık! Sıradaki derste, bazen çalışmıyor diyen bir oyuncunun peşine düşeceğiz.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-elma', hicsohbet: 's1-mesaj'},
      durum: [
        {hata: null, yok: 'minecraft:kalkan', ad: 's1-tablo', yer: '~kalkan:'}, {hata: null, kod: 'isEmpty(?!\\s*\\()', ad: 's1-parantez', yer: '~isEmpty', yazi: 'Sormak için parantez ister: esya.isEmpty()'}, {hata: null, kod: 'if\\s*\\(\\s*(!\\s*esya\\s*\\)|esya\\s*[=!]==?)', ad: 's1-yok', yer: '~if (', yazi: 'Boş eşya sorusu: esya.isEmpty()'}, {kod: '!\\s*\\w+\\.isEmpty|isEmpty\\(\\)\\s*(===?\\s*false|!==?\\s*true)', ad: 's1-ters', yer: '~isEmpty'},
        {kod: 's\\.(add|setNumber)\\([\\s\\S]*isEmpty', ad: 's1-gec', yer: '~s.add('}, {kod: 'isEmpty\\(\\)\\s*\\)\\s*\\{(?:(?!return)[^}])*\\}|isEmpty\\(\\)\\s*\\)\\s*p\\.send', ad: 's1-durmuyor', yer: '~isEmpty', yazi: 'Mesaj ve günlükten sonra return; gelir.'}, {neden: 'Kalkan gelmedi', kod: 'createItem[\\s\\S]*s\\.add', yok: 'isEmpty', ad: 's1-soru', yer: '~s.add(', iyi: true},
        {neden: 'Kalkan gelmedi', ad: 's1-ayni', yer: '~s.add('}, {neden: 'Mesaj: "', yok: 'isEmpty\\(\\)[\\s\\S]*(p|c)\\.send\\([\\s\\S]*s\\.add', ad: 's1-mesajyok', yer: '~isEmpty', iyi: true}, {neden: 'Mesaj: "', ad: 's1-mesaj', yer: '~isEmpty'}, {neden: 'bozuk ürünün adı', yok: 'getLogger', ad: 's1-gunluk', yer: '~isEmpty', iyi: true},
        {neden: 'bozuk ürünün adı', kod: 'getLogger\\(\\)\\s*\\.\\s*(warning|info|debug)', ad: 's1-duzey', yer: '~getLogger'}, {neden: 'bozuk ürünün adı', ad: 's1-hangi', yer: '~getLogger', iyi: true}, {neden: 'Elma alınca', ad: 's1-elma', yer: '~createItem'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-mesaj', hicsohbet: 's2-mesaj'},
      durum: [
        {hata: null, kod: 'depo\\s*=(?!\\s*null)', ad: 's2-tamir', yer: '~depo ='}, {hata: null, yok: '\\btry\\b', ad: 's2-ayni', yer: '~    teslimEt(p);'}, {hata: true, kod: 'catch\\s*\\{', ad: 's2-kutusuz', yer: '~catch', yazi: 'Hatanın kutusunu yaz: catch (e)'}, {hata: null, kod: 'function\\s+teslimEt[\\s\\S]*\\btry\\b[\\s\\S]*function\\s+main', ad: 's2-icerde', yer: '~try'},
        {hata: null, kod: 'teslimEt\\(p\\);[\\s\\S]*teslimEt\\(p\\);', ad: 's2-iki'}, {kod: 'catch\\s*\\(\\w+\\)\\s*\\{\\s*\\}', ad: 's2-bosyakala', yer: '~catch'}, {kod: 'catch[\\s\\S]*"altin"\\s*,\\s*-', ad: 's2-eksi', yer: '~catch'}, {neden: 'Teslimat bozuldu, altın', yok: 'catch[\\s\\S]*"altin"', ad: 's2-iade', yer: '~catch', iyi: true},
        {neden: 'Teslimat bozuldu, altın', ad: 's2-miktar', yer: '~catch'}, {neden: 'Oyuncuya iade', kod: '\\}\\s*(finally\\s*\\{\\s*)?p\\.send\\("[^"]*teslim edildi', ad: 's2-basari', yer: '~teslim edildi'}, {neden: 'Oyuncuya iade', yok: 'catch[\\s\\S]*\\.send\\(', ad: 's2-soylemedi', yer: '~catch', iyi: true}, {neden: 'Oyuncuya iade', ad: 's2-mesaj', yer: '~catch'},
        {neden: 'Günlükte hata', kod: 'getLogger', ad: 's2-duzey', yer: '~getLogger'}, {neden: 'Günlükte hata', ad: 's2-gunluk', yer: '~catch', iyi: true}, {neden: '20 altını', ad: 's2-yirmi', yer: '~FIYAT)'},
      ],
    },
    3: {soru: ['s3-yakala', 's3-caresiz', 's3-dogru'], ipucu: ['s3-ipucu']},
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Para burada gidiyor ve daha eşyanın sağlam olup olmadığını kimse sormadı.'], i: [['@0:para', 'fare', '20:s.add']]},
    'dokun-ver': {c: ['Eşya o satırda gelmiyor, doğru. Ama zarar biraz önce başlamıştı. Para nerede gidiyor?'], i: [['@0:para', 'odak', [18, 19, 20, 21, 22]]]},
    'dokun-uzak': {c: ['Orası henüz bir şey değiştirmiyor. Defterdeki altını azaltan satırı ara.'], i: [['@0:altını', 'odak', [17, 18, 19, 20, 21, 22]]]},
    // 1: önce her şeyi denetle
    's1-dogru': {c: ['Kalkan bozuk, altın yerinde! Bütün soruları sordun, dünyaya en sonda dokundun.'], i: [['@0', 'kutla', 'defter'], ['@0:sonda', 'fare', '29:s.add']]},
    's1-ayni': {c: ['Para yine gitti, kalkan yine yok. Parayı alan satırın üstünde eşyayı oluşturup bir kutuya koy.'], i: [['@0:para', 'fare', 'defter'], ['@0:satırın', 'isaret', '$yer']]},
    's1-tablo': {c: ['Bu adı düzeltirsen yarın başka bir ad bozulur. Eski haline getir, script bozuk ada dayansın.'], i: [['@0', 'isaret', '$yer']]},
    's1-parantez': {c: ['Soruyu yazdın ama sormadın. Sonuna aç kapa parantez koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-yok': {c: ['Boş eşya da bir eşyadır, kutu dolu görünür. Var mı diye değil, boş musun diye sor.'], i: [['@0', 'isaret', '$yer']]},
    's1-ters': {c: ['Şart ters. Sağlam elmaya satılamıyor diyor, boş kalkanı satıyor. Baştaki ünlemi sil.'], i: [['@0', 'isaret', '$yer']]},
    's1-gec': {c: ['Soru doğru, yeri geç. Sen sorana kadar para gitmiş oluyor. Parayı alan satırı bu bloğun altına indir.'], i: [['@0:parayı', 'isaret', '$yer']]},
    's1-durmuyor': {c: ['Satılamıyor diyor, sonra yine de satıyor! Bloğun sonunda scripti bitir.'], i: [['@0:bloğun', 'isaret', '$yer']]},
    's1-soru': {c: ['Eşya paradan önce hazır, güzel! Şimdi arada ona sor. Boşsa özür dile ve dur.'], i: [['@0:arada', 'isaret', '$yer']]},
    's1-mesajyok': {c: ['Para yerinde, güzel! Ama oyuncu ne olduğunu bilmiyor. Durmadan hemen önce görevdeki mesajı yaz.'], i: [['@0:para', 'fare', 'defter'], ['@0:görevdeki', 'fare', 'gorev']]},
    's1-mesaj': {c: ['Script doğru yerde duruyor, yalnız cümle farklı. Görevdeki yazıyı harfi harfine kullan.'], i: [['@0:cümle', 'fare', 'sohbet'], ['@0:görevdeki', 'fare', 'gorev']]},
    's1-gunluk': {c: ['Oyuncu zarar etmedi! Bir de sen bil ki tabloyu düzeltesin. Aynı bloğa, ürünün adını günlüğe yazan satırı ekle.'], i: [['@0:aynı', 'isaret', '$yer']]},
    's1-duzey': {c: ['Günlüğe yazıyor, ama başka bir düzeyde. Bozuk ürün bir hatadır, görevdeki düzeyi kullan.'], i: [['@0:düzeyde', 'isaret', '$yer'], ['@0:görevdeki', 'fare', 'gorev']]},
    's1-hangi': {c: ['Günlükte kayıt var, ama hangi ürün olduğu yazmıyor. Oyuncunun yazdığı ikinci kelimeyi ekle.'], i: [['@0:hangi', 'isaret', '$yer'], ['@0:ikinci', 'fare', '11:parca[1]']]},
    's1-elma': {c: ['Kalkan tamam, ama elma da satılmıyor artık. Eşyayı tablodaki kimlikle oluşturdun mu, sonra oyuncuya verdin mi?'], i: [['@0:eşyayı', 'isaret', '$yer'], ['@0:tablodaki', 'fare', '2:id']]},
    's1-ipucu': {c: ['Eşyayı veren satırın içindeki oluşturma kısmını al, paranın üstünde bir kutuya koy.'], i: [['@0:oluşturma', 'fare', '21:mappet.createItem'], ['@0:paranın', 'isaret', '20:' + AL]]},
    's1-ipucu2': {c: ['Sonra kutuya sor, boş musun? Boşsa üç iş var. Mesaj, günlük ve bitir.'], i: [['@0:kutuya', 'fare', '19:'], ['@0:mesaj', 'fare', 'gorev']]},
    's1-goster': {gosteri: true, kod: B1, ortam: O1, c: [
      ['Eşyayı paradan önce oluşturup kutuya koyuyorum.', null, 0.2], ['Boşsa özür dile, günlüğe yaz ve dur.', null, 0.2], ['Oyuncuya da kutudakini veriyorum.', null, 0.2], ['Kalkan istiyorum. Satılamıyor, altın yerinde!', null, 0.2],
    ], i: [['@0:eşyayı', 'ekle', 19, ['    ' + YAP, ''].join('\n')], ['@1:boşsa', 'ekle', 21, [...ic(BOSSA()), ''].join('\n')], ['@2:kutudakini', 'degistir', 30, 'mappet.createItem(urun.id, 1)', 'esya'], ['@3:kalkan', 'sohbetyaz', '!al kalkan'], ['@3:altın', 'fare', 'defter']]},
    // 2: geri al
    's2-dogru': {c: ['Aldığın para geri dönüyor, oyuncu zarar etmiyor! Defterde altın azaldıysa dünyayı sıfırla, bir daha çalıştır.'], i: [['@0', 'kutla', 'defter'], ['@0:defterde', 'fare', 'defter'], ['@0:çalıştır', 'fare', 'calistir']]},
    's2-ayni': {c: ['Teslimat ortasında patladı, altmış altın havada kaldı. Teslimat satırını korumaya al.'], i: [['@0:altmış', 'fare', 'defter'], ['@0:teslimat#2', 'isaret', '$yer']]},
    's2-tamir': {c: ['Depoyu onarmışsın, eline sağlık. Ama her zaman onaramazsın. Onu geri bozuk yap, biz bozulunca ne olacağını yazıyoruz.'], i: [['@0:depoyu', 'isaret', '$yer']]},
    's2-kutusuz': {c: [['Yakalayan bloğun yanına hatanın konacağı kutuyu yaz. Parantez içinde e.', 'Yakalayan bloğun yanına hatanın konacağı kutuyu yaz. Parantez içinde, e harfi.']], i: [['@0', 'isaret', '$yer']]},
    's2-icerde': {c: ['Hatayı teslimatın içinde yakalarsan, parayı alan taraf bozulduğunu duymaz. Korumayı ana fonksiyona taşı.'], i: [['@0', 'isaret', '$yer']]},
    's2-iki': {c: ['Teslimat iki kez çağrılıyor, biri korumanın dışında kalmış. Dışarıdakini sil.']},
    's2-bosyakala': {c: ['Hata sessizce yutuldu, para da geri gelmedi. Bu bloğun içinde parayı geri ver, oyuncuya söyle, günlüğe yaz.'], i: [['@0', 'isaret', '$yer']]},
    's2-eksi': {c: ['Bozulunca bir kez daha para alıyorsun! Geri verirken eksi işareti olmasın.'], i: [['@0:bir', 'fare', 'defter'], ['@0:geri', 'isaret', '$yer']]},
    's2-iade': {c: ['Hata yakalandı! Ama altmış altın hâlâ yok. Yakalayan bloğun başında fiyatı deftere geri ekle.'], i: [['@0:altmış', 'fare', 'defter'], ['@0:yakalayan', 'isaret', '$yer']]},
    's2-miktar': {c: ['Para geri geliyor, ama miktar tutmuyor. Ne kadar aldıysan o kadar ekle, yani fiyat kutusu kadar.'], i: [['@0:miktar', 'fare', 'defter'], ['@0:fiyat', 'fare', '1:FIYAT']]},
    's2-basari': {c: ['Teslimat bozuk ama teslim edildi yazıyor. O mesajı, teslimatın hemen altına, korumanın içine taşı.'], i: [['@0:teslim', 'isaret', '$yer']]},
    's2-soylemedi': {c: ['Para geri geldi! Yalnız oyuncu bunu bilmiyor. Yakalayan bloğa, görevdeki iade mesajını ekle.'], i: [['@0:yakalayan', 'isaret', '$yer'], ['@0:görevdeki', 'fare', 'gorev']]},
    's2-mesaj': {c: ['İade tamam, yalnız mesaj farklı. Görevdeki cümleyi harfi harfine yaz.'], i: [['@0:mesaj', 'fare', 'sohbet'], ['@0:görevdeki', 'fare', 'gorev']]},
    's2-gunluk': {c: ['Oyuncu memnun! Geriye sen kaldın. Yakalayan bloğa, hatayı günlüğe yazan bir satır ekle.'], i: [['@0:yakalayan', 'isaret', '$yer']]},
    's2-duzey': {c: ['Günlüğe yazıyor, ama hata düzeyinde değil. Görevdeki düzeyi kullan.'], i: [['@0', 'isaret', '$yer'], ['@0:görevdeki', 'fare', 'gorev']]},
    's2-yirmi': {c: ['Parası yetmeyen oyuncunun defteri de değişti. Yetiyor mu sorusu, para alınmadan önce olsun ve orada bitirsin.'], i: [['@0:yetiyor', 'isaret', '$yer']]},
    's2-ipucu': {c: ['Para satırına dokunma. Altındaki iki satırı, teslimatı ve başarı mesajını, denenen bloğa al.'], i: [['@0:para', 'fare', '17:s.add'], ['@0:teslimatı', 'isaret', '18:teslimEt(p);']]},
    's2-ipucu2': {c: ['Yakalayan blokta üç iş var. Fiyatı deftere geri ekle, oyuncuya söyle, hatayı günlüğe yaz.'], i: [['@0:fiyatı', 'fare', '1:FIYAT'], ['@0:söyle', 'fare', 'gorev']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, c: [
      ['Teslimatı ve başarı mesajını denenen bloğa alıyorum.', null, 0.2], ['Bozulursa para geri, oyuncuya haber, günlüğe hata.', null, 0.2], ['Çalıştırıyorum. Teslimat olmadı, altın yine yüz!', null, 0.2],
    ], i: [['@0:teslimatı', 'degistir', 18, 'teslimEt(p);', ['', '    try', '    {', '        teslimEt(p);'].join('\n')], ['@0:alıyorum', 'degistir', 22, OLDU, ['    ' + OLDU, '    }'].join('\n')], ['@1:bozulursa', 'ekle', 23, ic(TRY([], GERI, OLMADI, YAZ).slice(3)).join('\n')], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:altın', 'fare', 'defter']]},
    // 3: sunucu ortada kapanırsa
    's3-yakala': {c: ['Yakalamak için ortada bir hata olmalı. Burada hata çıkmadı, bütün program yok oldu. Kapanıştan sonra ne ayakta kalır, onu düşün.']},
    's3-caresiz': {c: ['Çalışmadığı doğru. Ama elin kolun bağlı değil. Kapanınca silinmeyen bir yerimiz var, oraya iz bırakabilirsin.']},
    's3-dogru': {c: ['Evet! Defter kapanıştan sonra da durur. Kapıya not bırakan kargocu gibi, sen de deftere not bırakırsın.']},
    's3-ipucu': {c: ['Sunucu kapanınca çalışan her şey gider. Ama oyuncunun defteri durur.']},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-tablo', DEG(B1, 'minecraft:kalkan', 'minecraft:shield')], ['s1-parantez', DEG(C1, 'isEmpty()', 'isEmpty')], ['s1-yok', K1(YAP, '', ...BOSSA('!esya'), '', AL, VER, ALDIN)], ['s1-ters', DEG(C1, 'esya.isEmpty()', '!esya.isEmpty()')], ['s1-gec', K1(AL, YAP, '', ...BOSSA(), '', VER, ALDIN)], ['s1-durmuyor', C1.filter((x) => !/^ {8}return;/.test(x))], ['s1-soru', K1(YAP, '', AL, VER, ALDIN)],
      ['s1-mesajyok', K1(YAP, '', ...BOSSA(undefined, BOZUK, 'return;'), '', AL, VER, ALDIN)], ['s1-mesaj', DEG(C1, 'Bu ürün şu an satılamıyor.', 'Kalkan bozuk.')], ['s1-gunluk', K1(YAP, '', ...BOSSA(undefined, OZUR, 'return;'), '', AL, VER, ALDIN)], ['s1-duzey', DEG(C1, '.error(', '.warning(')], ['s1-hangi', DEG(C1, BOZUK, 'mappet.getLogger().error("Bozuk ürün");')], ['s1-elma', DEG(C1, 'createItem(urun.id', 'createItem(parca[1]')],
      ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [
      ['s2-ayni', B2], ['s2-tamir', DEG(B2, 'depo = null', 'depo = { kilic: mappet.createItem("minecraft:iron_sword", 1) }')], ['s2-kutusuz', DEG(C2, 'catch (e)', 'catch')], ['s2-icerde', ['var FIYAT = 60;', '', ...F('teslimEt(p)', 'var depo = null;', '', 'try { p.giveItem(depo.kilic); } catch (e) { ' + YAZ + ' }'), ...B2.slice(8)]], ['s2-iki', K2(PARA, '', ...TRY(['teslimEt(p);'], GERI, OLMADI, YAZ), '', 'teslimEt(p);', OLDU)], ['s2-bosyakala', K2(PARA, '', ...TRY(['teslimEt(p);', OLDU]))],
      ['s2-eksi', DEG(C2, GERI, PARA)], ['s2-iade', K2(PARA, '', ...TRY(['teslimEt(p);', OLDU], OLMADI, YAZ))], ['s2-miktar', DEG(C2, GERI, 's.add("altin", 6);')], ['s2-basari', K2(PARA, '', ...TRY(['teslimEt(p);'], GERI, OLMADI, YAZ), '', OLDU)], ['s2-soylemedi', K2(PARA, '', ...TRY(['teslimEt(p);', OLDU], GERI, YAZ))], ['s2-mesaj', DEG(C2, 'Teslimat olmadı, paran iade edildi.', 'Kılıç yok.')], ['s2-gunluk', K2(PARA, '', ...TRY(['teslimEt(p);', OLDU], GERI, OLMADI))], ['s2-duzey', DEG(C2, '.error(', '.info(')],
      ['s2-yirmi', K2(PARA, '', ...TRY(['teslimEt(p);', OLDU], GERI, OLMADI, YAZ)).map((x) => x.replace(' return; }', ' s.add("altin", 5); return; }'))], ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', C2],
    ],
    3: [['s3-yakala', 0], ['s3-ipucu', [['ipucu']]], ['s3-caresiz', 1], ['s3-dogru', 2]],
  },
});
