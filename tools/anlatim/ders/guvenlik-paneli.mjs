// 84. ders: güvenlik paneli. Sahip ve güvenlik modu, işe göre izin, denetim kaydı, kara liste, script bütünlüğü, enforce. Sahne: anahtarlı otel. Biçim: ../OKU.md (panel adımları)
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const TEK = (h) => new RegExp(`(?<![\\p{L}\\p{N}_])${h}(?![\\p{L}\\p{N}_])`, 'gu');
const SOZ = [['mp', 'em pi'], ['integrity', 'integriti'], ['enforce', 'enfors'], ['rawusage', 'ro yusıc'], ['CHANGED', 'çeyncd'], ['NEW', 'niyu'], ['Deleted', 'dilitıd'], ['Saved', 'seyvd'], ['Opened', 'opınd'], ['Denied', 'dınayd'], ['Runtime', 'rantaym'], ['Java', 'cava'], ['NPC', 'en pi si'], ['HUD', 'hud'], ['approve', 'ıpruv'], ['kapi', 'kapı'], ['lib', 'lib']].map(([a, b]) => [TEK(a), b]);
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kurulumlar (adımların başıyla birebir) ----
const F = (...ic) => ['function main(c)', '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'], M = (l) => l.join('\n') + '\n', SC = (o) => Object.fromEntries(Object.entries(o).map(([a, l]) => [a, M(l)]));
const SUN = () => ({sunucu: {konsol: ['[Server thread/INFO]: Done (4.812s)! For help, type "help" or "?"'], yedeksiz: true, dosya: Object.fromEntries(['mappet', 'mclib', 'metamorph'].map((x) => [`mods/${x}-1.12.2.jar`, {boy: 1, gun: '1 Aralık'}]))}});
const GV = (o) => ({ben: 'Kaptan', acik: true, sahip: 'Kaptan', opler: ['Kaptan', 'Ece', 'Can', 'Naz', 'Kaan'], kisiler: [], denetim: [], ...o}), KISI = (ad, izin = ['dashboard'], kara = false) => ({ad, izin, kara}), KAYIT = (l) => l.map(([kim, saat, ne]) => ({kim, saat, ne}));
const ICERIK = 'dashboard settings crafting quests events dialogues regions condition_models npcs factions chains uis scripts huds functions sounds textures models dimensions blocks item_scripts'.split(' '), DENETIM = ['dashboard', 'logs', 'security_access', 'security_view_audit'];
const PANO = F('c.getSubject().send("§eGörev panosuna bak.");'), GRV = (baslik, oyku) => ({baslik, oyku, hedefler: [], oduller: []}), YUZUK = {kayip_yuzuk: GRV('Kayıp yüzük', 'Nehir kenarını ara.')}, KUZEY = {kuzey_yolu: GRV('Kuzey yolu', 'Dağ geçidini aç.')};
const KUR = (guvenlik, scripts = {}, quests = {...YUZUK, ...KUZEY}, ek = {}) => ({guvenlik: GV(guvenlik), sunucu: SUN(), scripts: SC({pano: PANO, ...scripts}), quests, ...ek});
const ELMAS = (ad) => ['var p = c.getSubject();', '', `if (p.getName() !== "${ad}") return;`, '', 'p.giveItem(mappet.createItem("minecraft:diamond", 64));', `c.getServer().executeCommand("/gamemode 1 ${ad}");`];
const MARKET = (n) => [`var FIYAT = ${n};`, '', ...F('var p = c.getSubject(),', '    defter = p.getStates();', '', 'if (defter.getNumber("altin") < FIYAT)', '{', '    p.send("§cAltının yetmiyor.");', '    return;', '}', '', 'defter.add("altin", -FIYAT);', 'p.giveItem(mappet.createItem("minecraft:bread", 1));')];
const LIB = (kadro) => [`var KADRO = [${kadro}];`, '', 'module.exports = {', '    girebilir: function (ad)', '    {', '        return KADRO.indexOf(ad) >= 0;', '    }', '};'];
const K1 = KUR({acik: false, sahip: ''}), K2 = KUR({}), K4 = KUR({kisiler: [KISI('Ece'), KISI('Can'), KISI('Naz')]});
const K5 = KUR({kisiler: [KISI('Ece', ICERIK), KISI('Kaan', ICERIK), KISI('Can', [])], denetim: KAYIT([
  ['CONSOLE', '18:02:10', 'Owner set from the server console: Kaptan.'], ['Kaptan', '18:04:31', 'Enabled security mode.'], ['Ece', '19:10:02', 'Opened the dashboard.'], ['Ece', '19:12:44', 'Saved QUESTS:kayip_yuzuk.'], ['Kaan', '19:30:18', 'Opened the dashboard.'], ['Kaan', '19:31:07', 'Deleted QUESTS:kuzey_yolu.'], ['Kaan', '19:31:26', 'Saved SCRIPTS:pano.'],
  ['Ece', '19:40:51', 'Saved DIALOGUES:bekci.'], ['Can', '19:58:03', 'Opened the dashboard.'], ['Can', '19:59:20', 'Denied: Dashboard open blocked: missing dashboard permission.'],
])}, {}, YUZUK);
const K6 = KUR({onay: {pano: true, market: M(MARKET(5))}}, {market: MARKET(7), selamlama: F(...ELMAS('Kaan'))});
const K8 = KUR({onay: {pano: true, kapi: true, 'lib/yetki': M(LIB('"Kaptan"')), pusula: true}, ham: [['getMinecraftServer', 412, 'pusula']]}, {
  kapi: ['var yetki = require("lib/yetki");', '', ...F('c.getServer().getStates().setNumber("kapi_acik", yetki.girebilir("Ece") ? 1 : 0);')], 'lib/yetki': LIB('"Kaptan", "Ece"'), pusula: F('var sunucu = c.getServer().getMinecraftServer();', '', 'c.getServer().getStates().setNumber("eski_calisti", 1);'), misafir: F(...ELMAS('Misafir')),
}, undefined, {betik: {'lib/yetki': {benzersiz: false}}});
export const KURULUM = {1: K1, 2: K2, 4: K4, 5: K5, 6: K6, 8: K8};
const O = (...kontrol) => ({kontrol}), GOZ = (...l) => O(...l.map((x) => 'goz:' + x)), O1 = O('sunucu', 'goz:Can'), O6 = O('sunucu');
// ---- Gösteriler: Efe'nin sunucusu ----
const EFE = (o, scripts = {}, ek) => KUR({ben: 'Efe', sahip: 'Efe', opler: ['Efe', 'Naz', 'Defne', 'Mert'], ...o}, scripts, YUZUK, ek), ON = O('sunucu', 'goz:Naz');
const KSON = KUR({kisiler: [KISI('Ece', ['dashboard', 'quests', 'dialogues', 'npcs']), KISI('Can', DENETIM), KISI('Kaan', ICERIK, true)]}), KN1 = EFE({acik: false, sahip: ''}), KN2 = EFE({acik: true, sahip: ''}), KDEF = EFE({}), KMERT = EFE({kisiler: [KISI('Mert')]});
const KLIMAN = EFE({kisiler: [KISI('Defne', ICERIK), KISI('Mert', ICERIK)], denetim: KAYIT([
  ['Defne', '20:02:11', 'Opened the dashboard.'], ['Defne', '20:05:40', 'Saved REGIONS:liman.'], ['Mert', '21:14:09', 'Opened the dashboard.'], ['Mert', '21:15:32', 'Deleted REGIONS:liman.'], ['Mert', '21:16:01', 'Saved REGIONS:pazar.'], ['Defne', '21:40:27', 'Saved DIALOGUES:kaptan.'],
])});
const CESME = (y) => F(`c.getSubject().send("§b${y} içtin.");`), KCESME = EFE({onay: {pano: true, cesme: M(CESME('Su'))}}, {cesme: CESME('Buz gibi su')});
const ZAR = 'java.util.Random', RUN = 'java.lang.Runtime', KJAVA = EFE({}, {kasif: F(`var Zar = Java.type("${ZAR}");`, 'var zar = new Zar();', '', 'c.getSubject().send("§aZar atıldı: " + (zar.nextInt(6) + 1));')});
const RUZGAR = (n) => ['module.exports = {', `    hiz: ${n}`, '};'], KDEG = EFE({onay: {pano: true, degirmen: true, 'lib/ruzgar': M(RUZGAR(3))}}, {degirmen: ['var ruzgar = require("lib/ruzgar");', '', ...F('c.getSubject().send("§eDeğirmen dönüyor. Rüzgâr: " + ruzgar.hiz);')], 'lib/ruzgar': RUZGAR(5)}, {betik: {'lib/ruzgar': {benzersiz: false}}});
// ---- Tahta: otel. x artı sol, x eksi sağ taraftır; üç kapı 4, 0 ve -4'te ----
const KUP = (ad, x1, y1, z1, x2, y2, z2) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([ad, x, y, z]); return l; };
const DKAPI = (acik, ...l) => l.flatMap((x) => [64, 65].map((y) => ['iron_door', x, y, 7, acik ? 4 : 0])), ALTIN = [['gold_block', -1, 64, 10], ['gold_block', 0, 64, 10], ['gold_block', 1, 64, 10], ['gold_block', 0, 65, 10]];
const OTEL = [...KUP('air', -9, 64, 1, 9, 70, 12), ...KUP('planks', -6, 63, 7, 6, 63, 11), ...KUP('planks', -6, 64, 7, 6, 67, 7), ...KUP('planks', -6, 64, 11, 6, 67, 11), ...[-6, -2, 2, 6].flatMap((x) => KUP('log', x, 64, 7, x, 67, 11)), ...KUP('planks', -6, 68, 7, 6, 68, 11), ...[-4, 0, 4].map((x) => ['glowstone', x, 67, 10]), ...KUP('wool', 3, 64, 9, 4, 64, 10).map((b) => [...b, 14]), ...KUP('bookshelf', -5, 64, 10, -3, 65, 10), ...ALTIN];
const TABELA = (...l) => l.map(([ad, x]) => ({tur: 'chicken', ad, x: x + 0.5, y: 66.1, z: 7.5, yon: 180})), ODALAR = TABELA(['Oda', 4], ['Kasa', 0], ['Arşiv', -4]), KIM = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 180, ...o});
const OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 4, bak: [[0, 0.5, 0.6, 0, 1]], ...o}), B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), KOD = (x, y, w, punto, r, an, son, ...satirlar) => ({t: 'kod', x, y, w, punto, r, an, ...(son ? {son} : {}), satirlar});
const KUTU = (x, y, boy, ad, r, an, deger, son) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger: deger.map(([z, v]) => [z, v.padStart(3 + v.length / 2).padEnd(6)]), ...(son ? {gizle: son} : {})}), KAGIT = (x, y, w, baslik, isler, an, son) => ({t: 'kagit', x, y, w, baslik, gir: an, goster: an, ...(son ? {gizle: son} : {}), isler});
// ---- Kurulumun JSON yazısındaki yerler ----
const KAPALI = '"Sunucu kapa(?:ndı\\.|lı: konsol[^"]*)"\\]', SON_ = (y) => `${y}[^"]*"\\]`, KOMUTSUZ = '(?:' + SON_('Bu kopyadaki konsol şunları bilir') + '|' + SON_('Kullanım: /mp security <owner') + ')', ADSIZ = '(?:' + SON_('adlı script dosyası yok') + '|' + SON_('Kullanım: /mp security approve') + ')';
const IZIN = (ad, ...l) => `"ad":"${ad}","izin":\\[` + l.map((x) => `(?=[^\\]]*"${x}")`).join(''), KARA = (ad) => `"ad":"${ad}","izin":\\[[^\\]]*\\],"kara":true`;
// Panelde işaretlenmiş ama daha kaydedilmemiş kutu ve seçili kişi: yer, sayfada seçiciye çevrilir
const ISARETLI = (yol) => ({panel: `${yol}"]:checked[data-p="${yol}`}), BASILI = (yol) => ({panel: `${yol}"][aria-pressed="true"][data-p="${yol}`}), SEKMEDE = (n) => ({panel: `sekme/${n}"][aria-selected="true"][data-p="sekme/${n}`}), KENDI = {panel: 'guvenlik/kaydet"]:enabled[data-p="guvenlik/kaydet'};
// ---- Kısa yollar ----
const IS = (z, yol) => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]], KUT = ['@0', 'kutla', 'oyun'], ACIK = {acik: true}, SON = {kod: '^$'}, YAP = (r) => ({yapti: r}), BAS = (z, ...l) => l.map((x) => [z, 'panelbas', x]);
/** Başka bir ekran açıkken panele geçiş: o ekran kapanır, panel açılır */
const GEC = (z) => [[z, 'panelkapat'], [z + '+14', 'panelbas', 'panelAc']];
const KOMUT = (z, yazi) => [[z, 'fare', 'panel:snc/komut'], [z, 'etiket', 'panel:snc/komut', yazi, 'sari', '@0+900']], KN = (z, yazi) => [[z, 'panelyaz', 'snc/komut', yazi], [z, 'panelbas', 'snc/gonder']], KON = 'sunucu:sunucu:konsol:mp security ';
const PANELDE = (...l) => [{ad: 'k-panel', bitti: ACIK}, {ad: 'k-guv', bitti: {panel: 'sekme/0'}}, {ad: 'k-goz', bitti: KENDI}, ...l], DOSYA = 'dosya/world/mappet/scripts/', KLASOR = ['dosya/world', 'dosya/world/mappet', 'dosya/world/mappet/scripts'];
const GENEL = [{kod: KAPALI, ad: 'k-kapali', iyi: true}, {kod: ADSIZ, ad: 's-ad'}, {kod: KOMUTSUZ, ad: 's-komut'}];
const OWNER = 'mp security owner ', LIS = 'mp security integrity', ONAY = 'mp security approve ', SET = 'mp security set ScriptIntegrity ', HAM = 'mp security rawusage', ESKI5 = 'FIYAT = 5;', ESKIK = 'KADRO = \\[\\\\"Kaptan\\\\"\\];';
const b = (...l) => l.map((x) => ['bas', x]), yaz = (p, m) => ['yaz', p, m], KNS = (...l) => l.flatMap((x) => [yaz('snc/komut', x), ['bas', 'snc/gonder']]), IPU = ['ipucu'], KYD = ['bas', 'guvenlik/kaydet'], AC = ['bas', 'panelAc'], BSN = ['bas', 'bastan'], EKLE = (ad) => [...b('kisi+'), yaz('kisi/ad', ad), ...b('kisi/tamam')];

