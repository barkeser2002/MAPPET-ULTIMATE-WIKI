// 70. ders: eski kayıtta olmayan alan. Eski form ve memur, çaya kaç şeker, aynı odanın anahtarı. Biçim: ../OKU.md
import {GIRIS, K, OZET, ders} from './sahne/arac.mjs';
const ic = (s, n = 1) => s.map((x) => (x ? '    '.repeat(n) + x : x)), F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'], BLOK = (bas, ...s) => [bas, '{', ...ic(s), '}'];
const DEG = (l, a, b) => l.map((x) => x.replace(a, () => b));
/** Okunuşu yazılan cümle */
const J = (m, ...ek) => [m, m.replace(/undefined/g, 'andifaynd').replace(/false/g, 'fols').replace(/JSON/g, 'ceyson'), ...ek];
// ---- 1. adım: eksikleri tamamla ----
const VAR1 = 'var VARSAYILAN = { seviye: 1, bildirim: true, rozetSayisi: 0 };', KOY = 'if (kayit[ad] === undefined) kayit[ad] = VARSAYILAN[ad];';
const DON = (...s) => BLOK('for (var ad in VARSAYILAN)', ...s);
const K1 = (...govde) => [VAR1, '', ...F('tamamla(kayit)', ...govde), '', ...F('profilOku(p)', 'var yazi = p.getStates().getString("profil");', '', 'return tamamla(yazi ? JSON.parse(yazi) : {});'), '', ...F('main(c)', 'var p = c.getSubject(),', '    profil = profilOku(p);', '', 'p.send("Seviye " + profil.seviye + ", rozet " + profil.rozetSayisi);')];
const G1 = (...s) => K1(...DON(...s), '', 'return kayit;'), B1 = K1('return kayit;'), C1 = G1(KOY);
// ---- 3. adım: ortak kutu ----
const VAR3 = 'var VARSAYILAN = { seviye: 1, rozetler: [] };', NESNE = 'return { seviye: 1, rozetler: [] };', PUSH = 'benim.rozetler.push("kasif");', MAIN3 = (push = PUSH) => F('main(c)', 'var p = c.getSubject(),', '    benim = tamamla({}),', '    ecenin = tamamla({});', '', push, '', 'p.send("Benim: " + benim.rozetler.length + ", Ece: " + ecenin.rozetler.length);');
const TAM = (kim, once, is = `if (kayit[ad] === undefined) kayit[ad] = ${kim}[ad];`) => F('tamamla(kayit)', ...(once ? [once, ''] : []), ...BLOK(`for (var ad in ${kim})`, is), '', 'return kayit;');
const YENI = F('yeniProfil()', NESNE), AL = 'var bos = yeniProfil();', B3 = [VAR3, '', ...TAM('VARSAYILAN'), '', ...MAIN3()], C3 = [...YENI, '', ...TAM('bos', AL), '', ...MAIN3()];
// ---- Örnekler: rozet sayısı, yol çantası, çay, otel ----
const ROZET = F('main(c)', 'var s = c.getSubject().getStates(),', '    profil = JSON.parse(s.getString("profil"));', '', 'c.send("§6Rozet: §f" + profil.rozetler.length);');
const CANTA = (...s) => ['var OLMALI = { ekmek: 3, mesale: 5, su: 1 };', '', ...F('main(c)', 'var canta = { ekmek: 1 };', '', ...BLOK('for (var ad in OLMALI)', ...s, 'c.send(ad + ": " + canta[ad]);'))], TAMAM = ic(BLOK('if (canta[ad] === undefined)', 'canta[ad] = OLMALI[ad];'), 2).join('\n');
const CAY = [...F('sekerSayisi(cevap)', 'return cevap || 2;'), '', ...F('main(c)', 'c.send("Dört dedim: " + sekerSayisi(4));', 'c.send("Susmuştum: " + sekerSayisi());', 'c.send("Sıfır dedim: " + sekerSayisi(0));')];
const OTEL = ['var ODA = { valiz: [] };', '', ...F('odaVer()', 'return ODA;'), '', ...F('main(c)', 'var ali = odaVer(),', '    can = odaVer();', '', 'ali.valiz.push("kask");', '', 'c.send("Can\'ın odasında: " + can.valiz.length);')];
const ESKI = {defterGoster: true, defter: {profil: '{"seviye":7}'}}, YENIH = {defterGoster: true, defter: {profil: '{"seviye":1,"rozetler":[]}'}}, ECE = {defterGoster: true, oyuncular: ['Ece'], varliklar: []};
// ---- Tahta: iki odalı otel. Kapılar x 2..3 (kırmızı oda) ve x -3..-2 (mavi oda) ----
const KUTU = (blok, [x1, x2], [y1, y2], [z1, z2]) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([...[blok].flat().slice(0, 1), x, y, z, ...[blok].flat().slice(1)]); return l; };
const BINA = [...KUTU('air', [-10, 10], [64, 73], [2, 14]), ...KUTU('quartz_block', [-9, 9], [64, 67], [7, 7]), ...KUTU('stonebrick', [-9, 9], [68, 68], [7, 7]), ...KUTU('quartz_block', [-9, 9], [64, 68], [10, 10]), ...KUTU('sea_lantern', [-4, 4], [67, 67], [9, 9]), ...KUTU('air', [2, 3], [64, 66], [7, 7]), ...KUTU(['wool', 14], [2, 3], [67, 67], [7, 7]), ...KUTU(['wool', 14], [1, 4], [63, 63], [6, 9]), ...KUTU('iron_block', [-3, -2], [64, 66], [7, 7]), ...KUTU(['wool', 11], [-3, -2], [67, 67], [7, 7]), ...KUTU(['wool', 11], [-4, -1], [63, 63], [6, 9])];
const PENCERE = (ek, canlilar, o) => ({t: 'oyun', x: 90, y: 40, w: 1740, h: 760, ad: 'Otel', bak: [[0, 0.5, 0.4, 0, 3, 2]], ek, canlilar, ...o}), SANDIK = ['chest', 3, 64, 9, 2];

