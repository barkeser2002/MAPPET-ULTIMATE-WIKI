// 73. ders: scriptin kendi çekmecesi, c.getStorage(). Sayaç, olmayan ad, liste, dört kayıt yeri, adsız kod, eski kaydı taşımak, sürüm ve geciken iş. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/\bJSON\b/g, 'ceyson'], [/\bnull\b/g, 'nal'], [/\bmain\b/g, 'meyn'], [/\btrue\b/g, 'tru'], [/\bfalse\b/g, 'fols']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], SC = (o) => Object.fromEntries(Object.entries(o).map(([a, l]) => [a, l.join('\n') + '\n']));
const DEG = (l, a, b) => l.map((x) => x.replace(a, () => b)), P = 'var p = c.getSubject()', D = '    depo = c.getStorage()';
// 1: sayaç
const GON1 = (n) => `p.send("§eBu oyun " + ${n} + " kez oynandı.");`, SAY = 'depo.getNumber("oyun_sayisi")', KOY1 = `depo.set("oyun_sayisi", ${SAY} + 1);`;
const B1 = ['var oyunSayisi = 0;', '', ...F('main(c)', P + ';', '', 'oyunSayisi++;', GON1('oyunSayisi'))], K1 = (...s) => F('main(c)', P + ',', D + ';', '', ...s), C1 = K1(KOY1, GON1(SAY));
// 2: rekor
const YAZ2 = ['depo.set("rekor", sure);', 'depo.set("rekor_sahibi", p.getName());', 'p.send("§6Yeni rekor: " + sure + " saniye");'], KISA = 'sure < depo.getNumber("rekor")';
const K2 = (sart, yaz = YAZ2) => F('main(c)', P + ',', D + ',', '    sure = p.getStates().getNumber("sure");', '', `if (${sart})`, '{', ...IC(yaz), '}'), B2 = K2(KISA), C2 = K2('!depo.has("rekor") || ' + KISA);
// 3: liste
const CEV = 'JSON.parse(depo.getString("son_uc"))', K3 = (bas, kat = 'liste.unshift(p.getName());', kes = 'liste = liste.slice(0, 3);', koy = 'JSON.stringify(liste)', ara = '", "') => F('main(c)', P + ',', D + ',', `    liste = ${bas};`, '', kat, kes, '', koy && `depo.set("son_uc", ${koy});`, `p.send("§eSon oynayanlar: " + liste.join(${ara}));`);
const DOGRU3 = `depo.has("son_uc") ? ${CEV} : []`, B3 = K3('depo.get("son_uc") || []', undefined, undefined, 'liste'), C3 = K3(DOGRU3);
// 5: adsız kod. K5(ad, satır içi mi, seçili script)
const SAYAC = (ad, bas, son) => ['var depo = c.getStorage();', '', `depo.set("${ad}", depo.getNumber("${ad}") + 1);`, `c.getSubject().send("§e${bas}" + depo.getNumber("${ad}") + "${son}");`];
const BASILDI = SAYAC('basildi', 'Düğmeye ', ' kez basıldı.'), ZIL5 = SAYAC('calindi', 'Zil ', ' kez çaldı.');
const DUGME = (kod, ad, l) => ({scripts: SC({[ad]: F('main(c)', ...l)}), blocks: [{id: 'trigger', x: 0, y: 65, z: 4, sol: [], sag: [{tur: 'script', siklik: 1, ad: '', fonksiyon: '', satirici: true, kod: kod.join('\n')}], carpisir: true}]});
const K5 = DUGME(BASILDI, 'sayac', BASILDI), G5 = DUGME(ZIL5, 'zil', ZIL5), O5 = {kontrol: ['sag', 'kip'], defterGoster: true};
// 7: rekoru taşı
const DEF7 = 'c.getServer().getStates()', TABLO = (n, ust = 'var depo = depoAl(c);', o = '') => F('tablo(c)', ust, '', `c.getSubject().send("§eRekor " + ${n}.getNumber("${o}rekor") + ", " + ${n}.getString("${o}rekor_sahibi") + ". Oynanan: " + ${n}.getNumber("oyun_sayisi"));`);
const OYUN0 = [...F('main(c)', P + ',', `    d = ${DEF7},`, '    puan = p.getStates().getNumber("puan");', '', 'd.add("oyun_sayisi", 1);', '', 'if (puan > d.getNumber("oyun_rekor"))', '{', '    d.setNumber("oyun_rekor", puan);', '    d.setString("oyun_rekor_sahibi", p.getName());', '    p.send("§6Yeni rekor: " + puan);', '}'), '', ...TABLO('d', `var d = ${DEF7};`, 'oyun_')];
const KOP = ['depo.set("rekor", d.getNumber("oyun_rekor"));', 'depo.set("rekor_sahibi", d.getString("oyun_rekor_sahibi"));', 'depo.set("oyun_sayisi", d.getNumber("oyun_sayisi"));'], SIL = ['oyun_rekor', 'oyun_rekor_sahibi', 'oyun_sayisi'].map((x) => `d.reset("${x}");`);
const DEPOAL = (is = [...KOP, ...SIL], sart = 'if (d.has("oyun_rekor"))', son = ['', 'return depo;']) => F('depoAl(c)', 'var depo = c.getStorage(),', `    d = ${DEF7};`, '', ...(sart ? [sart] : []), '{', ...IC(is), '}', ...son);
const ANA = (depo = 'depoAl(c)', arti = 'depo.set("oyun_sayisi", depo.getNumber("oyun_sayisi") + 1);') => F('main(c)', P + ',', `    depo = ${depo},`, '    puan = p.getStates().getNumber("puan");', '', arti, '', 'if (puan > depo.getNumber("rekor"))', '{', '    depo.set("rekor", puan);', '    depo.set("rekor_sahibi", p.getName());', '    p.send("§6Yeni rekor: " + puan);', '}');
const C7 = [...DEPOAL(), '', ...ANA(), '', ...TABLO('depo')], K7 = {scripts: SC({oyun: OYUN0})}, O7 = {kontrol: ['f6', 'sohbet'], defter: {puan: 90}, sunucuDefter: {oyun_rekor: 120, oyun_rekor_sahibi: 'Naz', oyun_sayisi: 14, kapi_acik: 1}, defterGoster: true};
// 8: sürüm ve geciken iş
const TOPLA8 = ['liste.push({ ad: p.getName(), puan: p.getStates().getNumber("puan") });', 'liste.sort(function (a, b) { return b.puan - a.puan; });', 'depo.set("rekorlar", JSON.stringify(liste.slice(0, 3)));'], ILK = (d) => `var ilk = JSON.parse(${d}.getString("rekorlar"))[0];`;
const ANA8 = (d = 'depo') => F('main(c)', P + ',', '    depo = hazirla(c.getStorage()),', '    liste = JSON.parse(depo.getString("rekorlar"));', '', ...TOPLA8, '', 'c.scheduleScript(40, function (c2)', '{', '    ' + ILK(d), '', '    p.send("§6Birinci: " + ilk.ad + ", " + ilk.puan);', '});');
const EKLE8 = 'liste.push({ ad: depo.getString("rekor_sahibi"), puan: depo.getNumber("rekor") });', ESKI8 = ['if (depo.has("rekor"))', '{', '    ' + EKLE8, '}', ''], YAZ8 = 'depo.set("rekorlar", JSON.stringify(liste));', SIL8 = ['depo.remove("rekor");', 'depo.remove("rekor_sahibi");'], NO8 = 'depo.set("surum", 2);';
const HAZ = (...ic) => F('hazirla(depo)', 'var liste = [];', '', ...ic, '', 'return depo;'), SUR = (...ic) => ['if (depo.getNumber("surum") < 2)', '{', ...IC(ic), '}'];
const B8 = [...F('hazirla(depo)', '// surum yoksa eski iki alanı listeye çevir', '', 'return depo;'), '', ...ANA8('c2.getStorage()')], K8 = (ic, d) => [...HAZ(...ic), '', ...ANA8(d)], TAM8 = [...ESKI8, YAZ8, ...SIL8, NO8], C8 = K8(SUR(...TAM8));
export const KONTROL = {1: [B1, C1], 2: [B2, C2], 3: [B3, C3], 5: K5, 7: [K7, C7], 8: [B8, C8]};
// ---- Gösterilerin kodları: zil, elma pazarı, misafir listesi, balık yarışı, fırın ----
const KAPAT5 = [['kapat', 5, 'Sunucuyu kapat aç']], AC5 = 'kapat/5', KIRK = {oyun_sayisi: 41, rekor: 120, rekor_sahibi: 'Naz'};
const OY = (dep, ana = ANA(), tab = TABLO('depo')) => [...dep, '', ...ana, '', ...tab], ILKEL = TABLO('depo', 'var depo = c.getStorage();');
const SON1 = F('main(c)', 'var depo = c.getStorage(),', '    n = depo.getNumber("oyun_sayisi") + 1;', '', 'depo.set("oyun_sayisi", n);', 'c.getSubject().send("§e" + n + ". oyun! §6Rekor: " + depo.getString("rekor_sahibi") + ", " + depo.getNumber("rekor"));');
const ZIL0 = ['var calindi = 0;', '', ...F('main(c)', 'calindi++;', 'c.getSubject().send("§eZil " + calindi + " kez çaldı.");')], ZIL = 'fonk/main', OZIL = {scriptAd: 'zil', defterGoster: true, depolar: {}, kontrol: ['fonk:main:Zili çal', ...KAPAT5]};
const ELMA = F('main(c)', 'var depo = c.getStorage(),', '    fiyat = 5;', '', 'if (fiyat < depo.getNumber("en_ucuz"))', '{', '    depo.set("en_ucuz", fiyat);', '    c.getSubject().send("§aEn ucuz elma artık " + fiyat + " altın!");', '}'), OELMA = {scriptAd: 'pazar', defterGoster: true, depolar: {}, defter: {}};
const MISAFIR = F('main(c)', 'var depo = c.getStorage(),', '    liste = ["Ada", "Can"];', '', 'depo.set("misafirler", liste);', 'liste = depo.get("misafirler");', '', 'c.getSubject().send("§eİlk misafir: " + liste[0]);'), OMIS = {scriptAd: 'davet', defterGoster: true, depolar: {}};
const BALIK = (d) => F('main(c)', `var d = ${d};`, '', 'c.getSubject().send("§eEn büyük balık: " + d.getNumber("rekor") + " kilo");'), KBAL = (d) => ({scripts: SC({balik: BALIK(d)})}), OBAL = {kontrol: ['f6', 'sohbet'], sunucuDefter: {rekor: 80, kapi_acik: 1}, defterGoster: true};
const BALAL = F('depoAl(c)', 'var depo = c.getStorage(),', `    d = ${DEF7};`, '', 'if (d.has("rekor"))', '{', '    depo.set("rekor", d.getNumber("rekor"));', '    d.reset("rekor");', '}', '', 'return depo;');
const FIRIN = F('main(c)', P + ';', '', 'p.send("§7Hamur fırında...");', '', 'c.scheduleScript(40, function (c2)', '{', '    var depo = c2.getStorage();', '', '    depo.set("ekmek", depo.getNumber("ekmek") + 1);', '    p.send("§6" + depo.getNumber("ekmek") + ". ekmek çıktı!");', '});'), OFIR = {scriptAd: 'firin', defterGoster: true, depolar: {firin: {ekmek: 6}}};
// ---- Tahta ----
const B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), KUTU = (x, y, boy, ad, r, an, deger, son, o) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger: deger.map(([z, v]) => [z, /^[\d.]+$/.test(v) ? v : v.padStart(3 + v.length / 2).padEnd(6)]), ...(son ? {gizle: son} : {}), ...o}); // boşluk, kısa yazıyı küçültür: kapağın arkasında kalmasın
const KAGIT = (x, y, w, baslik, isler, an, son, o) => ({t: 'kagit', x, y, w, baslik, gir: an, goster: an, ...(son ? {gizle: son} : {}), isler, ...o}), KIM = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 180, ...o}), YAN = KOY3.slice(1);
const D3 = (ad, x1, y1, z1, x2, y2, z2) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([ad, x, y, z]); return l; }, PANO = [[0, [...D3('planks', -1, 64, 8, 2, 66, 8), ...D3('log', -2, 64, 8, -2, 67, 8), ...D3('log', 3, 64, 8, 3, 67, 8)]]];
// ---- Kurulumun JSON yazısındaki yerler ----
const Q = '\\\\"', HEPSI = (is, ...ad) => '^' + ad.map((x) => `(?=.*${is}\\(${Q}${x}${Q})`).join('');
// ---- Kısa yollar ----
const IS = (z, yol) => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]], ED = (z) => [[z, 'fare', 'editor']], KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], GOR = (z) => [z, 'fare', 'gorev'], SOH = (z) => [z, 'fare', 'sohbet'], DEFT = (z) => [z, 'fare', 'defter'];
const ACIK = {acik: true}, SON = {kod: '^$'}, YAP = (kip) => [['sec', 'kip', kip]], b = (...l) => l.map((x) => ['bas', x]), kod = (l) => ['kod', l], IPU = [['ipucu']], KD = ['bas', 'kaydet'], KAPAT = ['bas', 'kapat'], AC = ['bas', 'panelAc'], BAS = ['bas', 'bastan'];
const KIP = (z, d) => [z, 'panelsec', 'kip', d], BLOKAC = (z) => [[z, 'panelbas', 'blokSag'], [z, 'panelbas', 'tetik/sag']];

