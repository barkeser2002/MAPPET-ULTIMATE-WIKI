// 50. ders: kendi resmin ve HUD sahnesi. Dokular ve HUD paneli, setupHUD, changeHUDMorph, yalnız durum değişince iş yapmak. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
const F = (bas, ...ic) => [`function ${bas}`, '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'];
const RESIM = (ad) => `{Name:"blockbuster.image",Texture:"mp.tex:${ad}.png",Scale:1f}`, YAZIM = (yazi) => `{Name:"label",Label:"${yazi}",Shadow:1b,AnchorX:0f}`;
/** Ortografik HUD morph'u: yeri, boyu, kayması */
const ORTO = (morph, ox, oy, boy, kay = [0, 0, 0]) => ({morph, orto: true, ox, oy, kay, olcek: [boy, boy, boy]}), SAHNE = (...morphlar) => ({morphlar});
const AMBLEM = {amblem: SAHNE(ORTO(RESIM('amblem'), 0.08, 0.75, 32), ORTO(YAZIM('§6Altın: 0'), 0.08, 0.75, 48, [20, 0, 0]))}, TEHLIKE = {tehlike: SAHNE({morph: RESIM('cerceve'), kay: [0, 1, 0], olcek: [6.5, 5, 5]})};
// 4. adım: girişte aç
const M4 = (...s) => F('main(c)', 'var p = c.getSubject();', '', ...s), UYAR = 'mappet.getLogger().warning("HUD sahnesi yok: amblem");', EGER = (sart, ...ic) => [`if (${sart})`, '{', ...ic.map((x) => '    ' + x), '}'], AC4 = 'p.setupHUD("amblem")';
const B4 = M4('p.setupHUD("Amblem");'), C4 = M4(...EGER('!' + AC4, UYAR));
// 5. adım: sayı değişince
const KALIP = `var yazi = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:0f}');`, NOT5 = '// Yazıyı burada sahneye koy', KOY5 = 'p.changeHUDMorph("amblem", 1, yazi);', VARSA = 'if (!p.getDisplayedHUDs().has("amblem")) p.setupHUD("amblem");';
const K5 = (...son) => [...F('goster(p)', 'var altin = p.getStates().getNumber("altin");', KALIP, '', 'yazi.setString("Label", "§6Altın: " + altin);', '', ...son), '', ...F('main(c)', 'var p = c.getSubject();', '', VARSA, '', 'p.getStates().add("altin", 5);', 'goster(p);')];
const B5 = K5(NOT5), C5 = K5(KOY5);
// 7. adım: tehlike çerçevesi
const TUR = [...F('tur(c, ad)', 'var p = c.getServer().getPlayer(ad);', '', 'if (!p) return;', '', 'bak(p);', '', 'c.scheduleScript(10, function (c2)', '{', '    tur(c2, ad);', '});'), '', ...F('main(c)', 'tur(c, c.getSubject().getName());')];
const NOT7 = '// az doğruysa çerçeveyi aç, değilse kapat', BEKCI = 'if (az === defter.has("tehlike")) return;', AC7 = 'if (p.setupHUD("tehlike")) defter.setNumber("tehlike", 1);', KAPAT7 = 'p.closeHUD("tehlike");', SIL7 = 'defter.reset("tehlike");';
const YA = (ac, kapat, sart = 'az') => [...EGER(sart, ...ac), 'else', '{', ...kapat.map((x) => '    ' + x), '}'], K7 = (...ic) => [...F('bak(p)', 'var defter = p.getStates();', 'var az = p.getHp() <= 6;', '', ...ic), '', ...TUR];
const B7 = K7(NOT7), C7 = K7(BEKCI, '', ...YA([AC7], [KAPAT7, SIL7]));
// Anlatıcının örnekleri: altın para, avcı sayacı, eğilince çıkan yazı
const PARA = {altin: SAHNE(ORTO(RESIM('altin'), 0.9, 0.78, 32))}, AVCI = {avci: SAHNE(ORTO(RESIM('altin'), 0.08, 0.75, 32), ORTO(YAZIM('§cZombi: 0'), 0.08, 0.75, 48, [20, 0, 0]))}, GIZLI = {gizli: SAHNE(ORTO(YAZIM('§bGizlisin').replace('AnchorX:0f', 'AnchorX:0.5f'), 0.5, 0.62, 90))};
const PKOD = M4('p.setupHUD("Altin");'), AVKOD = F('main(c)', 'var p = c.getSubject();', KALIP, '', 'p.setupHUD("avci");');
const EGKOD = [...F('bak(p)', 'var gizli = p.isSneaking();', '', ...EGER('gizli', 'p.setupHUD("gizli");', 'p.send("Sahne kuruldu");'), 'else p.closeHUD("gizli");'), '', ...TUR], EGIL = 'ayar/egil', CAN = 'ayar/can';
const S0 = {varliklar: []}, SAG = {tetik: 'sagtik', elde: 'gold_nugget'}, O4 = {...S0, tetik: 'giris', dokular: ['amblem', 'altin']}, O5 = {...S0, dokular: ['amblem', 'altin'], defterGoster: true}, O7 = {...S0, dokular: ['cerceve'], can: 20, kontrol: ['can'], defterGoster: true};
// Panel kurulumları
const DOSYA = (ad, mb, w, h) => ({ad, mb, w, h}), G1 = {textures: {}, bilgisayar: {resimler: [DOSYA('Köy Amblemi.png', 0.1, 16, 16), DOSYA('amblem taslak.psd', 6.4, 2000, 2000), DOSYA('duvar kağıdı.png', 14, 6000, 3400)]}};
const P1 = {textures: {}, bilgisayar: {resimler: [DOSYA('Altın Para.png', 0.1, 12, 12), DOSYA('Köy Amblemi.png', 0.1, 16, 16)]}}, P2 = {huds: {}, textures: {'altin.png': {dosya: 'Altın Para.png', w: 12, h: 12}}}, G2 = {huds: {}, textures: {'amblem.png': {dosya: 'Köy Amblemi.png', w: 16, h: 16}}}, O2 = {kip: 1, kontrol: ['sohbet']};
const P3 = {...P2, huds: {altin: {morphlar: [{...PARA.altin.morphlar[0], sure: 0, don: [0, 0, 0]}], fov: 70, gizle: false, genel: false}}};
const RES = '{Name:"blockbuster.image",Texture:"",Scale:1f}', LAB = '{Name:"label",Label:"Yazı",Color:16777215,Shadow:1b}', DOKU = 'alan/morph/doku', EN = [0, 1, 2].map((i) => `alan/olcek/${'xyz'[i]}`), KOMUT2 = '/mp hud setup @p amblem';
const BOY = (an, n, eski = 1) => EN.map((y, i) => [an[i], 'panelyaz', y, String(n), eski]);
// Tahta
const PEN = (o) => ({t: 'oyun', x: 160, y: 90, w: 1600, h: 860, bak: [[0, 0.5, 1, 0, 4]], canlilar: KOY3, ...o}), YAZI = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o});
const KUTU = (x, y, boy, ad, r, an, deger, son, not) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger, ...(son ? {gizle: son} : {}), ...(not ? {not} : {})}), KOSE = (x, y, yazi, yer, r, an, o) => ({t: 'etiket', x, y, yazi, yer, uzak: 40, punto: 60, r, an, ...o});
const YER = [['@0', 'isaret', '$yer']], KUTLA = ['@0', 'kutla', 'oyun'];
const ISARET = (yer, an) => [[an, 'fare', yer], [an, 'isaret', yer]], FP = (an, ...l) => l.map((x) => [an, 'fare', `panel:${x}`]), G = (an, yol) => ISARET(`panel:${yol}`, an);
// Denemede kullanılan kısa yollar
const AC = ['bas', 'panelAc'], KAP = ['bas', 'kapat'], IPU = ['ipucu'], KOM = ['sohbet', KOMUT2], B = (...l) => l.map((x) => ['bas', x]), yaz = (yol, m) => ['yaz', yol, m], sec = (yol, d) => ['sec', yol, d];
/** Yazılışı İngilizce olan sözcüklerin okunuşu */
const SOZ = [[/HUD['’]?/g, 'hud'], [/morph['’]?/g, 'morf'], [/Morph['’]?/g, 'Morf'], [/Scale['’]?/g, 'Skeyl'], [/\bX\b/g, 'iks'], [/\bY\b/g, 'ye'], [/\bF1['’]?/g, 'ef bir'], [/\bpng\b/gi, 'pe ne ge'], [/\bfalse\b/g, 'fols'], [/False/g, 'Fols'], [/\btrue\b/g, 'tru'], [/\bwarning\b/g, 'vorning'], [/\baltin\b/g, 'altın'], [/script/g, 'skript'], [/\bp\b/g, 'pe']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };

export default ders(oku({
  slug: 'doku-ve-hud', no: 50, seviye: 'orta', baslik: 'Ekranındaki köşe',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kod: C5, ortam: {...O5, ...SAG, huds: AMBLEM}, duzen: 'oyun', on: 0.9, art: 0.8, c: [
      'Bu dersin sonunda ekranında kendi köşen olacak. Altın kazanıyorum, köşede yazıyor.',
      ['Bir daha, bir daha. Sayı artıyor, amblem yerinden kıpırdamıyor.', null, 0.2],
    ], i: [['@0:altın', 'panelbas', 'tetik/sagtik'], ['@0:köşede', 'fare', 'oyun'], ['@1:bir', 'panelbas', 'tetik/sagtik'], ['@1:bir#2', 'panelbas', 'tetik/sagtik'], ['@1:kıpırdamıyor', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 7, kod: C7, ortam: {...O7, ...SAG, huds: TEHLIKE}, duzen: 'oyun', on: 0.6, art: 0.9, c: [
      'Bir de şu var. Canım azalıyor. Ekranın kenarları kızardı!',
      ['İyileşince kendiliğinden gidiyor.', null, 0.4],
    ], i: [[2, 'olay', {tur: 'sagtik'}], ['@0:canım', 'panelyaz', CAN, '5', 2], ['@1:iyileşince', 'panelyaz', CAN, '20', 1]]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: P1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Kalpler, açlık, hızlı çubuk. Ekranda hep duran bu şeylere HUD denir.',
      'Bugün oraya kendi resmini koyacaksın. Köşesini seçecek, yanındaki sayıyı koddan değiştireceksin. Sonunda da ekranı kızartacağız.',
    ], perde: {gorsel: GIRIS(50, 'Orta', 'Ekranındaki köşe', [['Kendi resmin', '@1:kendi'], ['Camdaki yeri', '@1:köşesini'], ['Koddan değişen sayı', '@1:yanındaki'], ['Tehlike çerçevesi', '@1:sonunda']])}},
    {ad: 'cam', kisim: 'anlat', bolum: 'Camdaki çıkartma', gosteri: true, adim: 1, kurulum: P1, duzen: 'tahta', on: 0.5, art: 1, c: [
      'HUD, oyunun önündeki cama yapıştırılmış bir çıkartma gibidir.',
      'Sen yürürsün, dünya camın arkasında akar. Çıkartma hep yerinde kalır.',
    ], perde: {gorsel: [
      PEN({ad: 'Oyun', bak: [[0, 0.5, -3, 0, 4], ['@1:yürürsün', 0.5, -3, 0, 4], ['@1:akar', 0.5, 2, 14, 4], ['@1:yerinde', 0.5, 5.5, -10, 4]]}),
      YAZI(200, 330, 175, '★ 15', 96, 'sari', '@0:çıkartma', undefined, {zemin: true}), KOSE(690, 790, 'Kalpler', 'ust', 'pembe', '@0:hud', {son: '@1'}), KOSE(1230, 790, 'Açlık', 'ust', 'turuncu', '@0:oyunun', {son: '@1'}),
      KOSE(400, 345, 'yerinde kalır', 'alt', 'yesil', '@1:çıkartma'),
    ]}},
    {ad: 'doku', kisim: 'anlat', bolum: 'Resmi yükle', gosteri: true, adim: 1, kurulum: P1, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Resim şu an yalnız senin bilgisayarında. Sunucuya yüklersen bütün oyunculara kendiliğinden iner.',
      'Yüklenen her resmin bir adresi olur. Baştaki parça hep aynıdır, sonundaki senin verdiğin kimlik.',
      'Kimlikte boşluk ve Türkçe harf olmaz.',
    ], perde: {gorsel: [
      KUTU(190, 260, 400, 'Bilgisayarın', 'mavi', 4, [[8, 'altin.png']], '@1-4'), KUTU(760, 260, 400, 'Sunucu', 'yesil', '@0:sunucuya', [['@0:yüklersen', 'altin.png']], '@1-4'), KUTU(1330, 260, 400, 'Oyuncular', 'sari', '@0:bütün', [['@0:kendiliğinden', 'altin.png']], '@1-4'),
      {t: 'parcali', x: 210, y: 330, w: 1500, punto: 110, gir: '@1', goster: '@1', parcalar: [['mp.tex:', 'hep aynı', '@1:baştaki', 'mavi', 'ust'], ['altin.png', 'senin verdiğin kimlik', '@1:sonundaki', 'sari']]},
      YAZI(210, 1500, 760, 'altın değil, altin', 110, 'yesil', '@2:türkçe'),
    ]}},
    {ad: 'canli1', gosteri: true, adim: 1, kurulum: P1, panel: 'textures', duzen: 'oyun', on: 0.5, art: 1.2, c: [
      ['Dokular bölümünde bir altın para yüklüyorum. Dosya seç, Altın Para.', null, 0.1],
      ['Panelin önerdiği kimlik biraz bozuk çıktı. Siliyorum, altin yazıyorum.', null, 0.2],
      ['Yükle diyorum. Resim parça parça sunucuya gidiyor, hazır olunca listeye giriyor.', null, 0.2],
      ['Adresi kopyala. Para artık benim!', null, 0.6],
    ], i: [
      ['@0:dosya', 'panelbas', 'dosyaSec'], ['@0:altın#2', 'panelbas', 'bilgisayar/Altın Para.png'], ['@1:kimlik', 'fare', 'panel:kimlik'], ['@1:kimlik', 'isaret', 'panel:kimlik', '@1:siliyorum'], ['@1:altin', 'panelyaz', 'kimlik', 'altin.png', 14],
      ['@2:yükle', 'panelbas', 'yukle'], ['@3:adresi', 'panelbas', 'kopyala'], ['@3:benim', 'kutla', 'panel:adres'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Köy Amblemi dosyasını, amblem kimliğiyle yükle.',
      'Bitince adresini kopyala, birazdan yapıştıracaksın.',
    ], i: [...G('@0:dosyasını', 'dosyaSec'), ['@1:kopyala', 'fare', 'metin']]},
    {ad: 'yer', bolum: 'Köşeye yerleştir', gosteri: true, adim: 2, kurulum: P2, ortam: O2, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Çıkartmanın camdaki yerini iki sayı söyler. X soldan sağa gider, sıfırdan bire kadar.',
      'Y ise aşağıdan yukarı gider. Sıfır en alt, bir en üst.',
      'Sol üst köşede X küçük, Y büyüktür.',
    ], perde: {gorsel: [
      PEN({ad: 'Ekran', canlilar: [], bak: [[0, 0.5, -2, 0, 4]]}),
      KOSE(200, 900, 'X: 0', 'ust', 'mavi', '@0:soldan', {son: '@1-4'}), KOSE(1700, 900, 'X: 1', 'ust', 'mavi', '@0:sağa', {son: '@1-4'}), KOSE(260, 900, 'Y: 0', 'ust', 'turuncu', '@1:aşağıdan', {son: '@2-4'}), KOSE(260, 180, 'Y: 1', 'alt', 'turuncu', '@1:yukarı', {son: '@2-4'}),
      YAZI(180, 180, 400, '★', 120, 'sari', 4, '@0:soldan'), ...[0, 1, 2, 3, 4].map((n) => YAZI(180 + n * 345, 180, 400, '★', 120, 'sari', `@0:soldan+${n * 6}`, n < 4 ? `@0:soldan+${n * 6 + 6}` : '@1')),
      ...[0, 1, 2, 3].map((n) => YAZI(420, 180, 640 - n * 160, '★', 120, 'sari', n ? `@1:aşağıdan+${n * 7}` : '@1', n < 3 ? `@1:aşağıdan+${n * 7 + 7}` : '@2')), YAZI(200, 180, 290, '★', 120, 'sari', '@2'), KOSE(390, 320, 'X: 0.08', 'sag', 'mavi', '@2:küçük'), KOSE(390, 440, 'Y: 0.75', 'sag', 'turuncu', '@2:büyüktür'),
    ]}},
    {ad: 'boy', gosteri: true, adim: 2, kurulum: P2, ortam: O2, duzen: 'tahta', on: 0.4, art: 1, c: [
      'İki ayar daha var. Ortografik işaretliyse resim cama yapışır. Değilse dünyanın içinde, uzakta durur.',
      'Scale ise boyudur. Bir yazarsan tek bir nokta kadar olur. Otuz iki, küçük bir amblemdir.',
    ], perde: {gorsel: [
      PEN({x: 100, y: 90, w: 830, h: 640, ad: 'Ortografik işaretli', gizle: '@1-4', canlilar: []}), YAZI(130, 190, 210, '★', 130, 'sari', '@0:yapışır', '@1-4'), PEN({x: 990, y: 90, w: 830, h: 640, ad: 'İşaretli değil', goster: '@0:değilse', gizle: '@1-4', canlilar: []}), YAZI(1330, 150, 385, '★', 44, 'sari', '@0:uzakta', '@1-4'),
      YAZI(100, 830, 770, 'Camda', 100, 'yesil', '@0:yapışır', '@1-4'), YAZI(990, 830, 770, 'Dünyada', 100, 'pembe', '@0:değilse', '@1-4'),
      PEN({x: 100, y: 90, w: 830, h: 640, ad: 'Scale 1', goster: '@1-2', canlilar: []}), YAZI(130, 190, 270, '★', 16, 'sari', '@1:nokta'), PEN({x: 990, y: 90, w: 830, h: 640, ad: 'Scale 32', goster: '@1:otuz', canlilar: []}), YAZI(1020, 190, 210, '★', 130, 'sari', '@1:küçük'),
      YAZI(100, 830, 770, 'Göremedin mi?', 100, 'pembe', '@1:nokta'), YAZI(990, 830, 770, 'Küçük amblem', 100, 'yesil', '@1:küçük'),
    ]}},
    {ad: 'canli2', gosteri: true, adim: 2, kurulum: P2, ortam: O2, panel: 'huds', duzen: 'oyun', on: 0.5, art: 1.8, c: [
      ['Paramı sağ üste koyuyorum. Yeni sahne, adı altin. HUD morph ekle, resim.', null, 0.1],
      ['Doku kutusuna adresi yapıştırıyorum. Ortografik işaretli, X sağda, Y yukarıda.', null, 0.2],
      ['Ama resim yok, çünkü boyu bir. Üçünü de otuz iki yapıyorum. İşte geldi!', null, 0.2],
      ['Paneli kapatıp komutla kendime açıyorum. Etrafa bakıyorum, para yerinden ayrılmıyor!', null, 0.3],
    ], i: [
      ['@0:yeni', 'panelbas', '+'], ['@0:adı', 'panelyaz', 'ad', 'altin'], ['@0:altin', 'panelbas', 'tamam'], ['@0:ekle', 'panelbas', 'hudmorf+'], ['@0:resim', 'panelsec', 'alan/morph', RES],
      ['@1:adresi', 'panelyaz', DOKU, 'mp.tex:altin.png'], ['@1:ortografik', 'panelbas', 'alan/orto'], ['@1:sağda', 'panelyaz', 'alan/ox', '0.9', 1], ['@1:yukarıda', 'panelyaz', 'alan/oy', '0.78', 1],
      ...BOY(['@2:üçünü', '@2:otuz', '@2:yapıyorum'], 32), ['@3:kapatıp', 'panelkapat'], ['@3:komutla', 'sohbetyaz', '/mp hud setup @p altin'], ['@3:etrafa', 'kamera', {x: 0.5, z: 0.5, yon: 60, egim: 0}, 1.8], ['@3!', 'kamera', {x: 0.5, z: 0.5, yon: -30, egim: 6}, 1.6, {x: 0.5, z: 0.5, yon: 60, egim: 0}], ['@3!', 'kutla', 'oyun'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Amblem adında bir sahne kur, resmini sol üst köşeye koy. Boyu otuz iki olsun.',
      'Sonra paneli kapat, görevdeki komutla kendine aç. Takılırsan ipucu düğmesi sıradaki işi söyler.',
    ], i: [...G('@0:sahne', '+'), ['@1:görevdeki', 'fare', 'gorev']]},
    {ad: 'canli3', bolum: 'Dört küçük ayar', gosteri: true, adim: 2, kurulum: P3, ortam: O2, panel: 'huds', duzen: 'oyun', on: 0.5, art: 0.6, c: [
      ['Sahnenin küçük ayarları da var. Birini deneyelim. Paranın sona erme kutusuna kırk yazıyorum.', null, 0.2],
      'Kırk tick, iki saniye eder. Kapatıp açıyorum.',
      ['Para geldi. Bekliyorum. Kendiliğinden gitti!', null, 0.3],
    ], i: [['@0:küçük', 'panelbas', 'kayit/altin'], ['@0:sona', 'panelyaz', 'alan/sure', '40', 1], ['@1:kapatıp', 'panelkapat'], ['@1:açıyorum', 'sohbetyaz', '/mp hud setup @p altin']]},
    {ad: 'sira3', gorev: 3, duzen: 'soru', c: [
      'Şimdi dört istek, dört ayar. Her isteği, onu karşılayan ayara taşı.',
    ], i: [['@0:dört', 'fare', 'kutu-0'], ['@0:isteği', 'fare', 'parca-0'], ['@0:taşı', 'fare', 'kutu-0']]},
    // ---- 4: girişte aç ----
    {ad: 'cevap', bolum: 'Girişte aç', gosteri: true, adim: 4, kod: PKOD, ortam: {...O4, huds: PARA}, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Oyuncular komut yazmayacak, sahneyi script açacak. Bu emir açar, bu da kapatır.',
      'Bir tuzağı var. Sahnenin adı yanlışsa hata çıkmaz, ekran boş kalır. Emir yalnız sessizce false der.',
    ], perde: {gorsel: [
      {t: 'kod', x: 260, y: 110, w: 1400, punto: 80, an: 4, r: 'yesil', son: '@1-4', satirlar: ['p.setupHUD("altin");']}, {t: 'kod', x: 260, y: 330, w: 1400, punto: 80, an: '@0:kapatır-10', r: 'pembe', son: '@1-4', satirlar: ['p.closeHUD("altin");']},
      KUTU(330, 260, 420, '"altin"', 'yesil', '@1', [['@1:tuzağı', 'true']], undefined, 'para ekranda'), KUTU(1170, 260, 420, '"Altin"', 'pembe', '@1:yanlışsa', [['@1:false', 'false']], undefined, 'ekran boş, hata yok'),
    ]}},
    {ad: 'canli4', gosteri: true, adim: 4, kod: PKOD, ortam: {...O4, huds: PARA}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Paranın sahnesini açıyorum. Çalıştırdım. Para yok, kırmızı bir hata da yok.', null, 0.1],
      ['Sohbetteki notu bu sayfa yazıyor, gerçek oyunda o da çıkmaz.', null, 0.1],
      ['Emrin cevabını sohbete yazdırayım. False! Demek bu adda bir sahne yok.', null, 0.2],
      ['Adı küçük harfliydi. Düzeltiyorum, para geldi!', null, 0.2],
    ], i: [
      ['@0:sahnesini', 'fare', '5:setupHUD'], ['@0:çalıştırdım', 'tikla', 'calistir'], ['@0:para', 'fare', 'oyun'], ['@1:sohbetteki', 'fare', 'sohbet'], ['@2:cevabını', 'degistir', 5, 'p.setupHUD("Altin");', 'p.send("Cevap: " + p.setupHUD("Altin"));'], ['@2:false', 'tikla', 'calistir'], ['@2:demek', 'fare', 'sohbet'],
      ['@3:küçük', 'degistir', 5, 'Altin', 'altin'], ['@3:para', 'tikla', 'calistir'], ['@3:geldi', 'kutla', 'oyun'],
    ]},
    {ad: 'gunluk', gosteri: true, adim: 4, kod: PKOD, ortam: {...O4, huds: PARA}, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Ama oyuncunun sohbetini böyle şeylerle doldurmayız. Bunun yeri günlüktür. Onu oyuncu görmez, sen okursun.',
      'Uyarı yazan emir bu. İçine ne olduğunu ve sahnenin adını yaz.',
    ], perde: {gorsel: [
      {t: 'tepki', x: 160, y: 270, w: 760, h: 400, kim: 'oyuncu', ad: 'Oyuncu', yazi: 'Hiçbir şey görmez.', an: '@0:görmez', durum: 'dogru', gir: 4, gizle: '@1-4'}, {t: 'tepki', x: 1000, y: 270, w: 760, h: 400, kim: 'mappet', ad: 'Günlük', yazi: 'UYARI: sahne yok', an: '@0:okursun', durum: 'yanlis', gir: '@0:günlüktür', gizle: '@1-4'},
      {t: 'parcali', x: 300, y: 420, w: 1320, punto: 60, gir: '@1', goster: '@1', parcalar: [['mappet.getLogger()', 'günlüğü al', '@1:uyarı', 'mavi'], ['.warning(', 'uyarı yaz', '@1:emir', 'sari', 'ust'], ['"..."', 'ne oldu', '@1:içine', 'yesil'], [');']]},
    ]}},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Oyuncu girince amblem sahnesi açılsın.',
      'Açılamazsa günlüğe, içinde sahnenin adı geçen bir uyarı düşsün.',
    ], i: [['@0:amblem', 'fare', '5:Amblem'], ['@0:amblem', 'isaret', '5:p.setupHUD("Amblem");'], ['@1:açılamazsa', 'fare', 'gorev']]},
    // ---- 5: sayı değişince ----
    {ad: 'sayi', bolum: 'Sayı değişince', gosteri: true, adim: 5, kod: AVKOD, ortam: {...O5, huds: AVCI}, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Sahnenin içi bir listedir, sayması sıfırdan başlar. Sıfırda resim, birde yanındaki yazı var.',
      'Sayı değişince sahneyi kapatıp açmana gerek yok. Yalnız o numaradaki çıkartmayı değiştirirsin.',
      'Emir üç şey ister. Hangi sahne, kaç numara, yerine ne gelecek.',
    ], perde: {gorsel: [
      KUTU(560, 60, 330, '0', 'mavi', 4, [['@0:resim', 'resim']]), KUTU(1030, 60, 330, '1', 'sari', 4, [['@0:yanındaki', 'Zombi: 2'], ['@1:değiştirirsin', 'Zombi: 3']]),
      {t: 'parcali', x: 260, y: 700, w: 1400, punto: 64, gir: '@2', goster: '@2', parcalar: [['p.changeHUDMorph('], ['"avci"', 'hangi sahne', '@2:hangi', 'mavi', 'ust'], [', '], ['1', 'kaç numara', '@2:kaç', 'sari'], [', '], ['yazi', 'yerine bu', '@2:yerine', 'yesil', 'ust'], [');']]},
    ]}},
    {ad: 'canli5', gosteri: true, adim: 5, kod: AVKOD, ortam: {...O5, defterGoster: false, huds: AVCI}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Bir avcı sayacı deniyorum. Köşede para, yanında da sıfır zombi var.', null, 0.2],
      ['Üç zombi vurdum diyelim. Yeni yazıyı hazırlıyor, sahneye koyuyorum.', null, 0.2],
      ['Çalıştırıyorum. Eyvah, para gitti, yerine yazı geldi!', null, 0.3],
      ['Sıfır, resmin numarasıydı. Bir yapıyorum. Para yerinde, sayı yeni.', null, 0.3],
    ], i: [
      ['@0:deniyorum', 'tikla', 'calistir'], ['@0:para', 'fare', 'oyun'], ['@1:yeni', 'ekle', 6, '    yazi.setString("Label", "§cZombi: 3");\n    p.changeHUDMorph("avci", 0, yazi);'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:para', 'fare', 'oyun'],
      ['@3:bir', 'degistir', 8, '0', '1'], ['@3:para', 'tikla', 'calistir'], ['@3:yeni', 'kutla', 'oyun'],
    ]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Her çalıştırmada beş altın geliyor, ama köşede hâlâ sıfır yazıyor.',
      'Hazırlanan yazıyı, amblem sahnesindeki bir numaralı morph’un yerine koy.',
    ], i: [['@0:beş', 'fare', '17:5'], ['@1:hazırlanan', 'fare', '6:yazi'], ['@1:yerine', 'fare', '8://'], ['@1:yerine', 'isaret', '8:' + NOT5]]},
    {ad: 'sira6', bolum: 'Kimler görür', soru: 6, duzen: 'soru', c: ['Kısa bir soru. Genel kutusu işaretli bir sahneyi Ada için açtın. Onu kimler görür?']},
    // ---- 7: tehlike ----
    {ad: 'lamba', bolum: 'Zor hali: tehlike', gosteri: true, adim: 7, kod: B7, ortam: {...O7, huds: TEHLIKE}, duzen: 'tahta', on: 0.5, art: 1.1, c: [
      'Son iş, can azalınca kızaran ekran. Bir kod yarım saniyede bir canına bakıyor.',
      'Her bakışta sahneyi açarsan hep baştan başlar, ekran titrer.',
      'Odanın lambası gibi düşün. Karanlıksa yakarsın. Zaten yanıyorsa düğmeye dokunmazsın.',
    ], perde: {gorsel: [
      KUTU(430, 170, 320, 'Can', 'pembe', 4, [[8, '20'], ['@0:azalınca', '5'], ['@2:karanlıksa', '4'], ['@2:zaten', '3']]), KUTU(1170, 170, 320, 'Çerçeve', 'turuncu', '@0:kızaran', [['@0:kızaran', 'kapalı'], ['@1:her', 'açıldı'], ['@1:açarsan', 'açıldı'], ['@1:baştan', 'açıldı'], ['@1:titrer', 'açıldı'], ['@2-6', 'kapalı'], ['@2:yakarsın', 'açık']]),
      YAZI(430, 1060, 720, 'Her bakışta aç', 110, 'pembe', '@1:her', '@2-6'), YAZI(430, 1060, 720, 'Kapalıysa aç', 110, 'yesil', '@2:yakarsın', '@2:zaten-4'), YAZI(430, 1060, 720, 'Açıksa dokunma', 110, 'sari', '@2:zaten'),
    ]}},
    {ad: 'canli7', gosteri: true, adim: 7, kod: EGKOD, ortam: {...S0, huds: GIZLI, kontrol: ['egil']}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      ['Bu kod, eğilince ekrana bir yazı koyuyor. Çalıştırıp eğiliyorum.', null, 0.1],
      ['Yazı geldi, ama sohbete bak. Sahne durmadan baştan kuruluyor!', null, 1.4],
      ['Doğruluyorum. Başa bir bekçi koyuyorum. Ekran zaten olması gerektiği gibiyse çık.', null, 0.2],
      ['Bir daha eğiliyorum. Bu kez tek bir kez kuruldu.', null, 0.3],
    ], i: [
      ['@0:çalıştırıp', 'tikla', 'calistir'], ['@0:eğiliyorum', 'panelbas', EGIL], ['@1:sohbete', 'fare', 'sohbet'], ['@2:doğruluyorum', 'panelbas', EGIL], ['@2:başa', 'ekle', 4, '    if (gizli === p.getDisplayedHUDs().has("gizli")) return;\n'], ['@3', 'tikla', 'calistir'], ['@3:eğiliyorum', 'panelbas', EGIL], ['@3:tek', 'fare', 'sohbet'],
    ]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Can altı ya da altındaysa tehlike sahnesini aç, üstüne çıkınca kapat.',
      'Açık olup olmadığını defterdeki tehlike kaydı söylesin. Açınca yaz, kapatınca sil. Değişen bir şey yoksa hiç dokunma.',
    ], i: [['@0:altındaysa', 'fare', '4:az'], ['@0:tehlike', 'fare', '6://'], ['@0:tehlike', 'isaret', '6:' + NOT7], ['@1:defterdeki', 'fare', '3:defter']]},
    {ad: 'sira8', bolum: 'Kendi oyununda', gorev: 8, duzen: 'soru', c: [
      'Şimdi kendi dünyanda, beş madde var. Tutanı işaretle. Oyunun yanında değilse geç, sonra dönersin.',
    ], i: [['@0:beş', 'fare', 'madde-0'], ['@0:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kod: C7, ortam: {...O7, huds: TEHLIKE}, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Resmi yükle, adresini al.',
      'Sahneyi açan emrin cevabına bak.',
      'Sayı değişince yalnız o çıkartmayı değiştir.',
      'Durmadan bakan kodda, yalnız durum değişince dokun.',
    ], perde: {gorsel: OZET([['Yükle, adresini al.', '@0:resmi'], ['setupHUD ne dedi, bak.', '@1'], ['Yalnız o morph’u değiştir.', '@2'], ['Durum değişince dokun.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık ekranda kendi köşen var, eline sağlık! Sıradaki derste köyün görevini baştan sona sen tasarlayacaksın.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [{ad: 'k1-sec', bitti: [{panel: 'dosya/Köy Amblemi.png'}, {kod: '"dosya":"Köy Amblemi'}]}, {ad: 'k1-yukle', bitti: {kod: '"dosya":"Köy Amblemi'}}, {ad: 'k1-kimlik', bitti: {kod: '"amblem\\.png":'}}, {ad: 'k1-kopya', bitti: {yapti: '^doku:kopya:amblem\\.png'}}],
      durum: [
        {neden: 'hiç doku yok', ad: 's1-bos'}, {neden: 'adresinde bir doku yok', kod: '"k_y_amblemi\\.png"', ad: 's1-oneri'}, {neden: 'adresinde bir doku yok', kod: '"[^"/]+/[^"]*\\.png":', ad: 's1-klasor'}, {neden: 'adresinde bir doku yok', ad: 's1-kimlik'}, {neden: 'Adresi kopyala', ad: 's1-kopya', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false,
      kilavuz: [
        {ad: 'k2-ekle', bitti: {kod: '"amblem":\\{"morphlar"'}}, {ad: 'k2-morph', bitti: {kod: '"amblem":\\{"morphlar":\\[\\{'}}, {ad: 'k2-resim', bitti: {kod: 'blockbuster\\.image'}}, {ad: 'k2-doku', bitti: {kod: 'Texture:\\\\"mp\\.tex:amblem\\.png'}}, {ad: 'k2-orto', bitti: {kod: '"orto":true'}},
        {ad: 'k2-yer', bitti: {kod: '"ox":0(\\.([0-2]\\d*|3[0-4]?\\d*))?,"oy":(0\\.(6\\d*[1-9]|[7-9])|1)'}}, {ad: 'k2-boy', bitti: {kod: '"olcek":\\[(1[6-9]|[2-7]\\d|80)(\\.\\d+)?,(1[6-9]|[2-9]\\d|\\d{3})'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k2-komut', bitti: {yapti: '^komut:/mp hud setup \\S+ amblem\\s*$'}},
      ],
      durum: [
        {neden: 'Var olanlar: yok', ad: 's2-yok'}, {neden: 'adında bir HUD sahnesi yok', ad: 's2-ad'}, {neden: 'içinde görünen bir şey yok', kod: '"morphlar":\\[\\]', ad: 's2-bos', iyi: true}, {neden: 'içinde görünen bir şey yok', ad: 's2-secilmedi', iyi: true}, {neden: 'bir resim değil', ad: 's2-tur'},
        {neden: 'Doku kutusunda hiçbir şey', ad: 's2-dokusuz', iyi: true}, {neden: 'Doku kutusunda', kod: 'Texture:\\\\"amblem', ad: 's2-onek'}, {neden: 'Doku kutusunda', ad: 's2-adres'}, {neden: 'Ortografik işaretli değil', ad: 's2-orto'}, {neden: 'solda değil', ad: 's2-sag'}, {neden: 'yukarıda değil', ad: 's2-asagi'},
        {neden: 'Scale 1, 1, 1', ad: 's2-boy'}, {neden: 'tek piksel demektir', ad: 's2-ucu'}, {neden: 'ekranın yarısını', ad: 's2-buyuk'}, {neden: 'Sohbete', ad: 's2-komut', iyi: true},
      ],
    },
    3: {dogru: ['s3-dogru'], ipucu: ['s3-ipucu'], tasi: {0: 's3-gizle', 1: 's3-sure', 2: 's3-genel', 3: 's3-aci'}},
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-ayni', eksik: 's4-ad'},
      durum: [
        {hata: true, kod: 'mappet\\s*\\.\\s*warn', ad: 's4-gunluk', yer: '~mappet.'}, {hata: true, kod: '\\.warn\\s*\\(', ad: 's4-warn', yer: '~.warn'}, {hata: true, kod: 'getLogger\\s*\\.', ad: 's4-ayrac', yer: '~getLogger'}, {neden: 'sahnesi açılmadı', yok: 'setupHUD', ad: 's4-yok'}, {neden: 'sahnesi açılmadı', kod: 'setupHUD\\(\\s*(?:[^"]|"(?!Amblem"\\);))|getLogger|if\\s*\\(', ad: 's4-ad', yer: '~setupHUD'}, {neden: 'sahnesi açılmadı', ad: 's4-ayni'},
        {neden: 'günlüğe uyarı düştü', kod: 'if\\s*\\(\\s*(?:p\\.setupHUD|\\w+\\s*\\))', ad: 's4-ters', yer: '~if ('}, {neden: 'günlüğe uyarı düştü', ad: 's4-hep', yer: '~warning'}, {neden: 'hiçbir uyarı yazılmadı', kod: 'catch', ad: 's4-catch', yer: '~catch'},
        {neden: 'hiçbir uyarı yazılmadı', kod: '\\.(?:info|error|debug)\\(', ad: 's4-duzey', yer: '~getLogger'}, {neden: 'hiçbir uyarı yazılmadı', kod: '\\.send\\(', ad: 's4-send', yer: '~.send'}, {neden: 'hiçbir uyarı yazılmadı', ad: 's4-sessiz', yer: '~setupHUD', iyi: true}, {neden: 'adı geçmiyor', ad: 's4-adsiz', yer: '~warning', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', tani: {degismedi: 's5-ayni', eksik: 's5-gelmedi'},
      durum: [
        {hata: true, kod: '(?:^|[^.\\w])changeHUDMorph', ad: 's5-p', yer: '~changeHUDMorph'}, {hata: null, kod: 'changeHUDMorph\\(\\s*(?:\\d|yazi)', ad: 's5-sira', yer: '~changeHUDMorph'}, {hata: null, kod: 'changeHUDMorph\\(\\s*"amblem"\\s*,\\s*(?:yazi|"§|altin)', ad: 's5-sirasiz', yer: '~changeHUDMorph'}, {hata: null, kod: 'changeHUDMorph\\([^;]*,\\s*(?:"|altin)', ad: 's5-metin', yer: '~changeHUDMorph'},
        {neden: 'Amblemin yerine', ad: 's5-sifir', yer: '~changeHUDMorph'}, {neden: 'baştan kuruldu', ad: 's5-kur', yer: '~setupHUD'}, {kod: 'changeHUDMorph\\(\\s*"(?!amblem")', ad: 's5-sahne', yer: '~changeHUDMorph'}, {kod: 'changeHUDMorph\\(\\s*"amblem"\\s*,\\s*[2-9]', ad: 's5-iki', yer: '~changeHUDMorph'}, {yok: 'changeHUDMorph', kod: '\\.send\\(', ad: 's5-send', yer: '~.send'},
      ],
    },
    6: {soru: ['s6-yalniz', 's6-dogru', 's6-herkes']},
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-ayni', eksik: 's7-acilmadi'},
      durum: [
        {neden: 'Can 20 iken', ad: 's7-ters', yer: '~if ('}, {neden: 'Can tam 6', kod: 'getHp\\(\\)\\s*(?:<\\s*6|<=?\\s*[0-5]\\b)', ad: 's7-sinir', yer: '~getHp'}, {kod: 'setupHUD\\(\\s*"(?!tehlike")', ad: 's7-ad', yer: '~setupHUD'}, {yok: 'setupHUD|closeHUD', kod: 'has\\(', ad: 's7-bekci', yer: '~has(', iyi: true},
        {neden: 'yeniden kuruldu', yok: 'has\\(', ad: 's7-surekli', yer: '~setupHUD'}, {kod: 'has\\([\\s\\S]*setupHUD', yok: 'set(?:Number|String|JSON)\\(\\s*"tehlike"|getDisplayedHUDs', ad: 's7-yazmadi', yer: '~setupHUD', iyi: true}, {neden: 'hâlâ ekranda', yok: 'close(?:All)?HUD', ad: 's7-kapanmaz', yer: '~setupHUD', iyi: true},
        {neden: 'ikinci kez', kod: 'set(?:Number|String)\\(\\s*"tehlike"\\s*,\\s*(?:0|"")', ad: 's7-sifir', yer: '~, 0)'}, {neden: 'ikinci kez', ad: 's7-silmedi', yer: '~closeHUD', iyi: true},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    'k-kapat': {c: ['Panel tarafı tamam. Kapat düğmesine bas, kendisi kaydolur.'], i: G('@0:kapat', 'kapat')},
    // 1: resmi yükle
    's1-dogru': {c: ['Amblemin sunucuda, adresi de cebinde. Bütün oyunculara kendiliğinden iner!'], i: [['@0', 'kutla', 'panel:adres']]},
    'k1-sec': {c: [['Dosya seç düğmesine bas, açılan pencereden Köy Amblemi png dosyasını seç.']], i: [...FP('@0:dosya', 'panelAc'), ...G('@0:dosya', 'dosyaSec'), ...FP('@0:köy', 'bilgisayar/Köy Amblemi.png')]},
    'k1-yukle': {c: ['Dosya seçildi. Kimlik kutusuna amblem yaz, sonra yükle düğmesine bas.'], i: [...FP('@0:dosya', 'panelAc', 'dosya/Köy Amblemi.png'), ...G('@0:kimlik', 'kimlik'), ...FP('@0:yükle', 'yukle')]},
    'k1-kimlik': {c: ['Resim sunucuda ama kimliği amblem değil. Onu sil, dosyayı yeniden seç, kimliğine amblem yaz.'], i: [...FP('@0:resim', 'panelAc', 'kayit/k_y_amblemi.png'), ...G('@0:sil', 'sil')]},
    'k1-kopya': {c: ['Amblem sunucuda. Geriye adresi kopyala düğmesi kaldı.'], i: [...FP('@0:amblem', 'panelAc', 'kayit/amblem.png'), ...G('@0:adresi', 'kopyala')]},
    's1-bos': {c: ['Sunucuda hiç resim yok. Dosya seç düğmesiyle Köy Amblemini yükle.'], i: FP('@0:dosya', 'panelAc', 'dosyaSec')},
    's1-oneri': {c: ['Resim yüklendi, ama panelin önerdiği bozuk adla. Onu sil, bu kez kimliğe amblem yaz.'], i: [...FP('@0:resim', 'panelAc', 'kayit/k_y_amblemi.png'), ...FP('@0:sil', 'sil')]},
    's1-klasor': {c: ['Eğik çizgi bir klasör açar, adres de uzar. Burada kimlik yalnız amblem olsun, silip yeniden yükle.'], i: FP('@0:silip', 'panelAc', 'sil')},
    's1-kimlik': {c: ['Resim sunucuda, kimliği farklı. Sil, yeniden seç ve harfi harfine amblem yaz.'], i: FP('@0:sil', 'panelAc', 'sil')},
    's1-kopya': {c: ['Resim yüklendi, kimliği de doğru! Şimdi adresi kopyala düğmesine bas.'], i: FP('@0:adresi', 'panelAc', 'kopyala')},
    's1-goster': {gosteri: true, duzen: 'oyun', art: 1.2, kurulum: G1, panel: 'textures', c: [
      ['Dosya seç, Köy Amblemi.', null, 0.2], ['Kimliği düzeltiyorum, amblem.', null, 0.2], ['Yükle. Resim parça parça sunucuya gidiyor, biraz bekliyorum.', null, 0.2], ['Adresi kopyala, tamam!', null, 0.8],
    ], i: [['@0', 'panelbas', 'dosyaSec'], ['@0:köy', 'panelbas', 'bilgisayar/Köy Amblemi.png'], ['@1:amblem', 'panelyaz', 'kimlik', 'amblem.png', 15], ['@2:yükle', 'panelbas', 'yukle'], ['@3:adresi', 'panelbas', 'kopyala']]},
    // 2: camın üstüne
    's2-dogru': {c: ['Amblem köşede! Etrafına bak, dünya kayar, o yerinde kalır.'], i: [['@0', 'kutla', 'oyun']]},
    'k2-ekle': {c: ['HUD sahneleri bölümünde ekle düğmesine bas. Adı amblem olsun, küçük harfle.'], i: [...FP('@0', 'panelAc'), ...G('@0:ekle', '+')]},
    'k2-morph': {c: ['Sahne kuruldu, camın üstü boş. HUD morph ekle düğmesine bas.'], i: [...FP('@0', 'panelAc'), ...G('@0:hud', 'hudmorf+')]},
    'k2-resim': {c: ['Morph geldi ama ne olduğu belli değil. Listeden resmi seç, en altta duruyor.'], i: [...FP('@0', 'panelAc'), ...G('@0:listeden', 'alan/morph')]},
    'k2-doku': {c: ['Şimdi mor siyah kareler görünüyor. Doku kutusuna kopyaladığın adresi yapıştır.'], i: [...FP('@0', 'panelAc'), ...G('@0:doku', DOKU)]},
    'k2-orto': {c: ['Resim daha dünyanın içinde. Ortografik kutusunu işaretle, cama yapışsın.'], i: [...FP('@0', 'panelAc'), ...G('@0:ortografik', 'alan/orto')]},
    'k2-yer': {c: ['Sıra köşede. X sıfır nokta sıfır sekiz, Y sıfır nokta yetmiş beş olsun.'], i: [...FP('@0', 'panelAc'), ...G('@0:x', 'alan/ox'), ...FP('@0:y', 'alan/oy')]},
    'k2-boy': {c: ['Yeri tamam, boyu tek bir nokta kadar. Scale satırındaki üç sayıyı da otuz iki yap.'], i: [...FP('@0', 'panelAc'), ...G('@0:scale', EN[0]), ...FP('@0:üç', EN[1]), ...FP('@0:otuz', EN[2])]},
    'k2-komut': {c: ['Sahnen hazır. Sohbete görevdeki komutu yaz, sahne sana açılsın.'], i: ISARET('sohbetKutusu', '@0:sohbete')},
    's2-yok': {c: ['Daha bir sahnen yok, komutun açacağı bir şey de yok. Paneli aç, ekle düğmesine bas.'], i: FP('@0:paneli', 'panelAc', '+')},
    's2-ad': {c: ['Bir sahnen var, adı farklı. Komut onu amblem diye arayacak, adlandır düğmesiyle düzelt.'], i: FP('@0:adlandır', 'panelAc', 'adlandir')},
    's2-bos': {c: ['Sahnen kuruldu, içi boş bir cam. Üstüne bir HUD morph ekle.'], i: FP('@0:üstüne', 'panelAc', 'hudmorf+')},
    's2-secilmedi': {c: ['Bir morph var ama hangisi olduğu seçilmemiş. Listeden resmi seç.'], i: FP('@0:listeden', 'panelAc', 'alan/morph')},
    's2-tur': {c: ['Camda bir şey var ama resim değil. Morph listesinin en altından resmi seç.'], i: FP('@0:listesinin', 'panelAc', 'alan/morph')},
    's2-dokusuz': {c: ['Resim morph’u hazır, hangi resim olduğunu bilmiyor. Doku kutusuna amblemin adresini yaz.'], i: FP('@0:doku', 'panelAc', DOKU)},
    's2-onek': {c: ['Yazdığın yalnız kimlik. Adres, başındaki parçayla birlikte olur, görevin altındaki adımlarda tamamı yazıyor.'], i: FP('@0:adres', 'panelAc', DOKU)},
    's2-adres': {c: ['Bu adreste bir resim yok, mor siyah kareler bu yüzden. Harflerine bak ya da yeniden kopyala.'], i: FP('@0:harflerine', 'panelAc', DOKU)},
    's2-orto': {c: ['Resim cama yapışmamış, dünyanın içinde duruyor. Ortografik kutusunu işaretle.'], i: FP('@0:ortografik', 'panelAc', 'alan/orto')},
    's2-sag': {c: ['Resim solda değil. X soldan sayılır, sıfıra yakın bir sayı yaz.'], i: FP('@0:x', 'panelAc', 'alan/ox')},
    's2-asagi': {c: ['Amblem aşağıda kalmış. Y aşağıdan yukarı sayılır, onu bire yaklaştır.'], i: FP('@0:y', 'panelAc', 'alan/oy')},
    's2-boy': {c: ['Her şey yerinde, ama resim tek bir nokta kadar. Scale kutularının üçüne de otuz iki yaz.'], i: FP('@0:scale', 'panelAc', ...EN)},
    's2-ucu': {c: ['Resim ezik ya da minicik duruyor. Scale satırındaki sayıların üçü de otuz iki olsun.'], i: FP('@0:scale', 'panelAc', ...EN)},
    's2-buyuk': {c: ['Bu bir amblem değil, afiş olmuş! Scale için otuz iki yeter.'], i: FP('@0:scale', 'panelAc', ...EN)},
    's2-komut': {c: ['Sahne tam istendiği gibi! Şimdi sohbete görevdeki komutu yaz.'], i: [['@0:sohbete', 'fare', 'sohbetKutusu']]},
    's2-goster': {gosteri: true, duzen: 'oyun', art: 1.6, kurulum: G2, ortam: O2, panel: 'huds', c: [
      ['Ekle, adı amblem. HUD morph ekle, resim.', null, 0.2], ['Doku kutusuna adresi. Ortografik.', null, 0.2], ['X sıfır nokta sıfır sekiz, Y sıfır nokta yetmiş beş. Boyu üç kez otuz iki.', null, 0.2], ['Kapatıp komutu yazıyorum. Köşede!', null, 0.3],
    ], i: [
      ['@0', 'panelbas', '+'], ['@0:adı', 'panelyaz', 'ad', 'amblem'], ['@0:hud', 'panelbas', 'tamam'], ['@0:ekle#2', 'panelbas', 'hudmorf+'], ['@0:resim', 'panelsec', 'alan/morph', RES], ['@1', 'panelyaz', DOKU, 'mp.tex:amblem.png'], ['@1:ortografik', 'panelbas', 'alan/orto'],
      ['@2', 'panelyaz', 'alan/ox', '0.08', 1], ['@2:y', 'panelyaz', 'alan/oy', '0.75', 1], ...BOY(['@2:boyu', '@2:üç', '@2:otuz'], 32), ['@3', 'panelkapat'], ['@3:komutu', 'sohbetyaz', KOMUT2],
    ]},
    // 3: dört ayar
    's3-dogru': {c: ['Dördü de yerinde. Bu küçük kutular çok kod yazmaktan kurtarır!'], i: [['@0', 'kutla', 'kutu-0']]},
    's3-ipucu': {c: ['Şunu sor. İstenen şey bir tuş mu, bir süre mi, kimin gördüğü mü, yoksa kameranın açısı mı?']},
    's3-gizle': {c: ['Oyuncu bir tuşa basıp ekranı temizliyor. Hangi ayarın adında o tuş geçiyor?']},
    's3-sure': {c: ['Burada bir süre var, üç saniye. Hangi ayar bir şeyin bitişini söyler?']},
    's3-genel': {c: ['Bunu tek bir kişi değil, herkes görecek. Hangi ayar herkese açık demek?']},
    's3-aci': {c: ['Burada önemli olan, kameranın ne kadar geniş baktığı. Bir daha düşün.']},
    // 4: girişte aç
    's4-dogru': {c: ['Amblem girişte açılıyor. Bir gün sahneyi silersen, günlük sana nedenini söyleyecek.'], i: [KUTLA]},
    's4-ayni': {c: ['Oyuncu girdi, ekran boş, hata da yok. Paradaki tuzağın aynısı, sahnenin adına bak.'], i: [['@0:ekran', 'fare', 'oyun'], ['@0:sahnenin', 'isaret', '5:']]},
    's4-ad': {c: ['Sahne hâlâ açılmıyor. Kayıtlı adı küçük harfle, amblem.'], i: YER},
    's4-yok': {c: ['Sahneyi açan satır kaybolmuş. Uyarıdan evvel sahneyi açmayı denemelisin.'], i: [['@0:sahneyi', 'fare', '3:']]},
    's4-gunluk': {c: ['Uyarıyı günlük yazar. Araya, günlüğü alan emri koy.'], i: YER},
    's4-warn': {c: [['Az kaldı, emrin adı warning. Kısaltmadan, tamamını yaz.']], i: YER},
    's4-ayrac': {c: ['Günlüğü alan emrin sonunda aç kapa parantez ister.'], i: YER},
    's4-ters': {c: ['Koşul ters duruyor, sahne açılınca uyarıyor. Başına bir ünlem koy.'], i: YER},
    's4-hep': {c: ['Sahne açıldığı halde uyarı da düşüyor. Uyarıyı, sahne açılmadıysa koşulunun içine al.'], i: YER},
    's4-catch': {c: ['Ortada yakalanacak bir hata yok, emir yalnız false diyor. Cevabını if ile sor.', ], i: YER},
    's4-duzey': {c: ['Günlüğe yazıyorsun, ama görev uyarı istiyor. Emir warning olsun.'], i: YER},
    's4-send': {c: ['Bunu oyuncu görür, sen görmezsin. Uyarıyı sohbete değil, günlüğe yaz.'], i: YER},
    's4-sessiz': {c: ['Amblem açıldı! Sıra tuzakta. Emir false derse günlüğe bir uyarı düşsün.'], i: YER},
    's4-adsiz': {c: ['Uyarı düştü, hangi sahne olduğu yazmıyor. İçine amblem sözcüğünü de koy.'], i: YER},
    's4-ipucu': {c: ['Sahnenin adını küçük harfle yaz. Sonra emrin cevabını, başında ünlemle bir if içinde sor.'], i: [['@0:adını', 'isaret', '5:']]},
    's4-ipucu2': {c: ['Koşulun içine günlüğü al, uyarı yaz. Tahtada gördüğün emir, mappet ile başlıyordu.'], i: [['@0:koşulun', 'fare', '5:']]},
    's4-goster': {gosteri: true, kod: B4, ortam: {...O4, huds: AMBLEM}, c: [['Adı küçük harfle yazıp cevabını if ile soruyorum.', null, 0.2], ['Açılmadıysa günlüğe uyarı.', null, 0.2], ['Çalıştırıyorum. Amblem köşede, günlük tertemiz.', null, 0.2]],
      i: [['@0:adı', 'degistir', 5, 'p.setupHUD("Amblem");', `if (!${AC4})`], ['@1', 'ekle', 5, `    {\n        ${UYAR}\n    }`], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:amblem', 'fare', 'oyun']]},
    // 5: sayı değişince
    's5-dogru': {c: ['Sayı değişti, amblem kıpırdamadı bile! Bir daha çalıştır, on olsun.'], i: [KUTLA]},
    's5-ayni': {c: ['Altın deftere yazıldı, ama köşede hâlâ sıfır var. Notun yerine, morph’u değiştiren emri yaz.'], i: [['@0:deftere', 'fare', 'defter'], ['@0:notun', 'isaret', '8:']]},
    's5-gelmedi': {c: ['Köşedeki yazı doğru sayıyı göstermiyor. Sahnenin adı amblem, numara bir, en sonda da yazi kutusu olmalı.'], i: [['@0:köşedeki', 'fare', 'oyun']]},
    's5-p': {c: [['Emrin sahibi eksik. Başına p nokta koy.']], i: YER},
    's5-sira': {c: ['Bilgilerin sırası karışmış. En başta sahnenin adı durur, sonra numara, sonra yeni yazı.'], i: YER},
    's5-sirasiz': {c: ['Emir kaçıncı morph olduğunu bilmiyor. Sahnenin adından sonra bir yaz.'], i: YER},
    's5-metin': {c: ['Bu emir düz yazı istemez, yeni bir morph ister. Yukarıda hazırlanan yazi kutusunu ver.'], i: [['@0:yukarıda', 'fare', '4:yazi']]},
    's5-sifir': {c: ['Amblem gitti, yerine yazı geldi. Sıfır resmin numarası, yazı bir numarada.'], i: YER},
    's5-kur': {c: ['Sahne her altında baştan kuruluyor. Buradaki açma satırını sil, yalnız içindeki yazıyı değiştir.'], i: YER},
    's5-sahne': {c: ['Bu adda açık bir sahne yok. Ekrandaki sahnenin adı amblem.'], i: YER},
    's5-iki': {c: ['Sahnede iki parça var, saymaya sıfırdan başlanır. Yazının numarası bir.'], i: YER},
    's5-send': {c: ['Bu sohbete yazar, köşeye değil. Sahnedeki morph’u değiştiren emri kullan.'], i: YER},
    's5-ipucu': {c: ['Avcı sayacındaki emrin aynısı. Üç şey ister, sahne, numara, yeni yazı.'], i: [['@0:emrin', 'isaret', '8:']]},
    's5-ipucu2': {c: ['Sahne amblem, numara bir, yeni yazı da yukarıdaki yazi kutusu.'], i: [['@0:sahne', 'isaret', '8:'], ['@0:yukarıdaki', 'fare', '4:yazi']]},
    's5-goster': {gosteri: true, kod: B5, ortam: {...O5, huds: AMBLEM}, c: [['Amblem sahnesi, bir numara, yeni yazı.', null, 0.2], ['Çalıştırıyorum. Beş altın! Bir daha, on.', null, 0.2]], i: [['@0', 'degistir', 8, NOT5, KOY5], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:bir', 'tikla', 'calistir'], ['@1:on', 'fare', 'oyun']]},
    // 6: kimler görür
    's6-yalniz': {c: ['Genel işaretli olmasaydı öyle olurdu. O kutu sahneyi başkalarına da açar.']},
    's6-dogru': {c: ['Evet, aynı dünyadaki herkes. O yüzden kişiye özel sayıları genel sahneye koyma.']},
    's6-herkes': {c: ['O kadar uzağa gitmez. Yayın, Ada’nın bulunduğu dünyayla sınırlıdır.']},
    // 7: tehlike
    's7-dogru': {c: ['Çerçeve yalnız durum değişince açılıp kapanıyor. Canını altıya indir, kendi gözünle gör.'], i: [KUTLA, ['@0:canını', 'fare', 'panel:' + CAN], ['@0:canını', 'isaret', 'panel:' + CAN]]},
    's7-ayni': {c: ['Can azalıyor ama ekranda bir şey olmuyor. Notun yerine, sahneyi açıp kapatan satırları yaz.'], i: [['@0:notun', 'isaret', '6:']]},
    's7-acilmadi': {c: ['Can altıya indiği halde çerçeve gelmedi. Az doğruyken tehlike sahnesi açılmalı.'], i: [['@0:az', 'fare', '4:az']]},
    's7-ters': {c: ['Can doluyken çerçeve çıktı, tersine olmuş. Az doğruysa aç, değilse kapat.'], i: YER},
    's7-sinir': {c: ['Can tam altıyken de tehlike sayılır. Karşılaştırmayı ilk haline getir.'], i: YER},
    's7-ad': {c: ['Bu adda bir sahne yok. Hazır sahnenin adı tehlike, küçük harfle.'], i: YER},
    's7-bekci': {c: ['Bekçi yerinde! Altına, az doğruysa aç, değilse kapat diyen satırları yaz.'], i: YER},
    's7-surekli': {c: ['Çerçeve geliyor, ama her bakışta baştan kuruluyor. Zaten açıksa dokunma, en üste bir bekçi koy.'], i: YER},
    's7-yazmadi': {c: ['Defterde tehlike kaydı hiç yazılmıyor, bekçi de çerçevenin açık olduğunu bilmiyor. Açınca bir yaz.'], i: YER},
    's7-kapanmaz': {c: ['Çerçeve geldi! Ama iyileşince gitmiyor. Can altının üstüne çıkınca sahneyi kapat.'], i: YER},
    's7-sifir': {c: ['Sıfır yazınca da kayıt defterde kalır, bekçi çerçeveyi açık sanır. Kaydı bütünüyle sil.'], i: YER},
    's7-silmedi': {c: ['İlk seferde çalıştı, ikincide açılmadı. Kapatırken defterdeki tehlike kaydını da sil.'], i: YER},
    's7-ipucu': {c: ['En üste bekçi. Olması gereken ile defterdeki kayıt aynıysa hemen çık.'], i: [['@0:üste', 'isaret', '6:'], ['@0:olması', 'fare', '4:az'], ['@0:defterdeki', 'fare', '3:defter']]},
    's7-ipucu2': {c: ['Az doğruysa sahneyi aç, kaydı yaz. Değilse sahneyi kapat, kaydı sil.'], i: [['@0:az', 'isaret', '6:']]},
    's7-goster': {gosteri: true, kod: B7, ortam: {...O7, huds: TEHLIKE}, c: [
      ['En üste bekçi. Ekran zaten doğruysa çık.', null, 0.2], ['Az doğruysa aç ve deftere yaz. Değilse kapat ve sil.', null, 0.2], ['Çalıştırıyorum. Canımı beşe indiriyorum, ekran kızardı!', null, 0.2], ['İyileşiyorum, gitti.', null, 0.6],
    ], i: [['@0:bekçi', 'degistir', 6, NOT7, BEKCI], ['@1', 'ekle', 6, '\n' + YA([AC7], [KAPAT7, SIL7]).map((x) => '    ' + x).join('\n')], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:canımı', 'panelyaz', CAN, '5', 2], ['@3', 'panelyaz', CAN, '20', 1]]},
    's8-dogru': {c: ['Kendi dünyanda da bir köşen var artık. Eline sağlık!']},
  },
  dene: {
    1: [
      ['k1-sec', [IPU]], ['k1-yukle', [...B('dosyaSec', 'bilgisayar/Köy Amblemi.png'), IPU]], ['s1-oneri', B('yukle')], ['k1-kimlik', [IPU]], ['s1-bos', B('sil')],
      ['s1-klasor', [...B('dosya/Köy Amblemi.png'), yaz('kimlik', 'resim/amblem'), ...B('yukle')]], ['s1-bos', B('sil')], ['s1-kimlik', [...B('dosya/Köy Amblemi.png'), yaz('kimlik', 'amblem1'), ...B('yukle')]], ['s1-bos', B('sil')], ['s1-kopya', [...B('dosya/Köy Amblemi.png'), yaz('kimlik', 'amblem'), ...B('yukle')]], ['k1-kopya', [IPU]], ['s1-dogru', B('kopyala')],
    ],
    2: [
      ['k2-ekle', [IPU]], ['s2-yok', [KAP, KOM]], ['s2-ad', [AC, ...B('+'), yaz('ad', 'logo'), ...B('tamam')]], ['s2-bos', [...B('adlandir'), yaz('ad', 'amblem'), ...B('tamam')]], ['k2-morph', [IPU]], ['k2-resim', [...B('hudmorf+'), IPU]], ['s2-secilmedi', [KAP]],
      ['s2-tur', [AC, sec('alan/morph', LAB), KAP]], ['s2-dokusuz', [AC, sec('alan/morph', RES), KAP]], ['k2-doku', [AC, IPU]], ['s2-onek', [yaz(DOKU, 'amblem.png'), KAP]], ['s2-adres', [AC, yaz(DOKU, 'mp.tex:amblm.png'), KAP]], ['k2-orto', [AC, yaz(DOKU, 'mp.tex:amblem.png'), IPU]], ['s2-orto', [KAP]],
      ['k2-yer', [AC, ...B('alan/orto'), IPU]], ['s2-sag', [yaz('alan/ox', '0.9'), KAP]], ['s2-asagi', [AC, yaz('alan/ox', '0.08'), yaz('alan/oy', '0.1'), KAP]], ['k2-boy', [AC, yaz('alan/oy', '0.75'), IPU]], ['s2-boy', [KAP]], ['s2-ucu', [AC, yaz(EN[0], '32'), KAP]], ['s2-buyuk', [AC, ...EN.map((x) => yaz(x, '200')), KAP]],
      ['k-kapat', [AC, ...EN.map((x) => yaz(x, '32')), IPU]], ['s2-dogru', [KAP]],
    ],
    3: [['s3-ipucu', [IPU]], ['s3-gizle', [['tasi', 1, 3]]], ['s3-sure', [['tasi', 2, 3]]], ['s3-genel', [['tasi', 3, 1]]], ['s3-aci', [['tasi', 4, 2]]], ['s3-dogru', [['tasi', 1, 1], ['tasi', 2, 2], ['tasi', 3, 3], ['tasi', 4, 4]]]],
    4: [
      ['s4-ayni', B4], ['s4-ad', M4(...EGER('!p.setupHUD("Amblem")', UYAR))], ['s4-yok', M4(UYAR)], ['s4-gunluk', M4(...EGER('!' + AC4, 'mappet.warning("HUD sahnesi yok: amblem");'), 'mappet.warning("amblem");')], ['s4-warn', M4('mappet.getLogger().warn("HUD sahnesi yok: amblem");')], ['s4-ayrac', M4('mappet.getLogger.warning("HUD sahnesi yok: amblem");')],
      ['s4-ters', M4(...EGER(AC4, UYAR))], ['s4-hep', M4(AC4 + ';', UYAR)], ['s4-catch', M4('try', '{', `    ${AC4};`, '}', 'catch (e)', '{', '    ' + UYAR, '}')], ['s4-duzey', M4(...EGER('!' + AC4, UYAR.replace('warning', 'info')))], ['s4-send', M4(...EGER('!' + AC4, 'p.send("HUD sahnesi yok: amblem");'))], ['s4-sessiz', M4(AC4 + ';')],
      ['s4-adsiz', M4(...EGER('!' + AC4, 'mappet.getLogger().warning("Sahne açılmadı");'))], ['s4-dogru', C4],
    ],
    5: [
      ['s5-ayni', B5], ['s5-p', K5('changeHUDMorph("amblem", 1, yazi);')], ['s5-sira', K5('p.changeHUDMorph(1, "amblem", yazi);')], ['s5-sirasiz', K5('p.changeHUDMorph("amblem", yazi);')], ['s5-metin', K5('p.changeHUDMorph("amblem", 1, "§6Altın: " + altin);')], ['s5-sifir', K5('p.changeHUDMorph("amblem", 0, yazi);')],
      ['s5-kur', K5('p.setupHUD("amblem");', KOY5)], ['s5-sahne', K5('p.changeHUDMorph("altin", 1, yazi);')], ['s5-iki', K5('p.changeHUDMorph("amblem", 2, yazi);')], ['s5-send', K5('p.send("Altın: " + altin);')], ['s5-gelmedi', K5('p.changeHUDMorph("Amblem", 1, yazi);')], ['s5-dogru', C5],
    ],
    6: [['s6-yalniz', 0], ['s6-herkes', 2], ['s6-dogru', 1]],
    7: [
      ['s7-ayni', B7], ['s7-bekci', K7(BEKCI)], ['s7-surekli', K7('if (az) p.setupHUD("tehlike");', 'else p.closeHUD("tehlike");')], ['s7-kapanmaz', K7(...EGER('az && !defter.has("tehlike")', 'p.setupHUD("tehlike");', 'defter.setNumber("tehlike", 1);'))], ['s7-yazmadi', K7(BEKCI, '', ...YA(['p.setupHUD("tehlike");'], [KAPAT7]))],
      ['s7-ters', K7(...YA([KAPAT7], ['p.setupHUD("tehlike");']))], ['s7-silmedi', K7(BEKCI, '', ...YA([AC7], [KAPAT7]))], ['s7-sifir', K7(BEKCI, '', ...YA([AC7], [KAPAT7, 'defter.setNumber("tehlike", 0);']))], ['s7-ad', K7(BEKCI, '', ...YA([AC7.replace('HUD("tehlike")', 'HUD("cerceve")')], [KAPAT7, SIL7]))],
      ['s7-sinir', C7.map((x) => x.replace('<= 6', '< 6'))], ['s7-acilmadi', K7(BEKCI, '', ...EGER('!az', KAPAT7, SIL7), 'p.send("tehlike");')], ['s7-dogru', C7],
    ],
  },
}));