export default ders({
  slug: 'eksik-alan', no: 70, seviye: 'zor', baslik: 'Eksik alan ve varsayılan',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 1, kod: B1, ortam: ESKI, duzen: 'esit', on: 0.9, art: 0.7, c: [
      J('Bu oyuncu geçen aydan kalma. Defterinde yalnız seviyesi var. Çalıştırıyorum, rozet undefined!'),
      ['Şimdi bu dersin kodunu koyuyorum. Aynı oyuncu, aynı defter. Rozeti sıfır, seviyesi hâlâ yedi!', null, 0.4],
    ], i: [['@0:defterinde', 'fare', 'defter'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:rozet', 'fare', 'sohbet'], ['@1:kodunu', 'kod', C1], ['@1:koyuyorum', 'fare', '7:kayit'], ['@1:aynı', 'tikla', 'calistir'], ['@1:rozeti', 'fare', 'sohbet'], ['@1:yedi', 'kutla', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: ESKI, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste koca bir nesneyi deftere sığdırdın. Peki yarın o nesneye yeni bir alan eklersen ne olur?',
      'Eski kayıtların eksiğini tamamlayacağız. Sonra da insanı günlerce uğraştıran iki tuzağı göreceğiz.',
    ], perde: {gorsel: GIRIS(70, 'Zor', 'Eksik alan ve varsayılan', [['Eski kaydın eksiğini tamamla', '@1:eski'], ['Tuzak: sıfırı yok sanmak', '@1:sonra'], ['Tuzak: herkese aynı liste', '@1:iki']])}},
    {ad: 'yeni', kisim: 'anlat', bolum: 'Bende çalışıyordu', gosteri: true, adim: 1, kod: ROZET, ortam: YENIH, duzen: 'esit', on: 0.5, art: 0.7, c: [
      'Oyunun çalışıyor, iki yüz oyuncun var. Bugün profile bir rozet listesi ekledin.',
      ['Kendi hesabını sıfırladın, deniyorsun. Rozet sıfır, hiç hata yok. Harika, yayınladın!', null, 0.2],
    ], i: [['@0:rozet', 'fare', '6:rozetler'], ['@1:sıfırladın', 'fare', 'defter'], ['@1:deniyorsun', 'tikla', 'calistir'], ['@1:sıfır,', 'fare', 'sohbet'], ['@1:harika', 'kutla', 'sohbet']]},
    {ad: 'eski', kisim: 'anlat', gosteri: true, adim: 1, kod: ROZET, ortam: ESKI, duzen: 'esit', on: 0.6, art: 0.9, c: [
      ['Sonra eski bir oyuncu giriyor. Kırmızı hata!', null, 0.3],
      'Defterine bak. Kaydı geçen aydan, rozet diye bir şey hiç yazılmamış. Kod da olmayan listenin uzunluğunu soruyor.',
      'Bu hata senin hesabında hiç görünmez. İki yüz eski oyuncunun hepsinde görünür.',
    ], i: [['@0:giriyor', 'tikla', 'calistir'], ['@0:kırmızı', 'fare', 'hata'], ['@1:defterine', 'fare', 'defter'], ['@1:defterine', 'isaret', 'defter', '@1:kod'], ['@1:olmayan', 'fare', '6:rozetler'], ['@1:uzunluğunu', 'fare', '6:length'], ['@2:hepsinde', 'fare', 'hata']]},
    {ad: 'form', kisim: 'anlat', bolum: 'Eski form', gosteri: true, adim: 1, kod: B1, ortam: ESKI, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Okul bu yıl kayıt formuna yeni bir soru ekledi. Geçen yılın formlarında o satır yok.',
      'İyi bir memur eski formu çöpe atmaz. Eksik satırı ekler, yanına herkes için geçerli cevabı yazar.',
      'Dolu satırlara ise hiç dokunmaz. Orada yedi yazıyorsa, yedi kalır.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 370, y: 80, w: 570, baslik: 'Yeni form', gir: 4, isler: [['Seviye: 1', 8], ['Rozet: 0', '@0:yeni']]}, {t: 'kagit', x: 980, y: 80, w: 570, baslik: 'Geçen yılki form', gir: '@0:geçen', isler: [['Seviye: 7', '@0:geçen+6'], ['Rozet: 0', '@1:ekler']], okuma: [[1, '@2:orada']]},
      {t: 'buyuk', y: 660, yazi: 'O satır hiç yok', punto: 130, r: 'pembe', an: '@0:satır', son: '@1:eksik-2'}, {t: 'buyuk', y: 660, yazi: 'Eksikse ekle', punto: 130, r: 'yesil', an: '@1:eksik', son: '@2-4'}, {t: 'buyuk', y: 660, yazi: 'Doluysa dokunma', punto: 130, r: 'mavi', an: '@2:hiç'},
    ]}},
    {ad: 'canta', kisim: 'anlat', bolum: 'Var mı, yok mu', gosteri: true, adim: 1, kod: CANTA(), ortam: {}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Memurluğu bir yol çantasında deneyelim. Üstte çantada olması gerekenler, altta içindeki tek ekmek.',
      J('Bu döngü listedeki adları tek tek veriyor. Çalıştırıyorum. Ekmek bir, ötekiler undefined, yani hiç yok.', 0.2),
      J('Memurun sorusunu ekliyorum. Bu alan undefined ise, listedeki değeri koy.', 0.2),
      ['Yeniden çalıştırıyorum. Meşale beş, su bir. Ekmek ise hâlâ bir, ona dokunmadı!', null, 0.3],
    ], i: [
      ['@0:üstte', 'fare', '1:OLMALI'], ['@0:altta', 'fare', '5:ekmek'], ['@1:döngü', 'fare', '7:ad in'], ['@1:döngü', 'etiket', '7:ad in OLMALI', 'ekmek, mesale, su', 'mavi', '@1:ekmek'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:ötekiler', 'fare', 'sohbet'],
      ['@2:ekliyorum', 'ekle', 8, TAMAM + '\n'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:meşale', 'fare', 'sohbet'], ['@3:dokunmadı', 'kutla', 'sohbet'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Olması gerekenler en üstte. Tamamlayan fonksiyon ise kaydı olduğu gibi geri veriyor.',
      'Her alan için sor. Kayıtta hiç yoksa üstteki değeri koy, varsa dokunma.',
    ], i: [['@0:olması', 'fare', '1:VARSAYILAN'], ['@0:tamamlayan', 'fare', '3:tamamla'], ['@0:tamamlayan', 'isaret', '5:return kayit;'], ['@1:kayıtta', 'fare', 'gorev']]},
    // ---- Birinci tuzak: || ----
    {ad: 'cay', kisim: 'anlat', bolum: 'Kaç şeker?', gosteri: true, adim: 1, kod: CAY, ortam: {}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'İlk tuzak çayda. Garson kaç şeker diye soruyor. Cevap yoksa iki şeker atacak, kısa yoldan yazmış.',
      ['Dört dedim, dört attı. Sustum, iki attı. Sıfır dedim, yine iki attı! Ben sıfır demiştim.', null, 0.3],
      J('Garson sıfırı cevap saymıyor. Doğru soru şu. Cevap gerçekten undefined mı?', 0.2),
      ['Yeniden. Sıfır dedim, sıfır attı. Afiyetle içiyorum!', null, 0.2],
    ], i: [
      ['@0:garson', 'fare', '1:sekerSayisi'], ['@0:iki', 'fare', '3:|| 2'], ['@0:kısa', 'isaret', '3:cevap || 2', '@1:dört'], ['@1:dört', 'tikla', 'calistir'], ['@1:sıfır', 'fare', 'sohbet'], ['@2:sıfırı', 'fare', '3:||'], ['@2:doğru', 'degistir', 3, 'cevap || 2', 'cevap === undefined ? 2 : cevap'],
      ['@3:yeniden', 'tikla', 'calistir'], ['@3:sıfır#2', 'fare', 'sohbet'], ['@3:afiyetle', 'kutla', 'sohbet'],
    ]},
    {ad: 'soru', soru: 2, duzen: 'soru', c: ['Kısa bir soru. Bu satır, canı yoksa yirmi yapsın diye yazılmış. Hangi oyuncuda yanlış çalışır?']},
    {ad: 'bosgibi', kisim: 'anlat', gosteri: true, adim: 1, kod: C1, ortam: ESKI, duzen: 'tahta', on: 0.4, art: 1, c: [
      J('Kısa yolun gözünde dört şey birbirinin aynı. Hiç olmayan, sıfır, boş yazı ve false. Dördünü de ezip geçer.'),
      J('Oysa sıfır can, ölmüş oyuncudur. false, bildirimi bilerek kapatmıştır. İkisi de cevaptır.'),
      'Üç eşittirli soru ise yalnız hiç olmayanı yakalar.',
    ], perde: {gorsel: [
      {t: 'kod', x: 671, y: 70, w: 578, punto: 76, r: 'pembe', an: 6, son: '@2-4', satirlar: ['alan || 20']}, {t: 'kod', x: 488, y: 70, w: 944, punto: 76, r: 'yesil', an: '@2', goster: '@2', satirlar: ['alan === undefined']},
      ...[['yok', '@0:hiç', '20', '@2:yakalar'], ['0', '@0:sıfır', '20!'], ['""', '@0:boş', '20!'], ['false', '@0:false', '20!']].map(([ad, an, d, son], i) => ({t: 'kutu', x: 462 + i * 255, y: 330, boy: 230, ad, r: ['mavi', 'yesil', 'turuncu', 'mor'][i], gir: an, goster: an, deger: [['@0:ezip+' + i * 3, d], ...(i ? [['@2:üç', 'kalır']] : [])]})),
      {t: 'buyuk', y: 800, yazi: 'Hepsini ezer', punto: 100, r: 'pembe', an: '@0:ezip', son: '@1-4'}, {t: 'buyuk', y: 800, yazi: '0 ve false da cevaptır', punto: 100, r: 'sari', an: '@1:oysa', son: '@2-4'}, {t: 'buyuk', y: 800, yazi: 'Yalnız olmayanı doldurur', punto: 100, r: 'yesil', an: '@2:yalnız'},
    ]}},
    // ---- İkinci tuzak: ortak liste ----
    {ad: 'ortak', kisim: 'anlat', bolum: 'Ece’nin rozeti', gosteri: true, adim: 3, kod: B3, ortam: ECE, duzen: 'esit', on: 0.5, art: 0.8, c: [
      'İkinci tuzak daha sinsi. İki profil açılıyor, benimki ve Ece’ninki. Rozeti yalnız kendime takıyorum.',
      ['Çalıştırıyorum. Ece’nin de rozeti oldu! Oysa ona hiç dokunmadım.', null, 0.3],
    ], i: [['@0:benimki', 'fare', '16:benim'], ['@0:ece’ninki', 'fare', '17:ecenin'], ['@0:rozeti', 'fare', '19:benim.rozetler'], ['@0:rozeti', 'isaret', '19:' + PUSH, '@1'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:ece’nin', 'fare', 'sohbet'], ['@1:dokunmadım', 'fare', '17:ecenin']]},
    {ad: 'otel', kisim: 'anlat', bolum: 'Aynı odanın anahtarı', gosteri: true, adim: 3, kod: B3, ortam: ECE, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Kötü bir otel, herkese aynı odanın anahtarını veriyor. Ali valizini bıraktı. Can girdi, valiz karşısında!',
      'Kutular da listenin kendisini tutmaz, anahtarını tutar. İki kutuda aynı anahtar varsa, oda tektir.',
      'İyi otel her gelene yeni bir oda açar. Ali’nin valizi Ali’nin odasında kalır.',
    ], perde: {gorsel: [
      PENCERE([[0, BINA], ['@0:bıraktı', [SANDIK]]], [
        {tur: 'villager', x: 1.6, z: 4.6, yon: 170, ad: 'Ali', yol: [['@0:ali', 1.6, 4.6], ['@0:valizini', 2.6, 7.6], ['@0:can', 2.6, 7.6], ['@0:girdi', 4.8, 5]]},
        {tur: 'zombie', x: -1.4, z: 4.6, yon: 190, ad: 'Can', yol: [['@0:bıraktı', -1.4, 4.6], ['@0:can', 1, 5], ['@0:valiz#2', 2.4, 7.4]], unlem: '@0:karşısında'}], {gir: 2, gizle: '@1-4'}),
      ...[['benim', 500, '@1', 'turuncu'], ['ecenin', 1080, '@1:listenin', 'mor']].map(([ad, x, an, r]) => ({t: 'kutu', x, y: 40, boy: 340, ad, r, gir: an, goster: an, gizle: '@2-4', deger: [['@1:anahtarını', 'oda 7']]})),
      {t: 'kod', x: 565, y: 590, w: 790, punto: 76, r: 'pembe', an: '@1:iki', goster: '@1:iki', gizle: '@2-4', satirlar: ['oda 7: ["kasif"]']},
      PENCERE([[0, [...BINA, SANDIK]], ['@2:yeni', KUTU('air', [-3, -2], [64, 66], [7, 7])]], [{tur: 'villager', x: 1.6, z: 4.6, yon: 170, ad: 'Ali', yol: [['@2:gelene', 1.6, 4.6], ['@2:yeni', 2.6, 7.6]]}, {tur: 'zombie', x: -1, z: 4.6, yon: 190, ad: 'Can', yol: [['@2:oda', -1, 4.6], ['@2:açar+20', -2.1, 7.8]]}], {goster: '@2-4'}),
      ...[['Tek oda, iki misafir', '@0:herkese', '@1-4', 'pembe'], ['Kutuda liste değil, anahtarı var', '@1:listenin', '@1:oda-3', 'sari'], ['Aynı anahtar, aynı oda', '@1:oda', '@2-4', 'pembe'], ['Her gelene yeni oda', '@2:her', undefined, 'yesil']].map(([yazi, an, son, r]) => ({t: 'buyuk', x: 90, w: 1740, y: 850, yazi, punto: 116, r, an, son})),
    ]}},
    {ad: 'oda', kisim: 'anlat', gosteri: true, adim: 3, kod: OTEL, ortam: {}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Oteli yazdım. Tek oda, en üstte bir kez yapılıyor. Çalıştırıyorum, Can’ın odasında bir valiz var.', null, 0.2],
      ['Odayı fonksiyonun içine taşıyorum. Artık her çağrıda yepyeni bir nesne, yepyeni bir liste yapılıyor.', null, 0.3],
      ['Yeniden. Can’ın odası bomboş!', null, 0.2],
    ], i: [
      ['@0:tek', 'fare', '1:ODA'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:can’ın', 'fare', 'sohbet'], ['@1:fonksiyonun', 'degistir', 5, 'ODA', '{ valiz: [] }'], ['@1:taşıyorum', 'degistir', 1, 'var ODA = { valiz: [] };', ''], ['@1:yepyeni', 'fare', '5:{ valiz'], ['@1:yepyeni', 'isaret', '5:{ valiz: [] }', '@2'],
      ['@2:yeniden', 'tikla', 'calistir'], ['@2:odası', 'fare', 'sohbet'], ['@2:bomboş', 'kutla', 'sohbet'],
    ]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 3, kod: B3, ortam: ECE, duzen: 'kod', c: ['Küçük bir deneme. Rozet koduna dönelim. Aynı anahtarı herkese dağıtan satır hangisi? Üstüne dokun.'],
      dokun: {dogru: ['7:if (kayit[ad] === undefined) kayit[ad] = VARSAYILAN[ad];'], yakin: ['1:' + VAR3, '19:' + PUSH], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Üstteki hazır nesneyi, her çağrıda yenisini yapan bir fonksiyona çevir.',
      'Tamamlayan fonksiyon da başında ondan bir tane alsın. Rozet yalnız sana gelsin.',
    ], i: [['@0:hazır', 'fare', '1:VARSAYILAN'], ['@0:hazır', 'isaret', '1:' + VAR3], ['@0:fonksiyona', 'fare', 'gorev'], ['@1:başında', 'fare', '5:for']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: ECE, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Eski kayıt her zaman eksik gelebilir. Okur okumaz tamamla.',
      J('Hiç yok mu sorusunu undefined ile sor. Kısa yol sıfırı ezer.'),
      'Varsayılan listeyi, her seferinde yeniden yapan bir fonksiyondan al.',
      'Bir alanı kaldıracaksan, kayıtta kalsın. Yalnız onu okuyan satırları sil.',
    ], perde: {gorsel: OZET([['Okur okumaz tamamla.', '@0:okur'], ['=== undefined diye sor, || deme.', '@1'], ['Varsayılanı fonksiyondan al.', '@2'], ['Eski alan kayıtta dursun.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık en eski oyuncun bile sorunsuz giriyor, eline sağlık! Bugün alan eksikti. Sıradaki derste alan yerinde duracak, ama biçimi baştan sona değişmiş olacak.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-izle', hicsohbet: 's1-izle'},
      durum: [
        {hata: null, kod: 'Object\\.assign|\\.\\.\\.', ad: 's1-yeni', yer: '~Object.assign'}, {hata: null, yok: 'return\\s+kayit|return\\s+VARSAYILAN', ad: 's1-don', yer: '~function tamamla', yazi: 'En sonda: return kayit;'}, {hata: null, kod: 'return\\s+VARSAYILAN', ad: 's1-varsayilan', yer: '~return VARSAYILAN'},
        {hata: null, kod: 'kayit\\.ad\\b|VARSAYILAN\\.ad\\b', ad: 's1-nokta', yer: '~.ad', yazi: 'Kutudaki ad için: kayit[ad]'}, {hata: null, kod: '\\bin\\s+kayit', ad: 's1-kayittan', yer: '~in kayit', yazi: 'for (var ad in VARSAYILAN)'}, {hata: null, kod: 'VARSAYILAN\\[ad\\]\\s*=[^=]', ad: 's1-yon', yer: '~VARSAYILAN[ad] ='},
        {hata: null, kod: '={2,3}\\s*["\']undefined', yok: 'typeof', ad: 's1-tirnak', yer: '~"undefined"'}, {hata: null, kod: 'kayit\\[ad\\]\\s*={3}\\s*null', ad: 's1-null', yer: '~null'}, {neden: 'false yapmıştı', kod: '\\|\\|', ad: 's1-veya', yer: '~||', iyi: true, yazi: 'if (kayit[ad] === undefined) ...'},
        {neden: 'false yapmıştı', kod: '!\\s*kayit\\[|kayit\\[ad\\]\\s*(={2,3}|!=)\\s*(false|0|"")', ad: 's1-unlem', yer: '~if (', iyi: true, yazi: 'if (kayit[ad] === undefined) ...'}, {neden: 'yalnız seviye 7', kod: 'kayit\\[ad\\]\\s*!==?\\s*undefined', ad: 's1-ters', yer: '~!='}, {neden: 'yalnız seviye 7', kod: 'for[^}]*return\\s+kayit', ad: 's1-erken', yer: '~return kayit'},
        {neden: 'yalnız seviye 7', kod: 'kayit\\[ad\\]\\s*=\\s*VARSAYILAN', yok: '\\bif\\b', ad: 's1-ezer', yer: '~kayit[ad] ='}, {neden: 'Hiç kaydı', kod: 'kayit\\.\\w+\\s*=', ad: 's1-tek', yer: '~kayit.', iyi: true},
      ],
    },
    2: {dogru: ['s2-dogru'], soru: ['s2-yok', 's2-dogru', 's2-cok'], ipucu: ['s2-ipucu']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-izle', hicsohbet: 's3-izle'},
      durum: [
        {hata: null, kod: 'return\\s*\\n\\s*\\{', ad: 's3-satir', yer: '~return', yazi: 'Aynı satırda: return { seviye: 1, rozetler: [] };'}, {hata: null, kod: 'return\\s+VARSAYILAN', ad: 's3-ayniliste', yer: '~return VARSAYILAN', yazi: NESNE}, {hata: null, kod: '(^|\\n)var\\s+\\w+\\s*=\\s*yeniProfil\\s*\\(', ad: 's3-birkez', yer: '~yeniProfil();'},
        {hata: null, kod: 'yeniProfil\\s*[;),\\[]', ad: 's3-parantez', yer: '~yeniProfil;', yazi: 'Çağırmak için: yeniProfil()'}, {hata: true, kod: 'yeniProfil', yok: 'yeniProfil\\(\\)\\s*\\{[^}]*return', ad: 's3-donmuyor', yer: '~function yeniProfil', yazi: NESNE}, {hata: true, kod: '(in|=)\\s+VARSAYILAN', yok: 'var\\s+VARSAYILAN', ad: 's3-eski', yer: '~VARSAYILAN', iyi: true},
        {neden: 'Benim 1', kod: 'function\\s+yeniProfil', yok: '(=|in|return)\\s*yeniProfil\\s*\\(', ad: 's3-cagirmadin', yer: '~VARSAYILAN[ad]', iyi: true}, {kod: '(benim|ecenin)\\.rozetler\\s*=|(benim|ecenin)\\s*=\\s*\\{', ad: 's3-main', yer: '~.rozetler ='}, {neden: 'listesi değişti', ad: 's3-ezdi', yer: '~kayit[ad] ='},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Bu satır listenin kopyasını değil, anahtarını veriyor. Herkes aynı odaya giriyor.'], i: [['@0:anahtarını', 'fare', '7:VARSAYILAN']]},
    'dokun-yakin': {c: ['Bu satır listeye dokunuyor, ama dağıtan o değil. Kaydın içine koyma işini yapan satırı ara.'], i: [['@0:koyma', 'odak', [5, 6, 7, 8]]]},
    'dokun-uzak': {c: ['Orada liste el değiştirmiyor. Üstteki listeyi alıp kayda koyan satır hangisi?'], i: [['@0:üstteki', 'odak', [5, 6, 7, 8]]]},
    // 1: eksikleri tamamla
    's1-dogru': {c: ['Eski oyuncunun yedisi yerinde, rozeti de oldu. Yeni oyuncu bile aynı kapıdan geçiyor!'], i: [['@0', 'kutla', 'sohbet'], ['@0:yedisi', 'fare', 'sohbet']]},
    's1-ayni': {c: [J('Kayıt geldiği gibi dönüyor, rozet hâlâ undefined. Geri vermeden önce, olması gerekenleri tek tek dolaş.')], i: [['@0:kayıt', 'fare', 'sohbet'], ['@0:geri', 'isaret', '5:']]},
    's1-yeni': {c: ['Bu kısa yazım yeni JavaScript işi, Mappet’in motorunda yok. Döngüyle tek tek dolaş.'].map((x) => [x, x.replace('JavaScript', 'cavaskript').replace('Mappet’in', 'mappetin')]), i: [['@0', 'isaret', '$yer']]},
    's1-don': {c: ['Kaydı tamamladın, ama geri vermedin. Fonksiyonun en sonunda kaydı döndür.'], i: [['@0', 'isaret', '$yer']]},
    's1-varsayilan': {c: ['Hazır nesneyi geri veriyorsun, oyuncunun kendi seviyesi kayboluyor. Geri dönen, tamamlanmış kayıt olsun.'], i: [['@0', 'isaret', '$yer']]},
    's1-nokta': {c: ['Noktadan sonra yazınca, adı ad olan bir alan aranır. Kutunun içindeki ad için köşeli parantez kullan.'], i: [['@0', 'isaret', '$yer']]},
    's1-kayittan': {c: ['Kaydın içinde dolaşırsan eksik alana hiç uğramazsın, çünkü o orada yok. Olması gerekenlerin içinde dolaş.'], i: [['@0', 'isaret', '$yer'], ['@0:olması', 'fare', '1:VARSAYILAN']]},
    's1-yon': {c: ['Yön ters. Oyuncunun kaydı değil, hazır nesne değişiyor. Eşittirin soluna kaydı yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-tirnak': {c: [J('Tırnak içindeki undefined bir yazıdır, alan ona hiç eşit olmaz. Tırnaksız yaz.')], i: [['@0', 'isaret', '$yer']]},
    's1-null': {c: [['Olmayan alan null değildir, hiç yoktur. Çantadaki soruyu hatırla ve onu kullan.', 'Olmayan alan nal değildir, hiç yoktur. Çantadaki soruyu hatırla ve onu kullan.']], i: [['@0', 'isaret', '$yer']]},
    's1-veya': {c: ['Seviye ve rozet tamam! Ama bildirimi bilerek kapatmış oyuncununki yine açıldı. Kısa yol yerine, alan hiç yok mu diye sor.'], i: [['@0:kısa', 'isaret', '$yer']]},
    's1-unlem': {c: ['Seviye ve rozet tamam! Ama kapalı bildirimi de yok saydın. Alanın gerçekten hiç olmadığını sor.'], i: [['@0:alanın', 'isaret', '$yer']]},
    's1-ters': {c: ['Şart ters. Dolu alanları eziyor, boşları bırakıyor. Yoksa koy, varsa bırak.'], i: [['@0', 'isaret', '$yer']]},
    's1-erken': {c: ['Kaydı döngünün içinde geri veriyorsun, daha ilk alanda iş bitiyor. O satırı döngünün altına taşı.'], i: [['@0', 'isaret', '$yer']]},
    's1-ezer': {c: ['Hepsini koydun, dolu olanları da. Yedinci seviye bire düştü! Koymadan önce, alan yok mu diye sor.'], i: [['@0:yedinci', 'fare', 'sohbet'], ['@0:koymadan', 'isaret', '$yer']]},
    's1-tek': {c: ['Bu oyuncu kurtuldu! Ama başka bir alan eksikse yine kalır. Tek tek yazma, döngüyle bütün adları dolaş.'], i: [['@0:tek', 'isaret', '$yer']]},
    's1-izle': {c: ['Yedinci seviye kalmalı, rozet sıfır olmalı. Döngüde yalnız hiç olmayan alana değer koy.'], i: [['@0:yedinci', 'fare', 'sohbet']]},
    's1-ipucu': {c: ['Yol çantasını hatırla. Döngü adları tek tek veriyordu, sen her ad için kayda bakıyordun.'], i: [['@0:döngü', 'fare', '1:VARSAYILAN'], ['@0:kayda', 'isaret', '5:']]},
    's1-ipucu2': {c: [J('Döngünün içinde tek satır yeter. Kayıttaki alan undefined ise, hazır nesnedeki değeri ona ver.')], i: [['@0:tek', 'isaret', '5:']]},
    's1-goster': {gosteri: true, kod: B1, ortam: ESKI, c: [
      ['Olması gerekenleri tek tek dolaşıyorum. Kayıtta yoksa koy.', null, 0.2], ['Çalıştırıyorum. Seviye yedi kaldı, rozet sıfır oldu!', null, 0.3],
    ], i: [['@0:tek', 'ekle', 4, [...ic(DON(KOY)), ''].join('\n')], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:seviye', 'fare', 'sohbet'], ['@1:oldu', 'kutla', 'sohbet']]},
    // 2: veya tuzağı
    's2-yok': {c: ['O oyuncuda doğru çalışır. Sustuğumda garson iki şeker atmıştı, burada da yirmi gelir.']},
    's2-dogru': {c: ['Evet! Sıfır da bir cevaptır. Ölmüş oyuncu, bu satır yüzünden yirmi canla dirilir.']},
    's2-cok': {c: ['Otuz beş dolu bir değer, olduğu gibi kalır. Dört şeker dediğimde de dört gelmişti.']},
    's2-ipucu': {c: ['Garsonu hatırla. Dört deyince dört attı, susunca iki attı. Hangi cevabımı duymadı?']},
    // 3: ortak liste
    's3-dogru': {c: ['Rozet yalnız sende! Her oyuncu kendi odasına giriyor. Bu hatayı canlı sunucuda bulmak günler sürerdi.'], i: [['@0', 'kutla', 'sohbet'], ['@0:yalnız', 'fare', 'sohbet']]},
    's3-ayni': {c: ['Ece hâlâ senin rozetini takıyor, çünkü tek liste var. Üstteki nesneyi bir fonksiyonun içine taşı.'], i: [['@0:ece', 'fare', 'sohbet'], ['@0:üstteki', 'isaret', '1:']]},
    's3-satir': {c: [['Geri ver sözü satır sonunda yalnız kalınca, orada biter ve boş döner. Süslü parantezi aynı satıra çek.', null]], i: [['@0', 'isaret', '$yer']]},
    's3-ayniliste': {c: ['Fonksiyon yazdın, ama yine aynı nesnenin anahtarını veriyor. Süslü parantezli nesneyi doğrudan içinde yap.'], i: [['@0', 'isaret', '$yer']]},
    's3-birkez': {c: ['Fonksiyonu en üstte bir kez çağırmışsın, yine tek oda açılıyor. Çağrıyı tamamlayan fonksiyonun içine taşı.'], i: [['@0', 'isaret', '$yer'], ['@0:tamamlayan', 'fare', 'gorev']]},
    's3-parantez': {c: ['Fonksiyonun adını yazdın, ama çağırmadın. Yanına aç kapa parantez koy.'], i: [['@0', 'isaret', '$yer']]},
    's3-donmuyor': {c: ['Yeni fonksiyon nesneyi geri vermiyor, elin boş kalıyor. İçinde nesneyi döndür.'], i: [['@0', 'isaret', '$yer']]},
    's3-eski': {c: ['Fonksiyon hazır, eski nesne de gitmiş! Aşağısı hâlâ eski adı arıyor. Başta yenisini bir kutuya al, onu kullan.'], i: [['@0:eski#2', 'isaret', '$yer']]},
    's3-cagirmadin': {c: ['Fonksiyon güzel, ama henüz kullanan yok. Tamamlayan fonksiyon değerleri ondan alsın.'], i: [['@0:değerleri', 'isaret', '$yer']]},
    's3-main': {c: ['Burada düzeltirsen yalnız bu iki profil düzelir, sonrakiler yine aynı listeyi alır. Alttaki kısmı geri getir, üstteki nesneyi değiştir.'], i: [['@0', 'isaret', '$yer'], ['@0:üstteki', 'fare', '1:']]},
    's3-ezdi': {c: ['Yeni oyuncular temiz! Ama rozeti olan oyuncunun listesi gitti. Yalnız hiç yoksa koy şartını geri getir.'], i: [['@0:yalnız', 'isaret', '$yer']]},
    's3-izle': {c: ['Bende bir, Ece’de sıfır olmalı. Her çağrıda yeni liste yapılıyor mu, ona bak.'], i: [['@0:bende', 'fare', 'sohbet']]},
    's3-ipucu': {c: ['Oteli hatırla. Odayı üstten alıp fonksiyonun içine koyduk. Üstteki nesneyi de yeni profil adlı bir fonksiyon döndürsün.'], i: [['@0:üstteki', 'isaret', '1:']]},
    's3-ipucu2': {c: ['Tamamlayan fonksiyonun ilk satırında yeni bir profil al, bir kutuya koy. Döngü o kutunun üstünde dönsün.'], i: [['@0:ilk', 'isaret', '5:for'], ['@0:döngü', 'fare', '5:VARSAYILAN']]},
    's3-goster': {gosteri: true, kod: B3, ortam: ECE, c: [
      ['Hazır nesneyi fonksiyona çeviriyorum. Her çağrıda yenisi.', null, 0.2], ['Başta bir tane alıyorum, döngü artık onu kullanıyor.', null, 0.2], ['Çalıştırıyorum. Bende bir, Ece’de sıfır!', null, 0.3],
    ], i: [
      ['@0:fonksiyona', 'degistir', 1, VAR3, YENI.join('\n')], ['@1:alıyorum', 'ekle', 7, '    ' + AL + '\n'], ['@1:döngü', 'degistir', 10, 'VARSAYILAN', 'bos'], ['@1:onu', 'degistir', 12, 'VARSAYILAN', 'bos'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:bende', 'fare', 'sohbet'], ['@2:sıfır', 'kutla', 'sohbet'],
    ]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-yeni', K1('return Object.assign({}, VARSAYILAN, kayit);')], ['s1-don', K1(...DON(KOY))], ['s1-varsayilan', K1(...DON(KOY), '', 'return VARSAYILAN;')], ['s1-nokta', G1('if (kayit.ad === undefined) kayit.ad = VARSAYILAN.ad;')], ['s1-kayittan', DEG(C1, 'ad in VARSAYILAN', 'ad in kayit')], ['s1-yon', G1('if (kayit[ad] === undefined) VARSAYILAN[ad] = kayit[ad];')],
      ['s1-tirnak', G1(KOY.replace('undefined', '"undefined"'))], ['s1-null', G1(KOY.replace('undefined', 'null'))], ['s1-veya', G1('kayit[ad] = kayit[ad] || VARSAYILAN[ad];')], ['s1-unlem', G1('if (!kayit[ad]) kayit[ad] = VARSAYILAN[ad];')], ['s1-ters', G1(KOY.replace('===', '!=='))], ['s1-erken', K1(...DON(KOY, 'return kayit;'))], ['s1-ezer', G1('kayit[ad] = VARSAYILAN[ad];')],
      ['s1-tek', K1('if (kayit.rozetSayisi === undefined) kayit.rozetSayisi = 0;', '', 'return kayit;')], ['s1-izle', G1('if (kayit[ad] === undefined) kayit[ad] = 1;')], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [['s2-yok', 0], ['s2-ipucu', [['ipucu']]], ['s2-cok', 2], ['s2-dogru', 1]],
    3: [
      ['s3-ayni', B3], ['s3-satir', [...F('yeniProfil()', 'return', '{', '    seviye: 1, rozetler: []', '};'), ...C3.slice(4)]], ['s3-ayniliste', [VAR3, '', ...DEG(C3, NESNE, 'return VARSAYILAN;')]], ['s3-birkez', [...YENI, '', AL, '', ...TAM('bos'), '', ...MAIN3()]], ['s3-parantez', DEG(C3, AL, 'var bos = yeniProfil;')], ['s3-donmuyor', DEG(C3, NESNE, 'var yeni = { seviye: 1, rozetler: [] };')],
      ['s3-eski', [...YENI, '', ...TAM('VARSAYILAN'), '', ...MAIN3()]], ['s3-cagirmadin', [VAR3, '', ...YENI, '', ...TAM('VARSAYILAN'), '', ...MAIN3()]], ['s3-main', [VAR3, '', ...TAM('VARSAYILAN'), '', ...MAIN3('benim.rozetler = ["kasif"];')]], ['s3-ezdi', [...YENI, '', ...TAM('bos', AL, 'kayit[ad] = bos[ad];'), '', ...MAIN3()]],
      ['s3-izle', DEG(C3, 'push("kasif")', 'push("kasif", "usta")')], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