export default ders(oku({
  slug: 'script-deposu', no: 73, seviye: 'zor', baslik: 'Script deposu',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 1, kod: SON1, ortam: {scriptAd: 'oyun', defterGoster: true, depolar: {oyun: KIRK}, kontrol: KAPAT5}, duzen: 'oyun', on: 0.9, art: 1, c: [
      'Bu oyun, kaç kez oynandığını ve rekoru biliyor. Oynuyorum, kırk iki.',
      'Şimdi sunucuyu kapatıp açıyorum.',
      ['Kırk üç! Hiçbir şey unutmadı. Kayıt, scriptin kendi çekmecesinde duruyor.', null, 0.3],
    ], i: [['@0:oynuyorum', 'tikla', 'calistir'], ['@0:kırk', 'fare', 'sohbet'], ['@1:kapatıp', 'panelbas', AC5], ['@1!', 'tikla', 'calistir'], ['@2', 'fare', 'sohbet'], ['@2:hiçbir', 'kutla', 'oyun'], ['@2:çekmecesinde', 'fare', 'defter']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Kayıtlarını sürümledin, bozulunca da kurtardın. Ama hepsi herkesin yazdığı ortak defterdeydi.',
      'Bugün scripte kendi deposunu açacağız. Listeyi sığdıracak, doğru yeri seçecek, eski kaydı taşıyacağız.',
    ], perde: {gorsel: GIRIS(73, 'Zor', 'Script deposu', [['Scriptin kendi deposu', '@1:scripte'], ['Listeyi depoya sığdırmak', '@1:listeyi'], ['Nereye yazacağını seçmek', '@1:doğru'], ['Eski kaydı taşımak', '@1:eski']])}},
    // ---- 1: çekmece ----
    {ad: 'pano', kisim: 'anlat', bolum: 'Ortak pano, kendi çekmecen', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Sunucu defteri, apartmanın girişindeki pano gibidir. Kapı, rekor, çekiliş, geçen yılın etkinliği, hepsi orada.',
      'Bu kâğıdı kim astı? Söksem ne bozulur? Kimse bilmiyor.',
      'Depo ise kendi masandaki çekmece. Onu yalnız sen açarsın, kimse karıştırmaz.',
    ], perde: {gorsel: [
      KAGIT(100, 90, 800, 'Sunucu defteri', [['kapi_acik: 1', '@0:kapı'], ['oyun_rekor: 120', '@0:rekor'], ['cekilis: 300 ad', '@0:çekiliş'], ['etkinlik_3: 7', '@0:etkinliği']], 4, '@2-4', {okuma: [[4, '@1:kim'], [2, '@1:söksem']]}),
      {t: 'oyun', x: 980, y: 90, w: 840, h: 640, ad: 'Girişteki pano', gir: 8, goster: 8, gizle: '@2-4', ek: PANO, bak: [[0, 0.5, 1.6, 0, 3]], canlilar: [KIM('Ada', 2.6, 6.2, {el: 'paper', yon: 20, salla: ['@0:kapı', '@0:çekiliş'], unlem: '@1:kimse'}), KIM('Can', -1.5, 6.2, {el: 'paper', yon: -20, salla: ['@0:rekor', '@0:geçen'], unlem: '@1:kimse+6'})]},
      B(100, 1720, 800, 'Kim yazdı? Silsem ne olur?', 100, 'pembe', '@1', '@2-4'),
      ...[['oyun', 'rekor 120', 'sari', '@2'], ['kapi', 'acik 1', 'mavi', '@2:yalnız'], ['cekilis', '300 ad', 'yesil', '@2:yalnız+8']].map(([ad, v, r, an], i) => KUTU(200 + i * 560, 130, 400, ad, r, an, [[an, v]])), B(0, 1920, 800, 'Her scriptin kendi çekmecesi', 110, 'yesil', '@2:kimse'),
    ]}},
    {ad: 'zil', kisim: 'anlat', gosteri: true, adim: 1, kod: ZIL0, ortam: OZIL, duzen: 'esit', on: 0.4, art: 0.7, c: [
      ['Bu zil, kaç kez çaldığını fonksiyonun dışındaki bir kutuda sayıyor. Çalıyorum, bir. Bir daha, iki.', null, 0.2],
      'Sunucuyu kapatıp açıyorum ve yeniden çalıyorum.',
      ['Yine bir! Kutu sunucunun belleğindeydi, onunla birlikte gitti.', null, 0.3],
    ], i: [['@0:dışındaki', 'fare', '1:calindi'], ['@0:çalıyorum', 'panelbas', ZIL], ['@0:daha', 'panelbas', ZIL], ['@0:iki', 'fare', 'sohbet'], ['@1:kapatıp', 'panelbas', AC5], ['@1:yeniden', 'panelbas', ZIL], ['@2', 'fare', 'sohbet'], ['@2:kutu', 'fare', '1:calindi'], ['@2:kutu', 'isaret', '1:var calindi = 0;', '@2!']]},
    {ad: 'zil2', kisim: 'anlat', gosteri: true, adim: 1, kod: ZIL0, ortam: OZIL, duzen: 'esit', on: 0.3, art: 0.9, c: [
      ['Kutuyu siliyorum, yerine bu scriptin deposunu istiyorum.', null, 0.2],
      ['Eski sayıyı oku, bir ekle, geri koy. Koyma emri tektir, sayı da yazı da onunla girer.', null, 0.2],
      ['Çalıyorum. Sunucuyu kapatıp açıyorum, yeniden çalıyorum.', null, 0.2],
      ['Bu kez iki! Mappet depoyu, scriptin adını taşıyan bir dosyada tutuyor.', null, 0.3],
    ], i: [
      ['@0:siliyorum', 'kod', ZIL0.slice(2)], ['@0:deposunu', 'ekle', 2, '    var depo = c.getStorage();\n'], ['@1:oku', 'degistir', 5, 'calindi++;', 'depo.set("calindi", depo.getNumber("calindi") + 1);'], ['@1:koyma', 'fare', '5:depo.set'], ['@1:koyma', 'degistir', 6, 'calindi +', 'depo.getNumber("calindi") +'],
      ['@2', 'panelbas', ZIL], ['@2:kapatıp', 'panelbas', AC5], ['@2:yeniden', 'panelbas', ZIL], ['@3', 'fare', 'sohbet'], ['@3:iki', 'kutla', 'oyun'], ['@3:adını', 'fare', 'defter'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu oyunun sayacı da bir kutuda duruyor. Oysa depoda kırk bir kayıtlı.',
      'Sayıyı depodan oku, bir artır, geri koy. Sonra oyuncuya yaz.',
    ], i: [['@0:kutuda', 'fare', '1:oyunSayisi'], ['@0:kutuda', 'isaret', '1:var oyunSayisi = 0;'], ['@0:depoda', 'fare', 'defter'], ['@1:oku', 'fare', '7:oyunSayisi'], ['@1:oyuncuya', 'fare', '8:oyunSayisi']]},
    // ---- 2: yoksa ne gelir ----
    {ad: 'yoksa', bolum: 'Yoksa ne gelir?', gosteri: true, adim: 2, kod: B2, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Depoda olmayan bir adı istersen hata çıkmaz. Ne geleceği, nasıl sorduğuna bağlıdır.',
      'Düz istersen null gelir. Sayı diye istersen sıfır, yazı diye istersen boş yazı.',
      'En dürüst soru, var mı sorusudur. Evet ya da hayır der, seni sıfırla kandırmaz.',
      'Koyduğun sayıyı yazı diye de okuma. Kırk sekiz koyarsın, kırk sekiz nokta sıfır gelir.',
    ], perde: {gorsel: [
      B(0, 1920, 60, 'rekor diye bir şey yok', 90, 'sari', 4, '@3-4'),
      ...[['get', 'null', 'mor', '@1:düz', '@1:null'], ['getNumber', '0', 'pembe', '@1:sayı', '@1:sıfır'], ['getString', '""', 'mavi', '@1:yazı', '@1:boş'], ['has', 'false', 'yesil', '@2:dürüst', '@2:hayır']].map(([ad, v, r, an, d], i) => KUTU(90 + i * 450, 270, 390, ad, r, i ? an : '@0:geleceği', [[d, v]], '@3-4')),
      B(0, 1920, 880, 'Sıfır mı, yok mu? Ayırt eden soru: has', 74, 'yesil', '@2:kandırmaz', '@3-4'),
      {t: 'kod', x: 260, y: 210, w: 1400, punto: 70, an: '@3', r: 'mavi', satirlar: ['depo.set("sure", 48);', 'depo.getString("sure")']}, B(0, 1920, 640, '"48.0"', 200, 'pembe', '@3:nokta', undefined, {kod: true}),
    ]}},
    {ad: 'elma', gosteri: true, adim: 2, kod: ELMA, ortam: OELMA, duzen: 'esit', on: 0.4, art: 0.6, c: [
      ['Bu script pazardaki en ucuz elmayı aklında tutacak. Beş altına bir elma buldum, çalıştırıyorum.', null, 0.2],
      ['Ses yok. Depo da bomboş kaldı.', null, 0.3],
    ], i: [['@0:ucuz', 'fare', '6:en_ucuz'], ['@0:beş', 'fare', '4:fiyat = 5'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@1', 'fare', 'sohbet'], ['@1:depo', 'fare', 'defter']]},
    {ad: 'dokun', gosteri: true, adim: 2, kod: ELMA, ortam: OELMA, duzen: 'kod', c: ['Küçük bir deneme. İlk fiyat hiç yazılamıyor, bir şey onu durduruyor. Suçlu hangi satır? Üstüne dokun.'],
      dokun: {dogru: ['6:if (fiyat < depo.getNumber("en_ucuz"))'], yakin: ['8:depo.set("en_ucuz", fiyat);'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'elma2', gosteri: true, adim: 2, kod: ELMA, ortam: OELMA, duzen: 'esit', on: 0.3, art: 0.8, c: [
      ['Koşula ikinci bir sebep ekliyorum. Ya hiç kayıt yok, ya da yeni fiyat daha düşük.', null, 0.2],
      ['Çalıştırıyorum. İlk kayıt yazıldı!', null, 0.3],
    ], i: [['@0:ikinci', 'arasina', 6, 'fiyat <', '!depo.has("en_ucuz") || '], ['@0:hiç', 'fare', '6:!depo.has'], ['@0:düşük', 'fare', '6:fiyat <'], ['@1', 'tikla', 'calistir'], ['@1:ilk', 'fare', 'defter'], ['@1:yazıldı', 'kutla', 'oyun']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Bu parkurda kısa süre iyidir, ama ilk yarışan rekor kıramıyor.',
      'Hiç rekor yoksa da yazılsın. Kısa süre sorusu yerinde kalsın.',
    ], i: [['@0:kısa', 'fare', '7:sure <'], ['@0:ilk', 'fare', 'defter'], ['@1:hiç', 'fare', '7:(sure'], ['@1:hiç', 'isaret', '7:if (sure < depo.getNumber("rekor"))']]},
    // ---- 3: liste ----
    {ad: 'misafir', bolum: 'Depoya liste koymak', gosteri: true, adim: 3, kod: MISAFIR, ortam: OMIS, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Depoya iki kişilik bir misafir listesi koyuyorum. Almadı!', null, 0.2],
      'Hata, çaresini de söylüyor. Ben yalnız yazı, sayı ve doğru yanlış tutarım, listeyi yazıya çevir diyor.',
      ['Koyarken çeviriyorum ve çalıştırıyorum. İlk misafir bir köşeli parantez! Çünkü geri gelen hâlâ yazı.', null, 0.2],
      ['Okurken de listeye çeviriyorum. İşte Ada, kapıda!', null, 0.3],
    ], i: [
      ['@0:misafir', 'fare', '6:liste'], ['@0!', 'tikla', 'calistir'], ['@1:hata', 'fare', 'hata'], ['@1:yalnız', 'etiket', '6:liste', 'liste olmaz', 'pembe', '@1!'], ['@2:çeviriyorum', 'degistir', 6, 'liste)', 'JSON.stringify(liste))'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:köşeli', 'fare', 'sohbet'], ['@2:geri', 'fare', 'defter'],
      ['@3:okurken', 'degistir', 7, 'depo.get("misafirler")', 'JSON.parse(depo.getString("misafirler"))'], ['@3:listeye', 'tikla', 'calistir'], ['@3:işte', 'fare', 'sohbet'], ['@3:ada', 'kutla', 'oyun'],
    ]},
    {ad: 'bosdepo', gosteri: true, adim: 3, kod: B3, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Boş depoda çevrilecek yazı yoktur, çeviren emir orada durur. Var mı diye sor, yoksa boş listeyle başla.',
      'Bir deponun sınırı bir megabayttır. Sayaçlar ve kısa listeler içindir, koca arşivler için değil.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 100, y: 180, w: 1720, punto: 74, gir: 4, parcalar: [['depo.has(...)', 'var mı?', '@0:var', 'yesil', 'ust'], [' ? '], ['JSON.parse(...)', 'yazıyı çevir', '@0:diye', 'mavi'], [' : '], ['[]', 'boş liste', '@0:boş#2', 'sari', 'ust']]},
      B(100, 820, 620, '1 MB', 190, 'mor', '@1:megabayttır'), KAGIT(1000, 540, 820, 'Depoya uygun', [['Sayaç, rekor', '@1:sayaçlar'], ['Kısa liste', '@1:kısa']], '@1'),
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Oyunu bitiren son üç kişi depoda dursun, en yeni başta olsun.',
      'Okurken listeye çevir, boş depoyu unutma. Koyarken yazıya çevir.',
    ], i: [['@0:üç', 'fare', 'gorev'], ['@1:okurken', 'fare', '5:depo.get'], ['@1:okurken', 'isaret', '5:depo.get("son_uc") || []'], ['@1:koyarken', 'fare', '10:liste'], ['@1:koyarken', 'isaret', '10:depo.set("son_uc", liste);']]},
    // ---- 4: nereye ----
    {ad: 'yerler', bolum: 'Nereye yazmalı?', gosteri: true, adim: 4, kod: C3, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Artık dört kayıt yerin var. Yanlış yere yazılan bilgi silinmez, ama onu arayan bulamaz.',
      'İki soru sor. Bu bilgi kime ait? Başka kim okuyacak?',
      'Kişiye aitse oyuncu defteri. Herkese ortaksa sunucu defteri. Eşyayla gezecekse eşyanın etiketi.',
      'Yalnız tek bir scriptin işine yarıyorsa, depo. Onu ne koşul görebilir, ne de diyalog.',
    ], perde: {gorsel: [
      B(0, 1920, 250, 'Dört kayıt yeri', 170, 'sari', 4, '@1:kime+4'), B(0, 1920, 520, 'oyuncu   sunucu   etiket   depo', 84, 'mavi', '@0:yerin', '@1:kime+4', {kod: true}), B(0, 1920, 700, 'Yanlış yerdeki bilgi bulunmaz', 84, 'pembe', '@0:arayan', '@1-4'), B(60, 880, 70, 'Kime ait?', 120, 'turuncu', '@1:kime'), B(980, 880, 70, 'Kim okuyacak?', 120, 'mavi', '@1:başka'),
      ...[['oyuncu', 'altın 12', 'sari', '@2:oyuncu', 'Kişinin'], ['sunucu', 'kapı 1', 'mavi', '@2:sunucu', 'Herkesin'], ['etiket', 'kesti 7', 'mor', '@2:etiketi', 'Eşyanın'], ['depo', 'rekor 48', 'yesil', '@3:depo', 'Scriptin']].map(([ad, v, r, an, not], i) => KUTU(100 + i * 445, 330, 380, ad, r, an, [[an + '+6', v]], undefined, {not})),
    ]}},
    {ad: 'sira4', gorev: 4, duzen: 'soru', c: ['Sıra sende. Yedi bilgi var. İki soruyu sor, her birini en uygun yerine taşı.'], i: [['@0:yedi', 'fare', 'parca-0'], ['@0:yerine', 'fare', 'kutu-0']]},
    // ---- 5: adsız kod ----
    {ad: 'adsiz', bolum: 'Adı olmayanın çekmecesi', gosteri: true, adim: 5, kurulum: G5, ortam: {...O5, kontrol: [...O5.kontrol, 'sohbet']}, duzen: 'oyun', on: 0.5, art: 0.6, c: [
      ['Bu düğmenin kodu, scriptte değil, bloğun içinde yazılı. Basıyorum.', null, 0.2],
      ['Hata! Ayrıntısını komutla soruyorum.', null, 0.3],
      ['Yalnız kayıtlı bir scriptin deposu olur diyor.', null, 0.4],
    ], i: [['@0:düğmenin', 'fare', 'oyun'], ['@0:basıyorum', 'panelbas', 'blokSag'], ['@1', 'fare', 'sohbet'], ['@1:ayrıntısını', 'sohbetyaz', '/mp script errors (inline-trigger)'], ['@2', 'fare', 'sohbet']]},
    {ad: 'isim', gosteri: true, adim: 5, kurulum: G5, ortam: O5, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Çekmecenin üstündeki etiket, scriptin adıdır. Satır içi kodun adı yok, çekmecesi de olmaz.',
      'Aynı sebeple, scripti yeniden adlandırırsan önüne boş bir çekmece gelir. Eskisi, eski adıyla durur.',
    ], perde: {gorsel: [
      KUTU(240, 130, 430, 'oyun', 'yesil', 4, [[10, '42']], '@1:eskisi'), KUTU(1250, 130, 430, '?', 'pembe', '@0:satır', [['@0:satır', 'satır içi'], ['@0:olmaz', 'depo yok']], '@1:yeniden'),
      B(760, 400, 330, 'yeni ad →', 84, 'turuncu', '@1:yeniden'), KUTU(1250, 130, 430, 'yaris', 'turuncu', '@1:boş', [['@1:boş', 'boş']]), KUTU(240, 130, 430, 'oyun', 'yesil', '@1:eskisi', [['@1:eskisi', '42']]), B(100, 710, 800, 'Eski kayıt burada', 76, 'yesil', '@1:eskisi'), B(1110, 710, 800, 'Sayı baştan', 76, 'turuncu', '@1:çekmece'),
    ]}},
    {ad: 'canli5', gosteri: true, adim: 5, kurulum: G5, ortam: {...O5, kip: 1}, duzen: 'oyun', on: 0.4, art: 0.9, c: [
      ['Yaratıcı moddayım, bloğu açıyorum. Satır içi kutusunu kapatıyor, kayıtlı zil scriptini seçiyorum.', null, 0.3],
      ['Ekranı kapatıp hayatta kalma modunda basıyorum.', null, 0.2],
      ['Zil çaldı, sayı da onun deposunda!', null, 0.3],
    ], i: [...BLOKAC('@0:bloğu'), ['@0:satır', 'panelbas', 'alan/satirici'], ['@0:zil', 'panelsec', 'alan/ad', 'zil'], ['@1', 'panelbas', 'bitti'], ['@1:kapatıp', 'panelkapat'], KIP('@1:hayatta', '0'), ['@1:basıyorum', 'panelbas', 'blokSag'], ['@2', 'fare', 'sohbet'], ['@2:çaldı', 'kutla', 'oyun'], ['@2:deposunda', 'fare', 'defter']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Duvardaki düğmeye bas ve hatayı kendin gör.',
      'Sonra yaratıcı modda bloğu aç. Satır içi kodu kapat, kayıtlı sayaç scriptini seç. Hayatta kalma modunda yeniden bas.',
    ], i: [...IS('@0:düğmeye', 'blokSag'), ['@1:yaratıcı', 'fare', 'panel:kip'], ['@1:kayıtlı', 'fare', 'gorev'], ['@1:hayatta', 'fare', 'panel:kip']]},
    // ---- 6: komşu ----
    {ad: 'soru', bolum: 'Komşunun çekmecesi', soru: 6, duzen: 'soru', on: 0.4, c: ['Kısa bir soru. Rekoru parkur scripti kendi deposunda tutuyor. Tabela scripti aynı adı kendi deposundan okursa ne gelir?']},
    // ---- 7: taşınma ----
    {ad: 'kayip', bolum: 'Görev: rekoru taşı', gosteri: true, adim: 7, kurulum: KBAL(DEF7), panel: 'scripts/balik', ortam: OBAL, duzen: 'esit', on: 0.5, art: 0.8, c: [
      ['Balık yarışının rekoru sunucu defterinde duruyor. Çalıştırıyorum, seksen kilo.', null, 0.2],
      ['Defterin yerine depoyu yazıyorum. Bir daha çalıştırıyorum.', null, 0.8],
      ['Sıfır kilo! Hata yok, ama aylardır duran rekor kayboldu. Yeni çekmece boş çünkü.', null, 0.3],
    ], i: [['@0:defterinde', 'fare', '3:getServer'], ['@0:çalıştırıyorum', 'panelbas', 'calistir'], ['@0:çalıştırıyorum+10', 'panelkapat'], ['@0:kilo', 'fare', 'sohbet'], ['@1', 'panelac', 'scripts/balik'], ['@1:depoyu', 'degistir', 3, DEF7, 'c.getStorage()'], ['@1:çalıştırıyorum', 'panelbas', 'calistir'], ['@1:çalıştırıyorum+10', 'panelkapat'], ['@2:kilo', 'fare', 'sohbet'], ['@2:aylardır', 'fare', 'defter']]},
    {ad: 'tasinma', gosteri: true, adim: 7, kurulum: K7, ortam: O7, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Ev taşırken, eşyayı yeni eve koymadan eskisini boşaltmazsın. Burada da öyle.',
      'Eski satır duruyor mu diye bak. Duruyorsa depoya kopyala. En son, defterden sil.',
      'İkinci çalışmada eski satır yoktur, taşıma kendiliğinden atlanır.',
    ], perde: {gorsel: [
      ...[[4, '@1+6'], ['@1', undefined]].map(([an, son]) => KAGIT(100, 110, 840, 'Taşınma günü', [['Eski satır var mı?', '@1:eski'], ['Depoya kopyala', '@1:depoya'], ['Defterden sil', '@1:defterden']], an, son, {okuma: [[1, '@1:eski'], [2, '@1:depoya'], [3, '@1:defterden'], [1, '@2']]})),
      KUTU(1040, 160, 340, 'defter', 'turuncu', '@0:eşyayı', [['@0:eşyayı+6', '80']], '@1:sil'), KUTU(1040, 160, 340, 'defter', 'turuncu', '@1:sil', [['@1:sil', 'boş']]),
      KUTU(1480, 160, 340, 'depo', 'yesil', '@0:yeni', [['@0:yeni+6', 'boş']], '@1:kopyala'), KUTU(1480, 160, 340, 'depo', 'yesil', '@1:kopyala', [['@1:kopyala', '80']]),
      B(0, 1920, 760, 'Yeni eve koymadan eskisini boşaltma', 84, 'mavi', '@0:boşaltmazsın', '@1:son-4'), B(0, 1920, 740, 'Kopyala, sonra sil', 130, 'sari', '@1:son', '@2-4'), B(0, 1920, 740, 'Satır yok: taşıma atlanır', 110, 'yesil', '@2:taşıma'),
    ]}},
    {ad: 'canli7', gosteri: true, adim: 7, kurulum: KBAL('c.getStorage()'), panel: 'scripts/balik', ortam: OBAL, duzen: 'esit', on: 0.4, art: 1, c: [
      ['Depoyu veren küçük bir fonksiyon yazıyorum. Eski satır varsa taşıyor, sonunda da depoyu geri veriyor.', null, 0.2],
      'Asıl iş, depoyu artık ondan alacak. Çalıştırıyorum.',
      ['Seksen kilo geri geldi! Defterdeki eski satır da gitti.', null, 0.3],
    ], i: [
      ['@0:depoyu', 'kod', [...BALAL.slice(0, 5), ...BALAL.slice(10), '', ...BALIK('c.getStorage()')]], ['@0:eski', 'ekle', 5, BALAL.slice(5, 10).join('\n')], ['@1', 'fare', '15:main'],
      ['@1:depoyu', 'degistir', 17, 'c.getStorage()', 'depoAl(c)'], ['@1:çalıştırıyorum', 'panelbas', 'calistir'], ['@1:çalıştırıyorum+10', 'panelkapat'], ['@2', 'fare', 'sohbet'], ['@2:geri', 'kutla', 'oyun'], ['@2:defterdeki', 'fare', 'defter'],
    ]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende, büyük iş bu. Üç eski satırı depoya taşı, sonra defterden sil. Kapının satırına dokunma.',
      'Oyun da tablo da depoyu, senin yeni fonksiyonundan alsın.',
    ], i: [['@0:üç', 'fare', '7:oyun_sayisi'], ['@0:üç', 'isaret', '7:"oyun_sayisi"'], ['@0:depoya', 'fare', '11:oyun_rekor'], ['@0:kapının', 'fare', 'gorev'], ['@1:oyun', 'fare', 'editor']]},
    // ---- 8: sürüm ve geciken iş ----
    {ad: 'surum', bolum: 'Zor hali: sürüm ve geciken iş', gosteri: true, adim: 8, kod: B8, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Oyun büyüdü. Tek rekor yerine ilk üç tutulacak, o yüzden depoya sürüm numarası koyuyoruz.',
      'Numarası olmayan depo sıfır der. İkiden küçük mü sorusu, eski depoyu da bomboş depoyu da yakalar.',
      'Eskisinde rekor varsa, listenin ilk elemanı olur. Bomboş depoya da boş liste yazılır ki okurken durmasın.',
    ], perde: {gorsel: [
      ...[['eski', 'rekor 120', 'turuncu', 4, '0', 'pembe', '@2:rekor', '["Naz"]'], ['bomboş', '', 'mavi', 10, '0', 'pembe', '@2:boş', '[ ]'], ['yeni', '["Ece"]', 'yesil', '@0:sürüm', '2', 'yesil', null, '']].flatMap(([ad, v, r, an, no, rn, son, y], i) => [
        KUTU(190 + i * 580, 110, 380, ad, r, an, v ? [[an, v]] : [], son ?? undefined), ...(son ? [KUTU(190 + i * 580, 110, 380, ad, r, son, [[son, y]])] : []), B(100 + i * 580, 560, 670, 'surum ' + no, 90, rn, i < 2 ? '@1:sıfır' : '@0:sürüm', i < 2 ? '@2-4' : undefined), ...(son ? [B(100 + i * 580, 560, 670, 'surum 2', 90, 'yesil', son + '+8')] : [])]),
      {t: 'kod', x: 260, y: 850, w: 1400, punto: 62, an: '@1:ikiden', r: 'sari', satirlar: ['if (depo.getNumber("surum") < 2)']},
    ]}},
    {ad: 'firin', gosteri: true, adim: 8, kod: FIRIN, ortam: OFIR, duzen: 'esit', on: 0.4, art: 0.6, c: [
      ['Bir tuzak daha. Bu fırın, ekmeği iki saniye sonra sayıyor. Çalıştırıyorum.', null, 0.2],
      ['Tam ekmek çıkarken hata! Geciken işin eline verilen olayın script adı yok, depoyu bulamıyor.', null, 1.8],
    ], i: [['@0:iki', 'fare', '7:scheduleScript'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@1:hata', 'fare', 'hata'], ['@1:geciken', 'fare', '9:c2.getStorage'], ['@1:geciken', 'isaret', '9:c2.getStorage()', '@1!'], ['@1:adı', 'etiket', '9:c2.getStorage()', 'script adı yok', 'pembe', '@1!']]},
    {ad: 'firin2', gosteri: true, adim: 8, kod: FIRIN, ortam: OFIR, duzen: 'esit', on: 0.2, art: 0.9, c: [
      ['Depoyu baştan, asıl olaydan alıyorum. İçerideki iş, dışarıdaki kutuyu görür.', null, 0.2],
      'Yeniden çalıştırıyorum.',
      ['Yedinci ekmek çıktı ve sayıldı!', null, 1.8],
    ], i: [['@0:depoyu', 'kod', [...FIRIN.slice(0, 8), ...FIRIN.slice(10)]], ['@0:asıl', 'degistir', 3, 'c.getSubject();', 'c.getSubject(),\n        depo = c.getStorage();'], ['@0:içerideki', 'fare', '10:depo.set'], ['@0:görür', 'fare', '4:depo'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@2', 'fare', 'sohbet'], ['@2:sayıldı', 'kutla', 'oyun']]},
    {ad: 'sira8', gorev: 8, duzen: 'esit', c: [
      'Sıra sende. Hazırlayan fonksiyon eski depoyu ikinci sürüme geçirsin. Eski iki alanı silsin, numarayı yazsın.',
      'Geciken mesaj da depoyu dışarıdaki kutudan okusun.',
    ], i: [['@0:hazırlayan', 'fare', '3:// surum'], ['@0:hazırlayan', 'isaret', '3:// surum yoksa'], ['@0:eski#2', 'fare', 'defter'], ['@1:geciken', 'fare', '20:c2.getStorage'], ['@1:geciken', 'isaret', '20:c2.getStorage()']]},
    {ad: 'sira9', bolum: 'Kendi oyununda yap', gorev: 9, duzen: 'soru', on: 0.4, c: ['Şimdi kendi dünyanda dene. Bir sayaç kaydet, iki kez çalıştır, sonra dosyasını gözünle gör.'], i: [['@0:sayaç', 'fare', 'madde-0'], ['@0:dosyasını', 'fare', 'madde-1'], ['@0:gör', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 8, kod: C8, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Depo, kayıtlı bir scriptin kendi çekmecesidir.',
      'Yazı, sayı ve doğru yanlış alır. Liste, yazıya dönüp girer.',
      'Olmayan sayı sıfır gelir, o yüzden var mı diye sor.',
      'Yeri iki soru seçer. Kime ait, kim okuyacak?',
      'Taşınırken kopyala, en son sil.',
    ], perde: {gorsel: OZET([['Depo: kayıtlı scriptin çekmecesi', '@0:depo'], ['Liste, JSON yazısı olup girer', '@1:liste'], ['Yoksa 0 gelir: has ile sor', '@2'], ['Kime ait? Kim okuyacak?', '@3'], ['Kopyala, sonra sil', '@4']], 66)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık her scriptin kendi çekmecesi var, eline sağlık! Sıradaki derste, kendiliğinden biten kayıtlar yapacağız. On dakikalık bir güç gibi.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-ad', hicsohbet: 's1-sessiz'},
      durum: [
        {hata: null, kod: '^[^{]*getStorage', ad: 's1-disarida', yer: '~getStorage', yazi: 'c yalnız main fonksiyonunun içinde var'}, {hata: null, kod: 'getStorage(?!\\s*\\()', ad: 's1-parantez', yer: '~getStorage', yazi: 'Çağırmak için parantez ister: c.getStorage()'}, {hata: true, kod: '(?:\\bp|getSubject\\(\\)|getServer\\(\\))\\.getStorage', ad: 's1-kimden', yer: '~getStorage', yazi: 'Depo olaydan istenir: c.getStorage()'},
        {hata: true, kod: '\\.set(?:Number|String)\\(', ad: 's1-koyma', yer: '~.set', yazi: 'Depoda koyma emri tektir: depo.set("oyun_sayisi", ...)'}, {hata: true, kod: '\\.add\\(', ad: 's1-add', yer: '~.add(', yazi: 'depo.set("oyun_sayisi", okunan + 1)'}, {hata: true, kod: '(?:getNumber|set|get)\\(\\s*oyun_sayisi', ad: 's1-tirnak', yer: '~(oyun_sayisi', yazi: 'Ad bir yazı, tırnak ister: "oyun_sayisi"'},
        {kod: 'getStates', ad: 's1-defter', yer: '~getStates'}, {yok: 'getStorage', ad: 's1-ayni', yer: '~oyunSayisi'}, {neden: 'Ekranda: [^\\n]*\\d\\.\\d', ad: 's1-yazi', yer: '~getString'}, {neden: 'Ekranda: [^\\n]*41 kez', ad: 's1-eski', yer: '~.send('}, {neden: 'Ekranda: [^\\n]*43 kez', ad: 's1-fazla', yer: '~.send('},
        {yok: '\\.set\\(', neden: '^İki oyundan', ad: 's1-yazilmadi', yer: '~getNumber', iyi: true}, {neden: 'başka bir adla', ad: 's1-ad', yer: '~getStorage'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-ayni', hicsohbet: 's2-ayni'},
      durum: [
        {hata: null, kod: 'has(?!\\s*\\()', ad: 's2-parantez', yer: '~has', yazi: 'Ad parantezin içinde sorulur: depo.has("rekor")'}, {hata: true, kod: 'has\\(\\s*rekor', ad: 's2-tirnak', yer: '~has(', yazi: 'Ad bir yazı, tırnak ister: depo.has("rekor")'}, {kod: 'getNumber\\("rekor"\\)\\s*===?\\s*null', ad: 's2-null', yer: '~null'}, {kod: 'has\\([^\\n]*&&|&&[^\\n]*has\\(', ad: 's2-ve', yer: '~&&'},
        {kod: 'sure\\s*>', ad: 's2-buyuk', yer: '~sure >'}, {kod: 'has\\("(?!rekor)', ad: 's2-ad', yer: '~has('}, {kod: '\\|\\|', yok: '!\\s*depo|=== false|null|=== 0', ad: 's2-unlem', yer: '~||'}, {neden: 'rekor_sahibi', yok: '"rekor_sahibi", *p\\.', ad: 's2-sahip', yer: '~"rekor", sure', iyi: true}, {neden: '48 saniye 61', kod: 'has\\(', ad: 's2-yalniz', yer: '~if (', iyi: true},
        {neden: '61 saniye 48', ad: 's2-hep', yer: '~depo.set('}, {neden: '^Depo boştu', ad: 's2-ayni', yer: '~if ('},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-oku', eksik: 's3-bicim'},
      durum: [
        {hata: null, kod: 'stringify\\(\\s*depo|set\\([^\\n]*JSON\\.parse', ad: 's3-ters', yer: '~JSON.', yazi: 'Okurken JSON.parse, koyarken JSON.stringify'}, {hata: true, kod: 'parse\\(\\s*\\)|parse\\(\\s*"', ad: 's3-nereden', yer: '~JSON.parse', yazi: 'Çevrilecek yazı depoda: depo.getString("son_uc")'}, {hata: null, neden: 'Script storage keeps', kod: 'JSON\\.parse', ad: 's3-koy', yer: '~depo.set(', iyi: true}, {hata: true, neden: '^$', ad: 's3-kirli'}, {hata: true, yok: 'JSON\\.parse', ad: 's3-oku', yer: '~liste ='}, {hata: null, neden: 'Invalid JSON', kod: 'set\\([^\\n]*(?:join|String)\\(', ad: 's3-join', yer: '~depo.set('}, {yok: 'get(?:String)?\\("son_uc|getString', ad: 's3-okumadi', yer: '~liste ='},
       
        {hata: null, neden: 'Invalid JSON', kod: '\\|\\|\\s*\\[', ad: 's3-tirnakli', yer: '~|| ['}, {hata: null, neden: 'Invalid JSON', ad: 's3-bos', yer: '~JSON.parse', iyi: true}, {yok: '(?:son_uc|\\bdepo)\\W[^\\n]*stringify', ad: 's3-kaydetmedi', yer: '~.send(', iyi: true}, {kod: '\\.push\\(', ad: 's3-son', yer: '~.push('}, {neden: 'Ekranda: [^\\n]*Can, Naz', ad: 's3-dort', yer: '~liste', iyi: true}, {neden: 'En yeni|yazmalıydı', ad: 's3-bicim', yer: '~.send('},
      ],
    },
    4: {dogru: ['s4-dogru'], tasi: {0: 's4-altin', 1: 's4-kapi', 2: 's4-kilic', 3: 's4-parkur', 4: 's4-egitim', 5: 's4-bilet', 6: 's4-cekilis'}},
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false, tani: {bos: 's5-adsiz', hata: 's5-adsiz', taninmadi: 's5-adsiz', mainyok: 's5-adsiz'},
      kilavuz: [
        {ad: 'k5-bas', bitti: [{yapti: '^blok:sag'}, {panel: 'tetik/sag'}, {kod: '"satirici":false'}]}, {ad: 'k5-ac', bitti: [{panel: 'tetik/sag'}, {panel: 'blok+'}, {panel: 'alan/satirici'}, {kod: '"satirici":false'}]}, {ad: 'k5-liste', bitti: [{panel: 'blok+'}, {panel: 'alan/satirici'}, {kod: '"satirici":false'}]},
        {ad: 'k5-ici', bitti: {kod: '"satirici":false'}}, {ad: 'k5-sec', bitti: {kod: '"ad":"sayac"'}}, {ad: 'k5-kapat', bitti: {acik: false}}, {ad: 'k5-dene', bitti: SON},
      ],
      durum: [
        {kod: '"sol":\\[\\{[^\\n]*"sag":\\[\\]|"sag":\\[\\][^\\n]*"sol":\\[\\{', ad: 's5-sol'}, {kod: '"sag":\\[\\]', ad: 's5-bos'}, {kod: '"satirici":true[^}]*getStates|getStates[^}]*"satirici":true', ad: 's5-defter'}, {kod: '"ad":"sayac"[^}]*"satirici":true', ad: 's5-ikisi'}, {kod: '"satirici":false', yok: '"tur":"script"[^}]*"ad":"\\w', ad: 's5-secilmedi', iyi: true}, {neden: 'Only a saved', ad: 's5-adsiz'}, {neden: '^Hayatta kalma', ad: 's5-dene', iyi: true},
      ],
    },
    6: {soru: ['s6-dogru', 's6-ad', 's6-hata', 's6-null'], ipucu: ['s6-ipucu']},
    7: {
      dogru: ['s7-dogru'], goster: 's7-goster', baska: false, kod: C7.join('\n') + '\nsetNumber; setString;', tani: {hata: 's7-hata', taninmadi: 's7-emir', mainyok: 's7-mainyok'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK]}, {ad: 'k7-fonk', bitti: {kod: 'getStorage\\(\\)'}}, {ad: 'k7-varmi', bitti: {kod: 'has\\('}}, {ad: 'k7-kopya', bitti: {kod: HEPSI('set', 'rekor', 'rekor_sahibi', 'oyun_sayisi')}}, {ad: 'k7-sil', bitti: {kod: HEPSI('reset', 'oyun_rekor', 'oyun_rekor_sahibi', 'oyun_sayisi')}}, {ad: 'k7-don', bitti: {kod: 'return \\w'}},
        {ad: 'k7-main', bitti: {yok: '> *d\\.|d\\.add\\(|d\\.setNumber'}}, {ad: 'k7-tablo', bitti: {yok: `Rekor ${Q} \\+ *d\\.`}}, {ad: 'k-kaydet', bitti: SON},
      ],
      durum: [
        {neden: 'rekor yok', yok: 'getStorage', ad: 's7-basla', iyi: true}, {neden: 'rekor yok', ad: 's7-kullan', iyi: true}, {neden: 'depoda: (?:0|90|undefined),', kod: `reset\\((?:(?!function ).)*depo\\.set\\(${Q}rekor${Q}, d`, ad: 's7-erken'},
        {neden: 'depoda: 90,', ad: 's7-sifir'}, {neden: 'depoda: 120, (?!Naz)', ad: 's7-sahip'}, {neden: '14 oyun vardı', ad: 's7-sayi'}, {neden: 'kapi_acik satırı', ad: 's7-kapi'}, {neden: 'hâlâ duruyor', ad: 's7-duruyor', iyi: true}, {neden: 'Üç oyundan', ad: 's7-her'}, {neden: 'ilk iş tablo', ad: 's7-tablo', iyi: true},
      ],
    },
    8: {
      dogru: ['s8-dogru'], ipucu: ['s8-ipucu', 's8-ipucu2'], goster: 's8-goster', tani: {degismedi: 's8-bosyazi', eksik: 's8-alan', hicsohbet: 's8-c2'},
      durum: [
        {hata: true, neden: '^$', ad: 's8-kirli'}, {hata: true, neden: 'storage keeps', ad: 's8-cevir', yer: '~"rekorlar", liste', yazi: 'Liste yazıya döner: JSON.stringify(liste)'}, {hata: true, kod: 'depo\\.reset', ad: 's8-reset', yer: '~depo.reset', yazi: 'Depoda silme emri: depo.remove("rekor")'}, {hata: true, neden: 'push is not', kod: 'stringify\\(\\s*\\{', ad: 's8-koseli', yer: '~stringify({', yazi: 'Tek kişi bile olsa köşeli parantez: [ { ... } ]'}, {hata: true, neden: 'Invalid JSON', yok: 'set\\("rekorlar"[\\s\\S]*set\\("rekorlar"', ad: 's8-bosyazi', yer: '~return depo'},
        {hata: null, neden: 'Invalid JSON', ad: 's8-bos', yer: '~has("rekor")', iyi: true}, {hata: null, neden: 'Zamanlanmış işte', kod: 'c2\\.getStorage', ad: 's8-c2', yer: '~c2.getStorage', iyi: true}, {neden: 'Naz 120 ile birinci', ad: 's8-alan', yer: '~rekor_sahibi'}, {neden: 'silinmeli', yok: '"surum", *2', ad: 's8-surum', yer: '~"rekorlar"', iyi: true}, {neden: 'silinmeli', ad: 's8-sil', yer: '~"surum", 2', iyi: true},
        {neden: 'Boş depoda yalnız', ad: 's8-hayalet', yer: '~rekor_sahibi'}, {neden: 'Ece 200', ad: 's8-tekrar', yer: '~hazirla(depo)'},
      ],
    },
    9: {dogru: ['s9-dogru']},
  },
  tepki: {
    'k-panel': {c: ['Panel kapalı. Oyunun altındaki düğmeyle aç, kaldığın yerden sürdürelim.'], i: IS('@0:düğmeyle', 'panelAc')},
    'k-kaydet': {c: ['Her şey yerinde görünüyor. Kaydet düğmesine bas, bir bakalım.'], i: IS('@0:kaydet', 'kaydet')},
    'dokun-dogru': {c: ['Evet! Kayıt yokken sıfır geliyor. Beş, sıfırdan küçük mü? Değil. Bedava elma çıkana kadar bu kapı kapalı.'], i: [['@0:sıfır', 'fare', '6:depo.getNumber'], ['@0:beş', 'fare', '6:fiyat']]},
    'dokun-yakin': {c: ['Yazan satır sağlam, ama sıra ona hiç gelmiyor. Kapıyı tutan satır hangisi?'], i: [['@0:kapıyı', 'odak', [6]]]},
    'dokun-uzak': {c: ['Orası değil. Depoya soru soran satırı ara. Depo boşken ona ne cevap geliyor?'], i: [['@0:soru', 'odak', [6]]]},
    // ---- 1. Sayaç ----
    's1-dogru': {c: ['Sayı artık depodan geliyor! Sunucu yarın kapansa da, scriptin çekmecesinde bekler.'], i: [KUT, DEFT('@0:çekmecesinde')]},
    's1-ayni': {c: ['Sayı hâlâ kutudan geliyor, depodaki kırk bire bakan yok. Olaydan bu scriptin deposunu iste, sayıyı oradan oku.'], i: [SOH('@0'), ...YER('@0:kutudan'), DEFT('@0:depodaki')]},
    's1-disarida': {c: ['Depoyu en dışta istemişsin, orada olay yok. O satırı main içine, oyuncu kutusunun yanına al.'], i: YER('@0')},
    's1-parantez': {c: ['Depoyu isteyen emrin sonunda parantezler eksik. Onları koymadan çekmece açılmaz.'], i: YER('@0')},
    's1-kimden': {c: ['Depo oyuncunun ya da sunucunun değil, scriptin. Onu doğrudan olaydan iste.'], i: YER('@0')},
    's1-koyma': {c: ['Bu, defterin emri. Depoda koyma emri tek, sayı da yazı da onunla girer.'], i: YER('@0')},
    's1-add': {c: ['Depoda ekleyen emir yok. Eski sayıyı oku, bir ekle, geri koy.'], i: YER('@0')},
    's1-tirnak': {c: ['Çekmecedeki ad bir yazıdır, tırnak ister. Yoksa Mappet onu bir kutu sanıyor.'], i: YER('@0')},
    's1-defter': {c: ['Bu ortak defter, depo değil. Kırk bir ise scriptin kendi deposunda bekliyor. Kutuyu oradan doldur.'], i: [...YER('@0'), DEFT('@0:kırk')]},
    's1-yazi': {c: ['Sayıyı yazı diye okumuşsun. Bir, yanına yapıştı. Sayı diye okuyan emri kullan.'], i: [SOH('@0'), ...YER('@0:sayı#2')]},
    's1-eski': {c: ['Oyuncu eski sayıyı gördü. Artırıp koyduktan sonra, sayının yeni halini yaz.'], i: [SOH('@0'), ...YER('@0:yeni')]},
    's1-fazla': {c: ['Bir fazla yazdı. Artırma iki yerde yapılıyor, bir tanesi yeter.'], i: [SOH('@0'), ...YER('@0:iki')]},
    's1-yazilmadi': {c: ['Oyuncu doğru sayıyı gördü! Ama depo yerinde sayıyor, ikinci oyun da aynısını der. Artan sayıyı geri koy.'], i: [DEFT('@0:depo'), ...YER('@0:artan')]},
    's1-ad': {c: ['Çekmecede bu adla bir şey yok. Defterin altındaki depoya bak, adı harfi harfine aynı yaz.'], i: [DEFT('@0:defterin'), ...YER('@0:adı')]},
    's1-sessiz': {c: ['Sayı tutuluyor, ama oyuncu bir şey görmedi. Görevdeki cümleyi ona gönder.'], i: [GOR('@0:görevdeki')]},
    's1-ipucu': {c: ['İlk iş, main içinde olaydan depoyu istemek. Bir kutuya koy, adı depo olsun.'], i: [['@0:main', 'fare', '5:var p']]},
    's1-ipucu2': {c: ['Koyan emir iki şey ister, ad ve yeni sayı. Yeni sayı, depodan okuduğunun bir fazlası.'], i: [DEFT('@0:depodan')]},
    's1-goster': {gosteri: true, kod: B1, ortam: {scriptAd: 'oyun', defterGoster: true, depolar: {oyun: {oyun_sayisi: 41}}}, duzen: 'esit', c: [
      ['Dıştaki kutuyu siliyor, içeride depoyu istiyorum.', null, 0.2], ['Oku, bir ekle, geri koy. Yazarken de depodan okuyorum.', null, 0.2], ['Çalıştırıyorum. Kırk iki!', null, 0.3],
    ], i: [['@0:siliyor', 'kod', B1.slice(2)], ['@0:depoyu', 'degistir', 3, 'c.getSubject();', 'c.getSubject(),\n        depo = c.getStorage();'], ['@1:oku', 'degistir', 6, 'oyunSayisi++;', KOY1], ['@1:yazarken', 'degistir', 7, 'oyunSayisi', SAY], ['@2', 'tikla', 'calistir'], ['@2:kırk', 'fare', 'defter']]},
    // ---- 2. Rekor ----
    's2-dogru': {c: ['Artık ilk yarışan da rekortmen! Bir sonraki onu geçmek zorunda.'], i: [KUT, DEFT('@0:rekortmen')]},
    's2-ayni': {c: ['Depo boşken rekor sıfır sayılıyor. Kırk sekiz, sıfırdan küçük değil. Hiç rekor yoksa diye ikinci bir sebep ekle.'], i: [DEFT('@0'), ...YER('@0:hiç')]},
    's2-parantez': {c: ['Var mı diye soran emir, adı parantezin içinde ister.'], i: YER('@0')},
    's2-tirnak': {c: ['Sorduğun ad bir yazı, onu tırnak içine al.'], i: YER('@0')},
    's2-null': {c: ['Sayı diye sorarsan null hiç gelmez, sıfır gelir. Var mı diye soran emri kullan.'], i: YER('@0:sayı')},
    's2-ve': {c: ['Ve, iki sebebi birden ister. Rekor yokken ikisi hiç birlikte tutmaz. Aralarına ya da koy.'], i: YER('@0')},
    's2-buyuk': {c: ['İşaret ters döndü, artık uzun süren kazanıyor. Bu yarışta küçük olan iyidir. İşareti geri çevir.'], i: YER('@0')},
    's2-ad': {c: ['Başka bir adı soruyorsun, o depoda hiç yok. O zaman herkes rekortmen olur. Rekoru sor.'], i: YER('@0')},
    's2-unlem': {c: ['Var mı diye sormuşsun. Bize yok mu lazım, başına ünlem koy.'], i: YER('@0')},
    's2-sahip': {c: ['Süre yazıldı, ama kimin olduğu yazılmadı. Altına rekorun sahibini de koy.'], i: [DEFT('@0:süre'), ...YER('@0:altına')]},
    's2-yalniz': {c: ['İlk rekor yazıldı! Ama artık kimse onu kıramıyor. Kısa süre sorusunu da geri getir, araya ya da koy.'], i: YER('@0:kısa')},
    's2-hep': {c: ['Uzun süre de rekoru sildi. Yalnız kayıt yoksa ya da süre daha kısaysa yazılsın.'], i: YER('@0:yalnız')},
    's2-ipucu': {c: ['İki sebepten biri yeter. Rekor hiç yok, ya da yeni süre daha kısa.'], i: [['@0:iki', 'fare', '7:(sure']]},
    's2-ipucu2': {c: ['Koşulun başına, başında ünlemle var mı sorusunu yaz. Araya iki dik çizgi koy.'], i: [['@0:başına', 'fare', '7:(sure']]},
    's2-goster': {gosteri: true, kod: B2, ortam: {ad: 'Oyuncu', scriptAd: 'oyun', defterGoster: true, depolar: {}, defter: {sure: 48}}, duzen: 'esit', c: [
      ['Koşulun başına yeni sebebi yazıyorum. Rekor yoksa, ya da.', null, 0.2], ['Çalıştırıyorum. İlk rekor kırk sekiz saniye!', null, 0.3],
    ], i: [['@0:yeni', 'arasina', 7, 'sure <', '!depo.has("rekor") || '], ['@1', 'tikla', 'calistir'], ['@1:ilk', 'fare', 'sohbet'], ['@1:saniye', 'fare', 'defter']]},
    // ---- 3. Liste ----
    's3-dogru': {c: ['Liste yazı olup sığdı, okurken yine liste oldu. En yeni de başta!'], i: [KUT, DEFT('@0:yazı')]},
    's3-oku': {c: ['Depodan gelen bir yazı, liste değil. Ona kimseyi ekleyemezsin. Okuduğun yerde listeye çevir.'], i: [DEFT('@0'), ...YER('@0:okuduğun')]},
    's3-koy': {c: ['Okuma tamam! Şimdi koyarken takıldı. Listeyi depoya vermeden yazıya çevir.'], i: YER('@0:listeyi')},
    's3-kirli': {c: ['Kodun doğru! Takılan, önceki denemenin depoda bıraktığı bozuk kayıt. Oyunun altından dünyayı sıfırla, bir daha çalıştır.'], i: [DEFT('@0:takılan'), ['@0:oyunun', 'fare', 'oyun']]},
    's3-join': {c: ['Virgülle yapıştırılmış yazı listeye geri dönmez. Koyarken, yazıya çeviren emri kullan.'], i: YER('@0')},
    's3-okumadi': {c: ['Liste her oyunda bomboş başlıyor, öncekiler unutuluyor. Onu depodaki kayıttan aç.'], i: [DEFT('@0:öncekiler'), ...YER('@0:onu')]},
    's3-ters': {c: ['İki çevirici yer değiştirmiş. Okurken listeye çeviren, koyarken yazıya çeviren emir gerekir.'], i: YER('@0')},
    's3-nereden': {c: ['Çevirici ne çevireceğini bilmiyor. Ona depodan okuduğun yazıyı ver.'], i: YER('@0')},
    's3-tirnakli': {c: ['Çevirici yazı ister, sen ona liste verdin. Boş listeyi tırnak içine al.'], i: YER('@0')},
    's3-bos': {c: ['Dolu depoda çalışıyor. Bomboş depoda çevrilecek yazı yok, orada duruyor. Var mı diye sor, yoksa boş liste ver.'], i: YER('@0:var')},
    's3-kaydetmedi': {c: ['Ekranda doğru, ama liste depoya konmadı. Bir sonraki oyun bunu bilmez. Yazıya çevirip koy.'], i: [DEFT('@0:depoya')]},
    's3-son': {c: ['Yeni gelen sona eklendi, kesince ilk o gitti. Başa ekleyen emri geri koy.'], i: [SOH('@0'), ...YER('@0:başa')]},
    's3-dort': {c: ['Liste uzadıkça uzuyor. Başa ekledikten sonra ilk üçünü bırak, gerisini kes.'], i: [SOH('@0'), ...YER('@0:ilk')]},
    's3-bicim': {c: ['Liste doğru yerde, ama yazı tutmuyor. Görevdeki örnekle karşılaştır. Üç kişi, aralarında virgül ve boşluk.'], i: [SOH('@0'), GOR('@0:görevdeki')]},
    's3-ipucu': {c: ['Listeyi açan satır soru sorsun. Kayıt varsa yazıyı listeye çevir, yoksa boş liste.'], i: [['@0:açan', 'fare', '5:liste']]},
    's3-ipucu2': {c: ['Koyan satırda da listenin kendisi değil, yazıya çevrilmiş hali dursun.'], i: [['@0:koyan', 'fare', 'editor']]},
    's3-goster': {gosteri: true, kod: B3, ortam: {ad: 'Oyuncu', scriptAd: 'oyun', defterGoster: true, depolar: {oyun: {son_uc: '["Ece","Can","Naz"]'}}}, duzen: 'esit', c: [
      ['Okurken var mı diye soruyor, varsa listeye çeviriyorum. Yoksa boş liste.', null, 0.2], ['Koyarken yazıya çeviriyorum.', null, 0.2], ['Çalıştırıyorum. En yeni başta, üç kişi!', null, 0.3],
    ], i: [['@0:okurken', 'degistir', 5, 'depo.get("son_uc") || []', DOGRU3], ['@1:yazıya', 'degistir', 10, 'liste)', 'JSON.stringify(liste))'], ['@2', 'tikla', 'calistir'], ['@2:en', 'fare', 'sohbet'], ['@2:üç', 'fare', 'defter']]},
    // ---- 4. Dört yer ----
    's4-dogru': {c: ['Yedisi de yerinde! Bundan sonra her kayıtta aynı iki soruyu sor.']},
    's4-altin': {c: ['Bu altın kimin? Marketin de görevin de onu okuyacağını unutma.']},
    's4-kapi': {c: ['Kapı herkes için aynı kapı. Bir bölge koşulu da ona bakıyor. Hepsinin görebildiği yer neresi?']},
    's4-kilic': {c: ['Kılıcı bir arkadaşına verdin diyelim. Sayı kiminle gitmeli?']},
    's4-parkur': {c: ['Bunu tek bir script yazıyor, yine o okuyor. Ortak panoyu niye kalabalıklaştırsın?']},
    's4-egitim': {c: ['Bu bilgi tek bir oyuncuya ait, ama diyalog da soruyor. Diyalog hangi yeri görebilir?']},
    's4-bilet': {c: ['Numara biletin üstünde yazmalı. Bileti sandığa koysan da numara onda kalsın.']},
    's4-cekilis': {c: ['Üç yüz ad uzun bir liste, onu yalnız çekiliş scripti kullanıyor. Kendi çekmecesi dururken nereye koyarsın?']},
    // ---- 5. Çekmecenin sahibi ----
    's5-dogru': {c: ['Kodun bir adı oldu, çekmecesi de! Düğmeye bas, sayı artık onun deposunda birikiyor.'], i: [KUT, ['@0:düğmeye', 'fare', 'panel:blokSag'], DEFT('@0:birikiyor')]},
    's5-adsiz': {c: ['İşte o hata. Satır içi kodun adı yok, deposu da yok. Yaratıcı moda geç ve bloğu aç.'], i: [SOH('@0'), ...IS('@0:yaratıcı', 'kip'), ['@0:bloğu', 'fare', 'panel:blokSag']]},
    's5-ikisi': {c: ['Script seçili, ama satır içi hâlâ açık. Adsız kod çalışmaya ve hata vermeye devam ediyor. Kutunun işaretini kaldır.'], i: [['@0:kutunun', 'fare', 'panel:alan/satirici'], ['@0:kutunun', 'isaret', 'panel:alan/satirici']]},
    's5-secilmedi': {c: ['Satır içi kapandı, blok şimdi bir script arıyor. Script kutusundan sayacı seç.'], i: [['@0:kutusundan', 'fare', 'panel:alan/ad'], ['@0:kutusundan', 'isaret', 'panel:alan/ad']]},
    's5-defter': {c: ['Çalışıyor, ama sayıyı ortak deftere yazıyor. Kodu değiştirme, onun yerine kayıtlı scripti bağla.'], i: IS('@0:kayıtlı', 'blokSag')},
    's5-bos': {c: ['Sağ tık listesi boş kaldı. Oraya bir script ekle ve sayacı seç.'], i: IS('@0:oraya', 'blokSag')},
    's5-sol': {c: ['Bu, sol tık listesi. Düğmeye sağ tıklıyoruz, öteki listeyi düzelt.'], i: IS('@0:öteki', 'blokSag')},
    's5-dene': {c: ['Bağlantı tamam! Hayatta kalma moduna geç ve düğmeye bir kez bas.'], i: [...IS('@0:hayatta', 'kip'), ['@0:düğmeye', 'fare', 'panel:blokSag']]},
    'k5-bas': {c: ['Oyunun altındaki sağ tık düğmesine bas. Bakalım blok ne diyecek?'], i: IS('@0:sağ', 'blokSag')},
    'k5-ac': {c: ['Bloğun içini görmek için modu yaratıcı yap, sonra bloğa yeniden sağ tıkla.'], i: [...IS('@0:modu', 'kip'), ['@0:bloğa', 'fare', 'panel:blokSag']]},
    'k5-liste': {c: ['Ayar ekranı açıldı. Sağ tık listesini aç.'], i: IS('@0:sağ', 'tetik/sag')},
    'k5-ici': {c: ['Satır içi kutusu işaretli, o yüzden adsız kod çalışıyor. İşareti kaldır.'], i: IS('@0:işareti', 'alan/satirici')},
    'k5-sec': {c: ['Şimdi script kutusundan sayacı seç.'], i: IS('@0:kutusundan', 'alan/ad')},
    'k5-kapat': {c: ['Bağlandı. Tamam de ve ekranı kapat, kendisi kaydolur.'], i: [['@0:tamam', 'fare', 'panel:bitti'], ['@0:kapat', 'fare', 'panel:kapat']]},
    'k5-dene': {c: ['Modu hayatta kalma yap ve düğmeye bir kez bas.'], i: [...IS('@0:modu', 'kip'), ['@0:düğmeye', 'fare', 'panel:blokSag']]},
    's5-goster': {gosteri: true, kurulum: K5, ortam: O5, c: [
      ['Basıyorum, hata. Kodun adı yok.', null, 0.2], ['Yaratıcı modda bloğu açıyorum. Satır içi kapalı, script sayaç.', null, 0.3], ['Kapatıp hayatta kalma modunda basıyorum. Bir kez basıldı!', null, 0.3],
    ], i: [['@0', 'panelbas', 'blokSag'], ['@0:hata', 'fare', 'sohbet'], KIP('@1', '1'), ...BLOKAC('@1:bloğu'), ['@1:kapalı', 'panelbas', 'alan/satirici'], ['@1:sayaç', 'panelsec', 'alan/ad', 'sayac'], ['@2', 'panelbas', 'bitti'], ['@2:kapatıp', 'panelkapat'], KIP('@2:hayatta', '0'), ['@2:basıyorum', 'panelbas', 'blokSag'], ['@2:basıldı', 'fare', 'defter']]},
    // ---- 6. Komşu ----
    's6-dogru': {c: ['Doğru! Tabela kendi boş çekmecesine bakar. İki script okuyacaksa, bilgi sunucu defterinde durmalı.']},
    's6-ad': {c: ['Ad aynı, ama çekmece başka. Komşunun masasında da kalem var, o senin kalemin değil.']},
    's6-hata': {c: ['Hata çıksa işin kolaydı. Tabela da kayıtlı bir script, onun da deposu var. İçinde ne var peki?']},
    's6-null': {c: ['Yaklaştın, gerçekten öyle bir kayıt yok. Ama sayı diye sordun, sayı olarak ne gelir?']},
    's6-ipucu': {c: ['Deponun üstünde scriptin adı yazar. Tabela, kendi adını taşıyan depoyu açıyor.']},
    // ---- 7. Rekoru taşı ----
    's7-dogru': {c: ['Naz’ın yüz yirmi puanı yeni evinde! Defter üç satır hafifledi, kapıya da kimse dokunmadı.'], i: [KUT, GOR('@0:kapıya')]},
    's7-basla': {c: ['İki fonksiyon da hâlâ sunucu defterine yazıyor. En üste, depoyu veren bir fonksiyon yazarak başla.'], i: ED('@0:üste')},
    's7-kullan': {c: ['Depo açıldı, ama oyun hâlâ deftere yazıyor. Asıl fonksiyon depoyu senin fonksiyonundan alsın.'], i: ED('@0:asıl')},
    's7-sifir': {c: ['Kod çalıştı, ama yeni çekmece boştu. Naz’ın yüz yirmi puanı kayboldu! Eski satırları, her işten evvel depoya kopyala.'], i: [GOR('@0:eski')]},
    's7-erken': {c: ['Eski satırları kopyalamadan silmişsin, geriye sıfır kaldı. Kopyalayan satırlar üstte, silenler altta dursun.'], i: ED('@0:kopyalayan')},
    's7-emir': {c: ['Mappet işaretlediğim adı tanımadı. Depoda ekleyen emir yoktur, sayıyı oku, bir ekle, geri koy. Öyle değilse harflerine bak.'], i: YER('@0:işaretlediğim')},
    's7-sahip': {c: ['Puan taşındı, sahibi taşınmadı. Onun adı bir yazı, defterden yazı diye oku ve depoya koy.'], i: ED('@0:defterden')},
    's7-sayi': {c: ['Rekor sağ salim. Oynanma sayısı ise tutmuyor, on dörtten devam etmeliydi. Onu da taşı, sonra bir artır.'], i: ED('@0:onu')},
    's7-kapi': {c: ['Kapının satırı da gitti, zindan kapalı kaldı! Bütün defteri değil, yalnız bu oyunun üç satırını sil.'], i: [GOR('@0:kapının')]},
    's7-duruyor': {c: ['Kopyalar yerinde, ama eski satırlar defterde duruyor. Kopyaladıktan sonra üçünü de sil.'], i: [GOR('@0:eski')]},
    's7-her': {c: ['İkinci oyunda sayı sıfırlandı. Taşıma her seferinde boş defteri kopyalıyor. Eski satır duruyor mu diye sor.'], i: ED('@0:eski')},
    's7-tablo': {c: ['Oyun tamam! Peki sunucu açılınca ilk iş tabloya bakılırsa? O da depoyu senin fonksiyonundan alsın.'], i: ED('@0:senin')},
    's7-hata': {c: ['Bir satırda takıldı. Depoda koyma emri tektir, sayı da yazı da onunla girer. Fonksiyonun da sonunda depoyu geri vermeli.'], i: YER('@0:satırda')},
    's7-mainyok': {c: ['Oyunu başlatan fonksiyonun adı kaybolmuş. Adı main olarak kalmalı.'], i: ED('@0:adı')},
    'k7-fonk': {c: ['En üste depoAl adında bir fonksiyon yaz. İçinde iki kutu olsun, depo ve sunucu defteri.'].map((x) => [x, x.replace('depoAl', 'depo al')]), i: ED('@0:üste')},
    'k7-varmi': {c: ['İki kutu hazır. Şimdi eski rekor defterde duruyor mu diye soran bir koşul yaz.'], i: ED('@0:koşul')},
    'k7-kopya': {c: ['Koşulun içinde üç bilgiyi depoya koy. Rekor, sahibi ve oynanma sayısı.'], i: [GOR('@0:üç')]},
    'k7-sil': {c: ['Kopyalar tamam. Hemen altına, defterdeki üç eski satırı silen satırları yaz.'], i: [GOR('@0:defterdeki')]},
    'k7-don': {c: ['Fonksiyonun son satırı depoyu geri versin ki isteyen kullanabilsin.'], i: ED('@0:son')},
    'k7-main': {c: ['Oyun fonksiyonunda defter yerine depoyu kullan. Eski adların başındaki oyun kısmı yalnız rekorlarda kalkıyor.'], i: ED('@0:oyun')},
    'k7-tablo': {c: ['Tablo hâlâ defterden okuyor. O da depoyu yeni fonksiyondan alsın.'], i: ED('@0:tablo')},
    's7-goster': {gosteri: true, kurulum: K7, panel: 'scripts/oyun', ortam: O7, c: [
      ['En üste depoyu veren fonksiyonu yazıyorum. Eski satır varsa kopyala, sonra sil.', null, 0.2], ['Oyun artık depoyu ondan alıyor. Sayıyı oku, bir ekle, geri koy.', null, 0.2], ['Tablo da aynı yerden okuyor.', null, 0.2], ['Çalıştırıp kapatıyorum, tabloyu açıyorum.', null, 0.2], ['Rekor yüz yirmi, sahibi Naz. Hepsi artık depoda!', null, 0.3],
    ], i: [
      ['@0:üste', 'kod', [...DEPOAL([]), '', ...OYUN0]], ['@0:kopyala', 'ekle', 7, IC(IC(KOP)).join('\n')], ['@0:sil', 'ekle', 10, IC(IC(SIL)).join('\n')], ['@1:oyun', 'kod', [...DEPOAL(), '', ...ANA(), '', ...OYUN0.slice(17)]], ['@1:oku', 'fare', '25:depo.set'],
      ['@2:tablo', 'kod', C7], ['@2:tablo', 'fare', '37:depoAl'], ['@3', 'panelbas', 'calistir'], ['@3:kapatıyorum', 'panelkapat'], ['@3:tabloyu', 'sohbetyaz', '/mp script exec @p oyun tablo'], ['@4', 'fare', 'sohbet'], ['@4:hepsi', 'kutla', 'oyun'],
    ]},
    // ---- 8. Sürüm ve geciken iş ----
    's8-dogru': {c: ['Eski çekmece yeni düzene geçti! İki saniye sonraki iş de deposunu biliyor.'], i: [KUT, DEFT('@0:yeni')]},
    's8-bosyazi': {c: ['Okunan yer boş çıktı, liste daha depoya yazılmamış. Hazırlayan fonksiyonda listeyi kur ve yazıya çevirip koy.'], i: YER('@0:hazırlayan')},
    's8-bos': {c: ['Eski depo geçti! Bomboş depoda ise liste hiç yazılmıyor. Listeyi koyan satırı, rekor sorusunun dışına al.'], i: YER('@0:listeyi')},
    's8-cevir': {c: ['Depo listeyi olduğu gibi almaz. Koyarken yazıya çevir.'], i: YER('@0')},
    's8-kirli': {c: ['Kodun doğru! Takılan, önceki denemenin depoda bıraktığı bozuk liste. Oyunun altından dünyayı sıfırla, bir daha çalıştır.'], i: [DEFT('@0:takılan'), ['@0:oyunun', 'fare', 'oyun']]},
    's8-reset': {c: ['Bu, defterin silme emri. Depoda silen emrin adı remove.'].map((x) => [x, x.replace('remove', 'rimuuv')]), i: YER('@0')},
    's8-koseli': {c: ['Tek bir kişi koydun, listeye benzemiyor. Çevresine köşeli parantez al.'], i: YER('@0')},
    's8-c2': {c: ['Depo hazır! İki saniye sonra takıldı, çünkü sonradan gelen olayın script adı yok. Dışarıdaki depo kutusunu kullan.'], i: YER('@0:sonradan')},
    's8-alan': {c: ['Liste var, ama Naz’ın kaydı tutmuyor. İçinde onun adı ve puanı olsun, alan adları da ad ve puan.'], i: [DEFT('@0:naz'), ...YER('@0:içinde')]},
    's8-surum': {c: ['Taşındı, ama numarası yazılmadı. Sona, sürümü iki yapan satırı ekle.'], i: [DEFT('@0:numarası'), ...YER('@0:sona')]},
    's8-sil': {c: ['Yeni liste hazır, eski iki alan hâlâ depoda. Kopyaladıktan sonra ikisini de sil.'], i: [DEFT('@0:eski'), ...YER('@0:sil')]},
    's8-hayalet': {c: ['Bomboş depoda listeye adsız, sıfır puanlı biri girdi. Onu yalnız eski rekor varsa ekle.'], i: YER('@0:yalnız')},
    's8-tekrar': {c: ['İkinci sürümdeki depo bir daha taşındı, Ece’nin rekoru silindi. En dışa, sürüm ikiden küçük mü sorusunu koy.'], i: YER('@0:dışa')},
    's8-ipucu': {c: ['Üç durum var. Eski depo, bomboş depo, zaten yeni depo. İlk ikisinde de liste yazılmalı.'], i: [['@0:üç', 'fare', '1:hazirla']]},
    's8-ipucu2': {c: ['Sürüm ikiden küçükse listeyi kur ve koy, eski iki alanı sil, sürümü iki yap.'], i: [['@0:sürüm', 'fare', '1:hazirla']]},
    's8-goster': {gosteri: true, kod: B8, ortam: {scriptAd: 'oyun', defterGoster: true, depolar: {oyun: {rekor: 120, rekor_sahibi: 'Naz'}}, defter: {puan: 90}}, duzen: 'esit', c: [
      ['Sürüm ikiden küçükse işe başlıyorum. Eski rekor varsa listeye giriyor.', null, 0.2], ['Listeyi koy, eskileri sil, numarayı yaz.', null, 0.2], ['Geciken iş de dışarıdaki depoyu kullanıyor.', null, 0.2], ['Çalıştırıyorum. İki saniye sonra birinci Naz!', null, 0.3],
    ], i: [
      ['@0:sürüm', 'kod', [...HAZ(...SUR(...ESKI8.slice(0, 4))), ...B8.slice(6)]], ['@0:rekor', 'fare', '9:rekor_sahibi'], ['@1:koy', 'ekle', 10, '\n        ' + YAZ8], ['@1:eskileri', 'ekle', 12, IC(IC(SIL8)).join('\n')], ['@1:numarayı', 'ekle', 14, '        ' + NO8],
      ['@2:dışarıdaki', 'degistir', 33, 'c2.getStorage()', 'depo'], ['@3', 'tikla', 'calistir'], ['@3:birinci', 'fare', 'sohbet'],
    ]},
    's9-dogru': {c: ['Sayın dosyada, dünya kapanıp açılınca da orada. Bu depo artık senin!']},
  },
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-disarida', ['var depo = c.getStorage();', '', ...F('main(c)', P + ';', '', KOY1, GON1(SAY))]], ['s1-parantez', DEG(C1, 'getStorage()', 'getStorage')], ['s1-kimden', DEG(C1, 'c.getStorage', 'p.getStorage')], ['s1-koyma', DEG(C1, 'depo.set(', 'depo.setNumber(')], ['s1-add', K1('depo.add("oyun_sayisi", 1);', GON1(SAY))], ['s1-tirnak', C1.map((x) => x.replaceAll('"oyun_sayisi"', 'oyun_sayisi'))],
      ['s1-defter', DEG(C1, 'c.getStorage()', 'p.getStates()').map((x) => x.replace('depo.set(', 'depo.setNumber('))], ['s1-yazi', C1.map((x) => x.replaceAll('getNumber', 'getString'))], ['s1-eski', K1(GON1(SAY), KOY1)], ['s1-fazla', K1(KOY1, GON1(`(${SAY} + 1)`))], ['s1-yazilmadi', K1(`var n = ${SAY} + 1;`, '', GON1('n'))], ['s1-ad', C1.map((x) => x.replaceAll('"oyun_sayisi"', '"oyunSayisi"'))], ['s1-sessiz', K1(KOY1)],
      ['s1-ipucu', IPU], ['s1-ipucu2', IPU], ['s1-dogru', K1(`var n = ${SAY} + 1;`, '', 'depo.set("oyun_sayisi", n);', GON1('n'))],
    ],
    2: [
      ['s2-ayni', B2], ['s2-parantez', K2('!depo.has || ' + KISA)], ['s2-tirnak', K2('!depo.has(rekor) || ' + KISA)], ['s2-null', K2('depo.getNumber("rekor") === null || ' + KISA)], ['s2-ve', K2('depo.has("rekor") && ' + KISA)], ['s2-buyuk', K2('sure > depo.getNumber("rekor")')], ['s2-ad', K2('!depo.has("sure") || ' + KISA)], ['s2-unlem', K2('depo.has("rekor") || ' + KISA)],
      ['s2-sahip', K2('!depo.has("rekor") || ' + KISA, [YAZ2[0], YAZ2[2]])], ['s2-yalniz', K2('!depo.has("rekor")')], ['s2-hep', K2('sure !== depo.getNumber("rekor")')], ['s2-ipucu', IPU], ['s2-ipucu2', IPU], ['s2-dogru', K2('depo.get("rekor") === null || ' + KISA)],
    ],
    3: [
      ['s3-oku', B3], ['s3-koy', K3(DOGRU3, undefined, undefined, 'liste')], ['s3-ters', K3('depo.has("son_uc") ? JSON.stringify(depo.getString("son_uc")) : []', undefined, undefined, 'JSON.parse(liste)')], ['s3-nereden', K3('depo.has("son_uc") ? JSON.parse("son_uc") : []')], ['s3-tirnakli', K3('JSON.parse(depo.getString("son_uc") || [])')], ['s3-bos', K3(CEV)], ['s3-join', K3(CEV, undefined, undefined, 'liste.join(", ")')], ['s3-kirli', C3], ['s3-okumadi', K3('[]')], ['s3-kaydetmedi', K3(DOGRU3, undefined, undefined, '')],
      ['s3-son', K3(DOGRU3, 'liste.push(p.getName());')], ['s3-dort', K3(DOGRU3, undefined, '')], ['s3-bicim', K3(DOGRU3, undefined, undefined, undefined, '","')], ['s3-ipucu', IPU], ['s3-ipucu2', IPU], ['s3-dogru', K3('JSON.parse(depo.getString("son_uc") || "[]")')],
    ],
    4: [['tasi-ipucu', IPU], ['s4-altin', [['tasi', 1, 4]]], ['s4-kapi', [['tasi', 2, 4]]], ['s4-kilic', [['tasi', 3, 1]]], ['s4-parkur', [['tasi', 4, 2]]], ['s4-egitim', [['tasi', 5, 4]]], ['s4-bilet', [['tasi', 6, 1]]], ['s4-cekilis', [['tasi', 7, 2]]], ['s4-dogru', [[1, 1], [2, 2], [3, 3], [4, 4], [5, 1], [6, 3], [7, 4]].map((x) => ['tasi', ...x])]],
    5: [
      ['k5-bas', IPU], ['s5-adsiz', b('blokSag')], ['k5-ac', IPU], ['k5-liste', [...YAP('1'), ...b('blokSag'), ...IPU]], ['k5-ici', [...b('tetik/sag'), ...IPU]],
      ['k5-sec', [...b('alan/satirici'), ...IPU]], ['s5-secilmedi', b('bitti', 'kapat')], ['k5-kapat', [...b('blokSag', 'tetik/sag'), ['sec', 'alan/ad', 'sayac'], ...IPU]], ['s5-ikisi', b('alan/satirici', 'bitti', 'kapat')], ['s5-defter', [...b('blokSag', 'tetik/sag'), ['sec', 'alan/ad', ''], ['yaz', 'alan/kod', BASILDI.join('\n').replace('c.getStorage()', DEF7).replace('depo.set(', 'depo.setNumber(')], ...b('bitti', 'kapat')]],
      ['s5-bos', b('blokSag', 'tetik/sag', 'kaldir', 'bitti', 'kapat')], ['s5-sol', [...b('blokSag', 'tetik/sol', 'blok+', 'tur/script'), ['sec', 'alan/ad', 'sayac'], ...b('bitti', 'kapat')]], ['s5-dogru', [...b('blokSag', 'tetik/sol', 'kaldir', 'bitti', 'tetik/sag', 'blok+', 'tur/script'), ['sec', 'alan/ad', 'sayac'], ...b('bitti', 'kapat')]],
    ],
    6: [['s6-ad', 1], ['s6-hata', 2], ['s6-null', 3], ['s6-dogru', 0]],
    7: [
      ['k7-fonk', IPU], ['k-panel', [KAPAT, ...IPU]], ['s7-basla', [AC, kod([...OYUN0, '// yeni ev']), KD]], ['k7-varmi', [kod([...DEPOAL([], '').slice(0, 4), '}', '', ...OYUN0]), ...IPU]], ['k7-kopya', [kod([...DEPOAL([]), '', ...OYUN0]), ...IPU]], ['k7-sil', [kod([...DEPOAL(KOP), '', ...OYUN0]), ...IPU]], ['k7-don', [kod([...DEPOAL(undefined, undefined, []), '', ...OYUN0]), ...IPU]],
      ['s7-kullan', [kod([...DEPOAL(), '', ...OYUN0]), KD]], ['k7-main', IPU], ['s7-emir', [kod(OY(DEPOAL(), ANA(undefined, 'depo.add("oyun_sayisi", 1);'))), KD]], ['s7-hata', [kod(DEG(C7, 'depo.set("rekor", d', 'depo.setNumber("rekor", d')), KD]],
      ['s7-sifir', [kod(OY([], ANA('c.getStorage()'), ILKEL)), KD]], ['s7-erken', [kod(OY(DEPOAL([...SIL, ...KOP]))), KD]], ['s7-sahip', [kod(OY(DEPOAL([KOP[0], KOP[2], ...SIL]))), KD]], ['s7-sayi', [kod(OY(DEPOAL([KOP[0], KOP[1], ...SIL]))), KD]], ['s7-kapi', [kod(OY(DEPOAL([...KOP, ...SIL, 'd.reset("kapi_acik");']))), KD]], ['s7-duruyor', [kod(OY(DEPOAL(KOP))), KD]],
      ['s7-her', [kod(OY(DEPOAL(undefined, ''))), KD]], ['s7-tablo', [kod(OY(DEPOAL(), ANA(), ILKEL)), KD]], ['k7-tablo', [kod([...DEPOAL(), '', ...ANA(), '', ...TABLO('d', `var d = ${DEF7};`, 'oyun_')]), ...IPU]], ['s7-mainyok', [kod(DEG(C7, 'function main', 'function oyna')), ['bas', 'calistir']]], ['k-kaydet', [kod(C7), ...IPU]], ['s7-dogru', [KD]],
    ],
    8: [
      ['s8-bosyazi', B8], ['s8-cevir', K8(SUR(...ESKI8, 'depo.set("rekorlar", liste);', ...SIL8, NO8))], ['s8-reset', K8(SUR(...ESKI8, YAZ8, ...DEG(SIL8, 'remove', 'reset'), NO8))], ['s8-koseli', K8(SUR('depo.set("rekorlar", JSON.stringify({ ad: depo.getString("rekor_sahibi"), puan: depo.getNumber("rekor") }));', ...SIL8, NO8))], ['s8-bos', K8(SUR(...ESKI8.slice(0, 2), ...IC([EKLE8, YAZ8]), '}', '', ...SIL8, NO8))],
      ['s8-kirli', C8], ['s8-alan', K8(['depo.set("rekorlar", "[]");'])], ['s8-c2', K8(SUR(...TAM8), 'c2.getStorage()')], ['s8-surum', K8(SUR(...TAM8.slice(0, -1)))], ['s8-sil', K8(SUR(...ESKI8, YAZ8, NO8))], ['s8-hayalet', K8(SUR(EKLE8, '', ...TAM8.slice(5)))], ['s8-tekrar', K8(TAM8)], ['s8-ipucu', IPU], ['s8-ipucu2', IPU],
      ['s8-dogru', K8(['if (depo.has("surum")) return depo;', '', ...TAM8])],
    ],
  },
}));
