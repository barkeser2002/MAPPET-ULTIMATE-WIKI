// 39. ders: durum satırı, yayıcı, şalter, koşullu model, durum değişti olayı. Biçim: ../OKU.md (panel adımları)
import {GIRIS, OZET, S, ders} from './sahne/arac.mjs';
const X = (a, b) => Array.from({length: b - a + 1}, (_, i) => a + i);
/** Adımların "bloklar" listesi: taş kapı, arkasında oda. uc: son adımdaki üç renkli şalterin duvarı */
const BLOKLAR = (uc) => [
  ...X(-6, 6).flatMap((x) => X(64, x % 2 ? 67 : 68).filter((y) => !(x === 0 && y < 66 || x === 1 && (y === 65 || y === 66) || x === 3 && y === 65 || uc && x > 2 && x < 6 && (y === 65 || y === 66))).map((y) => ['stonebrick', x, y, 6])),
  ['iron_door', 0, 64, 6], ['iron_door', 0, 65, 6], ['redstone_lamp', 1, 66, 6], ...(uc ? [['wool', 3, 66, 6, 5], ['wool', 4, 66, 6, 14], ['wool', 5, 66, 6, 11]] : []),
  ...X(7, 11).flatMap((z) => [...X(64, 66).flatMap((y) => [['stonebrick', -3, y, z], ['stonebrick', 3, y, z]]), ...X(-3, 3).map((x) => ['planks', x, 67, z])]),
  ...X(-3, 3).flatMap((x) => X(64, 66).map((y) => ['stonebrick', x, y, 12])), ['gold_block', -1, 64, 11], ['diamond_block', 0, 64, 11], ['gold_block', 1, 64, 11], ['glowstone', 0, 65, 11], ['glowstone', -2, 66, 8], ['glowstone', 2, 66, 8],
];
const O = (kontrol, kip = 1, ek = {}) => ({kip, kontrol, defterGoster: true, konum: [1, -0.5], bloklar: BLOKLAR(), varliklar: [], ...ek});
const O1 = O([]), O2 = O(['blok:0']), O3 = O(['blok:1', 'sol:1', 'kip']), O4 = O(['blok:2', 'blok:1', 'sol:1', 'kip']), O6 = O(['blok:1', 'sol:1', 'kip', 'sohbet'], 0), O7 = O(['blok:1', 'blok:2', 'blok:3'], 0, {konum: [2.5, -0.5], bloklar: BLOKLAR(1)});
// Dünyadaki bloklar
const SART = (ad) => `state("${ad}", "~") == 1`, IF = (ifade) => ({kip: 'ifade', bloklar: [], ifade});
const YAY = (ifade, y = 65, ad = 'Yayıcı') => ({id: 'emitter', ad, x: 1, y, z: 6, kosul: IF(ifade), yaricap: 0, siklik: 5, kapat: false});
const DUR = (anahtar, deger) => ({tur: 'state', siklik: 1, mod: 'ayarla', anahtar, deger, hedef: 'global'}), BETIK = (ad, fonksiyon = '') => ({tur: 'script', siklik: 1, ad, fonksiyon, satirici: false, kod: ''});
const SALTER = (ad) => ({id: 'trigger', ad: 'Şalter', sagYazi: 'Şaltere sağ tık', solYazi: 'Şaltere sol tık', x: 3, y: 65, z: 6, sol: ad ? [DUR(ad, '0')] : [], sag: ad ? [DUR(ad, '1')] : [], carpisir: true});
const POZ = (p) => `{Name:"blockbuster.fred",Skin:"b.a:fred/skins/muhafiz.png",Pose:"${p}"}`, INIK = POZ('kilic_inik'), TAVUK = '{Name:"minecraft:chicken"}';
const KBLOK = (id) => ({kip: 'kosul', bloklar: [{tur: 'state', degil: false, veya: false, id, kiyas: '==', deger: 1, metin: '', hedef: 'global'}], ifade: ''});
const HEYKEL = (...ek) => ({id: 'condition_model', ad: 'Muhafız heykeli', x: -2, y: 64, z: 5, yaw: 180, siklik: 1, modeller: [{morph: POZ('kilic_havada'), kosul: IF('1')}, ...ek]});
const IKILI = {morph: INIK, kosul: KBLOK('kapi_acik')};
const KAPI = SART('kapi_acik'), ISIK = SART('isik');
const G1 = {blocks: [YAY(KAPI), SALTER(), HEYKEL()]}, G2 = {blocks: [YAY(''), SALTER(), HEYKEL()]}, G3 = {blocks: [YAY(KAPI), SALTER(), HEYKEL()]}, G4 = {blocks: [YAY(KAPI), SALTER('kapi_acik'), HEYKEL()]}, G4B = {blocks: [YAY(KAPI), SALTER('kapi_acik'), HEYKEL(IKILI)]};
// Gösterilerdeki benzer örnek: lambanın üstünde ayrı bir yayıcı, satırı "isik"
const D = (ifade, salter, ...ek) => ({blocks: [YAY(ifade, 67, 'Işık yayıcısı'), SALTER(salter), HEYKEL(...ek), YAY(KAPI)]});
// Durum değişince konuşan scriptler
const DUYUR = ['', 'function duyur(c, yazi)', '{', '    var hepsi = c.getServer().getAllPlayers();', '', '    for (var i = 0; i < hepsi.size(); i++)', '    {', '        hepsi.get(i).send(yazi);', '    }', '}'];
const HABER = ['function main(c)', '{', '    if (c.getValue("current") === 1)', '    {', '        duyur(c, "§aKapı açıldı!");', '    }', '    else', '    {', '        duyur(c, "§cKapı kapandı.");', '    }', '}', ...DUYUR];
const SUZ = ['    if (c.getValue("key") !== "kapi_acik")', '    {', '        return;', '    }', ''], HABER2 = [...HABER.slice(0, 2), ...SUZ, ...HABER.slice(2)];
const suz = (f) => [...HABER.slice(0, 2), ...f(SUZ), ...HABER.slice(2)];
const IZLE = ['function main(c)', '{', '    var satir = c.getValue("key");', '', '    c.getServer().getAllPlayers().get(0).send("§e" + satir + " §fdeğişti");', '}'], YALNIZ = '    if (satir !== "puan") return;';
const G6 = {...G4B, ...S({haber: HABER})}, G6I = {...G4B, ...S({izle: IZLE})}, PUAN = '/mp state add @s puan 5';
// Üç şalter
const SIRA = (...ic) => ['// Doğru sıra: yeşil, kırmızı, mavi', 'function yesil(c)', '{', '    bas(c, 1);', '}', '', 'function kirmizi(c)', '{', '    bas(c, 2);', '}', '', 'function mavi(c)', '{', '    bas(c, 3);', '}', '', 'function bas(c, no)', '{', '    var defter = c.getServer().getStates();', '    var sira = defter.getNumber("sira");   // kaç şalter doğru indirildi', '', ...ic, '}'];
const NOT7 = '    // Sıradaki doğru şalter mi? Değilse baştan başlasın.', KARAR = ['    if (no === sira + 1)', '    {', '        defter.setNumber("sira", no);', '    }', '    else', '    {', '        defter.setNumber("sira", 0);', '    }'];
const RENK = (ad, x, f) => ({id: 'trigger', ad, sagYazi: ad + ' şalter', solYazi: '', x, y: 65, z: 6, sol: [], sag: [BETIK('salter', f)], carpisir: true});
const G7 = (...ic) => ({blocks: [YAY('state("sira", "~") == 3'), RENK('Yeşil', 3, 'yesil'), RENK('Kırmızı', 4, 'kirmizi'), RENK('Mavi', 5, 'mavi')], ...S({salter: SIRA(...ic)})});
// Tahtadaki kapı: adımdaki dünyanın aynısı. AC3 açar, KA3 kapatır
const DUV3 = [...X(64, 66).map((y) => ['air', 2, y, 4]), ...BLOKLAR(), ['mappet:emitter', 1, 65, 6, 0], ['mappet:trigger', 3, 65, 6]], AC3 = [['iron_door', 0, 64, 6, 4], ['iron_door', 0, 65, 6, 4], ['lit_redstone_lamp', 1, 66, 6], ['mappet:emitter', 1, 65, 6, 1]], KA3 = [['iron_door', 0, 64, 6, 0], ['iron_door', 0, 65, 6, 0], ['redstone_lamp', 1, 66, 6], ['mappet:emitter', 1, 65, 6, 0]];
const MUH = {tur: 'player', x: -1.5, z: 5, yon: 180, el: 'iron_sword'}, KAPI3 = (...ek) => ({ek: [[0, DUV3], ...ek], bak: [[0, 0.9, 0.6, 0, 3]], canlilar: [MUH]});
const UC3 = [...DUV3.slice(0, 3), ...BLOKLAR(1), ['mappet:emitter', 1, 65, 6, 0], ...[3, 4, 5].map((x) => ['mappet:trigger', x, 65, 6])];
// Panelde sık yapılan işler
const DURUM = (z, ad) => [[z, 'panelyaz', 'durum/ad', ad], [z + '+4', 'panelyaz', 'durum/deger', '1', 1], [z + '+8', 'panelbas', 'durum+']];
// Kurulumun JSON yazısında yayıcının ifadesi
const YF = '"ad":"Yayıcı"[^\\[]*\\[\\],"ifade":"', TT = '\\\\"', SATIR = `state\\(${TT}kapi_acik${TT}`;
const HED = '[^}]*"hedef":"(?!global)', SAG = '"sag":\\[[^\\]]*', SOL = '"sol":\\[[^\\]]*';