export default ders(oku({
  slug: 'guvenlik-paneli', no: 84, seviye: 'zor', baslik: 'Güvenlik paneli',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 4, kurulum: KSON, ortam: GOZ('Ece', 'Can', 'Kaan'), duzen: 'oyun', on: 0.9, art: 1.2, c: [
      'Üç yardımcım var, üçü de aynı tuşa basıyor. Ece’ye yalnız hikâye bölümleri açıldı.',
      ['Can’a yalnız kayıtlar.', null, 0.2],
      ['Kaan’a ise hiçbiri. Dün bir görevi sildi, kapı ona artık açılmıyor!', null, 0.3],
    ], i: [...BAS('@0:üçü', 'goz/Ece'), ['@0:hikâye', 'fare', 'panel:bolum/quests'], ...BAS('@1', 'goz/Can'), ['@1:kayıtlar', 'fare', 'panel:bolum/logs'], ...BAS('@2', 'goz/Kaan'), ['@2:kapı', 'fare', 'sohbet'], ['@2:açılmıyor', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: KN1, ortam: ON, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Dört derstir scriptini oyuncudan koruyorsun. Bugün sıra panelin kendisinde.',
      'Yardımcı alacaksın, ama her anahtarı vermeyeceksin. Kaydı okuyacak, dışarıdan gelen scripti yakalayacak, onaysız kodu durduracaksın.',
    ], perde: {gorsel: GIRIS(84, 'Zor', 'Güvenlik paneli', [['Anahtarları dağıtmak', '@1:anahtarı'], ['Kaydı okumak', '@1:kaydı'], ['Dışarıdan gelen scripti yakalamak', '@1:dışarıdan'], ['Onaysız kodu durdurmak', '@1:onaysız']])}},
    // ---- 1: ana anahtar ----
    {ad: 'otel', kisim: 'anlat', bolum: 'Ana anahtar', gosteri: true, adim: 1, kurulum: KN1, ortam: ON, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Bir otelin var, işe adam aldın. Temizlikçiye oda anahtarı, muhasebeciye kasa anahtarı verirsin.',
      'Herkese ana anahtar vermek daha kolaydır. Ta ki bir sabah kasa boş çıkana kadar.',
      'Op yetkisi, işte o ana anahtardır. Güvenlik paneli ise her odaya ayrı anahtar keser.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 800, 'Otel', {ek: [[0, [...OTEL, ...DKAPI(0, 4, 0, -4)]], ['@0:oda', DKAPI(1, 4)], ['@0:kasa', DKAPI(1, 0)], ['@1:ana', DKAPI(1, -4)], ['@1:boş', ALTIN.map(([, ...y]) => ['air', ...y])], ['@2:op', [...ALTIN, ...DKAPI(0, 4, 0, -4)]], ['@2:her', DKAPI(1, 4)], ['@2:ayrı', DKAPI(1, 0)], ['@2:keser', DKAPI(1, -4)]],
        canlilar: [...ODALAR, KIM('Temizlikçi', 6, 5.2, {el: 'tripwire_hook', yol: [['@0:temizlikçiye', 6, 5.2], ['@0:oda', 4.5, 5.4], ['@0:muhasebeciye', 4.5, 8.6], ['@2:op', 4.5, 8.6], ['@2:op+20', 4.5, 5.4]]}), KIM('Muhasebeci', -4.2, 4.8, {el: 'tripwire_hook', yol: [['@0:muhasebeciye', -4.2, 4.8], ['@0:kasa', 0.5, 5.2], ['@0:verirsin', 0.5, 8.4], ['@1:herkese', 0.5, 8.4], ['@1:kolaydır', 0.5, 4.8], ['@1:sabah', -3.5, 4.6]], unlem: '@1:boş'})]}),
      ...[['Oda anahtarı', 'mavi', '@0:oda', '@0:kasa-4'], ['Kasa anahtarı', 'sari', '@0:kasa', '@1:ana-4'], ['Ana anahtar: hepsini açar', 'turuncu', '@1:ana', '@1:kasa-4'], ['Kasa boş!', 'pembe', '@1:boş', '@2-4'], ['Op = ana anahtar', 'turuncu', '@2:op', '@2:güvenlik-4'], ['Her odaya ayrı anahtar', 'yesil', '@2:her']].map(([yazi, r, an, son]) => B(0, 1920, 890, yazi, 110, r, an, son)),
    ]}},
    {ad: 'mod', kisim: 'anlat', gosteri: true, adim: 1, kurulum: KN1, ortam: ON, duzen: 'oyun', on: 0.5, art: 1, c: [
      'Bu Efe’nin sunucusu. Naz op, yani ana anahtar onda. Paneli açsın bakalım.',
      ['Girdi, bütün bölümler önünde. Efe güvenlik modunu işaretliyor ve kaydediyor.', null, 0.3],
      ['Naz bir daha denesin. Yine içeride!', null, 0.3],
    ], i: [...BAS('@0:paneli', 'goz/Naz'), ['@1:bölümler', 'fare', 'panel:bolum/quests'], ...GEC('@1:efe'), ...BAS('@1:modunu', 'guvenlik/mod'), ...BAS('@1:kaydediyor', 'guvenlik/kaydet'), ...BAS('@2', 'goz/Naz'), ['@2:yine', 'fare', 'panel:bolum/quests']]},
    {ad: 'sahip', kisim: 'anlat', gosteri: true, adim: 1, kurulum: KN2, ortam: ON, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Kilidi taktık, ama anahtarları kimin dağıtacağı belli değil. Mappet o kişiye sahip der.',
      'Sahip yokken kilit çalışsaydı, sen bile dışarıda kalırdın. O yüzden ikisi birden gerekir.',
    ], perde: {gorsel: [
      KUTU(200, 90, 420, 'mod', 'mavi', 4, [[10, 'açık']]), KUTU(750, 90, 420, 'sahip', 'sari', '@0:anahtarları', [['@0:anahtarları+6', 'yok'], ['@1:ikisi', 'Efe']]), KUTU(1300, 90, 420, 'kilit', 'yesil', '@0:mappet', [['@0:mappet+6', 'boşta'], ['@1:birden', 'tuttu']]),
      B(0, 1920, 790, 'Kilit takılı, sahibi yok', 110, 'pembe', '@0:belli', '@1:ikisi-4'), B(0, 1920, 790, 'Mod + sahip = kilit', 130, 'yesil', '@1:ikisi'),
    ]}},
    {ad: 'konsol', kisim: 'anlat', gosteri: true, adim: 1, kurulum: KN2, ortam: {...ON, sira: 2}, duzen: 'oyun', on: 0.5, art: 1.1, c: [
      'Sahibi oyunun içinden kimse seçemez, yoksa her op kendini seçerdi. Onu yalnız sunucunun konsolu seçer.',
      ['Konsola yazıyorum. Güvenlik, sahip, Efe. Başına bölü işareti konmaz.', null, 0.2],
      ['Naz bir daha denesin. Kapı açılmadı! Op olmak artık yetmiyor.', null, 0.3],
    ], i: [...BAS('@0:sunucunun', 'sunucu'), ...KN('@1:yazıyorum', OWNER + 'Efe'), ...BAS('@2', 'goz/Naz'), ['@2:kapı', 'fare', 'sohbet'], ['@2:op', 'kutla', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu sunucuda adın Kaptan. Can op ve panele elini kolunu sallayarak giriyor.',
      'Kendini sahip yap, güvenlik modunu açıp kaydet. Sonra Can’ın kapıda kaldığını gör.',
    ], i: [['@0:can', 'fare', 'panel:goz/Can'], ...IS('@1:sahip', 'sunucu'), ['@1:modunu', 'fare', 'panel:panelAc'], ['@1:can', 'fare', 'panel:goz/Can']]},
    // ---- 2: hazır ayar ----
    {ad: 'takim', bolum: 'Hazır anahtarlıklar', gosteri: true, adim: 2, kurulum: KDEF, ortam: GOZ('Defne'), duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Kapı kilitli, peki içeri kimler girecek? Listeye eklediğin kişi yalnız dış kapıyı açar. Odalar ona hâlâ kapalıdır.',
      'Odalar için üç hazır anahtarlık var. İçerik takımı bütün atölyeleri açar. Denetim takımı yalnız kayıtları.',
      'Yönetici takımı ise yine ana anahtar. Onu taşıyan, başkasına da anahtar verir.',
    ], perde: {gorsel: [
      OYUN(310, 40, 1300, 780, 'Otel', {gizle: '@1-4', ek: [[0, [...OTEL, ...DKAPI(0, 4, 0, -4)]]], canlilar: [...ODALAR, KIM('Defne', 5.2, 5, {yol: [['@0:listeye', 5.2, 5], ['@0:açar', 0.5, 4.6], ['@0:kapalıdır', 0.5, 5.6]], unlem: '@0:odalar'})]}),
      B(0, 1920, 870, 'Panel erişimi: yalnız dış kapı', 100, 'mavi', '@0:yalnız', '@1-4'),
      KAGIT(70, 150, 560, 'İçerik', [['Görev, diyalog', '@1:içerik'], ['NPC, script', '@1:bütün'], ['HUD, ayarlar', '@1:atölyeleri']], '@1:içerik'), KAGIT(680, 150, 560, 'Denetim', [['Loglar', '@1:denetim'], ['Denetim kaydı', '@1:yalnız'], ['İçerik yok', '@1:kayıtları']], '@1:denetim'), KAGIT(1290, 150, 560, 'Yönetici', [['Hepsi', '@2:ana'], ['İzin dağıtmak', '@2:başkasına']], '@2'),
      B(0, 1920, 420, 'Üç hazır anahtarlık', 150, 'sari', '@1', '@1:içerik-4'), B(0, 1920, 720, 'Yönetici: yine ana anahtar', 120, 'pembe', '@2:ana'),
    ]}},
    {ad: 'hazir', gosteri: true, adim: 2, kurulum: KDEF, ortam: GOZ('Defne'), panel: 'security', duzen: 'oyun', on: 0.5, art: 1, c: [
      'Defne yalnız kayıtlara bakacak. Onu kullanıcı olarak ekliyorum.',
      ['Yetkiler sekmesinde denetim takımını veriyorum. Kaydetmezsem sunucunun haberi olmaz.', null, 0.2],
      ['Şimdi onun gözünden bakıyorum. Loglar ve Güvenlik, başka hiçbir şey yok!', null, 0.3],
    ], i: [...BAS('@0:kayıtlara', 'sekme/1'), ...BAS('@0:onu', 'kisi+'), ['@0:kullanıcı', 'panelyaz', 'kisi/ad', 'Defne'], ...BAS('@0:ekliyorum', 'kisi/tamam'), ...BAS('@1', 'sekme/2'), ...BAS('@1:denetim', 'hazir/audit'), ...BAS('@1:kaydetmezsem', 'guvenlik/kaydet'), ...BAS('@2:onun', 'goz/Defne'), ['@2:loglar', 'fare', 'panel:bolum/logs'], ['@2:başka', 'kutla', 'panel:bolum/logs']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Ece’yi ekle, içerik düzenleyici takımını ver, kaydet. Sonra panele onun gözünden bak.',
      'Bir uyarı. Bu takımın içinde script de var. Script yazan, oyuncuya her şeyi verebilir. Onu güvendiğine ver.',
    ], i: [['@0:ekle', 'fare', 'panel:panelAc'], ['@0:gözünden', 'fare', 'panel:goz/Ece']]},
    // ---- 3: soru ----
    {ad: 'soru', soru: 3, bolum: 'Yeni yardımcı', duzen: 'soru', on: 0.4, c: ['Kısa bir soru. Yeni yardımcın yalnız diyalog yazacak. Sen de, şimdilik hepsini vereyim diyorsun. Doğrusu hangisi?']},
    // ---- 4: üç kişi ----
    {ad: 'kutular', bolum: 'Üç kişilik ekip', gosteri: true, adim: 4, kurulum: KMERT, ortam: GOZ('Mert'), panel: 'security', duzen: 'oyun', on: 0.5, art: 0.9, c: [
      'Hazır takım bol gelirse, kutuları tek tek seçersin. Mert harita yapıyor. Ona Bölgeler ve Dokular yeter.',
      ['Kaydedip onun gözünden bakıyorum. İki oda açık, gerisi duvar.', null, 0.2],
      'İşi büyürse bir kutu daha eklersin. Eklemek kolaydır, fazlasını geri almayı ise kimse hatırlamaz.',
    ], i: [...BAS('@0:tek', 'sekme/2'), ...BAS('@0:mert', 'kisi/Mert'), ...BAS('@0:bölgeler', 'yetki/regions'), ...BAS('@0:dokular', 'yetki/textures'), ...BAS('@1', 'guvenlik/kaydet'), ...BAS('@1:gözünden', 'goz/Mert'), ['@1:iki', 'fare', 'panel:bolum/regions'], ['@1:açık', 'fare', 'panel:bolum/textures'], ['@1:gerisi', 'kutla', 'panel:bolum/textures']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende, üç kişilik ekip. Herkesin işi görev kutusunda yazıyor.',
      'Soldan kişiyi seç, işine yeteni ver, fazlasını verme. Sonunda kaydetmeyi unutma.',
    ], i: [['@0:herkesin', 'fare', 'gorev'], ['@1', 'fare', 'panel:panelAc']]},
    // ---- 5: kim sildi ----
    {ad: 'kayit', bolum: 'Kim sildi?', gosteri: true, adim: 5, kurulum: KLIMAN, ortam: GOZ('Mert'), duzen: 'tahta', on: 0.5, art: 1, c: [
      'Panelde yapılan her iş deftere geçer. Satırın kalıbı hep aynı. Saat kaçta, kim, ne yaptı, neye yaptı.',
      'Saved kaydetti, Deleted sildi demek. Denied görürsen, biri kapıdan geri çevrilmiştir.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 160, y: 190, w: 1600, punto: 78, gir: 4, parcalar: [['21:15', 'ne zaman', '@0:saat', 'sari'], ['  '], ['Mert', 'kim', '@0:kim', 'mavi', 'ust'], ['  '], ['Deleted', 'ne yaptı', '@0:ne', 'pembe'], ['  '], ['REGIONS:liman', 'neye', '@0:neye', 'yesil', 'ust']]},
      ...[['Saved', 'kaydetti', 'yesil', '@1'], ['Deleted', 'sildi', 'pembe', '@1:deleted'], ['Denied', 'kapıdan çevrildi', 'turuncu', '@1:denied']].map(([yazi, alt, r, an], i) => B(i * 640, 640, 660, yazi, 116, r, an, undefined, {alt, altAn: an + '+8'})), B(0, 1920, 680, 'Tahmin etme, oku', 120, 'mavi', '@0:deftere', '@1-6'),
    ]}},
    {ad: 'kara', gosteri: true, adim: 5, kurulum: KLIMAN, ortam: GOZ('Mert'), panel: 'security', duzen: 'oyun', on: 0.5, art: 1, c: [
      'Efe’nin liman bölgesi kayıp. Denetim sekmesinde Deleted arıyorum. Tek satır kaldı, silen Mert.',
      ['Yetkiler sekmesinde onu kara listeye alıyorum ve kaydediyorum.', null, 0.2],
      ['Mert denesin. İzinleri duruyor, ama kapı açılmıyor!', null, 0.3],
      'Kara liste yalnız paneli kapatır. Mert hâlâ oyunda, hâlâ op. Op yetkisini ayrıca konsoldan alırsın.',
    ], i: [...BAS('@0:denetim', 'sekme/3'), ['@0:deleted', 'panelyaz', 'denetim/ara', 'Deleted'], ['@0:tek', 'fare', 'panel:denetim/ara'], ...BAS('@1', 'sekme/2'), ...BAS('@1:onu', 'kisi/Mert'), ...BAS('@1:kara', 'kara'), ...BAS('@1:kaydediyorum', 'guvenlik/kaydet'), ...BAS('@2', 'goz/Mert'), ['@2:kapı', 'fare', 'sohbet'], ['@2:açılmıyor', 'kutla', 'oyun']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Bu sabah Kuzey yolu görevi yok. Ece, ben değilim diyor.',
      'Sileni kayıttan bul ve panele girişini engelle. Ötekilere dokunma.',
    ], i: [['@0:kuzey', 'fare', 'gorev'], ['@1:kayıttan', 'fare', 'panel:panelAc']]},
    // ---- 6: arka kapı ----
    {ad: 'arka', bolum: 'Arka kapı', gosteri: true, adim: 6, kurulum: KCESME, ortam: O6, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Ön kapıda kilit var, içeride defter var. Ama otelin bir de arka kapısı var. Sunucunun dosyaları.',
      'Biri script dosyasını oradan değiştirirse, denetim kaydına tek satır düşmez.',
      'O yüzden Mappet, onayladığın her scriptin parmak izini saklar. İz değişmişse CHANGED, hiç yoksa NEW der.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 800, 'Otelin içi', {gizle: '@2-4', ek: [[0, [...KUP('air', -10, 64, 1, 10, 70, 11), ...KUP('planks', -5, 63, 6, 5, 63, 9), ...KUP('planks', -5, 64, 10, 5, 67, 10), ...KUP('planks', -5, 68, 6, 5, 68, 10), ...KUP('log', 5, 64, 6, 5, 67, 10), ...KUP('air', 5, 64, 8, 5, 65, 8), ...KUP('log', -5, 66, 6, -5, 67, 10), ...KUP('bookshelf', -1, 64, 9, 1, 65, 9), ['glowstone', 3, 67, 9], ['glowstone', -3, 67, 9]]]],
        canlilar: [...TABELA(['Scriptler', 0]).map((x) => ({...x, y: 64.1, z: 9.5})), {tur: 'villager', ad: 'Bekçi', x: 6.1, z: 5.6, yon: 180, el: 'iron_sword', salla: ['@0:ön', '@0:kilit']}, {tur: 'skeleton', x: -10, z: 7.4, el: 'paper', bas: '@0:arka', yol: [['@0:arka', -10, 7.4], ['@1:script', -1.6, 7.6], ['@1:değiştirirse', -1.6, 7.6], ['@1:düşmez', -10, 7.4]]}], parcacik: [['@1:değiştirirse', 'crit', 0, 65, 8.6, 24, 0.5, 0.1]]}),
      ...[['Ön kapı: kilit ve bekçi', 'yesil', '@0:ön', '@0:arka-4'], ['Arka kapı: sunucu dosyaları', 'pembe', '@0:arka', '@1:denetim-4'], ['Denetim kaydı: boş', 'turuncu', '@1:denetim', '@2-4']].map(([yazi, r, an, son]) => B(0, 1920, 890, yazi, 110, r, an, son)),
      KUTU(240, 110, 430, 'cesme', 'mavi', '@2', [['@2+8', '#4F2A'], ['@2:değişmişse', '#91C7']]), B(110, 690, 800, 'CHANGED', 130, 'turuncu', '@2:changed'), KUTU(1250, 110, 430, 'davet', 'mor', '@2:onayladığın', [['@2:hiç', '?']]), B(1120, 690, 800, 'NEW', 130, 'pembe', '@2:new'), B(0, 1920, 330, 'Parmak izi', 84, 'sari', '@2+4'),
    ]}},
    {ad: 'butun', gosteri: true, adim: 6, kurulum: KCESME, ortam: O6, panel: 'sunucu', duzen: 'oyun', on: 0.5, art: 0.9, c: [
      'Efe konsola soruyor. Bir script dışarıdan değişmiş, çeşme.',
      ['Hemen onaylamıyor. Dosyayı açıp okuyor. Yalnız mesajı değişmiş, buz gibi su içtin olmuş. Zararsız.', null, 0.3],
      ['Şimdi onaylıyor, listeyi bir daha istiyor. Hepsi onaylı!', null, 0.3],
      'Onaylamak, okudum demektir. Hepsini birden onaylayan komut da var, ama o, okumadığını da onaylar.',
    ], i: [...KN('@0:soruyor', LIS), ['@0:çeşme', 'fare', 'panel:snc/komut'], ...BAS('@1:hemen', KLASOR[0]), ...BAS('@1:dosyayı', KLASOR[1]), ...BAS('@1:açıp', KLASOR[2]), ...BAS('@1:okuyor', DOSYA + 'cesme.js'), ...KN('@2:onaylıyor', ONAY + 'cesme'), ...KN('@2:listeyi', LIS), ['@2:hepsi', 'kutla', 'panel:snc/komut']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Bu sunucuya iki script panelin dışından gelmiş. Adlarını konsoldan öğren, ikisini de aç ve oku.',
      'Zararsız olanı onayla, zararlı olanı sil.',
    ], i: [...KOMUT('@0:konsoldan', LIS), ['@0:aç', 'fare', 'panel:dosya/world']]},
    // ---- 7: Java ----
    {ad: 'java', bolum: 'Script neye uzanabilir?', gosteri: true, adim: 8, kurulum: KJAVA, ortam: O6, panel: 'scripts/kasif', duzen: 'oyun', on: 0.5, art: 0.9, c: [
      'Script, Java sınıflarını da çağırabilir. Bu sınıf rastgele sayı üretir, yani zar atar. Çalıştırıyorum, sorun yok.',
      ['Runtime ise sunucu bilgisayarında program çalıştırır. Adını yazıp deniyorum. Script orada durdu!', null, 1.4],
      'Mappet’in bir izin listesi var. Hesap ve liste işleri açık, bilgisayara dokunan işler kapalı.',
      'İnternette bulduğun script, korumayı kapat diyorsa, istediği şey senin dosyalarındır.',
    ], i: [['@0:rastgele', 'fare', `3:${ZAR}`], ...BAS('@0:çalıştırıyorum', 'calistir'), ['@0:sorun', 'panelkapat'], ['@0!', 'fare', 'sohbet'], ['@1', 'panelac', 'scripts/kasif'], ['@1:bilgisayarında', 'degistir', 3, ZAR, RUN], ...BAS('@1:deniyorum', 'calistir'), ['@1:durdu', 'fare', '3:' + RUN], ['@2:dokunan', 'etiket', '3:' + RUN, 'Bilgisayara dokunur: kapalı', 'pembe', '@3-4'], ['@3:istediği', 'etiket', '3:' + RUN, 'Dosyaların tehlikede', 'pembe', '@son']]},
    {ad: 'sira7', gorev: 7, duzen: 'soru', c: ['Sıra sende. Altı sınıf var. Her birine tek soru sor. Sunucunun bilgisayarına dokunuyor mu?'], i: [['@0:altı', 'fare', 'parca-0'], ['@0:dokunuyor', 'fare', 'kutu-0']]},
    // ---- 8: enforce ----
    {ad: 'kipler', bolum: 'Zor hali: enforce kipi', gosteri: true, adim: 8, kurulum: KDEG, ortam: O6, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Şimdiye kadar onaysız script yine de çalışıyordu. log kipindeki bekçi, adını yazar ama içeri alır.',
      'enforce kipindeki bekçi ise kapıyı tutar. Onayı olmayan giremez.',
      'Arkadaşıyla gelen de, arkadaşı onaylıysa girer. Scriptin arkadaşı, istediği modüldür.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 800, 'Otelin kapısı', {ek: [[0, [...OTEL, ...DKAPI(0, 4, -4), ...DKAPI(1, 0)]], ['@1', DKAPI(0, 0)], ['@2:girer', DKAPI(1, 0)]], sohbet: [['@0:adını', '§e[Bekçi] davet onaysız, yazdım.'], ['@1:tutar', '§c[Bekçi] davet onaysız, giremez!'], ['@2:girer', '§a[Bekçi] İkisi de onaylı, buyurun.']],
        canlilar: [KIM('Bekçi', 2.3, 5.8, {el: 'book', salla: ['@0:yazar'], bit: '@1-2'}), KIM('Bekçi', 2.3, 5.8, {el: 'iron_sword', bas: '@1-2', salla: ['@1:tutar', '@1:giremez']}), {tur: 'skeleton', ad: 'davet', x: -5, z: 5, bit: '@1-2', yol: [['@0:onaysız', -5, 5], ['@0:log', 0.5, 5.4], ['@0:ama', 0.5, 5.4], ['@0:alır', 0.5, 9]]}, {tur: 'skeleton', ad: 'davet', x: -5, z: 5, bas: '@1-2', bit: '@2:gelen', yol: [['@1', -5, 5], ['@1:kapıyı', 0.5, 5.6], ['@1:onayı', 0.5, 5.6], ['@1:giremez', -9, 5]]},
          KIM('kapi', -6.6, 5, {bas: '@2-2', yol: [['@2', -6.6, 5], ['@2:onaylıysa', 0.5, 5.4], ['@2:girer', 0.5, 5.6], ['@2:girer+40', 0.5, 9]]}), {tur: 'sheep', ad: 'modül', x: -8.4, z: 5, bas: '@2-2', yol: [['@2', -8.4, 5], ['@2:onaylıysa', -1.2, 5], ['@2:girer+14', -1.2, 5], ['@2:girer+54', 0.5, 8]]}]}),
      B(0, 1920, 890, 'log: yazar, içeri alır', 110, 'sari', '@0:log', '@1-4'), B(0, 1920, 890, 'enforce: kapıda durdurur', 110, 'pembe', '@1', '@2-4'), B(0, 1920, 890, 'Script ve modülü birlikte girer', 110, 'yesil', '@2'),
    ]}},
    {ad: 'modul', gosteri: true, adim: 8, kurulum: KDEG, ortam: O6, panel: 'sunucu', duzen: 'oyun', on: 0.5, art: 1, c: [
      'Efe enforce kipine geçiyor, sonra değirmen scriptini çalıştırıyor.',
      ['Çalıştırılmadı! Mesajda değirmen yazıyor, ama o onaylı. Dışarıdan değişen, istediği rüzgâr modülü.', null, 0.5],
      ['Modülü okudu, yalnız hızı değişmiş. Onaylıyor. Klasörlü ad, olduğu gibi yazılır.', null, 0.3],
      ['Değirmen yine dönüyor!', null, 1.9],
      'Bu yüzden enforce demeden listeyi boşalt. Yoksa çalışan scriptlerin yarısı bir anda susar.',
    ], i: [...KN('@0:enforce', SET + 'enforce'), ['@0:sonra', 'panelkapat'], ['@0:değirmen', 'panelac', 'scripts/degirmen'], ...BAS('@0:çalıştırıyor', 'calistir'), ['@1', 'panelkapat'], ['@1:mesajda', 'fare', 'sohbet'], ['@1:modülü', 'panelac', 'scripts/lib/ruzgar'], ['@2:hızı', 'fare', '2:hiz'], ...BAS('@2:onaylıyor', 'sunucu'), ...KN('@2:klasörlü', ONAY + 'lib/ruzgar'), ['@2!+4', 'panelkapat'], ['@2!+12', 'panelac', 'scripts/degirmen'], ...BAS('@2!+32', 'calistir'), ['@2!+50', 'panelkapat'], ['@3:yine', 'fare', 'sohbet'], ['@3:yine', 'kutla', 'oyun']]},
    {ad: 'ham', gosteri: true, adim: 8, kurulum: KDEG, ortam: O6, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Bir rapor daha var. Bazı scriptler Mappet’i atlayıp Minecraft’ın iç parçasını, yani ham nesneyi kullanır.',
      'Oyun güncellenince ilk onlar bozulur. rawusage komutu, kimin kaç kez kullandığını yazar. Hiçbir şeyi engellemez.',
    ], perde: {gorsel: [
      KOD(330, 90, 1260, 92, 'mavi', 4, undefined, HAM),
      {t: 'parcali', x: 160, y: 470, w: 1600, punto: 84, gir: '@0:bazı', goster: '@0:bazı', parcalar: [['getMinecraftServer', 'ham nesne', '@0:ham', 'turuncu'], [': '], ['88', 'kaç kez', '@1:kaç', 'mor', 'ust'], [' | '], ['saat', 'hangi script', '@1:kimin', 'yesil']]},
      B(0, 1920, 860, 'Güncellemede ilk bozulacaklar', 100, 'pembe', '@1:bozulur', '@1:rawusage-4'), B(0, 1920, 860, 'Yalnız haber verir', 100, 'mavi', '@1:hiçbir'),
    ]}},
    {ad: 'sira8', gorev: 8, duzen: 'esit', c: [
      'Sıra sende, son büyük iş. Listeyi iste, okuyup güvendiğini onayla, sonra enforce kipine geç.',
      'kapi scripti çalışsın, misafir çalışmasın. En son ham nesne raporunu da iste.',
    ], i: [...IS('@0:listeyi', 'sunucu'), ['@1', 'fare', 'gorev']]},
    // ---- 9: kendi oyunun ----
    {ad: 'sira9', bolum: 'Kendi oyununda yap', gorev: 9, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi sunucunda yap, bitirdikçe işaretle. Panele giremez olursan korkma. Sahip, konsoldan her zaman yeniden atanır.',
    ], i: [['@0:kendi', 'fare', 'madde-0'], ['@0:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 8, kurulum: K8, ortam: O6, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Kilit için güvenlik modu ve sahip, ikisi birden gerekir.',
      'Anahtarı işe göre ver. Az ver, gerekince ekle.',
      'Panelde olanı denetim kaydı gösterir, dışarıdan geleni script bütünlüğü.',
      'log haber verir, enforce durdurur.',
    ], perde: {gorsel: OZET([['Kilit: güvenlik modu ve sahip', '@0:kilit'], ['İzin işe göre, az ver', '@1'], ['Panelde olan: denetim kaydı', '@2'], ['Dışarıdan gelen: script bütünlüğü', '@2:dışarıdan'], ['log haber verir, enforce durdurur', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık yardımcı almaktan korkmana gerek yok, eline sağlık! Bugün kendi op listeni bir say. Her biri gerçekten op olmalı mı?'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [
        {ad: 'k1-ac', bitti: [{kod: '"sahip":"Kaptan"'}, {panel: 'snc/komut'}]}, {ad: 'k1-yaz', bitti: {kod: '"sahip":"Kaptan"'}},
        ...[['k1-panel', {panel: 'bolum/security'}], ['k-guv', {panel: 'sekme/0'}], ['k-goz', KENDI], ['k1-genel', {panel: 'guvenlik/mod'}], ['k1-mod', ISARETLI('guvenlik/mod')], ['k1-kaydet', SON]].map(([ad, x]) => ({ad, bitti: [{kod: '"ben":"Kaptan","acik":true'}, x]})), {ad: 'k1-dene', bitti: SON},
      ],
      durum: [
        ...GENEL, {neden: '^Sahip olarak', ad: 's1-ad'}, {neden: '^Sahip daha', kod: SON_('Güvenlik owner.ı: '), ad: 's1-adsiz'}, {neden: '^Sahip daha', kod: '"> deop Can"' + ',"[^"]*"\\]', ad: 's1-deop'}, {neden: '^Sahip daha[\\s\\S]*Güvenlik modu kapalı', ad: 's1-girdi', iyi: true}, {neden: '^Sahip daha', ad: 's1-modtek', iyi: true},
        {neden: '^Güvenlik modu kapalı', ad: 's1-sahiptek', iyi: true}, {neden: 'hâlâ panele', ad: 's1-liste'}, {neden: 'denemedin', ad: 's1-dene', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false,
      kilavuz: [
        ...PANELDE({ad: 'k2-sekme', bitti: [{panel: 'kisi+'}, {panel: 'kisi/ad'}]}, {ad: 'k2-ekle', bitti: [{panel: 'kisi/ad'}, {panel: 'kisi/Ece'}]}, {ad: 'k2-ad', bitti: {panel: 'kisi/Ece'}}, {ad: 'k2-yetkiler', bitti: SEKMEDE(2)}, {ad: 'k2-sec', bitti: BASILI('kisi/Ece')}, {ad: 'k2-hazir', bitti: ISARETLI('yetki/quests')}, {ad: 'k2-kaydet', bitti: SON}).map((x) => ({...x, bitti: [{kod: IZIN('Ece', 'dashboard', 'quests', 'dialogues', 'npcs')}, x.bitti].flat()})), {ad: 'k2-bak', bitti: SON},
      ],
      durum: [
        {neden: '^Ece panele giremiyor', kod: KARA('Ece'), ad: 's2-kara'}, {neden: '^Ece panele giremiyor', kod: '"ad":"Ece"', ad: 's2-kapi'}, {neden: '^Ece panele giremiyor', kod: '"kisiler":\\[\\{', ad: 's2-ad'}, {neden: '^Ece panele giremiyor', ad: 's2-yok', iyi: true},
        {neden: 'düzenleyemiyor', kod: 'security_view_audit', ad: 's2-denetim'}, {neden: 'düzenleyemiyor', ad: 's2-oda', iyi: true}, {neden: 'izinlere dokunabiliyor', ad: 's2-yonetici'}, {neden: 'Loglar da var', ad: 's2-log'}, {neden: 'Ece paneli açsın', ad: 's2-bak', iyi: true},
      ],
    },
    3: {soru: ['s3-dogru', 's3-yonetici', 's3-op', 's3-kayit'], ipucu: ['s3-ipucu']},
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false,
      kilavuz: [
        ...PANELDE({ad: 'k4-yetkiler', bitti: SEKMEDE(2)}),
        ...[['Ece', 'ece', ['quests', 'dialogues', 'npcs'], ['Can', 'Naz']], ['Can', 'can', ['logs', 'security_access', 'security_view_audit'], ['Naz']], ['Naz', 'naz', ['scripts', 'functions', 'logs'], []]].flatMap(([ad, k, l, sonraki]) => { const tamam = [{kod: IZIN(ad, 'dashboard', ...l)}, ...sonraki.map((x) => BASILI('kisi/' + x))]; return [{ad: `k4-${k}sec`, bitti: [...tamam, BASILI('kisi/' + ad)]}, ...l.map((x) => ({ad: 'k4-' + k, bitti: [...tamam, ISARETLI('yetki/' + x)]}))]; }),
        {ad: 'k4-kaydet', bitti: SON},
      ],
      durum: [
        {neden: 'eksik izin: Panel erişimi', ad: 's4-kapi'}, {neden: '^Ece için fazla', ad: 's4-ecefazla'}, {neden: 'Can için fazla', ad: 's4-canfazla'}, {neden: 'Naz için fazla', ad: 's4-nazfazla'},
        {neden: '^Ece işini', ad: 's4-ece', iyi: true}, {neden: 'Can işini[^\\n]*izin: Güvenlik menüsü\\.', ad: 's4-canmenu'}, {neden: 'Can işini', ad: 's4-can', iyi: true}, {neden: 'Naz işini[^\\n]*izin: Loglar\\.', ad: 's4-nazlog', iyi: true}, {neden: 'Naz işini', ad: 's4-naz', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false,
      kilavuz: PANELDE({ad: 'k5-denetim', bitti: YAP('^guvenliksekme:3')}, {ad: 'k5-yetkiler', bitti: SEKMEDE(2)}, {ad: 'k5-sec', bitti: BASILI('kisi/Kaan')}, {ad: 'k5-kara', bitti: ISARETLI('kara')}, {ad: 'k5-kaydet', bitti: SON}),
      durum: [
        {neden: 'listeden silinmiş', ad: 's5-silindi'}, {neden: 'Ece suçsuz', kod: KARA('Kaan'), ad: 's5-ikisi'}, {neden: 'Ece suçsuz', ad: 's5-ece'}, {neden: '^Kaydı bir daha', kod: KARA('Can'), ad: 's5-can'}, {neden: '^Kaydı bir daha', ad: 's5-basla', iyi: true}, {neden: 'kutusu işaretli değil', ad: 's5-izin', iyi: true},
      ],
    },
    6: {
      dogru: ['s6-dogru'], goster: 's6-goster', baska: false,
      kilavuz: [
        {ad: 'k6-ac', bitti: {panel: 'snc/komut'}}, {ad: 'k6-liste', bitti: YAP('^' + KON + 'integrity')}, {ad: 'k6-klasor', bitti: [{panel: DOSYA + 'market.js'}, {yok: ESKI5}]}, {ad: 'k6-onay', bitti: {yok: ESKI5}}, {ad: 'k6-klasor', bitti: {panel: DOSYA + 'selamlama.js'}}, {ad: 'k6-sil', bitti: SON},
      ],
      durum: [
        ...GENEL, {neden: 'selamlama scriptini onayladın', kod: '"> mp security approve all"', ad: 's6-hepsi'}, {neden: 'selamlama scriptini onayladın', ad: 's6-selam'}, {neden: 'market silinmiş', ad: 's6-market'}, {neden: 'pano scripti', ad: 's6-pano'},
        {neden: '^Önce konsola', ad: 's6-liste', iyi: true}, {neden: 'market hâlâ[\\s\\S]*selamlama hâlâ', ad: 's6-oku', iyi: true}, {neden: 'market hâlâ', ad: 's6-onay', iyi: true}, {neden: 'selamlama hâlâ', ad: 's6-sil', iyi: true},
      ],
    },
    7: {dogru: ['s7-dogru'], ipucu: ['s7-ipucu'], tasi: {0: 's7-liste', 1: 's7-runtime', 2: 's7-uuid', 3: 's7-system', 4: 's7-sayi', 5: 's7-yazar'}},
    8: {
      dogru: ['s8-dogru'], goster: 's8-goster', baska: false,
      kilavuz: [{ad: 'k8-ac', bitti: {panel: 'snc/komut'}}, {ad: 'k8-liste', bitti: [YAP('^' + KON + 'integrity'), {yok: ESKIK}]}, {ad: 'k8-onay', bitti: {yok: ESKIK}}, {ad: 'k8-enforce', bitti: {kod: '"ScriptIntegrity":"enforce"'}}, {ad: 'k8-rapor', bitti: SON}],
      durum: [
        {kod: SON_('için geçerli bir değer değil'), ad: 's8-deger'}, {kod: SON_('Bilinmeyen güvenlik ayarı'), ad: 's8-ayar'}, ...GENEL, {neden: 'misafir onaylanmış', kod: '"> mp security approve all"', ad: 's8-hepsi'}, {neden: 'misafir onaylanmış', ad: 's8-misafir'}, {neden: 'kapi durdu', kod: SON_('kapi script.i diskteki'), ad: 's8-kapionay'}, {neden: 'kapi durdu', ad: 's8-modul', iyi: true}, {neden: 'kapi_acik 1 olmadı|"kapi"|kapi scripti', ad: 's8-kapi'},
        {neden: '^ScriptIntegrity şu an log', kod: ESKIK, ad: 's8-liste', iyi: true}, {neden: '^ScriptIntegrity şu an', ad: 's8-enforce', iyi: true}, {neden: 'rawusage', ad: 's8-rapor', iyi: true},
      ],
    },
    9: {dogru: ['s9-dogru']},
  },
  tepki: {
    'k-panel': {c: ['Oyunun altındaki paneli aç düğmesine bas.'], i: IS('@0:düğmesine', 'panelAc')},
    'k-guv': {c: ['Soldaki listeden Güvenlik bölümünü aç.'], i: IS('@0:güvenlik', 'bolum/security')},
    'k-goz': {c: ['Şu an başkasının gözünden bakıyorsun, o yüzden düğmeler kapalı. Paneli kapat, kendi adınla yeniden aç.'], i: [['@0:kapat', 'fare', 'panel:kapat'], ...IS('@0:kapat', 'kapat')]},
    'k-kapali': {c: ['Sunucuyu durdurdun, artık kimse bağlanamaz. Sunucu bilgisayarından yeniden başlat, kaldığın yerden sürdürelim.'], i: IS('@0:başlat', 'snc/baslat')},
    's-komut': {c: ['Konsol bu komutu tanımadı. Bütün güvenlik komutları mp security diye başlar, araya birer boşluk koy.'], i: [['@0:boşluk', 'fare', 'panel:snc/komut']]},
    's-ad': {c: ['Konsol bu adda bir script bulamadı. Adı, listede gördüğün gibi yaz, küçük harfle.'], i: [['@0:adı', 'fare', 'panel:snc/komut']]},
    // ---- 1. Kilit ----
    's1-dogru': {c: ['Can kapıda kaldı! Op olmak artık yetmiyor, senin listende olmak gerekiyor.'], i: [KUT]},
    's1-girdi': {c: ['Şimdilik bütün oplar içeri giriyor. İki iş var. Konsoldan sahip ol, panelden güvenlik modunu aç.'], i: IS('@0:konsoldan', 'sunucu')},
    's1-modtek': {c: ['Kilit takıldı, ama sahibi yok. Mappet bu yüzden kimseyi durdurmuyor. Konsoldan kendini sahip yap.'], i: IS('@0:konsoldan', 'sunucu')},
    's1-sahiptek': {c: ['Sahip sensin! Şimdi panelde güvenlik modunu işaretle ve kaydet. İşaretlediysen, kaydetmek kalmıştır.'], i: IS('@0:panelde', 'panelAc')},
    's1-ad': {c: ['Sahip olarak başka bir ad yazıldı. Bu sunucuda adın Kaptan. Konsola bir daha yaz, büyük K ile.'].map((x) => [x, x.replace('büyük K', 'büyük ke')]), i: KOMUT('@0:konsola', OWNER + 'Kaptan')},
    's1-adsiz': {c: ['Komut doğru, ama kimi sahip yapacağını söylemedin. Sonuna bir boşluk bırakıp adını yaz.'], i: KOMUT('@0:sonuna', OWNER + 'Kaptan')},
    's1-deop': {c: ['Can’ın op yetkisini aldın, bu da bir yol. Ama öteki oplar hâlâ giriyor. Kilidi herkes için kur, sahip ol ve modu aç.'], i: KOMUT('@0:sahip', OWNER + 'Kaptan')},
    's1-liste': {c: ['Kilit çalışıyor, ama Can’ı listeye sen eklemişsin. Listedekine kapı açılır. Onu seç, kaldır ve kaydet.'], i: IS('@0:onu', 'kisi/Can')},
    's1-dene': {c: ['İkisi de tamam! Şimdi Can’ın düğmesine bas, kapıda ne olduğunu gör.'], i: IS('@0:can', 'goz/Can')},
    'k1-ac': {c: ['İlk iş sahip olmak. Sunucu bilgisayarı düğmesine bas.'], i: IS('@0:düğmesine', 'sunucu')},
    'k1-yaz': {c: ['En alttaki konsol kutusuna yaz. mp security owner, sonra Kaptan.'].map((x) => [x, x.replace('mp', 'em pi').replace('security owner', 'sekyuriti ovnır')]), i: KOMUT('@0:kutusuna', OWNER + 'Kaptan')},
    'k1-panel': {c: ['Şimdi panele geç. Sunucu ekranı açıksa kapat, sonra paneli aç düğmesine bas.'], i: IS('@0:düğmesine', 'panelAc')},
    'k1-genel': {c: ['Genel bakış sekmesine geç, güvenlik modu orada.'], i: IS('@0:genel', 'sekme/0')},
    'k1-mod': {c: ['Güvenlik modu kutusunu işaretle.'], i: IS('@0:kutusunu', 'guvenlik/mod')},
    'k1-kaydet': {c: ['İşaretledin, ama sunucunun haberi yok. Yukarıdaki kaydet düğmesine bas.'], i: IS('@0:yukarıdaki', 'guvenlik/kaydet')},
    'k1-dene': {c: ['Kilit hazır. Can’ın düğmesine bas, bakalım girebilecek mi.'], i: IS('@0:can', 'goz/Can')},
    's1-goster': {gosteri: true, kurulum: K1, ortam: O1, duzen: 'oyun', c: [
      ['Konsola yazıyorum, sahip Kaptan.', null, 0.2], ['Panelde güvenlik modunu işaretleyip kaydediyorum.', null, 0.2], ['Can denesin. Kapı açılmadı!', null, 0.3],
    ], i: [...BAS('@0', 'sunucu'), ...KN('@0:sahip', OWNER + 'Kaptan'), ...GEC('@1'), ...BAS('@1:modunu', 'guvenlik/mod'), ...BAS('@1:kaydediyorum', 'guvenlik/kaydet'), ...BAS('@2', 'goz/Can'), ['@2:kapı', 'fare', 'sohbet']]},
    // ---- 2. Ece ----
    's2-dogru': {c: ['Ece bütün atölyelere giriyor, ama kayıtlara ve izinlere uzanamıyor. Tam istediğimiz gibi!'], i: [KUT]},
    's2-yok': {c: ['Ece daha sunucunun listesinde değil. Kullanıcılar sekmesinde onu ekle, takımını ver ve kaydet.'], i: IS('@0:kullanıcılar', 'sekme/1')},
    's2-ad': {c: ['Listede biri var, ama adı Ece değil. Harflerine bak, yanlış olanı kaldırıp Ece’yi ekle.'], i: IS('@0:yanlış', 'sekme/1')},
    's2-kapi': {c: ['Ece listede, ama dış kapının anahtarı bile yok. Hazır takım, panel erişimini de verir.'], i: IS('@0:hazır', 'hazir/content')},
    's2-kara': {c: ['Ece’yi kara listeye almışsın, ona kapı hiç açılmaz. O kutunun işaretini kaldır ve kaydet.'], i: IS('@0:kutunun', 'kara')},
    's2-oda': {c: ['Ece dış kapıdan giriyor, ama odalar kapalı. Yetkiler sekmesinde onu seç, içerik düzenleyiciler takımını ver.'], i: [['@0:yetkiler', 'fare', 'panel:sekme/2'], ...IS('@0:içerik', 'hazir/content')]},
    's2-denetim': {c: ['Bu, denetim takımı. Yalnız bakar, düzenleyemez. Ece yazacak, ona içerik düzenleyiciler takımını ver.'], i: IS('@0:içerik', 'hazir/content')},
    's2-yonetici': {c: ['Ece artık başkasına da izin dağıtabilir. Bu fazla. İçerik düzenleyiciler takımına bas, eski yetkileri kendiliğinden silinir.'], i: IS('@0:içerik', 'hazir/content')},
    's2-log': {c: ['Ece’de Loglar da açık kalmış, bu takımda o yok. Loglar kutusunun işaretini kaldır ve kaydet.'], i: IS('@0:kutusunun', 'yetki/logs')},
    's2-bak': {c: ['Takım verildi ve kaydedildi. Şimdi Ece’nin düğmesine bas, panele onun gözünden bak.'], i: IS('@0:düğmesine', 'goz/Ece')},
    'k2-sekme': {c: ['Yukarıdan Kullanıcılar sekmesine geç.'], i: IS('@0:kullanıcılar', 'sekme/1')},
    'k2-ekle': {c: ['Güvenlik kullanıcısı ekle düğmesine bas.'], i: IS('@0:ekle', 'kisi+')},
    'k2-ad': {c: ['Kutuya Ece yaz, sonra tamam de.'], i: IS('@0:kutuya', 'kisi/ad')},
    'k2-yetkiler': {c: ['Ece listede. Şimdi Yetkiler sekmesine geç.'], i: IS('@0:yetkiler', 'sekme/2')},
    'k2-sec': {c: ['Soldan Ece’yi seç, takımı ona vereceğiz.'], i: IS('@0:ece', 'kisi/Ece')},
    'k2-hazir': {c: ['Hazır ayarlardan içerik düzenleyiciler düğmesine bas.'], i: IS('@0:içerik', 'hazir/content')},
    'k2-kaydet': {c: ['Takımı seçtin, ama sunucu daha bilmiyor. Yukarıdaki kaydet düğmesine bas.'], i: IS('@0:yukarıdaki', 'guvenlik/kaydet')},
    'k2-bak': {c: ['Geriye bakmak kaldı. Ece’nin düğmesine bas.'], i: IS('@0:düğmesine', 'goz/Ece')},
    's2-goster': {gosteri: true, kurulum: K2, ortam: GOZ('Ece'), panel: 'security', duzen: 'oyun', c: [
      ['Ece’yi kullanıcı olarak ekliyorum.', null, 0.2], ['Yetkiler sekmesinde içerik düzenleyiciler takımını verip kaydediyorum.', null, 0.2], ['Onun gözünden bakıyorum. Atölyeler açık, Loglar yok!', null, 0.3],
    ], i: [...BAS('@0', 'sekme/1', 'kisi+'), ['@0:kullanıcı', 'panelyaz', 'kisi/ad', 'Ece'], ...BAS('@0:ekliyorum', 'kisi/tamam'), ...BAS('@1', 'sekme/2'), ...BAS('@1:içerik', 'hazir/content'), ...BAS('@1:kaydediyorum', 'guvenlik/kaydet'), ...BAS('@2', 'goz/Ece'), ['@2:atölyeler', 'fare', 'panel:bolum/quests']]},
    // ---- 3. Soru ----
    's3-dogru': {c: ['Evet! Diyalog yazana, dış kapı ve diyalog odası yeter. İşi büyürse yeni anahtar kesersin.']},
    's3-yonetici': {c: ['Yönetici başkasına da izin verebilir. Hesabı çalınırsa ne olur, bir düşün.']},
    's3-op': {c: ['Güvenlik modu kapanınca kapı yalnız ona açılmaz. Başka kimler girer?']},
    's3-kayit': {c: ['Kayıt, olanı gösterir ama durdurmaz. Silinen görev yine silinmiş olur. Daha başta ne yapabilirsin?']},
    's3-ipucu': {c: ['Oteli düşün. Temizlikçiye hangi anahtarı veriyordun?']},
    // ---- 4. Ekip ----
    's4-dogru': {c: ['Üç kişi, üç ayrı anahtarlık. Kimsede fazlası yok, kimsenin eli de boş değil!'], i: [KUT]},
    's4-kapi': {c: ['Birinin dış kapı anahtarı yok, odasına hiç varamaz. Panel erişimi üçünde de işaretli olsun.'], i: IS('@0:panel', 'yetki/dashboard')},
    's4-ecefazla': {c: ['Ece’de işinden fazlası var. O yalnız hikâye yazıyor. Görevler, Diyaloglar ve NPC’ler kalsın, ötekilerin işaretini kaldır.'], i: IS('@0:ece', 'kisi/Ece')},
    's4-canfazla': {c: ['Can yalnız bakacaktı, ama düzenleyebiliyor. Denetim takımına bas, fazlası kendiliğinden silinir.'], i: [['@0:can', 'fare', 'panel:kisi/Can'], ...IS('@0:denetim', 'hazir/audit')]},
    's4-nazfazla': {c: ['Naz’da kod yazmaya gerekmeyen anahtarlar var. Scriptler, Fonksiyonlar ve Loglar kalsın, ötekileri kaldır.'], i: IS('@0:naz', 'kisi/Naz')},
    's4-ece': {c: ['Sıra Ece’de. Yetkiler sekmesinde onu seç. Görevler, Diyaloglar ve NPC’ler kutularını işaretle, sonra kaydet.'], i: [['@0:yetkiler', 'fare', 'panel:sekme/2'], ...IS('@0:onu', 'kisi/Ece')]},
    's4-can': {c: ['Ece tamam. Şimdi Can. O yalnız bakacak, hazır takımlardan biri tam ona göre.'], i: IS('@0:can', 'kisi/Can')},
    's4-canmenu': {c: ['Denetim kaydı, Güvenlik menüsünün içindeki bir oda. Menünün anahtarı olmadan oraya varamaz. Can’a o kutuyu da ver.'], i: [['@0:can', 'fare', 'panel:kisi/Can'], ...IS('@0:kutuyu', 'yetki/security_access')]},
    's4-naz': {c: ['Can da tamam. Geriye Naz kaldı. Scriptler, Fonksiyonlar ve Loglar.'], i: IS('@0:naz', 'kisi/Naz')},
    's4-nazlog': {c: ['Naz kodunu yazar, ama hatasını göremez. Loglar kutusunu da ona ver.'], i: [['@0:naz', 'fare', 'panel:kisi/Naz'], ...IS('@0:loglar', 'yetki/logs')]},
    'k4-yetkiler': {c: ['Yetkiler sekmesine geç, kutular orada.'], i: IS('@0:yetkiler', 'sekme/2')},
    'k4-ecesec': {c: ['Soldan Ece’yi seç, onunla başlayalım.'], i: IS('@0:ece', 'kisi/Ece')},
    'k4-ece': {c: ['Ece için üç kutu. Aşağıda Diyaloglar, NPC’ler ve Görevler.'], i: [['@0:diyaloglar', 'isaret', 'panel:yetki/dialogues'], ['@0:npc', 'isaret', 'panel:yetki/npcs'], ...IS('@0:görevler', 'yetki/quests')]},
    'k4-cansec': {c: ['Ece hazır. Soldan Can’ı seç.'], i: IS('@0:can', 'kisi/Can')},
    'k4-can': {c: ['Can yalnız bakacak. Yalnızca denetim takımına bas.'], i: IS('@0:denetim', 'hazir/audit')},
    'k4-nazsec': {c: ['Can da hazır. Soldan Naz’ı seç.'], i: IS('@0:naz', 'kisi/Naz')},
    'k4-naz': {c: ['Naz için de üç kutu. Loglar yukarıda, Scriptler ve Fonksiyonlar onun altında.'], i: [['@0:loglar', 'isaret', 'panel:yetki/logs'], ['@0:scriptler', 'isaret', 'panel:yetki/scripts'], ...IS('@0:fonksiyonlar', 'yetki/functions')]},
    'k4-kaydet': {c: ['Kutular hazır görünüyor. Yukarıdaki kaydet düğmesine bas.'], i: IS('@0:yukarıdaki', 'guvenlik/kaydet')},
    's4-goster': {gosteri: true, kurulum: K4, ortam: GOZ('Ece', 'Can', 'Naz'), panel: 'security', duzen: 'oyun', c: [
      ['Ece’ye Diyaloglar, NPC’ler ve Görevler.', null, 0.2], ['Can’a hazır denetim takımı. Menüsü de içinde.', null, 0.2], ['Naz’a Loglar, Scriptler ve Fonksiyonlar.', null, 0.2], ['Kaydediyorum. Üç kişi, üç anahtarlık!', null, 0.2],
    ], i: [...BAS('@0', 'sekme/2', 'kisi/Ece'), ...BAS('@0:diyaloglar', 'yetki/dialogues'), ...BAS('@0:npc', 'yetki/npcs'), ...BAS('@0:görevler', 'yetki/quests'), ...BAS('@1', 'kisi/Can'), ...BAS('@1:denetim', 'hazir/audit'), ...BAS('@2', 'kisi/Naz'), ...BAS('@2:loglar', 'yetki/logs'), ...BAS('@2:scriptler', 'yetki/scripts'), ...BAS('@2:fonksiyonlar', 'yetki/functions'), ...BAS('@3', 'guvenlik/kaydet')]},
    // ---- 5. Kim sildi ----
    's5-dogru': {c: ['Tahmin etmedin, kayıttan okudun! Kaan artık panele giremiyor, Ece işine devam ediyor.'], i: [KUT]},
    's5-basla': {c: ['Denetim kaydını oku. Deleted, silindi demek. O satırda kimin adı var?'], i: IS('@0:denetim', 'sekme/3')},
    's5-ece': {c: ['Ece o gün yalnız kaydetmiş, hiçbir şey silmemiş. Onun kapısını yeniden aç, Deleted satırındaki ada bak.'], i: IS('@0:deleted', 'sekme/3')},
    's5-can': {c: ['Can’ın son satırı Denied, yani o kapıdan çevrilmiş. Silen başkası. Can’ı geri al, Deleted satırına bak.'], i: IS('@0:deleted', 'sekme/3')},
    's5-ikisi': {c: ['Sileni durdurdun, ama Ece de dışarıda kaldı. O suçsuz, kara liste işaretini ondan kaldır ve kaydet.'], i: IS('@0:ece', 'kisi/Ece')},
    's5-silindi': {c: ['Onu listeden silmişsin, kapı kapandı. Ama yarın biri yeniden ekleyebilir. Geri ekle ve kara listeye al, iz kalsın.'], i: IS('@0:geri', 'kisi+')},
    's5-izin': {c: ['İzinlerini aldın, şimdilik giremiyor. Bir de kara listeye al ki kimse yanlışlıkla geri vermesin.'], i: IS('@0:kara', 'kara')},
    'k5-denetim': {c: ['Tahminle başlama. Denetim sekmesini aç, Deleted diye ara.'], i: IS('@0:denetim', 'sekme/3')},
    'k5-yetkiler': {c: ['Deleted satırındaki adı aklında tut, Yetkiler sekmesine geç.'], i: IS('@0:yetkiler', 'sekme/2')},
    'k5-sec': {c: ['Soldan, görevi silen kişiyi seç. Kayıttaki ad kimdi?'], i: [['@0:soldan', 'fare', 'panel:kisi/Kaan']]},
    'k5-kara': {c: ['Panele erişimi engelle kutusunu işaretle.'], i: IS('@0:kutusunu', 'kara')},
    'k5-kaydet': {c: ['İşaret tamam. Kaydetmeden kapı kapanmaz, yukarıdaki kaydet düğmesine bas.'], i: IS('@0:yukarıdaki', 'guvenlik/kaydet')},
    's5-goster': {gosteri: true, kurulum: K5, ortam: GOZ('Kaan', 'Ece'), panel: 'security', duzen: 'oyun', c: [
      ['Kayıtta Deleted arıyorum. Kuzey yolunu silen, Kaan.', null, 0.3], ['Yetkiler sekmesinde onu seçiyorum, kara listeye alıp kaydediyorum.', null, 0.2], ['Kaan denesin. Giremedi! Ece ise giriyor.', null, 0.3],
    ], i: [...BAS('@0', 'sekme/3'), ['@0:deleted', 'panelyaz', 'denetim/ara', 'Deleted'], ...BAS('@1', 'sekme/2'), ...BAS('@1:onu', 'kisi/Kaan'), ...BAS('@1:kara', 'kara'), ...BAS('@1:kaydediyorum', 'guvenlik/kaydet'), ...BAS('@2', 'goz/Kaan'), ...BAS('@2:ece', 'goz/Ece')]},
    // ---- 6. Dışarıdan gelen ----
    's6-dogru': {c: ['Birini okuyup onayladın, ötekini okuyup sildin. Onaylamak, okudum demektir!'], i: [['@0', 'kutla', 'panel:snc/komut']]},
    's6-liste': {c: ['Hangi scriptlerin dışarıdan geldiğini konsol söyler. mp security integrity yaz.'].map((x) => [x, x.replace('mp security', 'em pi sekyuriti')]), i: KOMUT('@0:konsol', LIS)},
    's6-oku': {c: ['İki ad çıktı. Hemen karar verme, world, mappet, scripts klasörüne gir ve ikisini de oku. Hangisi yalnız bir kişiye çalışıyor?'].map((x) => [x, x.replace('world', 'vörld').replace('scripts', 'skripts')]), i: IS('@0:world', 'dosya/world')},
    's6-hepsi': {c: ['Hepsini onayladın, zararlısı da içindeydi. Selamlama yalnız Kaan’a elmas ve yaratıcı mod veriyor. Dosyasını sil.'], i: IS('@0:dosyasını', DOSYA + 'selamlama.js')},
    's6-selam': {c: ['Selamlamayı onayladın, ama içini bir oku. Yalnız Kaan’a elmas ve yaratıcı mod veriyor. Dosyasını sil.'], i: IS('@0:dosyasını', DOSYA + 'selamlama.js')},
    's6-market': {c: ['Market zararsızdı, yalnız ekmeğin fiyatı beşten yediye çıkmış. Baştan kur düğmesine bas, bu kez onu onayla.'], i: IS('@0:baştan', 'bastan')},
    's6-pano': {c: ['Pano da silinmiş, o panelden kaydedilmişti, sorunsuzdu. Baştan kur düğmesine bas, yalnız zararlı olanı sil.'], i: IS('@0:baştan', 'bastan')},
    's6-onay': {c: ['Zararlı olan gitti. Market kaldı, onda yalnız fiyat değişmiş. Konsoldan adıyla onayla.'], i: KOMUT('@0:konsoldan', ONAY + 'market')},
    's6-sil': {c: ['Market onaylı. Selamlama hâlâ duruyor, onaysız da olsa çalışır. Dosyasını seç ve sil.'], i: IS('@0:dosyasını', DOSYA + 'selamlama.js')},
    'k6-ac': {c: ['Sunucu bilgisayarı düğmesine bas, konsol orada.'], i: IS('@0:düğmesine', 'sunucu')},
    'k6-liste': {c: ['En alttaki konsol kutusuna mp security integrity yaz.'].map((x) => [x, x.replace('mp security', 'em pi sekyuriti')]), i: KOMUT('@0:kutusuna', LIS)},
    'k6-klasor': {c: ['Şimdi dosyaları oku. Klasörde sırayla world, mappet ve scripts içine gir.'].map((x) => [x, x.replace('world', 'vörld').replace('scripts', 'skripts')]), i: [['@0:world', 'isaret', 'panel:' + KLASOR[0]], ['@0:mappet', 'isaret', 'panel:' + KLASOR[1]], ['@0:scripts', 'isaret', 'panel:' + KLASOR[2]]]},
    'k6-onay': {c: ['Marketi aç ve oku. Fiyatı beşten yediye çıkmış, başka bir şey yok. Konsoldan onu adıyla onayla.'], i: [['@0:marketi', 'fare', 'panel:' + DOSYA + 'market.js'], ...KOMUT('@0:konsoldan', ONAY + 'market')]},
    'k6-sil': {c: ['Selamlamayı aç ve oku. Yalnız tek bir ada elmas veriyor. Sil düğmesine bas.'], i: [['@0:selamlamayı', 'isaret', 'panel:' + DOSYA + 'selamlama.js'], ...IS('@0:sil', 'snc/sil')]},
    's6-goster': {gosteri: true, kurulum: K6, ortam: O6, panel: 'sunucu', duzen: 'oyun', c: [
      ['Listeyi istiyorum. Market değişmiş, selamlama yeni gelmiş.', null, 0.2], ['Marketi okuyorum. Yalnız fiyatı değişmiş. Onaylıyorum.', null, 0.3], ['Selamlama, tek bir ada elmas veriyor! Siliyorum.', null, 0.4],
    ], i: [...KN('@0', LIS), ...BAS('@1', ...KLASOR), ...BAS('@1:okuyorum', DOSYA + 'market.js'), ...KN('@1:onaylıyorum', ONAY + 'market'), ...BAS('@2', DOSYA + 'selamlama.js'), ...BAS('@2:siliyorum', 'snc/sil')]},
    // ---- 7. Java ----
    's7-dogru': {c: ['Hepsi yerinde! Hesap yapan açık, bilgisayara dokunan kapalı.'], i: [['@0', 'kutla', 'metin']]},
    's7-ipucu': {c: ['Adın sonuna bak. Bir sayı ya da liste mi tutuyor, yoksa diske ve programlara mı uzanıyor?']},
    's7-liste': {c: ['Bu bir liste, içinde yalnız değer tutar. Bilgisayarla bir işi olur mu?']},
    's7-runtime': {c: ['Bunu az önce denedik, script orada durmuştu. Neden durdurulmuştu?']},
    's7-uuid': {c: ['Bu yalnız bir kimlik numarası. Onu okuyunca bilgisayara bir şey olur mu?']},
    's7-system': {c: ['System, bilgisayarın kendisine açılır. Sunucuyu bile kapatabilir.'].map((x) => [x, x.replace('System', 'Sistım')])},
    's7-sayi': {c: ['Bu, kesirli sayılarla hesap yapar. Hesaptan zarar gelir mi?']},
    's7-yazar': {c: ['File, dosya demek. Writer da yazan. Diske yazan biri nereye konur?'].map((x) => [x, x.replace('File', 'Fayl').replace('Writer', 'Raytır')])},
    // ---- 8. enforce ----
    's8-dogru': {c: ['Artık okumadığın hiçbir kod çalışmıyor! Rapor da güncellemede ilk bozulacak scripti gösterdi, pusula.'], i: [['@0', 'kutla', 'panel:snc/komut']]},
    's8-liste': {c: ['Kip hâlâ log. Ama enforce demeden listeyi iste ve güvendiğini onayla, yoksa kapi da durur.'], i: KOMUT('@0:listeyi', LIS)},
    's8-enforce': {c: ['Modül onaylı. Şimdi script bütünlüğünü enforce kipine al.'], i: KOMUT('@0:enforce', SET + 'enforce')},
    's8-modul': {c: ['Enforce açık, ama kapi da durdu. İstediği yetki modülü onaysız. Oku, Ece eklenmiş, sonra klasörlü adıyla onayla.'].map((x) => [x, x.replace('Enforce', 'Enfors').replace('kapi', 'kapı')]), i: KOMUT('@0:klasörlü', ONAY + 'lib/yetki')},
    's8-kapionay': {c: ['kapi zaten onaylıydı, mesaj seni yanıltmasın. Onu durduran, istediği yetki modülü. Oku ve klasörlü adıyla onayla.'], i: KOMUT('@0:klasörlü', ONAY + 'lib/yetki')},
    's8-hepsi': {c: ['Hepsini onayladın, misafir de geçti. O, tek bir ada elmas ve yaratıcı mod veriyor. Dosyasını klasörden sil.'], i: IS('@0:dosyasını', KLASOR[0])},
    's8-misafir': {c: ['Misafiri onayladın. İçini oku, tek bir ada elmas ve yaratıcı mod veriyor. Dosyasını klasörden sil.'], i: IS('@0:dosyasını', KLASOR[0])},
    's8-kapi': {c: ['kapi artık işini yapamıyor, dosyası ya da modülü değişmiş. Baştan kur düğmesine bas, bu kez yalnız oku ve onayla.'], i: IS('@0:baştan', 'bastan')},
    's8-deger': {c: ['Böyle bir kip yok, ayar değişmedi. Üç kip var. off, log ve enforce. En sona enforce yaz.'].map((x) => [x, x.replace('off', 'of').replaceAll('enforce', 'enfors')]), i: KOMUT('@0:sona', SET + 'enforce')},
    's8-ayar': {c: ['Bu adda bir güvenlik ayarı yok. ScriptIntegrity bitişik yazılır, arada boşluk olmaz.'].map((x) => [x, x.replace('ScriptIntegrity', 'Skript integriti')]), i: KOMUT('@0:bitişik', SET + 'enforce')},
    's8-rapor': {c: ['kapi çalışıyor, misafir kapıda kaldı! Son olarak ham nesne raporunu iste.'], i: KOMUT('@0:raporunu', HAM)},
    'k8-ac': {c: ['Sunucu bilgisayarı düğmesine bas, komutlar oradan.'], i: IS('@0:düğmesine', 'sunucu')},
    'k8-liste': {c: ['Konsola mp security integrity yaz, kimlerin onaysız olduğunu gör.'].map((x) => [x, x.replace('mp security integrity', 'em pi sekyuriti integriti')]), i: KOMUT('@0:konsola', LIS)},
    'k8-onay': {c: ['Yetki modülünde yalnız Ece’nin adı eklenmiş, zararsız. Onu klasörlü adıyla onayla.'], i: KOMUT('@0:onayla', ONAY + 'lib/yetki')},
    'k8-enforce': {c: ['Liste hazır. Şimdi script bütünlüğünü enforce kipine al.'], i: KOMUT('@0:enforce', SET + 'enforce')},
    'k8-rapor': {c: ['Geriye rapor kaldı. mp security rawusage yaz, adı geçen scripti bul.'].map((x) => [x, x.replace('mp security rawusage', 'em pi sekyuriti ro yusıc')]), i: KOMUT('@0:rapor', HAM)},
    's8-goster': {gosteri: true, kurulum: K8, ortam: O6, panel: 'sunucu', duzen: 'oyun', c: [
      ['Listeyi istiyorum. Yetki modülü değişmiş, misafir yeni gelmiş.', null, 0.2], ['Modüle yalnız Ece eklenmiş, onaylıyorum. Misafiri onaylamıyorum.', null, 0.2], ['Şimdi enforce.', null, 0.2], ['Son olarak rapor. Ham nesneyi kullanan, pusula!', null, 0.2],
    ], i: [...KN('@0', LIS), ...KN('@1:onaylıyorum', ONAY + 'lib/yetki'), ...KN('@2', SET + 'enforce'), ...KN('@3', HAM)]},
    's9-dogru': {c: ['Otelin kapısı artık senin. Haftada bir, reddedilenler listesine göz at!'], i: [['@0', 'kutla', 'metin']]},
  },
  dene: {
    1: [
      ['k1-ac', [IPU]], ['s1-girdi', b('goz/Can')], ['s1-modtek', [...b('kapat'), AC, ...b('bolum/security', 'guvenlik/mod'), KYD]], ['k1-yaz', [...b('sunucu'), IPU]], ['s-komut', KNS('security owner Kaptan')], ['s1-adsiz', KNS('mp security owner')], ['s1-ad', KNS(OWNER + 'Can')], ['s1-deop', [BSN, ...b('sunucu'), ...KNS('deop Can')]],
      ['k-kapali', b('snc/durdur')], ['s1-sahiptek', [BSN, ...b('sunucu'), ...KNS(OWNER + 'Kaptan')]], ['k1-panel', [IPU]], ['k-guv', [...b('kapat'), AC, ...b('bolum/quests'), IPU]], ['k1-genel', [...b('bolum/security', 'sekme/1'), IPU]], ['k1-mod', [...b('sekme/0'), IPU]], ['k-goz', [...b('goz/Can', 'bolum/security'), IPU]],
      ['k1-kaydet', [...b('kapat'), AC, ...b('bolum/security', 'guvenlik/mod'), IPU]], ['s1-dene', [KYD]], ['s1-liste', [...b('sekme/1'), ...EKLE('Can'), KYD]], ['k1-dene', [...b('kisi/Can', 'kisi/sil'), KYD, IPU]], ['s1-dogru', b('goz/Can')],
    ],
    2: [
      ['k-panel', [IPU]], ['k-guv', [AC, ...b('bolum/quests'), IPU]], ['k2-sekme', [...b('bolum/security'), IPU]], ['k2-ekle', [...b('sekme/1'), IPU]], ['k2-ad', [...b('kisi+'), IPU]], ['s2-ad', [yaz('kisi/ad', 'Ecem'), ...b('kisi/tamam'), KYD]], ['k2-yetkiler', [...b('sekme/1', 'kisi/Ecem', 'kisi/sil'), ...EKLE('Ece'), IPU]], ['s2-oda', [KYD]],
      ['k2-hazir', [...b('sekme/2', 'kisi/Ece'), IPU]], ['s2-denetim', [...b('hazir/audit'), KYD]], ['s2-yonetici', [...b('hazir/admin'), KYD]], ['s2-kara', [...b('hazir/content', 'kara'), KYD]], ['s2-log', [...b('kara', 'yetki/logs'), KYD]], ['s2-kapi', [...b('hazir/content', 'yetki/dashboard'), KYD]], ['k-goz', [...b('hazir/clear', 'yetki/dashboard'), KYD, ...b('goz/Ece'), IPU]], ['s2-yok', [BSN, ...b('goz/Ece')]],
      ['k2-kaydet', [AC, ...b('bolum/security', 'sekme/1'), ...EKLE('Ece'), ...b('sekme/2', 'kisi/Ece', 'hazir/content'), IPU]], ['s2-bak', [KYD]], ['k2-bak', [IPU]], ['s2-dogru', b('goz/Ece')],
    ],
    3: [['s3-ipucu', [IPU]], ['s3-yonetici', 1], ['s3-op', 2], ['s3-kayit', 3], ['s3-dogru', 0]],
    4: [
      ['k-panel', [IPU]], ['k4-yetkiler', [AC, ...b('bolum/security'), IPU]], ['s4-ece', b('sekme/2')], ['k4-ecesec', [IPU]], ['k4-ece', [...b('kisi/Ece', 'yetki/quests'), IPU]], ['s4-ecefazla', [...b('hazir/content'), KYD]], ['s4-can', [...b('hazir/clear', 'yetki/dashboard', 'yetki/quests', 'yetki/dialogues', 'yetki/npcs'), KYD]], ['k4-cansec', [IPU]],
      ['k4-can', [...b('kisi/Can'), IPU]], ['s4-canfazla', [...b('hazir/audit', 'yetki/quests'), KYD]], ['s4-canmenu', [...b('hazir/audit', 'yetki/security_access'), KYD]], ['s4-naz', [...b('hazir/audit'), KYD]], ['k4-nazsec', [IPU]], ['k4-naz', [...b('kisi/Naz'), IPU]], ['s4-nazlog', [...b('yetki/scripts', 'yetki/functions'), KYD]],
      ['s4-kapi', [...b('yetki/dashboard'), KYD]], ['s4-nazfazla', [...b('hazir/content', 'yetki/logs'), KYD]], ['k4-kaydet', [...b('hazir/clear', 'yetki/dashboard', 'yetki/scripts', 'yetki/functions', 'yetki/logs'), IPU]], ['s4-dogru', [KYD]],
    ],
    5: [
      ['k-panel', [IPU]], ['k5-denetim', [AC, ...b('bolum/security'), IPU]], ['s5-basla', b('goz/Kaan')], ['k5-yetkiler', [...b('kapat'), AC, ...b('bolum/security', 'sekme/3'), IPU]], ['k5-sec', [...b('sekme/2', 'kisi/Ece'), IPU]], ['s5-ece', [...b('kara'), KYD]], ['s5-ikisi', [...b('kisi/Kaan', 'kara'), KYD]], ['s5-can', [...b('kara', 'kisi/Ece', 'kara', 'kisi/Can', 'kara'), KYD]],
      ['s5-izin', [...b('kara', 'kisi/Kaan', 'hazir/clear'), KYD]], ['k5-kara', [IPU]], ['s5-silindi', [...b('sekme/1', 'kisi/Kaan', 'kisi/sil'), KYD]], ['k5-kaydet', [BSN, AC, ...b('bolum/security', 'sekme/3', 'sekme/2', 'kisi/Kaan', 'kara'), IPU]], ['s5-dogru', [KYD]],
    ],
    6: [
      ['k6-ac', [...b('kapat'), IPU]], ['k6-liste', [...b('sunucu'), IPU]], ['s6-liste', KNS('list')], ['s-ad', KNS(ONAY + 'markett')], ['s6-oku', KNS(LIS)], ['k6-klasor', [IPU]], ['k6-onay', [...b(...KLASOR), IPU]], ['s6-sil', KNS(ONAY + 'market')], ['k6-sil', [IPU]], ['s6-selam', KNS(ONAY + 'selamlama')],
      ['s6-pano', [BSN, ...b('sunucu'), ...KNS(LIS), ...b(...KLASOR, DOSYA + 'pano.js', 'snc/sil', DOSYA + 'selamlama.js', 'snc/sil'), ...KNS(ONAY + 'market')]], ['s6-market', b(DOSYA + 'market.js', 'snc/sil')], ['s6-hepsi', [BSN, ...b('sunucu'), ...KNS(ONAY + 'all')]], ['s6-onay', [BSN, ...b('sunucu'), ...KNS(LIS), ...b(...KLASOR, DOSYA + 'selamlama.js', 'snc/sil')]], ['s6-dogru', KNS(ONAY + 'market')],
    ],
    7: [['s7-ipucu', [IPU]], ...[['liste', 2], ['runtime', 1], ['uuid', 2], ['system', 1], ['sayi', 2], ['yazar', 1]].map(([a, k], i) => ['s7-' + a, [['tasi', i + 1, k]]]), ['s7-dogru', [1, 2, 1, 2, 1, 2].map((k, i) => ['tasi', i + 1, k])]],
    8: [
      ['k8-ac', [IPU]], ['k8-liste', [...b('sunucu'), IPU]], ['s8-deger', KNS(SET + 'strict')], ['s8-ayar', KNS('mp security set Script enforce')], ['s8-liste', KNS(LIS)], ['k8-onay', [IPU]], ['s8-modul', KNS(SET + 'enforce')], ['s8-kapionay', KNS(ONAY + 'kapi')], ['s8-rapor', KNS(ONAY + 'lib/yetki')], ['k8-rapor', [IPU]], ['s8-misafir', KNS(ONAY + 'misafir')],
      ['s8-hepsi', [BSN, ...b('sunucu'), ...KNS(ONAY + 'all')]], ['s8-kapi', [BSN, ...b('sunucu'), ...KNS(ONAY + 'lib/yetki'), ...b(...KLASOR, DOSYA + 'kapi.js', 'snc/sil'), ...KNS(SET + 'enforce')]], ['s8-enforce', [BSN, ...b('sunucu'), ...KNS(ONAY + 'lib/yetki')]], ['k8-enforce', [IPU]], ['s8-dogru', KNS(SET + 'enforce', HAM)],
    ],
  },
}));
