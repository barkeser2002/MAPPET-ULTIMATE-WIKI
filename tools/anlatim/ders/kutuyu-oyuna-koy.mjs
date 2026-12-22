// 18. ders: şans kutusunu panele taşı, eşyaya ve bloğa bağla, dene. Biçim: ../OKU.md (panel adımları)
import {GIRIS, KOY3, OZET, S, UCLU, ders} from './sahne/arac.mjs';
// Geçen dersin bitmiş kodu; yalnız ilk satırı değişir
const KUTU = (ilk = 'var BEKLEME = 60;') => [ilk, '',
  'var ODULLER = [', '    { id: "minecraft:bread",      adet: 5, ad: "Ekmek" },', '    { id: "minecraft:iron_ingot", adet: 3, ad: "Demir külçe" },', '    { id: "minecraft:gold_ingot", adet: 2, ad: "Altın külçe" },', '    { id: "minecraft:diamond",    adet: 1, ad: "Elmas" }', '];', '',
  'function ac(c, ad)', '{', '    var p = c.getServer().getPlayer(ad);', '', '    if (!p) return;', '', '    var odul = ODULLER[Math.floor(Math.random() * ODULLER.length)];', '    var kacinci = Math.floor(p.getStates().add("kutu_sayi", 1));', '',
  '    if (kacinci % 10 === 0)', '    {', '        odul = ODULLER[3];', '    }', '', '    p.giveItem(mappet.createItem(odul.id, odul.adet));', '    p.sendTitle("§6" + odul.ad);', '    p.send("§7Bu " + kacinci + ". kutun.");', '}', '',
  'function main(c)', '{', '    var p = c.getSubject();', '', '    if (!p || !p.isPlayer()) return;', '', '    var defter = p.getStates();', '    var gecen = (Date.now() - defter.getNumber("kutu_son")) / 1000;', '',
  '    if (gecen < BEKLEME)', '    {', '        p.sendActionBar("§cYeni kutuya " + Math.ceil(BEKLEME - gecen) + " saniye var.");', '        return;', '    }', '', '    defter.setNumber("kutu_son", Date.now());', '', '    var ad = String(p.getName());', '',
  '    p.sendActionBar("§7Kutu açılıyor...");', '    c.scheduleScript(30, function (c2) { ac(c2, ad); });', '}'];
const KOD = KUTU(), NOTLU = 'var BEKLEME = 5; // deneme bitince 60 yap', KOD5 = KUTU('var BEKLEME = 5;'), KODN = KUTU(NOTLU), HAZIR = ['function main(c)', '{', '    // Buraya kodunu yaz', '}'];
const duvar = []; for (let y = 64; y < 67; y++) for (let x = -1; x <= 1; x++) if (x || y !== 65) duvar.push(['stonebrick', x, y, 4]);
const BAG = {tur: 'script', siklik: 1, ad: 'sans_kutusu', fonksiyon: '', satirici: false, kod: ''}, sans = (l) => S({sans_kutusu: l}).scripts;
const ESYA = (bag) => ({id: 'ender_chest', n: 1, ad: bag ? '§6Şans Kutusu' : '', lore: bag ? ['§7Sağ tıkla ve aç'] : [], ...(bag ? {interact_with_air: [{...BAG}]} : {})});
const BLOK = (sag = []) => [{id: 'trigger', x: 0, y: 65, z: 4, sol: [], sag: sag.map((x) => ({...x})), carpisir: true}];
// Adımların başı ve dünyası
const G1 = {scripts: {}}, G2 = {scripts: sans(KOD), items: {0: ESYA()}}, G3 = {scripts: sans(KOD), items: {0: ESYA(1)}}, G6 = {scripts: sans(KOD5), blocks: BLOK()};
const O1 = {kip: 1, kontrol: ['sohbet']}, O2 = {kip: 1, kontrol: ['esyaAc', 'esya']}, O3 = {kip: 0, kontrol: ['esya'], defterGoster: true}, O6 = {kip: 1, kontrol: ['sag', 'kip'], bloklar: duvar};
// Eşya düzenleyiciyi başka bir eşyada gösteren örnek
const KAGIT = {scripts: S({selam: ['function main(c)', '{', '    c.getSubject().send("§aSelam! Bu kâğıt konuşuyor.");', '}']}).scripts, items: {0: {id: 'paper', n: 1, ad: '', lore: []}}};
const TAS = [-2, -1, 0, 1, 2].flatMap((x) => [64, 65, 66].map((y) => [x || y !== 65 ? 'stonebrick' : 'mappet:trigger', x, y, 8])), DUV = {ek: [[0, TAS]], bak: [[0, 0.5, 3.6, 0, 2]], canlilar: []};
const EL = {elde: [[0, 'ender_chest']], esyalar: [[0, 'ender_chest', -20]]}, EXEC = '/mp script exec @s sans_kutusu';
// Eşya ekranında "Görünen ad" ile tetikleyicinin script kutusu aynı data-p adını taşır; denemede seçim kutusu olanı istenir
const SECIM = 'x"], select[data-p="alan/ad';