export default ders({
  slug: 'dunya-durumlari', no: 39, seviye: 'orta', baslik: 'Durum bloğu, yayıcı ve koşullu model',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 4, kurulum: G4B, ortam: {...O4, kip: 0}, duzen: 'oyun', on: 0.9, art: 1, c: [
      'Bu dersin sonunda, duvardaki tek bir şalter bütün kapıyı yönetecek.',
      ['Şaltere sağ tıklıyorum. Kapı açıldı, lamba yandı, muhafız kılıcını indirdi!', null, 0.3],
      ['Sol tıklıyorum, hepsi geri döndü. Aralarında ne kablo var, ne de script.', null, 0.6],
    ], i: [['@0:tek', 'fare', 'panel:blok/1'], ['@1:tıklıyorum', 'panelbas', 'blok/1'], ['@1:lamba', 'fare', 'oyun'], ['@1:indirdi', 'kutla', 'oyun'], ['@2:tıklıyorum', 'panelbas', 'sol/1'], ['@2:aralarında', 'fare', 'defter']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: G1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Sır, sunucunun defterinde. Defteri zaten tanıyorsun, bugün dünyadaki blokları ona bağlayacağız.',
      'Satırı panelden yazacağız, yayıcı ve şalter kuracağız, heykele koşul vereceğiz. En sonda üç şalterli bir bulmaca var.',
    ], perde: {gorsel: GIRIS(39, 'Orta', 'Durum bloğu, yayıcı ve koşullu model', [['Satırı panelden yazmak', '@1:satırı'], ['Yayıcı ve şalter', '@1:yayıcı'], ['Koşullu heykel', '@1:heykele'], ['Üç şalterli bulmaca', '@1:üç']])}},
    {ad: 'pano', kisim: 'anlat', bolum: 'Sunucunun defteri', gosteri: true, adim: 1, kurulum: G1, ortam: O1, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Köy meydanındaki ilan panosunu düşün. Muhtar bir satır yazar, kimin okuyacağını bilmez. Fırıncı da bakar, çoban da, bekçi de.',
      'Defter de böyle. Şalter tek satır yazar, kapı, lamba ve heykel o satıra bakar.',
      'Yarın beşinci bir şey eklersen, şaltere hiç dokunmazsın.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 110, y: 170, w: 760, baslik: 'İlan panosu', gir: 4, gizle: '@1-6', isler: [['Bugün pazar kuruldu', '@0:yazar']], okuma: [[1, '@0:fırıncı']]},
      {t: 'oyun', x: 940, y: 120, w: 880, h: 680, ad: 'Köy meydanı', gizle: '@1-6', bak: [[0, 0.5, 3, 0, 5]], canlilar: [{tur: 'player', ad: 'Fırıncı', x: 2.6, z: 8, yon: 180, salla: ['@0:fırıncı']}, {tur: 'villager', ad: 'Çoban', x: 0.4, z: 8.4, yon: 180, unlem: '@0:çoban'}, {tur: 'player', ad: 'Bekçi', x: -1.8, z: 8, yon: 180, el: 'iron_sword', salla: ['@0:bekçi']}]},
      {t: 'kutu', x: 260, y: 150, boy: 430, ad: 'kapi_acik', r: 'yesil', gir: '@1', goster: '@1', deger: [['@1', '0'], ['@1:yazar', '1']]},
      {t: 'oyun', x: 880, y: 110, w: 940, h: 700, ad: 'Kale kapısı', goster: '@1', ...KAPI3(['@1:satıra', AC3])},
      {t: 'buyuk', x: 60, w: 840, y: 830, yazi: 'Yeni şey, aynı satır', punto: 74, r: 'sari', an: '@2:beşinci'},
    ]}},
    {ad: 'satir', kisim: 'anlat', gosteri: true, adim: 1, kurulum: D(ISIK), ortam: O1, panel: 'settings/durumlar', duzen: 'oyun', on: 0.5, art: 1, c: [
      'Satırı panelden elle de yazabilirsin. Yeri, sunucu ayarları içindeki durumlar. Üstteki kutu, kimin defteri olduğunu söyler.',
      ['Işık adında bir satır ekliyorum, Türkçe harf kullanmıyorum. Değeri bir.', null, 0.2],
      ['Paneli kapatıyorum. Kapının yanındaki lamba yandı!', null, 0.3],
    ], i: [['@0:durumlar', 'fare', 'panel:kayit/durumlar'], ['@0:üstteki', 'fare', 'panel:durum/kimin'], ['@0:üstteki', 'isaret', 'panel:durum/kimin', '@1'], ...DURUM('@1:ışık', 'isik'), ['@2:kapatıyorum', 'panelkapat'], ['@2:lamba', 'kamera', {x: 1.4, z: 2.4, yon: 0, egim: -2}, 1.2], ['@2:yandı', 'fare', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Şimdi kapının satırını ekle, değeri bir olsun. Adı görevde yazıyor.',
      'Üstteki kutu sunucu durumlarında kalsın.',
    ], i: [['@0:sende', 'panelbas', 'kayit/durumlar'], ['@0:kapının', 'fare', 'panel:durum/ad'], ['@0:kapının', 'isaret', 'panel:durum/ad'], ['@0:adı', 'fare', 'gorev'], ['@1:üstteki', 'fare', 'panel:durum/kimin']]},
    {ad: 'yayici', bolum: 'Yayıcı', gosteri: true, adim: 2, kurulum: D(''), ortam: O2, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Peki lamba o satırı nasıl gördü? Duvarda bir yayıcı var. Panoyu gözleyen bir bekçi gibi, şartı tutunca kızıltaş sinyali verir.',
      'Sinyal yanındaki her şeye gider. Kapıyı da açar, lambayı da yakar.',
      'Dikkat, koşulu boş olan yayıcı hiç çalışmaz. Bölgede boş koşul hep açık demekti, burada tam tersi.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 110, w: 1000, h: 740, ad: 'Kapının yanındaki yayıcı', ...KAPI3(['@1:sinyal+4', AC3]), bak: [[0, 0.9, 2.6, 0, -4]], hedef: {id: 'mappet:emitter', x: 1, y: 65, z: 6, bas: '@0:yayıcı', son: '@1'}, parcacik: [['@1:sinyal', 'reddust', 1.5, 65.8, 5.8, 14, 0.4, 0]]},
      {t: 'kagit', x: 1170, y: 120, w: 660, baslik: 'Yayıcının işi', gir: '@0:duvarda', goster: '@0:duvarda', isler: [['Deftere bak', '@0:gözleyen'], ['Şart tuttu mu?', '@0:şartı'], ['Sinyal ver', '@0:kızıltaş']], okuma: [[1, '@0:gözleyen'], [2, '@0:şartı'], [3, '@0:kızıltaş']]},
      {t: 'buyuk', x: 1120, w: 760, y: 640, yazi: 'Boş koşul', punto: 110, r: 'pembe', an: '@2:koşulu', alt: 'yayıcı hiç çalışmaz', altAn: '@2:hiç'},
    ]}},
    {ad: 'ifade', gosteri: true, adim: 2, kurulum: D(''), ortam: O2, duzen: 'tahta', art: 0.9, c: [
      'Şartı tek satırda yazarız. Işık satırına bak, sunucunun defterinden, bire eşit mi?',
      'Dalga işareti sunucu demek, komutlarda da öyleydi. Eşittir de iki tane. Teki kutuya koyar, ikisi soru sorar.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 110, y: 230, w: 1700, punto: 78, parcalar: [['state('], ['"isik"', 'hangi satır', '@0:ışık', 'sari'], [', '], ['"~"', 'sunucunun defteri', '@0:sunucunun', 'mavi', 'ust'], [') '], ['==', 'eşit mi?', '@0:eşit', 'pembe'], [' 1']]},
      {t: 'buyuk', x: 160, w: 760, y: 640, yazi: '=', punto: 150, kod: true, r: 'turuncu', an: '@1:teki', alt: 'koyar', altAn: '@1:koyar'}, {t: 'buyuk', x: 1000, w: 760, y: 640, yazi: '==', punto: 150, kod: true, r: 'yesil', an: '@1:ikisi', alt: 'sorar', altAn: '@1:soru'},
    ]}},
    {ad: 'yayici-yap', gosteri: true, adim: 2, kurulum: D(''), ortam: O2, duzen: 'oyun', on: 0.5, art: 1, c: [
      ['Işığın yayıcısını açıyorum, koşulu boş. Şartı yazıyorum, ama bilerek tek eşittirle.', null, 0.1],
      ['Altta bir uyarı çıktı, bu ifade okunamıyor. İkinci eşittiri de koyuyorum, uyarı gitti.', null, 0.7],
      ['Şimdi durumlardan satırı ekliyorum. Lamba yandı!', null, 0.3],
    ], i: [
      ['@0:açıyorum', 'panelbas', 'blok/0'], ['@0:koşulu', 'fare', 'panel:alan/kosul'], ['@0:yazıyorum', 'panelyaz', 'alan/kosul', 'state("isik", "~") = 1'], ['@1:uyarı', 'isaret', 'panel:alan/kosul', '@1:ikinci'], ['@1:koyuyorum', 'panelyaz', 'alan/kosul', '== 1', 3],
      ['@2:şimdi', 'panelkapat'], ['@2:şimdi+4', 'panelbas', 'panelAc'], ['@2:durumlardan', 'panelbas', 'kayit/durumlar'], ...DURUM('@2:satırı', 'isik'), ['@2:ekliyorum', 'panelkapat'], ['@2:lamba', 'kamera', {x: 1.4, z: 2.4, yon: 0, egim: -2}, 1.2], ['@2:yandı', 'fare', 'oyun'],
    ]},
    {ad: 'sira2', bolum: 'Yayıcının koşulu', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Kapının yayıcısı boş duruyor. Kapının satırı bir olunca sinyal versin.',
      'Koşulu yaz, sonra durumlardan satırı bir yapıp dene.',
    ], i: [['@0:yayıcısı', 'fare', 'panel:blok/0'], ['@0:yayıcısı', 'isaret', 'panel:blok/0'], ['@1:durumlardan', 'fare', 'panel:panelAc']]},
    {ad: 'ayarla', bolum: 'Şalter', gosteri: true, adim: 3, kurulum: D(ISIK), ortam: O3, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Her seferinde panel açmayalım, duvardaki bloğu şalter yapalım. Tetikleyici listesinde bunun hazır bir türü var, adı Durum.',
      'Üç işlemi var. Ayarla, satırı tam o değer yapar. Ekle, üstüne ekler. Kaldır, satırı siler.',
      'Şaltere iki kez basılırsa, ekle değeri iki yapar ve kapı kapanır. Ayarla dersen, kaç kez basılırsa basılsın bir kalır.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 120, w: 860, h: 660, ad: 'Şalter', gizle: '@2-6', ...KAPI3(), bak: [[0, 1.6, 1.8, -8, 0]], hedef: {id: 'mappet:trigger', x: 3, y: 65, z: 6, bas: '@0:duvardaki', son: '@2'}, vur: ['@0:şalter', '@1:ayarla']},
      {t: 'kagit', x: 1050, y: 160, w: 760, baslik: 'Durum: işlem', gir: '@0:duvardaki', goster: '@0:duvardaki', gizle: '@2-6', isler: [['Ayarla: tam o değer', '@1:ayarla'], ['Ekle: üstüne koyar', '@1:ekle'], ['Kaldır: satırı siler', '@1:kaldır']], okuma: [[1, '@1:ayarla'], [2, '@1:ekle'], [3, '@1:kaldır']]},
      {t: 'kutu', x: 280, y: 120, boy: 440, ad: 'Ekle', r: 'pembe', gir: '@2', goster: '@2', deger: [['@2', '0'], ['@2:iki', '1'], ['@2:ekle', '2']]}, {t: 'buyuk', x: 100, w: 800, y: 780, yazi: 'Kapı kapandı', punto: 84, r: 'pembe', an: '@2:kapanır'},
      {t: 'kutu', x: 1200, y: 120, boy: 440, ad: 'Ayarla', r: 'yesil', gir: '@2+6', goster: '@2+6', deger: [['@2+6', '0'], ['@2:ayarla', '1'], ['@2:kaç', '1'], ['@2:basılsın', '1']]}, {t: 'buyuk', x: 1020, w: 800, y: 780, yazi: 'Kapı hep açık', punto: 84, r: 'yesil', an: '@2:kalır'},
    ]}},
    {ad: 'salter-yap', gosteri: true, adim: 3, kurulum: D(ISIK), ortam: O3, duzen: 'oyun', on: 0.5, art: 1, c: [
      ['Şalteri yaratıcı modda açıyorum. Sağ tık listesine durum ekliyorum. Satırı ışık, değeri bir.', null, 0.1],
      ['Hedef genel kalıyor, yani sunucunun defteri. Lamba herkes için aynı lamba.', null, 0.2],
      ['Hayatta kalma moduna geçip basıyorum. Yandı! Söndürmek için sol tık listesi de gerekir.', null, 0.2],
    ], i: [
      ['@0:açıyorum', 'panelbas', 'blok/1'], ['@0:sağ', 'panelbas', 'tetik/sag'], ['@0:durum', 'panelbas', 'blok+'], ['@0:ekliyorum', 'panelbas', 'tur/state'], ['@0:ışık', 'panelyaz', 'alan/anahtar', 'isik'], ['@0:değeri', 'panelyaz', 'alan/deger', '1', 1],
      ['@1:hedef', 'fare', 'panel:alan/hedef'], ['@1:hedef', 'isaret', 'panel:alan/hedef', '@1:lamba'], ['@2:hayatta', 'panelbas', 'bitti'], ['@2:hayatta+4', 'panelkapat'], ['@2:moduna', 'panelsec', 'kip', '0'], ['@2:basıyorum', 'panelbas', 'blok/1'], ['@2:yandı', 'fare', 'oyun'], ['@2:söndürmek', 'fare', 'panel:sol/1'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende, kapıyı şaltere bağla. Sağ tık kapının satırını bir yapsın, sol tık sıfır.',
      'Sonra hayatta kalma moduna geç, ikisini de dene.',
    ], i: [['@0:şaltere', 'fare', 'panel:blok/1'], ['@0:şaltere', 'isaret', 'panel:blok/1'], ['@1:hayatta', 'fare', 'panel:kip']]},
    {ad: 'model', bolum: 'Muhafız heykeli', gosteri: true, adim: 4, kurulum: D(ISIK, 'isik'), ortam: O4, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Kapıdaki muhafız canlı değil, bir koşullu model bloğu. İçinde bir görünüm listesi var. Her görünümün kendi koşulu olur.',
      'Üst üste konan kâğıtlar gibi düşün. Mappet yukarıdan aşağı okur, koşulu tutanı üste koyar. En son konan görünür.',
      'Bu yüzden genel görünüm başta, özel olan altta durur. Ters dizersen, genel olan özeli hep örter.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 1010, y: 120, w: 810, h: 640, ad: 'Kapıdaki muhafız', ...KAPI3(['@1:en', AC3]), bak: [[0, -1.2, 2, 4, 3]], canlilar: [{...MUH, salla: ['@0:görünüm', '@1:yukarıdan', '@2:genel', '@2:örter']}]},
      {t: 'kagit', x: 110, y: 150, w: 820, baslik: 'Görünüm listesi', gir: '@0:içinde', goster: '@0:içinde', gizle: '@2:ters-4', isler: [['Kılıç havada: her zaman', '@0:görünüm'], ['Kılıç inik: kapı açıksa', '@0:koşulu']], okuma: [[1, '@1:yukarıdan'], [2, '@1:aşağı']]},
      {t: 'buyuk', x: 110, w: 820, y: 610, yazi: 'Kılıç inik', punto: 110, r: 'yesil', an: '@1:en', son: '@2:ters-4', alt: 'en son konan', altAn: '@1:son'},
      {t: 'kagit', x: 110, y: 150, w: 820, baslik: 'Ters dizilirse', gir: '@2:ters', goster: '@2:ters', isler: [['Kılıç inik: kapı açıksa', '@2:ters'], ['Kılıç havada: her zaman', '@2:ters+4']], okuma: [[1, '@2:dizersen'], [2, '@2:genel#2']]},
      {t: 'buyuk', x: 110, w: 820, y: 610, yazi: 'Hep kılıç havada', punto: 92, r: 'pembe', an: '@2:örter', alt: 'özel olan hiç görünmez', altAn: '@2:örter+6'},
    ]}},
    {ad: 'model-yap', gosteri: true, adim: 4, kurulum: D(ISIK, 'isik'), ortam: O4, duzen: 'oyun', on: 0.5, art: 1, c: [
      ['Şakasına, ışık yanınca heykeli tavuğa çevirelim. Model ekliyorum, görünümü tavuk.', null, 0.1],
      ['Koşuluna durum bloğu koyuyorum. Satırı ışık, değeri bir.', null, 0.2],
      ['Kapatıp şaltere basıyorum. Muhafız tavuk oldu! Sol tıklıyorum, geri geldi.', null, 0.2],
    ], i: [
      ['@0:heykeli', 'panelbas', 'blok/2'], ['@0:model', 'panelbas', 'model+'], ['@0:görünümü', 'panelsec', 'model/1/alan/morph', TAVUK], ['@1:koşuluna', 'panelbas', 'model/1/alan/kosul'], ['@1:durum', 'panelbas', 'blok+'], ['@1:koyuyorum', 'panelbas', 'tur/state'], ['@1:ışık', 'panelyaz', 'alan/id', 'isik'], ['@1:değeri', 'panelyaz', 'alan/deger', '1'],
      ['@2:kapatıp', 'panelbas', 'bitti'], ['@2:kapatıp+4', 'panelkapat'], ['@2:kapatıp+8', 'panelsec', 'kip', '0'], ['@2:basıyorum', 'panelbas', 'blok/1'], ['@2:tavuk', 'kamera', {x: -0.6, z: 1.6, yon: 10, egim: 6}, 1], ['@2:oldu', 'kutla', 'oyun'], ['@2:tıklıyorum', 'panelbas', 'sol/1'],
    ]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Kapı açıkken muhafız kılıcını indirsin. İlk görünüme dokunma, altına ikincisini ekle.',
      'Sonra şaltere basıp heykele bak.',
    ], i: [['@0:muhafız', 'fare', 'panel:blok/2'], ['@0:muhafız', 'isaret', 'panel:blok/2'], ['@1:şaltere', 'fare', 'panel:blok/1']]},
    {ad: 'kimin', bolum: 'Kimin defteri?', gosteri: true, adim: 4, kurulum: G4B, ortam: O4, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Her satır sunucunun defterine yazılmaz. Kendine şunu sor. İki oyuncu bunu aynı anda farklı görebilir mi?',
      'Kapı dünyada bir tane, herkes aynısını görür. Puan ise herkeste başka.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 120, w: 820, h: 620, ad: 'Kapı', ...KAPI3([4, AC3]), bak: [[0, 0.9, 0.2, 0, 4]], canlilar: [{tur: 'player', ad: 'Ada', x: 2.4, z: 3.8, yon: 0, salla: ['@1:herkes']}, {tur: 'player', ad: 'Can', x: -1, z: 3.8, yon: 0, salla: ['@1:herkes+6']}]},
      {t: 'buyuk', x: 1000, w: 820, y: 330, yazi: 'Kimin defteri?', punto: 110, r: 'mor', an: '@0:sunucunun', son: '@0:farklı-4'},
      {t: 'buyuk', x: 100, w: 820, y: 780, yazi: 'Sunucunun defteri', punto: 80, r: 'yesil', an: '@1:aynısını'},
      {t: 'oyun', x: 1000, y: 120, w: 820, h: 620, ad: 'Puan', goster: '@0:farklı', bak: [[0, 0.5, 3, 0, 5]], canlilar: [{tur: 'player', ad: 'Ada: 12', x: 1.8, z: 7, yon: 180, salla: ['@1:puan']}, {tur: 'player', ad: 'Can: 3', x: -1, z: 7, yon: 180, salla: ['@1:başka']}]},
      {t: 'buyuk', x: 1000, w: 820, y: 780, yazi: 'Oyuncunun defteri', punto: 80, r: 'sari', an: '@1:herkeste'},
    ]}},
    {ad: 'sira5', gorev: 5, duzen: 'soru', c: ['Şimdi sen ayır. Bir satır seç, sonra ait olduğu deftere dokun.'], i: [['@0:satır', 'fare', 'parca-0'], ['@0:satır', 'isaret', 'parca-0'], ['@0:deftere', 'fare', 'kutu-0']]},
    {ad: 'olay', bolum: 'Kapı değişince haber ver', gosteri: true, adim: 6, kurulum: G6I, ortam: O6, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Kapı açılınca herkese haber gitsin. Ama kapı şalterle, komutla ya da panelden açılabilir. Üçüne de ayrı kod mu yazacağız?',
      'Hayır, üçü de aynı deftere yazıyor. Biz de deftere kulak veririz. Durum değişti olayı, bir satır değişince çalışır.',
      'Üç bilgi getirir. Hangi satır, yeni değeri ve eski değeri.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 110, y: 150, w: 780, baslik: 'Kapıyı kim açar?', gir: 4, gizle: '@2-6', isler: [['Şalter', '@0:şalterle'], ['Komut', '@0:komutla'], ['Panel', '@0:panelden']], okuma: [[1, '@0:şalterle'], [2, '@0:komutla'], [3, '@0:panelden']]},
      {t: 'oyun', x: 980, y: 120, w: 840, h: 640, ad: 'Kale kapısı', gizle: '@1:aynı-4', ...KAPI3(['@0:açılınca', AC3], ['@0:ama', KA3], ['@0:şalterle', AC3], ['@0:komutla-4', KA3], ['@0:komutla+4', AC3], ['@0:panelden-4', KA3], ['@0:panelden+4', AC3])},
      {t: 'kutu', x: 1140, y: 120, boy: 460, ad: 'defter', r: 'yesil', gir: '@1:aynı', goster: '@1:aynı', gizle: '@2-6', deger: [['@1:yazıyor', 'kapi_acik']]}, {t: 'buyuk', x: 940, w: 860, y: 790, yazi: 'Burayı dinle', punto: 90, r: 'sari', an: '@1:kulak', son: '@2-6'},
      {t: 'parcali', x: 360, y: 110, w: 1200, punto: 68, goster: '@2', parcalar: [['c.getValue('], ['"key"', 'hangi satır', '@2:hangi', 'sari'], [')']]}, {t: 'parcali', x: 360, y: 400, w: 1200, punto: 68, goster: '@2:yeni', parcalar: [['c.getValue('], ['"current"', 'yeni değeri', '@2:yeni', 'yesil'], [')']]}, {t: 'parcali', x: 360, y: 690, w: 1200, punto: 68, goster: '@2:eski', parcalar: [['c.getValue('], ['"previous"', 'eski değeri', '@2:eski', 'mavi'], [')']]},
    ]}},
    {ad: 'olay-yap', gosteri: true, adim: 6, kurulum: G6I, ortam: O6, panel: 'settings/state_changed', duzen: 'oyun', on: 0.5, art: 1, c: [
      ['İzle adında küçük bir scriptim var, değişen satırı sohbete yazıyor. Onu bu olaya ekliyorum.', null, 0.1],
      ['Şaltere basıyorum, kapıyı yazdı. Puan ekliyorum, onu da yazdı. Yani olay her satırda çalışıyor.', null, 0.2],
      ['Bana yalnız puan lazım. Satır puan değilse, orada dur diyorum.', null, 0.2],
      ['Şimdi şalter sessiz. İstediğim tam buydu.', null, 0.2],
    ], i: [
      ['@0:izle', 'fare', 'panel:kayit/state_changed'], ['@0:olaya', 'panelbas', 'tetik/state_changed'], ['@0:olaya+6', 'panelbas', 'blok+'], ['@0:ekliyorum', 'panelbas', 'tur/script'], ['@0:ekliyorum+6', 'panelsec', 'alan/ad', 'izle'], ['@0!', 'panelbas', 'bitti'], ['@0!+4', 'panelkapat'],
      ['@1:basıyorum', 'panelbas', 'blok/1'], ['@1:kapıyı', 'fare', 'sohbet'], ['@1:puan', 'sohbetyaz', PUAN], ['@1:onu', 'fare', 'sohbet'],
      ['@2:bana', 'panelbas', 'panelAc'], ['@2:yalnız', 'panelbas', 'bolum/scripts'], ['@2:satır', 'ekle', 3, YALNIZ], ['@2!', 'panelkapat'], ['@3:şalter', 'panelbas', 'sol/1'], ['@3:sessiz', 'fare', 'sohbet'],
    ]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Haber scripti hazır ama kusurlu, puan değişse bile kapı kapandı diyor.',
      'Onu durum değişti olayına bağla ve yalnız kapının satırında konuştur. Sonra şalteri ve görevdeki komutu dene.',
    ], i: [['@0:haber', 'fare', 'panel:panelAc'], ['@0:haber', 'isaret', 'panel:panelAc'], ['@1:şalteri', 'fare', 'panel:blok/1'], ['@1:komutu', 'fare', 'sohbetKutusu']]},
    {ad: 'merdiven', bolum: 'Zor hali: üç şalterin sırası', gosteri: true, adim: 7, kurulum: G7(...KARAR), ortam: O7, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Son iş bir bulmaca. Kapı bu kez üç şalteri sırayla istiyor. Yeşil, kırmızı, mavi.',
      'Merdiven çıkmak gibi. Defterdeki sıra satırı, kaçıncı basamakta olduğunu söyler. Bir, iki, üç.',
      'Basamak atlarsan, yani yanlış şaltere basarsan, en aşağı inersin. Sayı sıfıra döner.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 110, w: 1020, h: 740, ad: 'Üç şalter', ek: [[0, UC3], ['@1:üç+6', AC3], ['@2:sayı', KA3]], bak: [[0, 2.4, 0.4, 0, 3]], canlilar: [], vur: ['@0:yeşil', '@0:kırmızı', '@0:mavi', '@1:bir', '@1:iki', '@1:üç', '@2:yanlış']},
      {t: 'kutu', x: 1270, y: 170, boy: 460, ad: 'sira', r: 'mor', gir: '@0:sırayla', goster: '@0:sırayla', deger: [['@0:sırayla', '0'], ['@1:bir', '1'], ['@1:iki', '2'], ['@1:üç', '3'], ['@2:sayı', '0']]},
    ]}},
    {ad: 'merdiven-yap', gosteri: true, adim: 7, kurulum: G7(...KARAR), ortam: O7, duzen: 'oyun', on: 0.5, art: 1, c: [
      ['Bitmiş hali böyle. Yeşil, sıra bir oldu. Mavi, ama daha erkendi, sıfıra döndü.', null, 0.1],
      ['Baştan alıyorum. Yeşil, kırmızı, mavi. Üç oldu ve kapı açıldı!', null, 0.3],
    ], i: [['@0:yeşil', 'panelbas', 'blok/1'], ['@0:bir', 'fare', 'defter'], ['@0:mavi', 'panelbas', 'blok/3'], ['@0:sıfıra', 'fare', 'defter'], ['@1:yeşil', 'panelbas', 'blok/1'], ['@1:kırmızı', 'panelbas', 'blok/2'], ['@1:mavi', 'panelbas', 'blok/3'], ['@1:kapı', 'kutla', 'oyun']]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Şalterler bağlı, hepsi bas fonksiyonunu kendi numarasıyla çağırıyor. İçini sen yazacaksın.',
      'Gelen numara sıradaki basamaksa deftere yaz, değilse sıfırla.',
    ], i: [['@0:şalterler', 'fare', 'panel:panelAc'], ['@0:şalterler', 'isaret', 'panel:panelAc'], ['@1:deftere', 'fare', 'metin']]},
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.5, c: [
      'Şimdi kendi dünyanda kur. Yayıcı yalnız yanındaki altı bloğa güç verir, uzaktaki kapıya kızıltaş tozu döşe.',
      'Her işi bitirince işaretle. Oyunun yanında değilse geç, sonra dönersin.',
    ], i: [['@0:yayıcı', 'fare', 'madde-0'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 4, kurulum: G4B, ortam: O4, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Defter ortak panodur, yazan ile okuyan birbirini tanımaz.',
      'Boş koşullu yayıcı hiç sinyal vermez.',
      'Heykelde genel görünüm üstte, özel olan altta durur.',
      'Durum değişti olayında ilk iş, hangi satır diye bakmaktır.',
    ], perde: {gorsel: OZET([['Yazan, okuyanı tanımaz.', '@0:defter'], ['Boş koşullu yayıcı hiç çalışmaz.', '@1:boş'], ['Heykel: genel üstte, özel altta.', '@2:genel'], ['Durum değişti: ilk iş, hangi satır?', '@3:ilk']], 68)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [['Eline sağlık! Artık dünyadaki bloklar senin defterini okuyor. Sıradaki derste köye konuşan ilk NPC geliyor.', 'Eline sağlık! Artık dünyadaki bloklar senin defterini okuyor. Sıradaki derste köye konuşan ilk en pi si geliyor.']], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [{ad: 'k1-ac', bitti: {acik: true}}, {ad: 'k1-durumlar', bitti: {panel: 'durum/ad'}}, {ad: 'k1-kapi', bitti: {yapti: '^durum:~kapi_acik='}}, {ad: 's1-deger', bitti: {yapti: '^durum:~kapi_acik=1$'}}],
      durum: [{neden: 'oyuncunun defterine yazdın', ad: 's1-oyuncu'}, {neden: 'değeri 1 değil', ad: 's1-deger'}, {neden: 'adı kapi_acik olmalı', ad: 's1-ad'}],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false,
      kilavuz: [
        {ad: 'k2-ac', bitti: [{panel: 'alan/kosul'}, {kod: `${SATIR}[^=]*==\\s*1\\b`}, {kod: '"id":"kapi_acik"[^}]*"deger":1\\b'}]}, {ad: 'k2-yaz', bitti: [{kod: `${SATIR}(, *${TT}~${TT})?\\) *== *1\\b`}, {kod: '"id":"kapi_acik"[^}]*"deger":1\\b'}]},
        {ad: 'k2-kapat', bitti: [{panel: 'bolum/settings'}, {acik: false}]}, {ad: 'k2-panel', bitti: {acik: true}}, {ad: 'k1-durumlar', bitti: {panel: 'durum/ad'}}, {ad: 'k2-satir', bitti: {yapti: '^durum:~kapi_acik=1$'}},
      ],
      durum: [
        {kod: `${YF}\\s*"|"ad":"Yayıcı"[^\\[]*"kip":"kosul","bloklar":\\[\\]`, ad: 's2-bos'}, {kod: `${YF}\\s*1\\s*"`, ad: 's2-hep'}, {kod: `${YF}state\\(\\s*'`, ad: 's2-tektirnak'}, {kod: `${YF}state\\(\\s*[\\wçğıöşü]`, ad: 's2-tirnak'},
        {kod: `${YF}state\\((?!${TT}kapi_acik${TT})`, ad: 's2-ad'}, {kod: `${YF}[^=]*[^=!<>]=[^=]`, ad: 's2-tek'}, {kod: `${SATIR}, *${TT}[^~]|"id":"kapi_acik"${HED}`, ad: 's2-oyuncu'}, {kod: `${SATIR}[^=]*== *(?!1\\b)\\d|"id":"kapi_acik"[^}]*"deger":(?!1\\b)`, ad: 's2-sayi'},
        {neden: 'ama kapı kapalı', ad: 's2-okunmuyor'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false,
      kilavuz: [
        {ad: 'k3-ac', bitti: [{panel: 'tetik/sag'}, {kod: `${SAG}"kapi_acik"[^\\]]*"deger":"1".*`, yok: '"sol":\\[\\]'}]}, {ad: 'k3-liste', bitti: [{panel: 'blok+'}, {kod: '"sag":\\[\\{'}]}, {ad: 'k3-ekle', bitti: [{panel: 'tur/state'}, {kod: '"sag":\\[\\{'}]}, {ad: 'k3-tur', bitti: {kod: `${SAG}"tur":"state"`}},
        {ad: 'k3-ad', bitti: {kod: `${SAG}"anahtar":"kapi_acik"`}}, {ad: 'k3-deger', bitti: {kod: `${SAG}"deger":"1"`}}, {ad: 'k3-sol', bitti: {kod: `${SOL}"tur":"state"`}}, {ad: 'k3-solad', bitti: {kod: `${SOL}"anahtar":"kapi_acik"`}}, {ad: 'k3-sifir', bitti: {kod: `${SOL}"deger":"0"`}},
        {ad: 'k3-kapat', bitti: {acik: false}}, {ad: 'k3-dene', bitti: {yapti: '^blok:sag'}}, {ad: 'k3-dene2', bitti: {yapti: '^blok:sol'}},
      ],
      durum: [
        {kod: '"(sag|sol)":\\[[^\\]]*"tur":"(?!state)', ad: 's3-tur'}, {kod: '"(sag|sol)":\\[[^\\]]*"mod":"ekle"', ad: 's3-ekle'}, {kod: '"(sag|sol)":\\[[^\\]]*"mod":"kaldir"', ad: 's3-kaldir'}, {kod: '"(sag|sol)":\\[[^\\]]*"hedef":"(?!global)', ad: 's3-ozne'},
        {kod: '"(sag|sol)":\\[[^\\]]*"anahtar":"(?!kapi_acik")', ad: 's3-ad'}, {kod: `${SOL}"deger":"1".*${SAG}"deger":"0"`, ad: 's3-ters'}, {kod: `${SAG}"deger":"(?!1")`, ad: 's3-deger'}, {kod: `${SOL}"deger":"(?!0")`, ad: 's3-soldeger'},
        {kod: '"sol":\\[\\{.*"sag":\\[\\]', ad: 's3-sagbos', iyi: true}, {kod: '"sol":\\[\\],"sag":\\[\\{', ad: 's3-solbos', iyi: true},
      ],
    },
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false,
      kilavuz: [
        {ad: 'k4-ac', bitti: [{panel: 'model+'}, {kod: 'kilic_inik'}]}, {ad: 'k4-ekle', bitti: {kod: '"morph":.*"morph":'}}, {ad: 'k4-morph', bitti: {kod: 'kilic_inik'}}, {ad: 'k4-kosul', bitti: [{panel: 'blok+'}, {yok: '"bloklar":\\[\\],"ifade":""'}]}, {ad: 'k4-durum', bitti: {yok: '"bloklar":\\[\\],"ifade":""'}},
        {ad: 'k4-ad', bitti: [{kod: '"id":"kapi_acik"'}, {kod: `"modeller".*${SATIR}`}]}, {ad: 'k4-deger', bitti: [{kod: '"id":"kapi_acik"[^}]*"deger":1\\b'}, {kod: `"modeller".*${SATIR}`}]}, {ad: 'k3-kapat', bitti: {acik: false}}, {ad: 'k4-dene', bitti: {yapti: '^blok:sag'}},
      ],
      durum: [
        {kod: 'kilic_inik.*kilic_havada', ad: 's4-sira'}, {yok: 'kilic_havada', ad: 's4-birinci'}, {kod: 'kilic_havada[^\\[]*\\[\\],"ifade":"(?!1")(?!state)', ad: 's4-genel'}, {neden: 'Listede tek görünüm', ad: 's4-tek'}, {kod: '"modeller".*"morph":""', ad: 's4-bosmorph'}, {kod: '"modeller"', yok: 'kilic_inik', ad: 's4-baskamorph'},
        {kod: 'kilic_inik.*"bloklar":\\[\\],"ifade":""', ad: 's4-kosulsuz'}, {kod: `"modeller".*"tur":"state"${HED}`, ad: 's4-ozne'}, {kod: '"tur":"state","degil"[^}]*"id":"(?!kapi_acik")', ad: 's4-ad'}, {kod: '"id":"kapi_acik"[^}]*"deger":(?!1\\b)', ad: 's4-deger'}, {neden: 'kapalı ama kılıç inik', ad: 's4-hep'},
      ],
    },
    5: {dogru: ['s5-dogru'], tasi: {0: 's5-kapi', 1: 's5-puan', 2: 's5-ejderha', 3: 's5-odul', 4: 's5-yaris', 5: 's5-muhtar'}},
    6: {
      dogru: ['s6-dogru'], goster: 's6-goster', baska: false, kod: HABER2.join('\n'),
      kilavuz: [
        {ad: 'k6-ac', bitti: [{acik: true}, {kod: '"state_changed":\\[\\{.*getValue\\(\\\\"key|getValue\\(\\\\"key.*"state_changed":\\[\\{'}]}, {ad: 'k6-olay', bitti: [{panel: 'tetik/state_changed'}, {kod: '"state_changed":\\[\\{'}]}, {ad: 'k6-liste', bitti: [{panel: 'blok+'}, {kod: '"state_changed":\\[\\{'}]}, {ad: 'k6-ekle', bitti: {kod: '"state_changed":\\[[^\\]]*"tur":"script"'}}, {ad: 'k6-sec', bitti: {kod: '"state_changed":\\[[^\\]]*"ad":"haber"'}},
        {ad: 'k6-script', bitti: [{panel: 'calistir'}, {kod: 'getValue\\(\\\\"key'}]}, {ad: 'k6-if', bitti: {kod: 'getValue\\(\\\\"key'}}, {ad: 'k6-dur', bitti: [{kod: 'return'}, {kod: '&&'}]}, {ad: 'k6-kapat', bitti: {acik: false}}, {ad: 'k6-salter', bitti: {yapti: '^blok:sag'}}, {ad: 'k6-komut', bitti: {yapti: '^komut:/mp state (add|set)'}},
      ],
      durum: [
        {kod: '"settings":\\{[^}]*"(?!state_changed)\\w+":\\[\\{', ad: 's6-olay'}, {kod: '"state_changed":\\[[^\\]]*"tur":"script"[^}]*"ad":""', ad: 's6-secilmedi'}, {kod: 'getValue\\(\\\\"kapi_acik', ad: 's6-yanlis'}, {kod: 'getValue\\(\\\\"key\\\\"\\) *={2,3} *\\\\"kapi_acik\\\\"\\)[^;]*return', ad: 's6-ters'}, {kod: 'getValue\\(\\\\"key\\\\"\\) *[!=]={1,2} *\\\\"(?!kapi_acik\\\\")', ad: 's6-ad'}, {kod: 'getValue\\(\\\\"key\\\\"\\) *!==?', yok: 'return', ad: 's6-durmuyor'},
        {kod: 'getValue\\(\\\\"key', neden: 'olayına ekle', ad: 's6-bagsiz', iyi: true}, {kod: '"state_changed":\\[\\{', neden: 'script kapıdan söz etti', ad: 's6-suzgec', iyi: true}, {neden: 'kapı açılınca yazı gelmedi', ad: 's6-sustu'},
      ],
    },
    7: {
      dogru: ['s7-dogru'], goster: 's7-goster', baska: false, kod: SIRA(...KARAR).join('\n'),
      kilavuz: [{ad: 'k7-ac', bitti: [{panel: 'calistir'}, {kod: 'setNumber'}]}, {ad: 'k7-sor', bitti: {kod: 'if *\\(|\\? *(no|sira)'}}, {ad: 'k7-yaz', bitti: {kod: 'setNumber'}}, {ad: 'k7-sifir', bitti: {kod: 'else|: *0\\);|, *0\\)'}}, {ad: 'k7-kapat', bitti: {acik: false}}, {ad: 'k7-dene', bitti: {yapti: '^blok:sag'}}],
      durum: [
        {kod: 'getSubject\\(\\)\\.getStates', ad: 's7-oyuncu'}, {kod: 'if *\\( *\\w+ *=[^=]', ad: 's7-tek'}, {neden: 'Doğru sırayla basıldı', yok: 'setNumber', ad: 's7-yazmiyor'}, {neden: 'sira 0 oldu|sira null oldu', kod: 'no *={2,3} *sira *\\)|sira *={2,3} *no *\\)', ad: 's7-birfazla'},
        {neden: 'Doğru sırayla basıldı', ad: 's7-olmadi'}, {neden: 'Kırmızı, yeşil, mavi sırası da', ad: 's7-sayiyor'}, {neden: 'Yanlış basınca sira 0 olmalı', ad: 's7-sifirla'}, {neden: 'Bir yanlıştan sonra', ad: 's7-yeniden'},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    's1-dogru': {c: ['Satır yazıldı! Paneli kapatıyorum, bak. Kapı açık, lamba yanıyor.'], i: [['@0:paneli', 'panelkapat'], ['@0:kapı', 'kutla', 'oyun']]},
    'k1-ac': {c: ['İlk iş paneli açmak. Oyunun altındaki şu düğmeye bas.'], i: [['@0:şu', 'fare', 'panel:panelAc'], ['@0:şu', 'isaret', 'panel:panelAc']]},
    'k1-durumlar': {c: ['Sunucu ayarlarının listesinde, en üstteki durumlar satırını seç.'], i: [['@0:durumlar', 'fare', 'panel:kayit/durumlar'], ['@0:durumlar', 'isaret', 'panel:kayit/durumlar']]},
    'k1-kapi': {c: [['Anahtar kutusuna kapi_acik, yanındakine bir yaz. Sonra ekle düğmesine bas.', 'Anahtar kutusuna kapı açık, yanındakine bir yaz. Sonra ekle düğmesine bas.']], i: [['@0:anahtar', 'fare', 'panel:durum/ad'], ['@0:anahtar', 'isaret', 'panel:durum/ad'], ['@0:ekle', 'fare', 'panel:durum+']]},
    's1-oyuncu': {c: ['Satır yazıldı, ama oyuncunun defterine. Kapı herkesin kapısı. Üstteki kutudan sunucu durumlarını seç, satırı oraya ekle.'], i: [['@0:üstteki', 'fare', 'panel:durum/kimin'], ['@0:üstteki', 'isaret', 'panel:durum/kimin']]},
    's1-deger': {c: ['Satırın adı doğru, değeri bir değil. Yanındaki kutuya bir yaz.'], i: [['@0:yanındaki', 'fare', 'panel:durum/kapi_acik'], ['@0:yanındaki', 'isaret', 'panel:durum/kapi_acik']]},
    's1-ad': {c: ['Satır eklendi, ama yayıcı başka bir ad arıyor. Hepsi küçük harf, Türkçe harf yok, arada alt çizgi. Doğrusunu yeniden ekle.'], i: [['@0:doğrusunu', 'fare', 'panel:durum/ad'], ['@0:doğrusunu', 'isaret', 'panel:durum/ad']]},
    's1-goster': {gosteri: true, kurulum: G1, ortam: O1, panel: 'settings/durumlar', c: [['Üstteki kutu sunucuda. Anahtara kapının satırını yazıyorum, değeri bir.', null, 0.2], ['Ekleyip paneli kapatıyorum. Kapı açıldı!', null, 0.2]], i: [['@0:üstteki', 'fare', 'panel:durum/kimin'], ...DURUM('@0:anahtara', 'kapi_acik'), ['@1:kapatıyorum', 'panelkapat'], ['@1:açıldı', 'fare', 'oyun']]},
    's2-dogru': {c: ['Oldu! Paneli kapatıyorum. Defterdeki satır, kızıltaş sinyaline dönüştü.'], i: [['@0:paneli', 'panelkapat'], ['@0:defterdeki', 'kutla', 'oyun']]},
    'k2-ac': {c: ['Oyunun altından yayıcıyı düzenle düğmesine bas.'], i: [['@0:yayıcıyı', 'fare', 'panel:blok/0'], ['@0:yayıcıyı', 'isaret', 'panel:blok/0']]},
    'k2-yaz': {c: ['Sinyal koşulu kutusuna şartı yaz. Biraz evvelki satırın aynısı, yalnız ışık yerine kapının adı.'], i: [['@0:sinyal', 'fare', 'panel:alan/kosul'], ['@0:sinyal', 'isaret', 'panel:alan/kosul']]},
    'k2-kapat': {c: ['Koşul yerinde. Bu ekranı kapat, sıra satırı bir yapmakta.'], i: [['@0:kapat', 'fare', 'panel:kapat'], ['@0:kapat', 'isaret', 'panel:kapat']]},
    'k2-panel': {c: ['Yayıcı hazır, şimdi deneyelim. Paneli aç, durumları bul.'], i: [['@0:paneli', 'fare', 'panel:panelAc'], ['@0:paneli', 'isaret', 'panel:panelAc']]},
    'k2-satir': {c: ['Kapının satırını ekle, değeri bir olsun. Satır zaten varsa yanındaki sayıyı bir yap.'], i: [['@0:satırını', 'fare', 'panel:durum/ad'], ['@0:satırını', 'isaret', 'panel:durum/ad']]},
    's2-bos': {c: ['Koşul boş kalmış. Boş koşulla yayıcı hiç çalışmaz. Yayıcıyı aç, şartı yaz.'], i: [['@0:yayıcıyı', 'fare', 'panel:blok/0']]},
    's2-hep': {c: ['Bu koşul her zaman doğru, kapı hiç kapanmaz. Deftere baksın, kapının satırını sorsun.'], i: [['@0:deftere', 'fare', 'panel:blok/0']]},
    's2-tektirnak': {c: ['Tek tırnak kullanmışsın. İfade kutusu çift tırnak ister.'], i: [['@0:çift', 'fare', 'panel:blok/0']]},
    's2-tirnak': {c: ['Satırın adı tırnaksız kalmış. Onu çift tırnağın içine al.'], i: [['@0:onu', 'fare', 'panel:blok/0']]},
    's2-ad': {c: ['Yayıcı başka bir satıra bakıyor. Adı görevdekiyle harfi harfine aynı olsun.'], i: [['@0:adı', 'fare', 'gorev']]},
    's2-tek': {c: ['Tek eşittir var, o koymak demekti. Soru sormak için iki eşittir yan yana yazılır.'], i: [['@0:iki', 'fare', 'panel:blok/0']]},
    's2-oyuncu': {c: ['Koşul bir oyuncunun defterine bakıyor. Kapının satırı sunucuda. İkinci tırnağın içine dalga işareti koy.'], i: [['@0:ikinci', 'fare', 'panel:blok/0']]},
    's2-sayi': {c: ['Satır doğru, karşılaştırdığın sayı değil. Kapı, değer bir olunca açılsın.'], i: [['@0:değer', 'fare', 'panel:blok/0']]},
    's2-okunmuyor': {c: ['Satır bir oldu, kapı yine kapalı. Yayıcıyı aç, kutunun altında turuncu bir uyarı varsa bir tırnak ya da parantez eksiktir.'], i: [['@0:yayıcıyı', 'fare', 'panel:blok/0'], ['@0:yayıcıyı', 'isaret', 'panel:blok/0']]},
    's2-goster': {gosteri: true, kurulum: G2, ortam: O2, c: [['Yayıcıyı açıyorum, şartı yazıyorum. Kapının satırı, sunucudan, bire eşit mi?', null, 0.2], ['Şimdi durumlardan satırı bir yapıyorum. Kapı açıldı!', null, 0.2]], i: [['@0:açıyorum', 'panelbas', 'blok/0'], ['@0:yazıyorum', 'panelyaz', 'alan/kosul', KAPI], ['@1:şimdi', 'panelkapat'], ['@1:şimdi+4', 'panelbas', 'panelAc'], ['@1:durumlardan', 'panelbas', 'kayit/durumlar'], ...DURUM('@1:satırı', 'kapi_acik'), ['@1:kapı', 'panelkapat'], ['@1:açıldı', 'fare', 'oyun']]},
    's3-dogru': {c: ['Harika! Şalter kapıyı tanımıyor, kapı da şalteri. Aralarında yalnız defter var.'], i: [['@0', 'panelkapat'], ['@0+4', 'kutla', 'oyun'], ['@0:defter', 'fare', 'defter']]},
    'k3-ac': {c: ['Oyunun altından şalteri düzenle düğmesine bas.'], i: [['@0:şalteri', 'fare', 'panel:blok/1'], ['@0:şalteri', 'isaret', 'panel:blok/1']]},
    'k3-liste': {c: ['İki liste var. Sağ tıklama satırını aç.'], i: [['@0:sağ', 'fare', 'panel:tetik/sag'], ['@0:sağ', 'isaret', 'panel:tetik/sag']]},
    'k3-ekle': {c: ['Ekle düğmesine bas, türler açılsın.'], i: [['@0:ekle', 'fare', 'panel:blok+'], ['@0:ekle', 'isaret', 'panel:blok+']]},
    'k3-tur': {c: ['Türlerden durumu seç.'], i: [['@0:durumu', 'fare', 'panel:tur/state'], ['@0:durumu', 'isaret', 'panel:tur/state']]},
    'k3-ad': {c: ['Durum anahtarı kutusuna kapının satırını yaz.'], i: [['@0:anahtarı', 'fare', 'panel:alan/anahtar'], ['@0:anahtarı', 'isaret', 'panel:alan/anahtar']]},
    'k3-deger': {c: ['Değer sıfır olarak gelir. Sağ tık açacak, onu bir yap.'], i: [['@0:değer', 'fare', 'panel:alan/deger'], ['@0:değer', 'isaret', 'panel:alan/deger']]},
    'k3-sol': {c: ['Sağ tık hazır. Tamam de, aynısını sol tıklama listesine kur. Bu kez değer sıfır.'], i: [['@0:tamam', 'fare', 'panel:bitti'], ['@0:sol', 'fare', 'panel:tetik/sol'], ['@0:sol', 'isaret', 'panel:tetik/sol']]},
    'k3-solad': {c: ['Sol tıkta da aynı satırı kullan. Anahtar kutusuna kapının adını yaz.'], i: [['@0:anahtar', 'fare', 'panel:alan/anahtar'], ['@0:anahtar', 'isaret', 'panel:alan/anahtar']]},
    'k3-sifir': {c: ['Sol tık kapatacak, değeri sıfır olsun.'], i: [['@0:değeri', 'fare', 'panel:alan/deger'], ['@0:değeri', 'isaret', 'panel:alan/deger']]},
    'k3-kapat': {c: ['Kurulum hazır. Tamam de ve ekranı kapat.'], i: [['@0:tamam', 'fare', 'panel:bitti'], ['@0:kapat', 'fare', 'panel:kapat']]},
    'k3-dene': {c: ['İki liste de dolu. Modu hayatta kalma yap, sonra şaltere sağ tıkla.'], i: [['@0:modu', 'fare', 'panel:kip'], ['@0:modu', 'isaret', 'panel:kip'], ['@0:sağ', 'fare', 'panel:blok/1']]},
    'k3-dene2': {c: ['Kapı açıldı. Şimdi sol tıkla da kapat.'], i: [['@0:sol', 'fare', 'panel:sol/1'], ['@0:sol', 'isaret', 'panel:sol/1']]},
    's3-tur': {c: ['Listede başka türde bir iş var. Onu kaldır, yerine durum ekle.'], i: [['@0:onu', 'fare', 'panel:blok/1']]},
    's3-ekle': {c: ['İşlem ekle olarak seçilmiş. İki kez basılınca değer iki olur ve kapı kapanır. Onu ayarla yap.'], i: [['@0:onu', 'fare', 'panel:blok/1']]},
    's3-kaldir': {c: ['Bu işlem satırı defterden siliyor. Biz değer yazmak istiyoruz, işlemi ayarla yap.'], i: [['@0:işlemi', 'fare', 'panel:blok/1']]},
    's3-ozne': {c: ['Hedef genel değil. Böyle yazarsan satır tıklayanın kendi defterine gider, yayıcı onu görmez. Hedefi genel yap.'], i: [['@0:hedefi', 'fare', 'panel:blok/1']]},
    's3-ad': {c: ['Satırın adı boş ya da farklı. Yayıcı hangi satıra bakıyorsa, şalter de tam onu yazmalı.'], i: [['@0:satırın', 'fare', 'gorev'], ['@0:şalter', 'fare', 'panel:blok/1']]},
    's3-ters': {c: ['İkisi yer değiştirmiş. Sağ tık bir yazsın, sol tık sıfır.'], i: [['@0:sağ', 'fare', 'panel:blok/1']]},
    's3-deger': {c: ['Sağ tık kapıyı açmıyor, çünkü değeri bir değil. Listeyi aç ve değeri bir yap.'], i: [['@0:listeyi', 'fare', 'panel:blok/1']]},
    's3-soldeger': {c: ['Sol tık kapatmıyor. Onun değeri sıfır olmalı.'], i: [['@0:onun', 'fare', 'panel:blok/1']]},
    's3-sagbos': {c: ['Sol tık tamam. Şimdi sağ tık listesine de bir durum ekle, onun değeri bir olsun.'], i: [['@0:sağ', 'fare', 'panel:blok/1']]},
    's3-solbos': {c: ['Sağ tık tamam, kapı açılıyor. Kapatmak için sol tık listesine değeri sıfır olan bir durum ekle.'], i: [['@0:sol', 'fare', 'panel:blok/1']]},
    's3-goster': {gosteri: true, kurulum: G3, ortam: O3, c: [['Sağ tık listesine durum ekliyorum. Kapının satırı, değeri bir.', null, 0.2], ['Aynısını sol tık listesine, değeri sıfır.', null, 0.2], ['Modu değiştirip deniyorum. Sağ tık açtı, sol tık kapattı!', null, 0.2]], i: [
      ['@0:sağ', 'panelbas', 'blok/1'], ['@0:sağ+4', 'panelbas', 'tetik/sag'], ['@0:durum', 'panelbas', 'blok+'], ['@0:ekliyorum', 'panelbas', 'tur/state'], ['@0:kapının', 'panelyaz', 'alan/anahtar', 'kapi_acik'], ['@0:değeri', 'panelyaz', 'alan/deger', '1', 1], ['@0!', 'panelbas', 'bitti'],
      ['@1:sol', 'panelbas', 'tetik/sol'], ['@1:sol+4', 'panelbas', 'blok+'], ['@1:sol+8', 'panelbas', 'tur/state'], ['@1:listesine', 'panelyaz', 'alan/anahtar', 'kapi_acik'], ['@1:sıfır', 'fare', 'panel:alan/deger'], ['@1!', 'panelbas', 'bitti'], ['@1!+4', 'panelkapat'],
      ['@2:modu', 'panelsec', 'kip', '0'], ['@2:sağ', 'panelbas', 'blok/1'], ['@2:sol', 'panelbas', 'sol/1'],
    ]},
    's4-dogru': {c: ['Kapı açıldı, kılıç indi! Listede altta duran ve koşulu tutan kazandı.'], i: [['@0', 'panelkapat'], ['@0+4', 'kutla', 'oyun']]},
    'k4-ac': {c: ['Oyunun altından muhafız heykelini düzenle düğmesine bas.'], i: [['@0:muhafız', 'fare', 'panel:blok/2'], ['@0:muhafız', 'isaret', 'panel:blok/2']]},
    'k4-ekle': {c: ['İlk görünüm kalsın. Model ekle düğmesine bas, altına yenisi gelsin.'], i: [['@0:model', 'fare', 'panel:model+'], ['@0:model', 'isaret', 'panel:model+']]},
    'k4-morph': {c: ['İkinci modelin görünümünü seç. Listenin en sonunda, kılıcı inik muhafız var.'], i: [['@0:ikinci', 'fare', 'panel:model/1/alan/morph'], ['@0:ikinci', 'isaret', 'panel:model/1/alan/morph']]},
    'k4-kosul': {c: ['Görünüm hazır, koşulu boş. İkinci modelin koşulunu düzenle düğmesine bas.'], i: [['@0:ikinci', 'fare', 'panel:model/1/alan/kosul'], ['@0:ikinci', 'isaret', 'panel:model/1/alan/kosul']]},
    'k4-durum': {c: ['Ekle düğmesine bas ve durumu seç.'], i: [['@0:ekle', 'fare', 'panel:blok+'], ['@0:ekle', 'isaret', 'panel:blok+']]},
    'k4-ad': {c: ['Durum anahtarına kapının satırını yaz.'], i: [['@0:anahtarına', 'fare', 'panel:alan/id'], ['@0:anahtarına', 'isaret', 'panel:alan/id']]},
    'k4-deger': {c: ['Karşılaştırma eşit kalsın, değeri bir yap.'], i: [['@0:değeri', 'fare', 'panel:alan/deger'], ['@0:değeri', 'isaret', 'panel:alan/deger']]},
    'k4-dene': {c: ['Liste hazır. Hayatta kalma moduna geç, şaltere sağ tıkla ve heykele bak.'], i: [['@0:hayatta', 'fare', 'panel:kip'], ['@0:hayatta', 'isaret', 'panel:kip'], ['@0:şaltere', 'fare', 'panel:blok/1']]},
    's4-sira': {c: ['Görünümler ters dizilmiş, genel olan altta kalıp hep örtüyor. Kılıcı havada olanı yukarı al.'], i: [['@0:kılıcı', 'fare', 'panel:blok/2']]},
    's4-birinci': {c: ['Kılıcı havada olan görünüm listeden gitmiş. Kapı kapalıyken o lazım, onu geri koy.'], i: [['@0:onu', 'fare', 'panel:blok/2']]},
    's4-genel': {c: ['İlk görünümün koşulu değişmiş. O her zaman dursun, kutusunda yalnız bir yazsın.'], i: [['@0:kutusunda', 'fare', 'panel:blok/2']]},
    's4-tek': {c: ['Listede hâlâ tek görünüm var. Heykeli aç, altına bir model daha ekle.'], i: [['@0:heykeli', 'fare', 'panel:blok/2'], ['@0:heykeli', 'isaret', 'panel:blok/2']]},
    's4-bosmorph': {c: ['İkinci model eklendi, ama görünümü seçilmemiş. Kapı açılınca heykel yok olur. Kılıcı inik muhafızı seç.'], i: [['@0:kılıcı', 'fare', 'panel:blok/2']]},
    's4-baskamorph': {c: ['Heykel değişecek, ama istediğimiz bu değil. İkinci görünüm, kılıcı inik muhafız olsun.'], i: [['@0:ikinci', 'fare', 'panel:blok/2']]},
    's4-kosulsuz': {c: ['İkinci görünümün koşulu boş. Burada da boş koşul hiç tutmaz. Ona kapının satırını sordur.'], i: [['@0:ona', 'fare', 'panel:blok/2']]},
    's4-ozne': {c: ['Koşul oyuncunun defterine bakıyor. Kapı herkesin kapısı, hedefi genel yap.'], i: [['@0:hedefi', 'fare', 'panel:blok/2']]},
    's4-ad': {c: ['Koşulun satır adı boş ya da farklı. Şalterin yazdığı adla aynı olsun.'], i: [['@0:koşulun', 'fare', 'panel:blok/2']]},
    's4-deger': {c: ['Satır doğru, değer değil. Kapı açıkken satırda bir yazıyor, koşul da biri sorsun.'], i: [['@0:koşul', 'fare', 'panel:blok/2']]},
    's4-hep': {c: ['Kılıç kapı kapalıyken de inik duruyor. İkinci görünümün koşulu yalnız kapı açıkken tutsun.'], i: [['@0:kılıç', 'fare', 'oyun'], ['@0:ikinci', 'fare', 'panel:blok/2']]},
    's4-goster': {gosteri: true, kurulum: G4, ortam: O4, c: [['Heykeli açıp bir model ekliyorum. Görünümü, kılıcı inik muhafız.', null, 0.2], ['Koşulu bir durum bloğu. Kapının satırı, değeri bir.', null, 0.2], ['Modu değiştirip şaltere basıyorum. Kılıç indi!', null, 0.2]], i: [
      ['@0:heykeli', 'panelbas', 'blok/2'], ['@0:model', 'panelbas', 'model+'], ['@0:görünümü', 'panelsec', 'model/1/alan/morph', INIK], ['@1:koşulu', 'panelbas', 'model/1/alan/kosul'], ['@1:durum', 'panelbas', 'blok+'], ['@1:bloğu', 'panelbas', 'tur/state'], ['@1:kapının', 'panelyaz', 'alan/id', 'kapi_acik'], ['@1:değeri', 'panelyaz', 'alan/deger', '1'], ['@1!', 'panelbas', 'bitti'], ['@1!+4', 'panelkapat'],
      ['@2:modu', 'panelsec', 'kip', '0'], ['@2:basıyorum', 'panelbas', 'blok/1'], ['@2:kılıç', 'fare', 'oyun'],
    ]},
    's5-dogru': {c: ['Hepsi yerinde! Herkes aynısını görecekse sunucu, kişiye özelse oyuncu.']},
    's5-kapi': {c: ['Kapı dünyada bir tane. Sen açık görürken arkadaşın kapalı görebilir mi?']},
    's5-puan': {c: ['Ortak bir puan olsaydı, biri kazanınca herkes kazanırdı. Puan kimin?']},
    's5-ejderha': {c: ['Ejderha bir kez ölür. Bu, tek kişinin mi, bütün dünyanın mı haberi?']},
    's5-odul': {c: ['Biri ödülünü aldı diye, ötekinin hakkı biter mi?']},
    's5-yaris': {c: ['Yarışçıların hepsi aynı saate bakar. Bu saat nerede durmalı?']},
    's5-muhtar': {c: ['Sen konuştun, arkadaşın daha konuşmadı. Muhtar ikinizi nasıl ayıracak?']},
    's6-dogru': {c: ['İşte bu! Kapıyı kim, nasıl açarsa açsın haber gidiyor. Puan değişince ses yok.'], i: [['@0', 'panelkapat'], ['@0+4', 'kutla', 'oyun'], ['@0:puan', 'fare', 'sohbet']]},
    'k6-ac': {c: ['Paneli aç, sunucu ayarları orada.'], i: [['@0:paneli', 'fare', 'panel:panelAc'], ['@0:paneli', 'isaret', 'panel:panelAc']]},
    'k6-olay': {c: ['Sunucu ayarlarının listesini aşağı kaydır. Mappet, durum değişti satırını seç.'], i: [['@0:mappet', 'fare', 'panel:kayit/state_changed'], ['@0:mappet', 'isaret', 'panel:kayit/state_changed']]},
    'k6-liste': {c: ['Doğru olaydasın. Tetikleyicileri düzenle düğmesine bas.'], i: [['@0:tetikleyicileri', 'fare', 'panel:tetik/state_changed'], ['@0:tetikleyicileri', 'isaret', 'panel:tetik/state_changed']]},
    'k6-ekle': {c: ['Ekle düğmesine bas ve scripti seç.'], i: [['@0:ekle', 'fare', 'panel:blok+'], ['@0:ekle', 'isaret', 'panel:blok+']]},
    'k6-sec': {c: ['Script kutusundan haberi seç.'], i: [['@0:kutusundan', 'fare', 'panel:alan/ad'], ['@0:kutusundan', 'isaret', 'panel:alan/ad']]},
    'k6-script': {c: ['Olay bağlandı, sıra kusuru düzeltmekte. Tamam de, soldan scriptler bölümünü aç.'], i: [['@0:tamam', 'fare', 'panel:bitti'], ['@0:scriptler', 'fare', 'panel:bolum/scripts'], ['@0:scriptler', 'isaret', 'panel:bolum/scripts']]},
    'k6-if': {c: ['İşin en başına bir soru koy. Değişen satır, kapının satırı değil mi?'], i: [['@0:en', 'fare', '3:if']]},
    'k6-dur': {c: ['Soru tamam. İçine, işi orada bitiren satırı yaz.'], i: [['@0:içine', 'fare', 'editor']]},
    'k6-kapat': {c: ['Script hazır görünüyor. Kaydet ve paneli kapat.'], i: [['@0:kaydet', 'fare', 'panel:kaydet'], ['@0:kapat', 'fare', 'panel:kapat'], ['@0:kapat', 'isaret', 'panel:kapat']]},
    'k6-salter': {c: ['Şaltere sağ tıkla, haber gelsin.'], i: [['@0:şaltere', 'fare', 'panel:blok/1'], ['@0:şaltere', 'isaret', 'panel:blok/1']]},
    'k6-komut': {c: ['Kapı haber verdi. Şimdi görevdeki puan komutunu sohbete yaz, bu kez kimse konuşmamalı.'], i: [['@0:komutunu', 'fare', 'sohbetKutusu'], ['@0:komutunu', 'isaret', 'sohbetKutusu']]},
    's6-olay': {c: ['Script başka bir olaya bağlanmış. Bize listenin sonlarındaki durum değişti gerekiyor.'], i: [['@0:bize', 'fare', 'panel:panelAc']]},
    's6-secilmedi': {c: ['Olaya script eklendi, ama hangisi olduğu seçilmemiş. Kutudan haberi seç.'], i: [['@0:kutudan', 'fare', 'panel:panelAc']]},
    's6-yanlis': {c: [['getValue kutunun adını ister, satırın adını değil. Değişen satırı key söyler, onu kapının adıyla karşılaştır.', 'Get velyu kutunun adını ister, satırın adını değil. Değişen satırı kiy söyler, onu kapının adıyla karşılaştır.']], i: [['@0:değişen', 'fare', 'metin']]},
    's6-ters': {c: ['Soru ters olmuş, tam kapı değişince susuyor. Satır kapının değilse dursun.'], i: [['@0:satır', 'fare', 'panel:panelAc']]},
    's6-ad': {c: ['Karşılaştırdığın ad, şalterin yazdığı ad değil. Harfi harfine aynı olsun.'], i: [['@0:harfi', 'fare', 'defter']]},
    's6-durmuyor': {c: ['Soruyorsun, ama cevaba göre durmuyorsun. İçine işi bitiren satırı koy.']},
    's6-bagsiz': {c: ['Script düzelmiş, güzel. Ama hiçbir olaya bağlı değil, onu kimse çağırmıyor. Durum değişti olayına ekle.'], i: [['@0:durum', 'fare', 'panel:panelAc']]},
    's6-suzgec': {c: ['Bağlandı! Ama hangi satırın değiştiğine bakmıyor, puan değişince de kapıdan söz ediyor. Scriptin başına bir soru ekle.'], i: [['@0:scriptin', 'fare', 'panel:panelAc']]},
    's6-sustu': {c: ['Olay çalışıyor, ama kapı açılınca haber çıkmıyor. Eklediğin sorunun altındaki satırlar yerinde mi, bak.'], i: [['@0:eklediğin', 'fare', 'panel:panelAc']]},
    's6-goster': {gosteri: true, kurulum: G6, ortam: O6, panel: 'settings/state_changed', c: [['Durum değişti olayına haberi ekliyorum.', null, 0.2], ['Scriptin en başına soruyu koyuyorum. Kapının satırı değilse, dur.', null, 0.2], ['Şalter haber verdi. Puan ekliyorum, kimse konuşmadı.', null, 0.2]], i: [
      ['@0:durum', 'panelbas', 'tetik/state_changed'], ['@0:olayına', 'panelbas', 'blok+'], ['@0:haberi', 'panelbas', 'tur/script'], ['@0:ekliyorum', 'panelsec', 'alan/ad', 'haber'], ['@0!', 'panelbas', 'bitti'], ['@1:scriptin', 'panelbas', 'bolum/scripts'], ['@1:soruyu', 'ekle', 2, SUZ.join('\n')], ['@1!', 'panelkapat'],
      ['@2:şalter', 'panelbas', 'blok/1'], ['@2:puan', 'sohbetyaz', PUAN], ['@2:kimse', 'fare', 'sohbet'],
    ]},
    's7-dogru': {c: ['Bulmaca hazır! Kapı üç sayısını bekliyor. İstersen üçünü sırayla indir ve seyret.'], i: [['@0', 'panelkapat'], ['@0+4', 'kutla', 'oyun'], ['@0:üçünü', 'fare', 'panel:blok/1']]},
    'k7-ac': {c: ['Paneli aç, şalter scriptine gir.'], i: [['@0:paneli', 'fare', 'panel:panelAc'], ['@0:paneli', 'isaret', 'panel:panelAc']]},
    'k7-sor': {c: ['En alttaki not satırının yerine bir soru yaz. Gelen numara, sıranın bir fazlası mı?'], i: [['@0:not', 'fare', '22://'], ['@0:not', 'isaret', `22:${NOT7.trim()}`]]},
    'k7-yaz': {c: ['Soru tamam. Evetse, deftere gelen numarayı yaz. Defter kutusu yukarıda hazır.'], i: [['@0:defter', 'fare', '19:defter']]},
    'k7-sifir': {c: ['Doğru şalter tamam. Değilse kısmını ekle, orada satır sıfır olsun.'], i: [['@0:değilse', 'fare', 'editor']]},
    'k7-kapat': {c: ['Kod yerinde. Kaydet ve paneli kapat.'], i: [['@0:kaydet', 'fare', 'panel:kaydet'], ['@0:kapat', 'fare', 'panel:kapat'], ['@0:kapat', 'isaret', 'panel:kapat']]},
    'k7-dene': {c: ['Şimdi şalterlere bas, defterdeki sayıyı izle.'], i: [['@0:şalterlere', 'fare', 'panel:blok/1'], ['@0:şalterlere', 'isaret', 'panel:blok/1'], ['@0:defterdeki', 'fare', 'defter']]},
    's7-oyuncu': {c: ['Sayıyı tıklayanın defterine yazıyorsun, yayıcı orayı görmez. Üstte hazır duran defteri kullan, o sunucunun.'], i: [['@0:üstte', 'fare', 'panel:panelAc']]},
    's7-tek': {c: ['Sorunun içinde tek eşittir var, o sormaz, numarayı değiştirir. Üç eşittir yan yana olsun.'], i: [['@0:üç', 'fare', 'panel:panelAc']]},
    's7-yazmiyor': {c: ['Defterdeki sıra hiç değişmiyor. Doğru şalterde numarayı deftere yazan satır eksik.'], i: [['@0:defterdeki', 'fare', 'defter']]},
    's7-birfazla': {c: ['Neredeyse! Sıra sıfırken beklediğin numara bir. Yani sıranın kendisiyle değil, bir fazlasıyla karşılaştır.'], i: [['@0:sıranın', 'fare', 'panel:panelAc']]},
    's7-sayiyor': {c: ['Bu kod kaç kez basıldığını sayıyor, hangi şalter olduğuna bakmıyor. Gelen numarayı sor.'], i: [['@0:gelen', 'fare', 'panel:panelAc']]},
    's7-sifirla': {c: ['Doğru sıra açıyor, güzel. Ama yanlış basınca sayı olduğu yerde kalıyor. Değilse kısmında sıfırla.'], i: [['@0:değilse', 'fare', 'panel:panelAc']]},
    's7-yeniden': {c: ['Bir yanlıştan sonra bulmaca kilitleniyor. Yanlışta satır tam sıfır olsun ki yeşil yeniden çalışsın.'], i: [['@0:yanlışta', 'fare', 'panel:panelAc']]},
    's7-olmadi': {c: ['Yeşil, kırmızı, mavi bastım, sayı üçe ulaşmadı. Doğru şalterde deftere gelen numarayı yaz.'], i: [['@0:sayı', 'fare', 'defter'], ['@0:doğru', 'fare', 'panel:panelAc']]},
    's7-goster': {gosteri: true, kurulum: G7(NOT7), ortam: O7, panel: 'scripts/salter', c: [['Notun yerine soruyu yazıyorum. Numara sıranın bir fazlası mı? Evetse deftere yaz.', null, 0.2], ['Değilse sıfırla.', null, 0.2], ['Kapatıp sırayla basıyorum. Yeşil, kırmızı, mavi. Kapı açıldı!', null, 0.2]], i: [
      ['@0:yazıyorum', 'degistir', 22, NOT7, KARAR.slice(0, 2).join('\n')], ['@0:evetse', 'ekle', 23, KARAR.slice(2, 4).join('\n')], ['@1:değilse', 'ekle', 25, KARAR.slice(4).join('\n')], ['@2:kapatıp', 'panelkapat'], ['@2:yeşil', 'panelbas', 'blok/1'], ['@2:kırmızı', 'panelbas', 'blok/2'], ['@2:mavi', 'panelbas', 'blok/3'], ['@2:kapı', 'kutla', 'oyun'],
    ]},
    's8-dogru': {c: ['Kendi dünyanda da çalışıyor! Artık bir satırla bütün bir kaleyi yönetebilirsin.']},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['k1-ac', [['bas', 'kapat'], ['ipucu']]], ['k1-durumlar', [['bas', 'panelAc'], ['bas', 'kayit/state_changed'], ['ipucu']]], ['k1-kapi', [['bas', 'kayit/durumlar'], ['ipucu']]],
      ['s1-ad', [['yaz', 'durum/ad', 'kapı_açık'], ['yaz', 'durum/deger', '1'], ['bas', 'durum+'], ['bas', 'kapat']]], ['s1-deger', [['bas', 'panelAc'], ['bas', 'kayit/durumlar'], ['yaz', 'durum/ad', 'kapi_acik'], ['yaz', 'durum/deger', '2'], ['bas', 'durum+'], ['bas', 'kapat']]],
      ['s1-oyuncu', [['bas', 'panelAc'], ['bas', 'kayit/durumlar'], ['sec', 'durum/kimin', 'oyuncu'], ['yaz', 'durum/ad', 'kapi_acik'], ['yaz', 'durum/deger', '1'], ['bas', 'durum+'], ['bas', 'kapat']]],
      ['s1-dogru', [['bas', 'panelAc'], ['bas', 'kayit/durumlar'], ['sec', 'durum/kimin', 'sunucu'], ['yaz', 'durum/kapi_acik', '1']]],
    ],
    2: [
      ['k2-ac', [['ipucu']]], ['k2-yaz', [['bas', 'blok/0'], ['ipucu']]], ['s2-bos', [['yaz', 'alan/kosul', ' '], ['bas', 'kapat']]], ...[['s2-hep', '1'], ['s2-tektirnak', "state('kapi_acik', '~') == 1"], ['s2-tirnak', 'state(kapi_acik, "~") == 1'], ['s2-ad', 'state("kapi", "~") == 1'], ['s2-tek', 'state("kapi_acik", "~") = 1'], ['s2-oyuncu', 'state("kapi_acik", "@p") == 1'], ['s2-sayi', 'state("kapi_acik", "~") == 2'], ['s2-okunmuyor', 'state("kapi_acik", "~" == 1']].map(([ad, x]) => [ad, [['bas', 'blok/0'], ['yaz', 'alan/kosul', x], ['bas', 'kapat']]]),
      ['k2-kapat', [['bas', 'blok/0'], ['yaz', 'alan/kosul', KAPI], ['ipucu']]], ['k2-panel', [['bas', 'kapat'], ['ipucu']]], ['k1-durumlar', [['bas', 'panelAc'], ['bas', 'kayit/state_changed'], ['ipucu']]], ['k2-satir', [['bas', 'kayit/durumlar'], ['ipucu']]], ['s2-dogru', [['yaz', 'durum/ad', 'kapi_acik'], ['yaz', 'durum/deger', '1'], ['bas', 'durum+']]],
    ],
    3: [
      ['k3-ac', [['ipucu']]], ['k3-liste', [['bas', 'blok/1'], ['ipucu']]], ['k3-ekle', [['bas', 'tetik/sag'], ['ipucu']]], ['k3-tur', [['bas', 'blok+'], ['ipucu']]], ['k3-ad', [['bas', 'tur/state'], ['ipucu']]], ['s3-ad', [['yaz', 'alan/anahtar', 'kapı'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k3-deger', [['bas', 'blok/1'], ['bas', 'tetik/sag'], ['yaz', 'alan/anahtar', 'kapi_acik'], ['ipucu']]], ['s3-deger', [['bas', 'bitti'], ['bas', 'kapat']]], ['s3-ekle', [['bas', 'blok/1'], ['bas', 'tetik/sag'], ['yaz', 'alan/deger', '1'], ['sec', 'alan/mod', 'ekle'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s3-kaldir', [['bas', 'blok/1'], ['bas', 'tetik/sag'], ['sec', 'alan/mod', 'kaldir'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s3-ozne', [['bas', 'blok/1'], ['bas', 'tetik/sag'], ['sec', 'alan/mod', 'ayarla'], ['sec', 'alan/hedef', 'subject'], ['bas', 'bitti'], ['bas', 'kapat']]], ['k3-sol', [['bas', 'blok/1'], ['bas', 'tetik/sag'], ['sec', 'alan/hedef', 'global'], ['ipucu']]], ['s3-solbos', [['bas', 'bitti'], ['bas', 'kapat']]],
      ['s3-tur', [['bas', 'blok/1'], ['bas', 'tetik/sol'], ['bas', 'blok+'], ['bas', 'tur/sound'], ['bas', 'bitti'], ['bas', 'kapat']]], ['k3-solad', [['bas', 'blok/1'], ['bas', 'tetik/sol'], ['bas', 'kaldir'], ['bas', 'blok+'], ['bas', 'tur/state'], ['ipucu']]], ['s3-soldeger', [['yaz', 'alan/anahtar', 'kapi_acik'], ['yaz', 'alan/deger', '1'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k3-sifir', [['bas', 'blok/1'], ['bas', 'tetik/sol'], ['ipucu']]], ['s3-ters', [['bas', 'bitti'], ['bas', 'tetik/sag'], ['yaz', 'alan/deger', '0'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s3-sagbos', [['bas', 'blok/1'], ['bas', 'tetik/sag'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'tetik/sol'], ['yaz', 'alan/deger', '0'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k3-kapat', [['bas', 'blok/1'], ['bas', 'tetik/sag'], ['bas', 'blok+'], ['bas', 'tur/state'], ['yaz', 'alan/anahtar', 'kapi_acik'], ['yaz', 'alan/deger', '1'], ['ipucu']]], ['k3-dene', [['bas', 'bitti'], ['bas', 'kapat'], ['ipucu']]], ['k3-dene2', [['sec', 'kip', '0'], ['bas', 'blok/1'], ['ipucu']]], ['s3-dogru', [['bas', 'sol/1']]],
    ],
    4: [
      ['k4-ac', [['ipucu']]], ['k4-ekle', [['bas', 'blok/2'], ['ipucu']]], ['s4-tek', [['bas', 'kapat'], ['sec', 'kip', '0'], ['bas', 'sol/1']]], ['k4-morph', [['sec', 'kip', '1'], ['bas', 'blok/2'], ['bas', 'model+'], ['ipucu']]], ['s4-bosmorph', [['bas', 'kapat']]], ['s4-baskamorph', [['bas', 'blok/2'], ['sec', 'model/1/alan/morph', TAVUK], ['bas', 'kapat']]],
      ['k4-kosul', [['bas', 'blok/2'], ['sec', 'model/1/alan/morph', INIK], ['ipucu']]], ['s4-kosulsuz', [['bas', 'kapat']]], ['k4-durum', [['bas', 'blok/2'], ['bas', 'model/1/alan/kosul'], ['ipucu']]], ['k4-ad', [['bas', 'blok+'], ['bas', 'tur/state'], ['ipucu']]], ['s4-ad', [['yaz', 'alan/id', 'kapi'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k4-deger', [['bas', 'blok/2'], ['bas', 'model/1/alan/kosul'], ['yaz', 'alan/id', 'kapi_acik'], ['ipucu']]], ['s4-deger', [['yaz', 'alan/deger', '2'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s4-ozne', [['bas', 'blok/2'], ['bas', 'model/1/alan/kosul'], ['yaz', 'alan/deger', '1'], ['sec', 'alan/hedef', 'subject'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s4-hep', [['bas', 'blok/2'], ['bas', 'model/1/alan/kosul'], ['sec', 'alan/hedef', 'global'], ['bas', 'alan/degil'], ['bas', 'bitti'], ['bas', 'kapat']]], ['k3-kapat', [['bas', 'blok/2'], ['bas', 'model/1/alan/kosul'], ['bas', 'alan/degil'], ['ipucu']]], ['s4-genel', [['bas', 'bitti'], ['yaz', 'model/0/alan/kosul', ''], ['bas', 'kapat']]],
      ['s4-sira', [['bas', 'blok/2'], ['yaz', 'model/0/alan/kosul', '1'], ['bas', 'model/1/yukari'], ['bas', 'kapat']]], ['k4-dene', [['bas', 'blok/2'], ['bas', 'model/1/yukari'], ['bas', 'kapat'], ['ipucu']]], ['s4-dogru', [['sec', 'kip', '0'], ['bas', 'blok/1']]],
    ],
    6: [
      ['k6-ac', [['ipucu']]], ['k6-olay', [['bas', 'panelAc'], ['ipucu']]], ['s6-olay', [['bas', 'kayit/player_chat'], ['bas', 'tetik/player_chat'], ['bas', 'blok+'], ['bas', 'tur/script'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k6-liste', [['bas', 'panelAc'], ['bas', 'kayit/player_chat'], ['bas', 'tetik/player_chat'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'kayit/state_changed'], ['ipucu']]], ['k6-ekle', [['bas', 'tetik/state_changed'], ['ipucu']]], ['k6-sec', [['bas', 'blok+'], ['bas', 'tur/script'], ['ipucu']]], ['s6-secilmedi', [['bas', 'bitti'], ['bas', 'kapat']]],
      ['k6-script', [['bas', 'panelAc'], ['bas', 'kayit/state_changed'], ['bas', 'tetik/state_changed'], ['sec', 'alan/ad', 'haber'], ['ipucu']]], ['s6-suzgec', [['bas', 'bitti'], ['bas', 'kapat']]], ['k6-if', [['bas', 'panelAc'], ['bas', 'bolum/scripts'], ['ipucu']]],
      ['s6-yanlis', [['kod', suz((x) => x.map((y) => y.replace('getValue("key") !== "kapi_acik"', 'getValue("kapi_acik") !== 1')))], ['bas', 'kaydet']]], ['s6-ters', [['kod', suz((x) => x.map((y) => y.replace('!==', '===')))], ['bas', 'kaydet']]], ['s6-ad', [['kod', suz((x) => x.map((y) => y.replace('kapi_acik', 'kapi')))], ['bas', 'kaydet']]], ['s6-durmuyor', [['kod', suz((x) => x.filter((y) => !/return/.test(y)))], ['bas', 'kaydet']]], ['k6-dur', [['ipucu']]],
      ['s6-sustu', [['kod', HABER2.map((x) => x.replace('"current") === 1', '"current") === 5'))], ['bas', 'kaydet']]], ['k6-kapat', [['kod', HABER2], ['ipucu']]], ['s6-bagsiz', [['bas', 'bolum/settings'], ['bas', 'kayit/state_changed'], ['bas', 'tetik/state_changed'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k6-salter', [['bas', 'panelAc'], ['bas', 'bolum/settings'], ['bas', 'kayit/state_changed'], ['bas', 'tetik/state_changed'], ['bas', 'blok+'], ['bas', 'tur/script'], ['sec', 'alan/ad', 'haber'], ['bas', 'bitti'], ['bas', 'kapat'], ['ipucu']]], ['k6-komut', [['bas', 'blok/1'], ['ipucu']]], ['s6-dogru', [['sohbet', PUAN]]],
    ],
    7: [
      ['k7-ac', [['ipucu']]], ['k7-sor', [['bas', 'panelAc'], ['ipucu']]], ['s7-yazmiyor', [['kod', SIRA(KARAR[0], '    {', '    }')], ['bas', 'kaydet']]], ['k7-yaz', [['ipucu']]],
      ['s7-tek', [['kod', SIRA(...KARAR.map((x) => x.replace('===', '=')))], ['bas', 'kaydet']]], ['s7-oyuncu', [['kod', SIRA(...KARAR.map((x) => x.replace('defter.', 'c.getSubject().getStates().')))], ['bas', 'kaydet']]], ['s7-birfazla', [['kod', SIRA(...KARAR.map((x) => x.replace('sira + 1', 'sira')))], ['bas', 'kaydet']]],
      ['s7-sayiyor', [['kod', SIRA('    defter.setNumber("sira", sira + 1);')], ['bas', 'kaydet']]], ['s7-sifirla', [['kod', SIRA(...KARAR.slice(0, 4))], ['bas', 'kaydet']]], ['k7-sifir', [['ipucu']]], ['s7-yeniden', [['kod', SIRA(...KARAR.map((x) => x.replace('", 0', '", -1')))], ['bas', 'kaydet']]], ['s7-olmadi', [['kod', SIRA(...KARAR.map((x) => x.replace('", no', '", 1')))], ['bas', 'kaydet']]],
      ['k7-kapat', [['kod', SIRA(...KARAR)], ['ipucu']]], ['k7-dene', [['bas', 'kapat'], ['ipucu']]], ['s7-dogru', [['bas', 'blok/1']]],
    ],
  },
});