export default ders({
  slug: 'kutuyu-oyuna-koy', no: 18, seviye: 'kolay', baslik: 'Şans kutunu gerçek oyuna koy',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 2, kurulum: G3, ortam: {...O2, kip: 0}, duzen: 'oyun', on: 0.9, art: 0.6, c: [
      'Geçen derste yazdığın kutu, bu dersin sonunda elindeki gerçek bir eşya olacak.',
      ['Sağ tıklıyorum. Kutu açılıyor.', null, 0.2],
      ['Ödül geldi! Eşyanın kendi adı bile var, Şans Kutusu.', null, 1.4],
    ], i: [['@0:elindeki', 'fare', 'hotbar'], ['@1:tıklıyorum', 'panelbas', 'esyaSag'], ['@1:kutu', 'fare', 'oyun'], ['@2:ödül', 'kutla', 'oyun'], ['@2:eşyanın', 'fare', 'hotbar']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 6, kurulum: {scripts: sans(KOD), blocks: BLOK([BAG])}, ortam: {...O6, kip: 0}, duzen: 'oyun', art: 0.9, c: [
      ['Aynı script, duvardaki bir blokta da çalışıyor.', null, 0.2],
      ['İkisini de birazdan sen kuracaksın.', null, 1.2],
    ], i: [['@0:duvardaki', 'panelbas', 'blokSag'], ['@0:çalışıyor', 'fare', 'oyun'], ['@1:ikisini', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: G1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Bir script tarayıcıda çalıştı diye bitmiş sayılmaz. Oyuna taşınır, bir şeye bağlanır ve denenir.',
      'Dört işimiz var. Scripti panele taşımak, eşyaya bağlamak, doğru denemek ve duvara koymak.',
    ], perde: {gorsel: GIRIS(18, 'Kolay', 'Şans kutunu gerçek oyuna koy', [['Scripti panele taşımak', '@1:scripti'], ['Eşyaya bağlamak', '@1:eşyaya'], ['Doğru denemek', '@1:doğru'], ['Duvara koymak', '@1:duvara']])}},
    {ad: 'yerler', kisim: 'anlat', bolum: 'Scripti panele taşı', gosteri: true, adim: 1, kurulum: G1, ortam: O1, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Script panelde tek bir yerde durur. Sen onu istediğin yere bağlarsın.',
      'Bir komuta, bir eşyaya ya da bir bloğa. Script nereye bağlandığını bilmez, bilmesi de gerekmez.',
    ], perde: {gorsel: [{t: 'buyuk', y: 60, yazi: 'sans_kutusu', punto: 110, kod: true, r: 'yesil', an: 4, alt: 'Panelde bir tane', altAn: '@0:tek'}, ...UCLU([
      ['Komut', 'Sohbetten', '@1:komuta', {sohbet: [['@1:komuta+6', '§7/mp script exec']], baslik: ['@1:bilmez', '§6Elmas']}],
      ['Eşya', 'Elinden', '@1:eşyaya', {...EL, vur: ['@1:eşyaya+10'], baslik: ['@1:bilmez', '§6Elmas']}],
      ['Blok', 'Duvardan', '@1:bloğa', {...DUV, vur: ['@1:bloğa+10'], baslik: ['@1:bilmez', '§6Elmas']}],
    ], 330)]}},
    {ad: 'ikimain', kisim: 'anlat', gosteri: true, adim: 1, kurulum: G1, ortam: O1, duzen: 'tahta', art: 0.8, c: [
      'Taşırken küçük bir tuzak var. Yeni açılan scriptte hazır, içi boş bir iş gelir.',
      ['Onu silmezsen iki tane main olur ve yalnız alttaki geçerli sayılır.', 'Onu silmezsen iki tane meyn olur ve yalnız alttaki geçerli sayılır.'],
      'O yüzden yapıştırırken editördeki her şeyi seç, sonra yapıştır.',
    ], perde: {gorsel: [
      {t: 'kod', x: 960, y: 90, w: 860, punto: 50, an: 4, r: 'yesil', satirlar: ['var BEKLEME = 60;', '...', 'function main(c)', '{', '    ...', '}']}, {t: 'buyuk', x: 100, w: 800, y: 180, yazi: 'Senin kodun', punto: 90, r: 'yesil', an: 4},
      {t: 'kod', x: 960, y: 640, w: 860, punto: 50, an: '@0:hazır', son: '@2:seç', r: 'pembe', satirlar: HAZIR}, {t: 'buyuk', x: 100, w: 800, y: 700, yazi: 'Hazır gelen', punto: 90, r: 'pembe', an: '@0:hazır', son: '@2:seç', alt: 'İçi boş, ama altta', altAn: '@1:alttaki'},
      {t: 'buyuk', x: 100, w: 800, y: 430, yazi: 'İki main!', punto: 120, r: 'sari', an: '@1:iki', son: '@2:seç'}, {t: 'buyuk', y: 740, yazi: 'Hepsini seç, sonra yapıştır', punto: 110, r: 'sari', an: '@2:sonra'},
    ]}},
    {ad: 'tasi', kisim: 'anlat', gosteri: true, adim: 1, kurulum: G1, ortam: O1, duzen: 'oyun', on: 0.5, art: 0.8, c: [
      ['Paneli açıyorum ve ekle diyorum. Adında boşluk yok, alt çizgi var.', null, 0.2],
      ['Hazır gelenin hepsini seçiyorum ve kodumu üstüne yapıştırıyorum.', null, 0.2],
      ['Kaydedip kapatıyorum. Şimdi sohbetten kendim için çalıştırıyorum.', null, 0.2],
      ['Kutu açılıyor yazdı, ödül de geldi. Script artık oyunda!', null, 0.6],
    ], i: [
      ['@0:paneli', 'panelbas', 'panelAc'], ['@0:ekle', 'panelbas', '+'], ['@0:adında', 'panelyaz', 'ad', 'sans_kutusu'], ['@0!', 'panelbas', 'tamam'], ['@1:hepsini', 'sec', 1, 4], ['@1:yapıştırıyorum', 'kod', KOD],
      ['@2:kaydedip', 'panelbas', 'kaydet'], ['@2:kapatıyorum', 'panelkapat'], ['@2:sohbetten', 'sohbetyaz', EXEC], ['@3:kutu', 'fare', 'oyun'], ['@3:script', 'kutla', 'oyun'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      ['Sıra sende. Panelde sans_kutusu adında bir script oluştur ve buradaki kodu içine yapıştır.', 'Sıra sende. Panelde şans kutusu adında bir script oluştur ve buradaki kodu içine yapıştır.'],
      'Kapattıktan sonra sohbetten kendin için çalıştır.',
    ], i: [['@0:panelde', 'fare', 'panel:panelAc'], ['@0:panelde', 'isaret', 'panel:panelAc'], ['@0:buradaki', 'fare', 'metin'], ['@1:sohbetten', 'fare', 'sohbetKutusu']]},
    {ad: 'hava', bolum: 'Eşyaya bağla', gosteri: true, adim: 2, kurulum: G2, ortam: O2, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      ['Eşyayı eline alıp END tuşuna basarsan, scriptli eşya ekranı açılır.', 'Eşyayı eline alıp end tuşuna basarsan, scriptli eşya ekranı açılır.'],
      'Üstte adı ve açıklaması, altında hangi olayda ne çalışacağı durur.',
      'Bize havaya tıklama gerekiyor. Bir bloğa bakarken tıklamak ayrı bir olaydır.',
      'İkisini de bağlarsan sandık yere de konur. Şimdilik yalnız havaya bağlayacağız.',
    ], perde: {gorsel: [
      {t: 'tus', x: 260, y: 330, boy: 260, yazi: 'END', bas: '@0:basarsan', gir: 4, gizle: '@2-6'},
      {t: 'kagit', x: 820, y: 130, w: 900, baslik: 'Scriptli eşya', gir: '@0:scriptli', goster: '@0:scriptli', gizle: '@2-6', isler: [['Görünen ad', '@1:üstte'], ['Açıklama', '@1:açıklaması'], ['Havaya tıklayınca', '@1:altında'], ['Blokla etkileşimde', '@1:hangi']]},
      {t: 'oyun', x: 100, y: 110, w: 820, h: 600, ad: 'Havaya tıklayınca', goster: '@2-4', ...EL, bak: [[0, 0.5, 2, 0, -14]], canlilar: KOY3, vur: ['@2:havaya'], baslik: ['@2:tıklama', '§6Elmas']}, {t: 'buyuk', x: 100, w: 820, y: 750, yazi: 'Bize bu lazım', punto: 90, r: 'yesil', an: '@2:gerekiyor'},
      {t: 'oyun', x: 1000, y: 110, w: 820, h: 600, ad: 'Blokla etkileşimde', goster: '@2:bir', ...EL, bak: [[0, 0.5, 4, 0, 34]], canlilar: KOY3, vur: ['@2:tıklamak', '@3:sandık'], ek: [['@3:sandık', [['ender_chest', 0, 64, 6]]]]}, {t: 'buyuk', x: 1000, w: 820, y: 750, yazi: 'Sandık yere konur', punto: 90, r: 'pembe', an: '@3:yere'},
    ]}},
    {ad: 'kagit', gosteri: true, adim: 2, kurulum: KAGIT, ortam: O2, duzen: 'oyun', on: 0.5, art: 0.7, c: [
      ['Başka bir eşyada göstereyim. Elimde bir kâğıt var, düzenleyiciyi açıyorum.', null, 0.2],
      ['Adını yazıyorum. Baştaki işaret ve altı, altın rengi demek.', null, 0.2],
      ['Havaya tıklayınca listesine script ekliyorum ve selam scriptini seçiyorum.', null, 0.2],
      ['Seçmeyi unutursan hata bile çıkmaz, sadece hiçbir şey olmaz. Kapatıp deniyorum. Konuştu!', null, 0.2],
    ], i: [
      ['@0:elimde', 'fare', 'hotbar'], ['@0:düzenleyiciyi', 'panelbas', 'esyaAc'], ['@1:adını', 'panelyaz', 'alan/ad', '§6Konuşan Kâğıt'],
      ['@2:havaya', 'panelbas', 'tetik/interact_with_air'], ['@2:script', 'panelbas', 'blok+'], ['@2:ekliyorum', 'panelbas', 'tur/script'], ['@2:selam', 'panelsec', 'alan/ad', 'selam'], ['@3:seçmeyi', 'isaret', 'panel:alan/ad', '@3:sadece'],
      ['@3:kapatıp', 'panelbas', 'bitti'], ['@3:kapatıp+10', 'panelkapat'], ['@3:deniyorum', 'panelbas', 'esyaSag'], ['@3:konuştu', 'fare', 'sohbet'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Elindeki sandığın adı altın renginde Şans Kutusu olsun.',
      'Havaya tıklayınca da senin scriptin çalışsın. Sonra kapat ve elindekine sağ tıkla.',
    ], i: [['@0:elindeki', 'fare', 'panel:esyaAc'], ['@0:elindeki', 'isaret', 'panel:esyaAc'], ['@1:elindekine', 'fare', 'panel:esyaSag']]},
    {ad: 'sure', bolum: 'Denerken süreyi kısalt', gosteri: true, adim: 3, kurulum: G3, ortam: O3, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Bekleme çalışıyor mu diye bakmak için her seferinde bir dakika beklenmez. Denerken onu beş yaparsın.',
      'Ayarlar bu yüzden en üstte ve büyük harfle durur. Tek yeri değiştirmen yeter.',
      'Tehlikesi de burada. Beşte unutursan oyuncular beş saniyede bir ödül çeker. Yanına kendine bir not bırak.',
    ], perde: {gorsel: [
      {t: 'kod', x: 160, y: 110, w: 1600, punto: 62, an: 4, son: '@0:beş', satirlar: ['var BEKLEME = 60;']}, {t: 'kod', x: 160, y: 110, w: 1600, punto: 62, an: '@0:beş', son: '@2:yanına', r: 'sari', satirlar: ['var BEKLEME = 5;']}, {t: 'kod', x: 160, y: 110, w: 1600, punto: 62, an: '@2:yanına', r: 'yesil', satirlar: [NOTLU]},
      {t: 'buyuk', y: 420, yazi: '60 saniye bekleme', punto: 120, an: 14, son: '@0:beş'}, {t: 'buyuk', y: 420, yazi: '5 saniyede bir deneme', punto: 120, r: 'sari', an: '@0:beş', son: '@2-6'},
      {t: 'oyun', x: 560, y: 320, w: 800, h: 600, ad: 'Unutulursa', goster: '@2', ...EL, canlilar: KOY3, esyalar: [[0, 'ender_chest', -20], [1, 'diamond', '@2:beşte', 1], [1, 'diamond', '@2:oyuncular', 9], [1, 'diamond', '@2:beş#2', 24], [1, 'diamond', '@2:ödül', 64]], vur: ['@2:beşte', '@2:oyuncular', '@2:beş#2', '@2:ödül']},
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Panelde süreyi beş yap, aynı satırın sonuna da notunu yaz.',
      'Sonra üç kez dene. Kutuyu aç, hemen yeniden bas, beş saniye sonra bir daha aç.',
    ], i: [['@0:panelde', 'fare', 'panel:panelAc'], ['@0:panelde', 'isaret', 'panel:panelAc'], ['@1:kutuyu', 'fare', 'panel:esyaSag']]},
    {ad: 'soru', bolum: 'Kısa soru', soru: 4, duzen: 'soru', on: 0.5, c: ['Kısa bir soru. Arkadaşının envanteri doluydu, ödül yere düştü ve görmedi. Bundan ne öğrenirsin?']},
    {ad: 'liste', bolum: 'Sekiz maddelik deneme', gosteri: true, adim: 3, kurulum: G3, ortam: O3, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Gerçek sunucu yapan herkesin bir deneme listesi vardır. Her satır, şunu yap, şunu görmelisin der.',
      'Biri tutmazsa üç şeyi yaz. Ne yaptın, ne bekledin, ne oldu. Hatayı bulmak böyle çok daha kolay.',
    ], perde: {gorsel: [
      {t: 'maddeler', x: 200, y: 130, w: 1560, baslik: 'Deneme listesi', simge: 'onay', r: 'yesil', punto: 62, an: 4, son: '@1', maddeler: [['Sağ tıkla, ödül gelmeli.', '@0:deneme'], ['Hemen yine tıkla, reddetmeli.', '@0:her#2'], ['Çık ve gir, sayı durmalı.', '@0:görmelisin']]},
      {t: 'kagit', x: 420, y: 150, w: 1080, baslik: 'Hata notu', gir: '@1-2', goster: '@1-2', isler: [['Ne yaptım? Hemen yine tıkladım', '@1:yaptın'], ['Ne bekledim? Reddetmesini', '@1:bekledin'], ['Ne oldu? İkinci ödül çıktı', '@1:oldu']]},
    ]}},
    {ad: 'sira5', gorev: 5, duzen: 'soru', c: [
      'Şimdi kendi dünyanda, sekiz madde var. Her birini dene, tutanı işaretle.',
      'Son maddede süreyi altmışa geri almayı unutma. Oyunun yanında değilse geç, sonra dönersin.',
    ], i: [['@0:sekiz', 'fare', 'madde-0'], ['@0:işaretle', 'isaret', 'madde-0'], ['@1:son', 'fare', 'madde-7']]},
    {ad: 'herkes', bolum: 'Zor hali: duvara koy', gosteri: true, adim: 6, kurulum: G6, ortam: O6, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Son iş, sunucunun meydanına herkesin kullanacağı bir kutu koymak.',
      'Yeni bir kod yazmayacaksın. Aynı scripti bu kez bir tetikleyici bloğuna bağlayacaksın.',
      'Deneme de bitti, süre yeniden altmış olmalı.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 110, w: 1000, h: 740, ad: 'Meydan', ...DUV, bak: [[0, 0.5, 2.4, 0, 3]], canlilar: [{tur: 'player', ad: 'Ada', x: 2.6, z: 6.4, yon: 150, salla: ['@0:herkesin']}, {tur: 'player', ad: 'Can', x: -1.8, z: 6.6, yon: 200, salla: ['@0:kullanacağı']}], vur: ['@1:aynı'], baslik: ['@1:scripti', '§6Elmas', '@2-6'], parcacik: [['@1:scripti', 'note', 0.5, 66.4, 7.8, 8, 0.4, 1]]},
      {t: 'buyuk', x: 1140, w: 700, y: 200, yazi: 'Aynı script', punto: 104, r: 'yesil', an: '@1:aynı', alt: 'Yalnız yeri değişti', altAn: '@1:tetikleyici'},
      {t: 'buyuk', x: 1140, w: 700, y: 560, yazi: '5 yerine 60', punto: 104, r: 'sari', an: '@2:süre'},
    ]}},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. İlk satırdaki süreyi altmışa geri al.',
      'Sonra scripti bloğun sağ tık listesine bağla ve hayatta kalma modunda dene. Bunu daha evvel yapmıştın.',
    ], i: [['@0:ilk', 'fare', 'panel:panelAc'], ['@0:ilk', 'isaret', 'panel:panelAc'], ['@1:bloğun', 'fare', 'panel:blokSag'], ['@1:hayatta', 'fare', 'panel:kip']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kurulum: G6, ortam: O6, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Script bir yerde durur, birçok yere bağlanır.',
      'Ayarlar en üsttedir. Denerken kısalt, bitince geri al.',
      'Oyuncu nasıl kullanacaksa öyle dene.',
      'Çalışıyor demek, listedeki her satırı denedim demektir.',
    ], perde: {gorsel: OZET([['Bir script, birçok yer.', '@0:script'], ['Denerken kısalt, bitince geri al.', '@1:denerken'], ['Oyuncu gibi dene.', '@2:oyuncu'], ['Çalışıyor: her satırı denedim.', '@3:çalışıyor']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Kolay seviye bitti! Hiç kod bilmeden başladın, şimdi yazdığın sistem gerçek bir dünyada çalışıyor. Orta seviyede bu parçalarla bir köy kuracağız.'], i: [['@0:bitti', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false, kod: KOD.join('\n'), tani: Object.fromEntries(['bos', 'hata', 'suslu', 'parantez', 'tirnak', 'fazla', 'taninmadi', 'mainyok'].map((x) => [x, 's1-yarim'])),
      kilavuz: [
        {ad: 'k1-ac', bitti: [{acik: true}, {kod: '"scripts":\\{"'}]}, {ad: 'k1-ekle', bitti: [{panel: 'ad'}, {kod: '"scripts":\\{"'}]}, {ad: 'k1-ad', bitti: {kod: '"scripts":\\{"'}}, {ad: 'k1-kod', bitti: {kod: 'scheduleScript'}},
        {ad: 'k1-temiz', bitti: {yok: 'Buraya kodunu yaz'}}, {ad: 'k1-kapat', bitti: {acik: false}}, {ad: 'k1-komut', bitti: {kod: '^$'}},
      ],
      durum: [
        {sohbet: 'Kullanım: /mp|alt komutu yok', ad: 's1-eksik'}, {sohbet: '" bulunamadı\\. İlk', ad: 's1-hedef'}, {sohbet: 'kimlikli script eksik', ad: 's1-hangi'},
        {kod: '"scripts":\\{"', yok: '"sans_kutusu":"', ad: 's1-ad'}, {kod: 'ODULLER.*Buraya kodunu yaz', ad: 's1-iki'}, {kod: '"sans_kutusu":"', yok: 'ODULLER', ad: 's1-bos'}, {kod: 'ODULLER', yok: 'var BEKLEME.*function ac.*scheduleScript', ad: 's1-yarim'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false,
      kilavuz: [
        {ad: 'k2-ac', bitti: [{acik: true}, {kod: '"interact_with_air":\\[\\{'}]}, {ad: 'k2-ad', bitti: {kod: '"n":1,"ad":"[^"]+"'}}, {ad: 'k2-hava', bitti: [{panel: 'blok+'}, {kod: '"interact_with_air":\\[\\{'}]}, {ad: 'k2-ekle', bitti: {kod: '"interact_with_air":\\[[^\\]]*"tur":"script"'}},
        {ad: 'k2-sec', bitti: {kod: '"interact_with_air":\\[[^\\]]*"ad":"sans_kutusu"'}}, {ad: 'k2-kapat', bitti: {acik: false}}, {ad: 'k2-dene', bitti: {yapti: '^esya:sag'}},
      ],
      durum: [
        {kod: '"interact_with_block":\\[\\{', yok: '"interact_with_air":\\[\\{', ad: 's2-blok'}, {kod: '"\\w+":\\[\\{"tur"', yok: '"interact_with_air":\\[\\{', ad: 's2-baska'}, {kod: '"interact_with_air":\\[[^\\]]*"tur":"script"[^}]*"ad":""', ad: 's2-secilmedi'},
        {kod: '"interact_with_air":\\[\\{', neden: 'Eşyanın adı ""', ad: 's2-adsiz'}, {neden: 'Eşyanın adı "[^"]', ad: 's2-ad'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false, kod: KODN.join('\n'),
      kilavuz: [
        {ad: 'k3-panel', bitti: [{acik: true}, {kod: 'BEKLEME\\s*=\\s*5\\b'}]}, {ad: 'k3-bes', bitti: {kod: 'BEKLEME\\s*=\\s*5\\b'}}, {ad: 'k3-not', bitti: {kod: 'BEKLEME\\s*=\\s*5\\s*;[^\\\\]*//[^\\\\]*60'}}, {ad: 'k3-kapat', bitti: {acik: false}}, {ad: 'k3-dene', bitti: {kod: '^$'}},
      ],
      durum: [
        {kod: 'BEKLEME\\s*=\\s*60', ad: 's3-altmis'}, {kod: 'BEKLEME\\s*=\\s*\\\\"', ad: 's3-tirnak'}, {kod: 'BEKLEME\\s*=\\s*[0-4]\\b', ad: 's3-az'}, {kod: 'BEKLEME\\s*=\\s*(?!5\\b)\\d', ad: 's3-cok'},
        {neden: '3 saniye sonra da', ad: 's3-silindi'}, {kod: 'BEKLEME\\s*=\\s*5\\b', neden: 'Aynı satırın sonuna', ad: 's3-not'},
      ],
    },
    4: {soru: ['s4-dogru', 's4-yaratici', 's4-sakla'], ipucu: ['s4-ipucu']},
    5: {dogru: ['s5-dogru']},
    6: {
      dogru: ['s6-dogru'], goster: 's6-goster', baska: false, kod: KOD.join('\n'),
      kilavuz: [
        {ad: 'k6-sure', bitti: {kod: 'BEKLEME\\s*=\\s*60\\b'}}, {ad: 'k6-blok', bitti: [{panel: 'tetik/sag'}, {kod: '"sag":\\[\\{'}]}, {ad: 'k6-liste', bitti: [{panel: 'blok+'}, {kod: '"sag":\\[\\{'}]}, {ad: 'k2-ekle', bitti: {kod: '"sag":\\[[^\\]]*"tur":"script"'}},
        {ad: 'k2-sec', bitti: {kod: '"sag":\\[[^\\]]*"ad":"sans_kutusu"'}}, {ad: 'k2-kapat', bitti: {acik: false}}, {ad: 'k6-dene', bitti: {yapti: '^blok:sag'}},
      ],
      durum: [
        {kod: '"sol":\\[\\{', yok: '"sag":\\[\\{', ad: 's6-sol'}, {kod: '"sag":\\[[^\\]]*"tur":"script"[^}]*"ad":""', ad: 's2-secilmedi'}, {kod: 'BEKLEME\\s*=\\s*5\\b.*"sag":\\[\\{', ad: 's6-bes'}, {kod: 'BEKLEME\\s*=\\s*(?!60\\b|5\\b)\\d', ad: 's6-sayi'},
      ],
    },
  },
  tepki: {
    's1-dogru': {c: ['Tarayıcıda yazdığın kod artık oyunda çalışıyor! Şimdi ona bir eşya verelim.'], i: [['@0', 'kutla', 'oyun']]},
    'k1-ac': {c: ['İlk iş paneli açmak. Oyunun altındaki şu düğmeye bas.'], i: [['@0:şu', 'fare', 'panel:panelAc'], ['@0:şu', 'isaret', 'panel:panelAc']]},
    'k1-ekle': {c: ['Listenin altındaki ekle düğmesiyle yeni bir script aç.'], i: [['@0:ekle', 'fare', 'panel:+'], ['@0:ekle', 'isaret', 'panel:+']]},
    'k1-ad': {c: [['Adını sans_kutusu yaz, sonra tamam düğmesine bas.', 'Adını şans kutusu yaz, s ile başlasın, araya alt çizgi koy. Sonra tamam düğmesine bas.']], i: [['@0:adını', 'fare', 'panel:ad'], ['@0:adını', 'isaret', 'panel:ad'], ['@0:tamam', 'fare', 'panel:tamam']]},
    'k1-kod': {c: ['Soldaki kodun köşesinden kopyala. Editörde her şeyi seç ve üstüne yapıştır.'], i: [['@0:soldaki', 'fare', 'metin'], ['@0:editörde', 'fare', 'editor']]},
    'k1-temiz': {c: ['Hazır gelen boş iş hâlâ kodun içinde. Onu sil, yalnız seninki kalsın.'], i: [['@0:onu', 'fare', 'editor']]},
    'k1-kapat': {c: ['Kod yerinde. Kaydet ve paneli kapat, sohbet kutusu orada.'], i: [['@0:kaydet', 'fare', 'panel:kaydet'], ['@0:kapat', 'fare', 'panel:kapat'], ['@0:kapat', 'isaret', 'panel:kapat']]},
    'k1-komut': {c: ['Şimdi sohbete komutu yaz. Kendin için, bu scripti çalıştır.'], i: [['@0:sohbete', 'fare', 'sohbetKutusu'], ['@0:sohbete', 'isaret', 'sohbetKutusu']]},
    's1-ad': {c: ['Script açıldı ama adı tutmadı. Yeniden adlandır, hepsi küçük harf olsun, arada boşluk değil alt çizgi dursun.'], i: [['@0:yeniden', 'fare', 'panel:panelAc']]},
    's1-iki': {c: ['Hazır gelen boş iş en altta kalmış ve geçerli olan o. Onu sil, senin kodun çalışsın.'], i: [['@0:onu', 'fare', 'panel:panelAc']]},
    's1-bos': {c: ['Script hazır ama içi boş. Soldaki kodun tamamını kopyalayıp içine yapıştır.'], i: [['@0:soldaki', 'fare', 'metin']]},
    's1-yarim': {c: ['Kodun bir parçası dışarıda kalmış. En üstten en alta kadar hepsini kopyala.'], i: [['@0:hepsini', 'fare', 'metin']]},
    's1-eksik': {c: ['Komut tamamlanmamış. Sırası şöyle, script çalıştır, kimin için, hangi script.'], i: [['@0:komut', 'fare', 'sohbet'], ['@0:kimin', 'fare', 'sohbetKutusu']]},
    's1-hedef': {c: [['Kimin için olduğunu atlamışsın. Scriptin adından önceki yere @s yaz, yani kendini.', 'Kimin için olduğunu atlamışsın. Scriptin adından önceki yere et se yaz, yani kendini.']], i: [['@0:kimin', 'fare', 'sohbet'], ['@0:scriptin', 'fare', 'sohbetKutusu']]},
    's1-hangi': {c: ['Bu adda bir script yok. Panelde hangi adı verdiysen, komutta da harfi harfine onu yaz.'], i: [['@0:bu', 'fare', 'sohbet'], ['@0:komutta', 'fare', 'sohbetKutusu']]},
    's1-goster': {gosteri: true, kurulum: G1, ortam: O1, c: [
      ['Paneli açıp yeni bir script ekliyorum.', null, 0.2], ['Adını veriyorum, tamam diyorum.', null, 0.2], ['Her şeyi seçip kodu yapıştırıyorum, sonra kapatıyorum.', null, 0.2], ['Sohbetten çalıştırıyorum. Kutu açıldı!', null, 0.2],
    ], i: [
      ['@0:paneli', 'panelbas', 'panelAc'], ['@0:ekliyorum', 'panelbas', '+'], ['@1:adını', 'panelyaz', 'ad', 'sans_kutusu'], ['@1:tamam', 'panelbas', 'tamam'], ['@2:her', 'sec', 1, 4], ['@2:kodu', 'kod', KOD], ['@2:kapatıyorum', 'panelkapat'], ['@3:çalıştırıyorum', 'sohbetyaz', EXEC], ['@3:kutu', 'fare', 'oyun'],
    ]},
    's2-dogru': {c: ['Artık bu sıradan bir sandık değil! İstediğin oyuncuya verebileceğin bir şans kutusu.'], i: [['@0', 'kutla', 'hotbar']]},
    'k2-ac': {c: ['Oyunun altındaki eşya düzenleyici düğmesine bas. Oyunda bunu bir tuşla açarsın.'], i: [['@0:eşya', 'fare', 'panel:esyaAc'], ['@0:eşya', 'isaret', 'panel:esyaAc']]},
    'k2-ad': {c: ['En üstteki görünen ad kutusuna yeni adı yaz. Renk işaretini görev metninden kopyalayabilirsin.'], i: [['@0:görünen', 'fare', 'panel:alan/ad'], ['@0:görünen', 'isaret', 'panel:alan/ad'], ['@0:renk', 'fare', 'gorev']]},
    'k2-hava': {c: ['Aşağıdaki olaylardan havaya tıklayınca satırını bul ve düzenle düğmesine bas.'], i: [['@0:havaya', 'fare', 'panel:tetik/interact_with_air'], ['@0:havaya', 'isaret', 'panel:tetik/interact_with_air']]},
    'k2-ekle': {c: ['Şimdi ekle düğmesine bas ve türlerden scripti seç.'], i: [['@0:ekle', 'fare', 'panel:blok+'], ['@0:ekle', 'isaret', 'panel:blok+']]},
    'k2-sec': {c: ['Script kutusu boş duruyor. Oradan şans kutunu seç.'], i: [['@0:kutusu', 'fare', 'panel:alan/ad'], ['@0:kutusu', 'isaret', 'panel:alan/ad']]},
    'k2-kapat': {c: ['Bağlandı. Tamam de, sonra ekranı kapat.'], i: [['@0:tamam', 'fare', 'panel:bitti'], ['@0:kapat', 'fare', 'panel:kapat']]},
    'k2-dene': {c: ['Her şey yerinde. Elindekine sağ tıkla ve kutuyu aç.'], i: [['@0:elindekine', 'fare', 'panel:esyaSag'], ['@0:elindekine', 'isaret', 'panel:esyaSag']]},
    's2-blok': {c: ['Scripti blokla etkileşim satırına bağlamışsın. Havaya tıklayınca o çalışmaz, yanındaki havaya tıklama satırına taşı.'], i: [['@0:havaya#2', 'fare', 'panel:esyaAc']]},
    's2-baska': {c: ['Script başka bir olaya bağlanmış. Bize sağ tıkla havaya tıklama satırı gerekiyor.'], i: [['@0:bize', 'fare', 'panel:esyaAc']]},
    's2-secilmedi': {c: ['Script eklemişsin ama hangisi olduğu seçilmemiş. Böyle kalırsa hata bile çıkmaz, yalnızca hiçbir şey olmaz.'], i: [['@0:script', 'fare', 'oyun']]},
    's2-adsiz': {c: ['Bağlantı hazır! Geriye adı kaldı, eşyanın görünen adını yaz.'], i: [['@0:geriye', 'fare', 'panel:esyaAc'], ['@0:geriye', 'isaret', 'panel:esyaAc']]},
    's2-ad': {c: ['Eşyaya bir ad vermişsin ama görevdeki değil. Renk işaretinden sonra Şans Kutusu yazmalı.'], i: [['@0:renk', 'fare', 'gorev']]},
    's2-goster': {gosteri: true, kurulum: G2, ortam: O2, c: [
      ['Düzenleyiciyi açıyorum ve adını yazıyorum.', null, 0.2], ['Havaya tıklayınca listesine script ekliyorum.', null, 0.2], ['Kutumuzu seçip kapatıyorum. Sağ tıklıyorum, açılıyor!', null, 0.2],
    ], i: [
      ['@0:düzenleyiciyi', 'panelbas', 'esyaAc'], ['@0:adını', 'panelyaz', 'alan/ad', '§6Şans Kutusu'], ['@1:havaya', 'panelbas', 'tetik/interact_with_air'], ['@1:script', 'panelbas', 'blok+'], ['@1:ekliyorum', 'panelbas', 'tur/script'],
      ['@2:kutumuzu', 'panelsec', 'alan/ad', 'sans_kutusu'], ['@2:kapatıyorum', 'panelbas', 'bitti'], ['@2:kapatıyorum+10', 'panelkapat'], ['@2:tıklıyorum', 'panelbas', 'esyaSag'], ['@2:açılıyor', 'fare', 'hotbar'],
    ]},
    's3-dogru': {c: ['Açıldı, reddetti, yeniden açıldı. Üç denemede bekleme süresini kanıtladın!'], i: [['@0', 'kutla', 'oyun']]},
    'k3-panel': {c: ['Süre scriptin içinde. Paneli aç, en üst satıra bakacağız.'], i: [['@0:paneli', 'fare', 'panel:panelAc'], ['@0:paneli', 'isaret', 'panel:panelAc']]},
    'k3-bes': {c: ['İlk satırdaki altmışı beş yap. Öteki satırlara dokunma, onlar sayıyı buradan okuyor.'], i: [['@0:ilk', 'fare', '1:BEKLEME'], ['@0:ilk', 'isaret', '1:var BEKLEME']]},
    'k3-not': {c: ['Süre tamam. Aynı satırın sonuna iki eğik çizgi koy, deneme bitince altmış yapacağını yaz.'], i: [['@0:aynı', 'fare', '1:;'], ['@0:aynı', 'isaret', '1:var BEKLEME']]},
    'k3-kapat': {c: ['Satır hazır. Paneli kapat, kendisi kaydolur.'], i: [['@0:kapat', 'fare', 'panel:kapat'], ['@0:kapat', 'isaret', 'panel:kapat']]},
    'k3-dene': {c: ['Şimdi eşyaya sağ tıkla. Aç, hemen yeniden bas, beş saniye bekleyip bir daha aç.'], i: [['@0:eşyaya', 'fare', 'panel:esyaSag'], ['@0:eşyaya', 'isaret', 'panel:esyaSag']]},
    's3-altmis': {c: ['Süre hâlâ altmış, bir dakika beklemen gerekir. Paneli aç ve ilk satırı beş yap.'], i: [['@0:paneli', 'fare', 'panel:panelAc'], ['@0:paneli', 'isaret', 'panel:panelAc']]},
    's3-tirnak': {c: ['Beşi tırnağa almışsın. Sayılar tırnaksız yazılır.'], i: [['@0:sayılar', 'fare', 'panel:panelAc']]},
    's3-az': {c: ['Bu kadar kısa olursa beklemenin çalıştığını göremezsin. Beş saniye yap.'], i: [['@0:beş', 'fare', 'panel:panelAc']]},
    's3-cok': {c: ['Süre değişti ama beş değil. İlk satırda yalnız beş yazsın.'], i: [['@0:ilk', 'fare', 'panel:panelAc']]},
    's3-not': {c: ['Süre doğru! Şimdi kendine not bırak ki beşte unutma. Aynı satırın sonuna, iki eğik çizgiyle.'], i: [['@0:aynı', 'fare', 'panel:panelAc'], ['@0:aynı', 'fare', 'metin']]},
    's3-silindi': {c: ['Süre beş ama kutu beklemeden açılıyor. Aşağıdaki süre kontrolüne dokunmuş olabilirsin, onu geri getir.'], i: [['@0:aşağıdaki', 'fare', 'panel:panelAc']]},
    's3-goster': {gosteri: true, kurulum: G3, ortam: O3, panel: 'scripts/sans_kutusu', c: [
      ['İlk satırda altmışı beş yapıp notumu yazıyorum.', null, 0.2], ['Kapatıp tıklıyorum, açıldı. Hemen yine tıklıyorum, bekle diyor.', null, 0.2], ['Beş saniye dolunca kutu yeniden açılır. Üçüncü denemeyi de o zaman yapıyorum.', null, 1.5],
    ], i: [['@0:altmışı', 'degistir', 1, '60;', NOTLU.slice(NOTLU.indexOf('5'))], ['@1:kapatıp', 'panelkapat'], ['@1:tıklıyorum', 'panelbas', 'esyaSag'], ['@1:tıklıyorum#2', 'panelbas', 'esyaSag'], ['@1:bekle', 'fare', 'hotbar'], ['@2!', 'panelbas', 'esyaSag']]},
    's4-dogru': {c: ['Aynen öyle! Yaratıcı mod birçok sorunu gizler. Kendini en kötü durumdaki oyuncunun yerine koy.']},
    's4-yaratici': {c: ['Oyuncu senin düşünmediğin bir durumu buldu. Bu onun hatası değil, sana verilmiş bir ipucu.']},
    's4-sakla': {c: ['Böyle yaparsan sorun çözülmez, yalnızca saklanır. Oyuncular oyunu nasıl oynuyor, onu düşün.']},
    's4-ipucu': {c: ['Arkadaşın hangi moddaydı, sen hangi modda denedin? Farkı orada ara.']},
    's5-dogru': {c: ['Sekiz madde de tamam! Artık çalışıyor derken gerçekten biliyorsun.']},
    's6-dogru': {c: ['Aynı script, bu kez bir duvarda! Meydanına gelen herkes onu açabilir.'], i: [['@0', 'kutla', 'oyun']]},
    'k6-sure': {c: ['Süreyle başlayalım. Paneli aç, ilk satırdaki beşi altmış yap.'], i: [['@0:paneli', 'fare', 'panel:panelAc'], ['@0:paneli', 'isaret', 'panel:panelAc'], ['@0:ilk', 'fare', '1:BEKLEME']]},
    'k6-blok': {c: ['Süre tamam. Paneli kapat, yaratıcı moddayken bloğa sağ tıkla.'], i: [['@0:kapat', 'fare', 'panel:kapat'], ['@0:bloğa', 'fare', 'panel:blokSag'], ['@0:bloğa', 'isaret', 'panel:blokSag']]},
    'k6-liste': {c: ['Alttaki satırı, sağ tıklama listesini aç.'], i: [['@0:sağ', 'fare', 'panel:tetik/sag'], ['@0:sağ', 'isaret', 'panel:tetik/sag']]},
    'k6-dene': {c: ['Kurulum tamam. Modu hayatta kalma yap ve bloğa sağ tıkla.'], i: [['@0:modu', 'fare', 'panel:kip'], ['@0:modu', 'isaret', 'panel:kip'], ['@0:bloğa', 'fare', 'panel:blokSag']]},
    's6-sol': {c: ['Script sol tık listesine girmiş. Oyuncular sağ tıklayacak, onu alttaki listeye bağla.'], i: [['@0:onu', 'fare', 'panel:blokSag']]},
    's6-bes': {c: ['Kutu duvarda, güzel. Ama süre hâlâ beş, herkes beş saniyede bir ödül çeker. Altmışa geri al.'], i: [['@0:altmışa', 'fare', 'panel:panelAc'], ['@0:altmışa', 'isaret', 'panel:panelAc']]},
    's6-sayi': {c: ['Süreyi değiştirmişsin ama altmış değil. İlk satırda tam altmış yazmalı.'], i: [['@0:ilk', 'fare', 'panel:panelAc']]},
    's6-goster': {gosteri: true, kurulum: G6, ortam: O6, panel: 'scripts/sans_kutusu', c: [
      ['Süreyi altmışa geri alıyorum.', null, 0.2], ['Bloğun sağ tık listesine script ekliyorum, kutumuzu seçiyorum.', null, 0.2], ['Kapatıp modu değiştiriyorum ve basıyorum. Kutu duvardan açılıyor!', null, 0.2],
    ], i: [
      ['@0:altmışa', 'degistir', 1, '5;', '60;'], ['@0!', 'panelkapat'], ['@1:bloğun', 'panelbas', 'blokSag'], ['@1:listesine', 'panelbas', 'tetik/sag'], ['@1:script', 'panelbas', 'blok+'], ['@1:ekliyorum', 'panelbas', 'tur/script'], ['@1:seçiyorum', 'panelsec', 'alan/ad', 'sans_kutusu'],
      ['@2:kapatıp', 'panelbas', 'bitti'], ['@2:kapatıp+10', 'panelkapat'], ['@2:modu', 'panelsec', 'kip', '0'], ['@2:basıyorum', 'panelbas', 'blokSag'], ['@2:kutu', 'fare', 'oyun'],
    ]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['k1-ac', [['ipucu']]], ['k1-ekle', [['bas', 'panelAc'], ['ipucu']]], ['k1-ad', [['bas', '+'], ['ipucu']]], ['s1-ad', [['yaz', 'ad', 'sans kutusu'], ['bas', 'tamam'], ['kod', KOD], ['bas', 'kapat']]],
      ['s1-bos', [['bas', 'panelAc'], ['bas', 'adlandir'], ['yaz', 'ad', 'sans_kutusu'], ['bas', 'tamam'], ['kod', HAZIR], ['bas', 'kapat']]], ['k1-kod', [['bas', 'panelAc'], ['ipucu']]], ['s1-iki', [['kod', [...KOD, '', ...HAZIR]], ['bas', 'kapat']]], ['s1-yarim', [['bas', 'panelAc'], ['kod', KOD.slice(2)], ['bas', 'kapat']]],
      ['k1-kapat', [['bas', 'panelAc'], ['kod', KOD], ['ipucu']]], ['k1-komut', [['bas', 'kapat'], ['ipucu']]], ['s1-eksik', [['sohbet', '/mp script exec']]], ['s1-hedef', [['sohbet', '/mp script exec sans_kutusu main']]], ['s1-hangi', [['sohbet', '/mp script exec @s kutu']]], ['s1-dogru', [['sohbet', EXEC]]],
    ],
    2: [
      ['k2-ac', [['ipucu']]], ['k2-ad', [['bas', 'esyaAc'], ['ipucu']]], ['s2-ad', [['yaz', 'alan/ad', '§6Kutu'], ['bas', 'kapat']]], ['k2-hava', [['bas', 'esyaAc'], ['ipucu']]], ['s2-blok', [['yaz', 'alan/ad', ''], ['bas', 'tetik/interact_with_block'], ['bas', 'blok+'], ['bas', 'tur/script'], ['sec', SECIM, 'sans_kutusu'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k2-ekle', [['bas', 'esyaAc'], ['yaz', 'alan/ad', '§6Şans Kutusu'], ['bas', 'tetik/interact_with_block'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'tetik/interact_with_air'], ['ipucu']]], ['k2-sec', [['bas', 'blok+'], ['bas', 'tur/script'], ['ipucu']]], ['s2-secilmedi', [['bas', 'bitti'], ['bas', 'kapat']]],
      ['s2-adsiz', [['bas', 'esyaAc'], ['yaz', 'alan/ad', ''], ['bas', 'tetik/interact_with_air'], ['sec', SECIM, 'sans_kutusu'], ['bas', 'bitti'], ['bas', 'kapat']]], ['k2-kapat', [['bas', 'esyaAc'], ['yaz', 'alan/ad', '§6Şans Kutusu'], ['ipucu']]], ['k2-dene', [['bas', 'kapat'], ['ipucu']]], ['s2-dogru', [['bas', 'esyaSag']]],
    ],
    3: [
      ['k3-panel', [['ipucu']]], ['s3-altmis', [['bas', 'esyaSag']]], ['k3-bes', [['bas', 'panelAc'], ['ipucu']]], ['s3-az', [['kod', KUTU('var BEKLEME = 0;')], ['bas', 'kapat']]], ['s3-cok', [['bas', 'panelAc'], ['kod', KUTU('var BEKLEME = 10;')], ['bas', 'kapat']]], ['s3-tirnak', [['bas', 'panelAc'], ['kod', KUTU('var BEKLEME = "5";')], ['bas', 'kapat']]],
      ['s3-not', [['bas', 'panelAc'], ['kod', KOD5], ['bas', 'kapat']]], ['k3-not', [['bas', 'panelAc'], ['ipucu']]], ['s3-silindi', [['kod', KODN.filter((x) => x !== '        return;')], ['bas', 'kapat']]], ['k3-kapat', [['bas', 'panelAc'], ['kod', KODN], ['ipucu']]], ['k3-dene', [['bas', 'kapat'], ['ipucu']]], ['s3-dogru', [['bas', 'esyaSag'], ['bas', 'esyaSag'], ['bas', 'esyaSag']]],
    ],
    4: [['s4-yaratici', 1], ['s4-sakla', 2], ['s4-dogru', 0]],
    6: [
      ['k6-sure', [['ipucu']]], ['s6-sayi', [['bas', 'panelAc'], ['kod', KUTU('var BEKLEME = 6;')], ['bas', 'kapat']]], ['s6-sol', [['bas', 'panelAc'], ['kod', KOD5], ['bas', 'kapat'], ['bas', 'blokSag'], ['bas', 'tetik/sol'], ['bas', 'blok+'], ['bas', 'tur/script'], ['sec', 'alan/ad', 'sans_kutusu'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['s2-secilmedi', [['bas', 'blokSag'], ['bas', 'tetik/sol'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'tetik/sag'], ['bas', 'blok+'], ['bas', 'tur/script'], ['bas', 'bitti'], ['bas', 'kapat']]], ['s6-bes', [['bas', 'blokSag'], ['bas', 'tetik/sag'], ['sec', 'alan/ad', 'sans_kutusu'], ['bas', 'bitti'], ['bas', 'kapat']]],
      ['k6-blok', [['bas', 'blokSag'], ['bas', 'tetik/sag'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'kapat'], ['bas', 'panelAc'], ['kod', KOD], ['bas', 'kapat'], ['ipucu']]], ['k6-liste', [['bas', 'blokSag'], ['ipucu']]], ['k2-ekle', [['bas', 'tetik/sag'], ['ipucu']]], ['k2-sec', [['bas', 'blok+'], ['bas', 'tur/script'], ['ipucu']]],
      ['k2-kapat', [['sec', 'alan/ad', 'sans_kutusu'], ['ipucu']]], ['k6-dene', [['bas', 'bitti'], ['bas', 'kapat'], ['ipucu']]], ['s6-dogru', [['sec', 'kip', '0'], ['bas', 'blokSag']]],
    ],
  },
});
