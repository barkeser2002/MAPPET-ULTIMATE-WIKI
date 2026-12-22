// 43. ders: NPC'yi koddan çağır, peşine tak, geri gönder, sahibini korut. Biçim: ../OKU.md (panel adımları)
import {GIRIS, KOY3, OZET, S, ders} from './sahne/arac.mjs';
/** Altyazıda NPC yazar, ses "en pi si" okur */
const N = (t, sn) => [t, t.replace(/NPC['’]?/g, 'en pi si'), ...(sn === undefined ? [] : [sn])];
const F = (...s) => ['function main(c)', '{', ...s.map((x) => (x ? '    ' + x : x)), '}'];
const sc = (o) => Object.fromEntries(Object.entries(o).map(([a, l]) => [a, l.join('\n')]));
// ---- Öğrencinin scriptleri ----
const P1 = 'var p = c.getSubject();', KP = 'var k = p.getPosition();', NOT1 = '    // Kurdu buraya çağır';
const DOG = 'var kurt = c.getWorld().spawnNpc("kurt", k.x + 1, k.y, k.z);', AD = 'kurt.setName("§f" + p.getName() + "\'in kurdu");', IZLE = 'kurt.follow(p.getUniqueId());';
const DEF = 'var defter = p.getStates();', ID = 'var id = defter.getString("kurt");', ESKI = 'var eski = id ? c.getServer().getEntity(id) : null;', YAZ = 'defter.setString("kurt", kurt.getUniqueId());';
const SIL = ['eski.remove();', 'defter.reset("kurt");', 'p.sendActionBar("§7Kurdun ormana döndü");', 'return;'], EGER = ['if (eski)', '{', ...SIL.map((x) => '    ' + x), '}'];
const SAHIP = 'kurt.getStates().setString("sahip", p.getUniqueId());';
const D1 = F(P1, KP, '', NOT1.trim(), ''), C1 = F(P1, KP, '', DOG, AD), C2 = F(P1, KP, '', DOG, AD, IZLE);
const DUDUK = ({es = ESKI, eg = EGER, son = [YAZ], id = ID} = {}) => F(P1, DEF, id, es, '', ...eg, '', KP, DOG, AD, IZLE, ...son), C3 = DUDUK(), C6 = DUDUK({son: [SAHIP, YAZ]});
const YAKIN = 'var yakin = Java.from(c.getWorld().getEntities(k.x, k.y, k.z, 8));', NOT4 = '    // İlk zombiyi hedef göster', KB = ['var kurt = c.getSubject();', 'var k = kurt.getPosition();', YAKIN, ''];
const TUR = 'if (yakin[i].getEntityId() === "minecraft:zombie")', HEDEF = 'kurt.setTarget(yakin[i]);', FOR = 'for (var i = 0; i < yakin.length; i++)';
const K0 = F(...KB, NOT4.trim(), ''), KORU = (tur = TUR, hedef = HEDEF) => F(...KB, FOR, '{', '    ' + tur, '    {', '        ' + hedef, '        return;', '    }', '}'), K4 = KORU();
const HABER = (can = 'if (kurt.getHp() > 10) return;', soyle = 'if (sahip) sahip.send("§cKurdun yaralı! Canı: " + Math.ceil(kurt.getHp()));') => F('var kurt = c.getSubject();', can, '', 'var id = kurt.getStates().getString("sahip");', 'var sahip = id ? c.getServer().getEntity(id) : null;', soyle), H6 = HABER();
// ---- Kurulum parçaları ----
const BAG = (ad, siklik = 1) => [{tur: 'script', siklik, ad, fonksiyon: '', satirici: false, kod: ''}];
// Ad başında minecraft: olmazsa sayfadaki oyun hayvanı insan gibi çizer
const NPC = (tur, ek = {}) => ({durumlar: {default: {morph: `{Name:"minecraft:${tur}"}`, hiz: 1.4, hasar: 4, enCokCan: 30, ...ek}}});
const ESYA = (id, ad, script, not = '§7Sağ tıkla') => ({0: {id, n: 1, ad, lore: [not], interact_with_air: BAG(script)}});
const KEMIK = ESYA('bone', '§fKurt Düdüğü', 'duduk', '§7Sağ tıkla: çağır ya da gönder'), KUR = (scr, ek) => ({scripts: sc(scr), npcs: {kurt: NPC('wolf', ek)}, items: KEMIK});
const G1 = KUR({duduk: D1}), G2 = KUR({duduk: C1}), G3 = KUR({duduk: C2}), G4 = KUR({duduk: C3, kurt_koru: K0}), G6 = KUR({duduk: C3}), HEPSI = KUR({duduk: C6, kurt_koru: K4, kurt_haber: H6}, {tik: BAG('kurt_koru', 10), hasarAldi: BAG('kurt_haber')});
// ---- Dünyalar ----
const M = {dunya: 'meydan', kip: 0, konum: [0.5, 0.5]}, YER = [['Kuyunun arkasına yürü', 3.5, 11.5], ['Geri dön', 0.5, 0.5]];
const O1 = {...M, kontrol: ['esya'], defterGoster: true}, O2 = {...O1, kontrol: ['esya', 'yuru'], yerler: YER}, O4 = {...M, kontrol: ['esya'], varliklar: [['zombie', 5.5, 4.5]], canavar: true}, O6 = {...O1, kontrol: ['esya', 'npcVur']};
const OY = {...O2, varliklar: [['pig', -3, 9], ['sheep', 8.5, 14.5]]};      // yürürken görüş açık kalsın
const ARKA = {x: 0.5, z: -3.4, yon: -8, egim: 8}, KUYU = {x: 6, z: 6.4, yon: 26, egim: 12};
// ---- Örnekler: piliç, domuz, golem ----
const DOGP = 'var pilic = c.getWorld().spawnNpc("pilic", k.x + 1, k.y, k.z);', ADP = 'pilic.setName("§eSahibi: " + p.getName());', IZP = 'pilic.follow(p.getUniqueId());';
const PIL = (...s) => ({scripts: sc({pilic: F(P1, KP, '', ...s)}), npcs: {pilic: NPC('chicken')}, items: ESYA('feather', '§ePiliç Tüyü', 'pilic')});
const SURU = DOGP.replace('k.x + 1, k.y, k.z', 'k.x + 3 - Math.random() * 5, k.y, k.z + Math.random() * 4');
const DOMUZ = {scripts: sc({domuz: F(P1, KP, DEF, 'var id = defter.getString("domuz");', ESKI, '', 'var domuz = c.getWorld().spawnNpc("domuz", k.x + 1, k.y, k.z);')}), npcs: {domuz: NPC('pig')}, items: ESYA('carrot', '§dTatlı Havuç', 'domuz')};
const ISIN = 'if (eski)\n    {\n        eski.setPosition(k.x + 1, k.y, k.z);\n        return;\n    }';
const GKOR = F('var golem = c.getSubject();', 'var k = golem.getPosition();', YAKIN, '', FOR, '{', '    if (yakin[i].getEntityId() === "minecraft:skeleton")', '    {', '        golem.setTarget(yakin[i]);', '        return;', '    }', '}');
const GCAG = (...s) => F(P1, KP, 'var golem = c.getWorld().spawnNpc("golem", k.x + 1, k.y, k.z);', ...s), GUL = ESYA('iron_ingot', '§fGolem Külçesi', 'golem_cagir');
const GOLEM = {scripts: sc({golem_koru: GKOR, golem_cagir: GCAG()}), npcs: {golem: NPC('villager_golem', {hasar: 8})}, items: GUL};
const GHAB = F('var golem = c.getSubject();', 'var id = golem.getStates().getString("sahip");', 'var sahip = id ? c.getServer().getEntity(id) : null;', '', 'if (sahip) sahip.send("§cGolemin yıkıldı!");');
const GOLEM6 = {scripts: sc({golem_cagir: GCAG(), golem_haber: GHAB}), npcs: {golem: NPC('villager_golem', {enCokCan: 7})}, items: GUL};
const OG = {...M, kontrol: ['esya'], varliklar: [['skeleton', 4.5, 6.5]]};
// ---- Tahta ----
const KOY2 = KOY3.slice(1), KURT = (o) => ({tur: 'wolf', x: 1.5, z: 6, yon: 180, ...o});
// Script hatası denetimde "ad scriptinde 6. satırda hata" diye gelir
const HATA = (ad) => ({neden: 'satırda hata', ad});
const KAPAT = ['bas', 'kapat'], CAL = ['bas', 'esyaSag'], AC = ['bas', 'panelAc'], kodla = (...k) => [AC, ...k.map((x) => ['kod', x]), KAPAT, CAL];
const TIKYOL = [['bas', 'bolum/npcs'], ['bas', 'kayit/kurt'], ['bas', 'sekme/5']], SCR = [['bas', 'bolum/scripts'], ['bas', 'kayit/kurt_koru']];

export default ders({
  slug: 'npc-script', no: 43, seviye: 'orta', baslik: 'NPC’ye scriptle emir ver',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 2, kurulum: HEPSI, ortam: OY, duzen: 'oyun', on: 0.8, art: 0.7, c: [
      'Elimde bir düdük var. Ne yapacağını bu derste sen yazacaksın.',
      ['Çalıyorum. Yanımda bir kurt belirdi!', null, 0.2],
      ['Yürüyorum, o da peşimden geliyor.', null, 0.8],
    ], i: [['@0:düdük', 'fare', 'hotbar'], ['@0:sen', 'kamera', ARKA, 1.4], ['@1:çalıyorum', 'panelbas', 'esyaSag'], ['@1:belirdi', 'fare', 'oyun'], ['@2:yürüyorum', 'panelbas', 'yer/0'], ['@2:yürüyorum+10', 'kamera', KUYU, 1.6, ARKA], ['@2:geliyor', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 4, kurulum: HEPSI, ortam: O4, duzen: 'oyun', art: 0.9, c: [
      ['Köye bir zombi girmiş. Kurdumu çağırıyorum.', null, 0.2],
      ['Zombiyi kendisi buldu ve yendi!', null, 2.6],
      ['Bir daha çalınca da ormana dönüyor.', null, 0.2],
    ], i: [['@0', 'kamera', ARKA, 1], ['@0:çağırıyorum', 'panelbas', 'esyaSag'], ['@1:zombiyi', 'fare', 'oyun'], ['@1:yendi', 'kutla', 'oyun'], ['@2:çalınca', 'panelbas', 'esyaSag']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: G1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      N('Panel, bir NPC’nin kim olduğunu söyler. Ne zaman geleceğine ve kimin olacağına kod karar verir.'),
      'Bugün kurdu çağıracağız, peşimize takacağız, geri göndereceğiz. Sonra bizi koruyacak ve yaralanınca haber verecek.',
    ], perde: {gorsel: GIRIS(43, 'Orta', 'NPC’ye scriptle emir ver', [['Çağırmak', '@1:çağıracağız'], ['Peşine takmak', '@1:peşimize'], ['Geri göndermek', '@1:geri'], ['Sahibini korutmak', '@1:koruyacak'], ['Haber verdirmek', '@1:haber']])}},
    {ad: 'dogur', kisim: 'anlat', bolum: 'Düdükle çağır', gosteri: true, adim: 1, kurulum: G1, ortam: O1, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      N('Şimdiye kadar NPC’yi sen koyuyordun. Bunu yapan bir emir de var, dünyaya söylenir.'),
      'Başta paneldeki kaydın kimliği durur, sonra da doğacağı yer.',
      'Emir, doğanı sana geri verir. Onu bir kutuya koy ki ardından ad ve görev verebilesin.',
      'Kimliği yanlış yazarsan kimse gelmez ve kutu boş kalır.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 100, y: 90, w: 1720, punto: 74, gir: 4, gizle: '@2-4', parcalar: [['var pilic = '], ['w.spawnNpc('], ['"pilic"', 'kimlik', '@1:kimliği', 'sari'], [', '], ['x, y, z', 'yeri', '@1:doğacağı', 'yesil'], [');']]},
      {t: 'oyun', x: 100, y: 410, w: 1000, h: 560, ad: 'Köy', gir: 8, bak: [[0, 0.5, 2.2, 0, 6]], canlilar: [...KOY2, {tur: 'chicken', x: 0.5, z: 5.2, yon: 180, bas: '@1:doğacağı', bit: '@3:kimse', ad: 'Piliç', salla: ['@2:ad']}], parcacik: [['@1:doğacağı', 'cloud', 0.5, 64.6, 5.2, 14, 0.4, 0.4], ['@3:kimse', 'cloud', 0.5, 64.6, 5.2, 10, 0.4, 0.4]]},
      {t: 'buyuk', x: 1180, w: 640, y: 110, yazi: 'Kutuya koy', punto: 104, r: 'sari', an: '@2-4', alt: 'Yanlış kimlik: boş', altAn: '@3:yanlış'},
      {t: 'kutu', x: 1320, y: 480, boy: 360, ad: 'pilic', r: 'turuncu', gir: '@2-4', goster: '@2-4', deger: [['@2:kutuya', 'piliç'], ['@3:boş', 'boş']]},
    ]}},
    {ad: 'canli1', kisim: 'anlat', gosteri: true, adim: 1, kurulum: PIL('// Pilici buraya çağır', ''), panel: 'scripts/pilic', ortam: O1, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Elimdeki tüy bu scripti çalıştırıyor. Piliç kaydını benim yerimden bir blok yana çağırıyorum.', null, 0.2],
      ['Bir eklemeseydim içimde doğardı.', null, 0.2],
      ['Adını da veriyorum. Benim adım içinde olsun.', null, 0.2],
      ['Paneli kapatıp tüye tıklıyorum. İşte pilicim!', null, 0.2],
    ], i: [
      ['@0:elimdeki', 'fare', 'editor'], ['@0:çağırıyorum', 'degistir', 6, '    // Pilici buraya çağır', '    ' + DOGP], ['@1:bir', 'fare', '6:k.x + 1'], ['@1:bir', 'isaret', '6:k.x + 1', '@1!'],
      ['@2:adını', 'yaz', 7, '    ' + ADP], ['@3:kapatıp', 'panelkapat'], ['@3:kapatıp', 'kamera', ARKA, 1.2], ['@3:tıklıyorum', 'panelbas', 'esyaSag'], ['@3:işte', 'fare', 'oyun'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Düdük çalınca oyuncunun bir blok yanında kurt doğsun, adında oyuncunun adı geçsin.',
      'Kayıt panelde hazır, kimliği küçük harfle kurt. Yazınca paneli kapat ve düdüğü çal.',
    ], i: [['@0:düdük', 'fare', '6:'], ['@0:düdük', 'isaret', '6:' + NOT1.trim()], ['@1:kayıt', 'fare', 'metin'], ['@1:paneli', 'fare', 'panel:kapat']]},
    {ad: 'izle', kisim: 'anlat', bolum: 'Peşine tak', gosteri: true, adim: 2, kurulum: G2, ortam: O2, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      N('Yeni doğan NPC olduğu yerde durur. Peşinden gelmesi için kimi izleyeceğini söylersin.'),
      'Oyuncunun kendisini değil, onu anlatan bir yazı verirsin. Bunun üç yolu var.',
      'Kimlik numarası, adı ya da en yakındaki.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 90, w: 800, h: 880, ad: 'Sen ve kurdun', gir: 4, bak: [[0, 0.5, 1, 0, 6], ['@0:peşinden', 0.5, 1, 0, 6], ['@0:söylersin', -0.6, 4.6, 8, 8]], canlilar: [...KOY2, KURT({x: 0.6, z: 5, yol: [[0, 0.6, 5], ['@0:gelmesi', 0.6, 5], ['@0:söylersin', -0.8, 8]], unlem: '@0:kimi'})]},
      {t: 'buyuk', x: 940, w: 880, y: 120, yazi: 'kurt.follow(?)', punto: 92, kod: true, r: 'turuncu', an: '@0:kimi', alt: 'Yazı ister', altAn: '@1:yazı'},
      {t: 'maddeler', x: 940, y: 400, w: 880, simge: 'numara', r: 'sari', punto: 58, an: '@1:üç', baslik: 'Üç yol', maddeler: [['Kimlik numarası', '@2:kimlik'], ['Adı', '@2:adı'], ['En yakındaki', '@2:en']]},
    ]}},
    {ad: 'tuzak', kisim: 'anlat', gosteri: true, adim: 2, kurulum: G2, ortam: O2, duzen: 'tahta', art: 0.9, c: [
      'En yakındaki dersen tuzağa düşersin. Yanından Kerem geçer, kurdun onunla gider.',
      'Kimlik numarası parmak izi gibidir. Herkesinki ayrıdır ve hiç değişmez.',
      'Kurdun kalabalıkta bile sahibini şaşırmaz.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 90, w: 860, h: 640, ad: 'En yakındaki', gir: 4, bak: [[0, 0.5, 1, 0, 8]], canlilar: [...KOY2, {tur: 'player', ad: 'Kerem', x: -4, z: 5.6, yol: [[0, -5, 5.6], ['@0:yanından', -4, 5.6], ['@0:geçer', 0.2, 6], ['@0:gider+30', 5.5, 9.5]]}, KURT({x: 1.2, z: 5, yol: [[0, 1.2, 5], ['@0:kurdun', 1.2, 5], ['@0:gider+40', 5.2, 8]], unlem: '@0:geçer'})]},
      {t: 'buyuk', x: 100, w: 860, y: 770, yazi: '"@p"', kod: true, punto: 96, r: 'pembe', an: '@0:en'},
      {t: 'oyun', x: 1000, y: 90, w: 820, h: 640, ad: 'Kimlik numarası', goster: '@1-4', gir: '@1-4', bak: [[0, 0.5, 1, 0, 8]], canlilar: [...KOY2, {tur: 'player', ad: 'Kerem', x: -4, z: 5.6, yol: [[0, -5, 5.6], ['@1:herkesinki', -4, 5.6], ['@2:kurdun', 0.2, 6.6], ['@2:şaşırmaz+20', 5.5, 9.5]]}, KURT({x: 1, z: 5, yol: [[0, 1, 5], ['@2:kalabalıkta', 1, 5], ['@2:sahibini', 0.6, 3.8]]})]},
      {t: 'buyuk', x: 1000, w: 820, y: 770, yazi: 'p.getUniqueId()', kod: true, punto: 80, r: 'yesil', an: '@1:parmak'},
    ]}},
    {ad: 'canli2', kisim: 'anlat', gosteri: true, adim: 2, kurulum: PIL(DOGP, ADP), panel: 'scripts/pilic', ortam: OY, duzen: 'esit', on: 0.4, art: 0.8, c: [
      ['Pilicime söylüyorum. Bu oyuncunun kimlik numarasını izle.', null, 0.2],
      ['Kapatıp çağırıyorum. Şimdi kuyunun arkasına yürüyorum.', null, 0.2],
      ['Geliyor! Çok uzaklaşırsam ışınlanıp yetişir.', null, 0.6],
    ], i: [
      ['@0:pilicime', 'ekle', 7, '    ' + IZP], ['@1:kapatıp', 'panelkapat'], ['@1:kapatıp', 'kamera', ARKA, 1], ['@1:çağırıyorum', 'panelbas', 'esyaSag'], ['@1:kuyunun', 'panelbas', 'yer/0'], ['@1:kuyunun+12', 'kamera', KUYU, 1.6, ARKA], ['@2:geliyor', 'fare', 'oyun'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Kurt, düdüğü çalan oyuncunun peşinden gelsin. Yanından başkası geçse bile onu bırakmasın.',
      'Bir satır yeter. Sonra düdüğü çal ve kuyunun arkasına yürü.',
    ], i: [['@0:kurt', 'fare', '7:kurt.setName'], ['@0:yanından', 'fare', 'metin'], ['@1:satır', 'fare', '8:}'], ['@1:düdüğü', 'fare', 'panel:kapat']]},
    {ad: 'cok', kisim: 'anlat', bolum: 'Çağır ve gönder', gosteri: true, adim: 2, kurulum: PIL(SURU, ADP, IZP), ortam: OY, duzen: 'oyun', on: 0.5, art: 0.6, c: [
      ['Bir sorunumuz var. Tüye üst üste tıklıyorum. Bir, iki, üç, dört, beş piliç!', null, 0.2],
      ['Yüz oyuncu onar kez tıklarsa bin piliç eder ve sunucu yavaşlar. Doğurduğun her şeyin sonunu da yazmalısın.', null, 0.3],
    ], i: [['@0', 'kamera', ARKA, 1], ...['bir#2', 'iki', 'üç', 'dört', 'beş'].map((x) => [`@0:${x}`, 'panelbas', 'esyaSag']), ['@1:yüz', 'panelbas', 'yer/0'], ['@1:yüz+12', 'kamera', KUYU, 1.6, ARKA], ['@1:bin', 'fare', 'oyun']]},
    {ad: 'vestiyer', kisim: 'anlat', gosteri: true, adim: 3, kurulum: G3, ortam: O1, duzen: 'tahta', art: 0.8, c: [
      'Script bitince kutular silinir. Bir sonraki tıklamada kurdu nasıl bulacaksın?',
      'Vestiyeri düşün. Montunu bırakırken bir numara alırsın, dönünce o numarayla bulursun.',
      'Kurdun da değişmez bir numarası var. Onu oyuncunun defterine yazarız.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 200, y: 180, boy: 400, ad: 'kurt', r: 'turuncu', gir: 4, deger: [[14, 'kurt'], ['@0:silinir', 'boş']], not: 'Script bitti', gizle: '@1-4'},
      {t: 'oyun', x: 820, y: 130, w: 1000, h: 700, ad: 'Aynı kurt', gir: 8, gizle: '@1-4', bak: [[0, 0.5, 1.6, 0, 6]], canlilar: [...KOY2, KURT({x: 0.5, z: 5, unlem: '@0:bir'})]},
      {t: 'kagit', x: 460, y: 200, w: 1000, baslik: 'Vestiyer', gir: '@1-2', goster: '@1-2', gizle: '@2-4', isler: [['Montunu bırak', '@1:montunu'], ['Numaranı al: 42', '@1:numara'], ['Numarayla geri bul', '@1:dönünce']]},
      {t: 'oyun', x: 100, y: 130, w: 800, h: 700, ad: 'Kurdun', goster: '@2-2', gir: '@2-2', bak: [[0, 0.5, 1.6, 0, 6]], canlilar: [...KOY2, KURT({x: 0.5, z: 5, salla: ['@2:numarası']})]},
      {t: 'kagit', x: 980, y: 150, w: 840, baslik: 'Oyuncunun defteri', gir: '@2:onu', goster: '@2:onu', isler: [['kurt: a91f-07c2', '@2:defterine']]},
    ]}},
    {ad: 'bul', kisim: 'anlat', gosteri: true, adim: 3, kurulum: G3, ortam: O1, duzen: 'tahta', art: 0.9, c: [
      'Aramadan bak, numara var mı? İlk tıklamada defter boştur ve boş numarayla arama yapılmaz.',
      'Numara varsa o kurdu bul. Yoksa kutuya boş koy.',
      'Kurt öldüyse arama yine boş döner. Defterde satır kalmış olsa bile sen hep bulduğuna bak.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 100, y: 150, w: 1720, punto: 74, gir: 4, parcalar: [['id', 'numara var mı?', '@0:numara', 'sari'], [' ? '], ['getEntity(id)', 'varsa bul', '@1:varsa', 'yesil', 'ust'], [' : '], ['null', 'yoksa boş', '@1:yoksa', 'pembe']]},
      {t: 'kutu', x: 250, y: 560, boy: 320, ad: 'id', r: 'sari', gir: 10, deger: [['@0:boştur', 'boş yazı'], ['@1:varsa', 'a91f-07c2']]},
      {t: 'kutu', x: 790, y: 560, boy: 320, ad: 'eski', r: 'turuncu', gir: 14, deger: [['@0:arama', 'boş'], ['@1:bul', 'kurt'], ['@2:yine', 'boş']]},
      {t: 'oyun', x: 1290, y: 530, w: 530, h: 440, ad: 'Köy', gir: 18, bak: [[0, 0.5, 2, 0, 8]], canlilar: [...KOY2, KURT({x: 0.5, z: 5, bas: '@1:kurdu', bit: '@2:öldüyse'})], parcacik: [['@2:öldüyse', 'cloud', 0.5, 64.6, 5, 14, 0.4, 0.4]]},
    ]}},
    {ad: 'canli3', kisim: 'anlat', gosteri: true, adim: 3, kurulum: DOMUZ, panel: 'scripts/domuz', ortam: OY, duzen: 'esit', on: 0.4, art: 0.8, c: [
      ['Bir domuzla göstereyim. Havuca bir daha tıklayınca yenisi doğmasın, eskisi yanıma ışınlansın.', null, 0.2],
      ['En sonda numarasını deftere yazıyorum.', null, 0.2],
      ['Doğurmadan da soruyorum. Eskisi varsa yanıma al ve burada dur.', null, 0.2],
      ['Durmasaydı aşağı iner, ikinci domuz da doğardı.', null, 0.2],
      ['Kapatıp çağırıyorum. Yürüdüm, bir daha tıklıyorum. Aynı domuz yanımda!', null, 0.2],
    ], i: [
      ['@0:havuca', 'fare', '7:id ?'], ['@0:havuca', 'isaret', '7:var eski', '@0:yenisi'], ['@1:sonda', 'ekle', 9, '    defter.setString("domuz", domuz.getUniqueId());'], ['@2:doğurmadan', 'ekle', 8, '    ' + ISIN + '\n'],
      ['@3:durmasaydı', 'fare', '12:return'], ['@3:durmasaydı', 'isaret', '12:return;', '@3!'], ['@4:kapatıp', 'panelkapat'], ['@4:kapatıp', 'kamera', ARKA, 1], ['@4:çağırıyorum', 'panelbas', 'esyaSag'], ['@4:yürüdüm', 'panelbas', 'yer/0'],
      ['@4:yürüdüm+12', 'kamera', KUYU, 1.6, ARKA], ['@4:tıklıyorum', 'panelbas', 'esyaSag'], ['@4:aynı', 'fare', 'oyun'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Düdük bir çağır, gönder düğmesi olsun. Kurt varsa kaybolsun, yoksa gelsin.',
      'Kurt öldüyse yenisi gelebilsin. Bitince düdüğü üç kez çal.',
    ], i: [['@0:düdük', 'fare', 'editor'], ['@0:varsa', 'fare', 'metin'], ['@1:düdüğü', 'fare', 'panel:kapat']]},
    {ad: 'hedef', kisim: 'anlat', bolum: 'Sahibini korusun', gosteri: true, adim: 4, kurulum: G4, ortam: O4, duzen: 'tahta', on: 0.6, art: 0.7, c: [
      N('NPC’ye kime saldıracağını da sen gösterirsin. Hedefi olan yürüyüşü bırakır ve dövüşür.'),
      'Hedef yere düşünce kendi işine döner.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 90, w: 1080, h: 860, ad: 'Köy', gir: 4, bak: [[0, 0.5, 0.4, 0, 6]], canlilar: [...KOY2, {tur: 'skeleton', x: -2.2, z: 7.2, yon: 200, bit: '@1:düşünce', unlem: '@0:kime'}, {tur: 'villager_golem', ad: 'Golem', x: 2.6, z: 5, yon: 160, yol: [[0, 2.6, 5], ['@0:hedefi', 2.6, 5], ['@0:dövüşür', -1, 6.4], ['@1:kendi', -1, 6.4], ['@1:döner+20', 2.6, 5]], salla: ['@0:dövüşür', '@1', '@1:yere']}], parcacik: [['@1:düşünce', 'cloud', -2.2, 65, 7.2, 18, 0.5, 0.5]]},
      {t: 'buyuk', x: 1220, w: 600, y: 200, yazi: 'Hedef ver', punto: 104, r: 'pembe', an: '@0:gösterirsin', alt: 'Dövüşür', altAn: '@0:dövüşür'}, {t: 'buyuk', x: 1220, w: 600, y: 580, yazi: 'Hedef bitti', punto: 104, r: 'yesil', an: '@1:düşünce', alt: 'İşine döner', altAn: '@1:döner'},
    ]}},
    {ad: 'siklik', kisim: 'anlat', gosteri: true, adim: 4, kurulum: G4, ortam: O4, duzen: 'tahta', art: 0.8, c: [
      N('Çevreye bakan scripti NPC’nin tik tetikleyicisine bağlayacağız. O, saniyede yirmi kez çalışır.'),
      'Bir bekçi saniyede yirmi kez pencereden bakmaz. Arada bir bakması yeter.',
      'Sıklık kutusuna on yazarsan, yalnız her onuncu seferde bakar. Saniyede iki eder.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 90, w: 900, h: 860, ad: 'Bekçi', gir: 4, bak: [[0, 0.5, 1.4, 0, 6]], canlilar: [...KOY2, {tur: 'villager_golem', x: 0.5, z: 6, yon: 180, salla: ['@0:saniyede', '@0:saniyede+8', '@0:saniyede+16', '@0:yirmi', '@0:yirmi+8', '@0:yirmi+16', '@0:kez', '@1:saniyede', '@1:saniyede+8', '@1:yirmi', '@1:yirmi+8', '@2:her', '@2:saniyede']}]},
      {t: 'kutu', x: 1060, y: 170, boy: 320, ad: 'Sıklık', r: 'mavi', gir: 10, deger: [[16, '1'], ['@2:on', '10']]}, {t: 'kutu', x: 1440, y: 170, boy: 320, ad: 'Saniyede', r: 'sari', gir: 14, deger: [['@0:yirmi', '20'], ['@2:iki', '2']]},
      {t: 'buyuk', x: 1040, w: 740, y: 640, yazi: 'Boşa iş', punto: 110, r: 'pembe', an: '@1:bir', son: '@2-4'}, {t: 'buyuk', x: 1040, w: 740, y: 640, yazi: 'Yeter de artar', punto: 100, r: 'yesil', an: '@2:saniyede'},
    ]}},
    {ad: 'canli4', kisim: 'anlat', gosteri: true, adim: 4, kurulum: GOLEM, panel: 'scripts/golem_koru', ortam: OG, duzen: 'esit', on: 0.4, art: 0.8, c: [
      ['Bu golem iskelet avlayacak. Kod, çevresindekileri tek tek geziyor.', null, 0.2],
      ['Türü iskelet olanı bulunca hedef gösterip duruyor. Türe bakmasaydık listedeki ilk canlıya, belki sana saldırırdı.', null, 0.2],
      ['Şimdi bağlıyorum. Golemin kaydında davranış sekmesini, orada da aşağıdaki tik satırını açıyorum.', null, 0.2],
      ['Script ekleyip golem scriptini seçiyorum. Sıklığa yirmi yazıyorum, saniyede bir baksın.', null, 0.2],
      ['Kapatıp çağırıyorum. Gördü, koştu, devirdi!', null, 0.2],
    ], i: [
      ['@0:kod', 'odak', [7]], ['@0:kod', 'fare', '7:for'], ['@1:türü', 'odak', [9]], ['@1:türü', 'fare', '9:getEntityId'], ['@1:hedef', 'odak', [11, 12]], ['@1:hedef', 'fare', '11:golem.setTarget'], ['@1:türe', 'odak', [9]], ['@1!', 'odak', null],
      ['@2:golemin', 'panelbas', 'bolum/npcs'], ['@2:kaydında', 'panelbas', 'kayit/golem'], ['@2:davranış', 'panelbas', 'sekme/5'], ['@2:tik', 'panelbas', 'alan/tik'], ['@3:script', 'panelbas', 'blok+'], ['@3:ekleyip', 'panelbas', 'tur/script'], ['@3:golem', 'panelsec', 'alan/ad', 'golem_koru'],
      ['@3:sıklığa', 'panelyaz', 'alan/siklik', '20', 3], ['@4:kapatıp', 'panelbas', 'bitti'], ['@4:kapatıp+6', 'panelkapat'], ['@4:kapatıp+6', 'kamera', ARKA, 1], ['@4:çağırıyorum', 'panelbas', 'esyaSag'], ['@4:gördü', 'fare', 'oyun'],
    ]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      ['Sıra sende. kurt_koru scriptini tamamla, listedeki ilk zombi kurdun hedefi olsun.', 'Sıra sende. Kurt koru scriptini tamamla, listedeki ilk zombi kurdun hedefi olsun.'],
      'Sonra onu kurdun tik tetikleyicisine on sıklıkla bağla. Kapatıp kurdunu çağır.',
    ], i: [['@0:tamamla', 'fare', '7:'], ['@0:tamamla', 'isaret', '7:' + NOT4.trim()], ['@1:tik', 'fare', 'panel:bolum/npcs'], ['@1:kapatıp', 'fare', 'panel:kapat']]},
    {ad: 'soru', bolum: 'Kısa soru', soru: 5, duzen: 'soru', on: 0.5, c: ['Kısa bir soru. Düdük bir sonraki çalışta aynı kurdu bulmak zorunda. Kimliğini nereye yazarsın?']},
    {ad: 'tasma', bolum: 'Zor hali: haber versin', gosteri: true, adim: 6, kurulum: G6, ortam: O6, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Son iş. Kurt yaralanınca sahibine haber verecek.',
      'Ama hasar anında olayı yaşayan kurttur, sahibi orada değil. Haber kime gidecek?',
      'Köpeklerin tasmasında sahibinin telefonu yazar. Bizimki de öyle olsun.',
      N('NPC’nin de oyuncu gibi bir defteri var. Kurt doğarken sahibinin numarasını oraya yazarız.'),
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 90, w: 900, h: 860, ad: 'Kurdun', gir: 4, bak: [[0, 0.5, 1.6, 0, 6]], canlilar: [...KOY2, KURT({x: 0.5, z: 5, unlem: '@1:haber'}), {tur: 'zombie', x: 2.6, z: 5.4, yon: 120, yol: [[0, 5, 8], ['@0:yaralanınca', 1.8, 5.4], ['@2', 1.8, 5.4], ['@2:tasmasında', 7, 11]], salla: ['@0:yaralanınca', '@1:hasar']}], parcacik: [['@0:yaralanınca', 'crit', 0.5, 64.7, 5, 12, 0.4, 0.4], ['@1:hasar', 'crit', 0.5, 64.7, 5, 12, 0.4, 0.4]]},
      {t: 'buyuk', x: 1040, w: 780, y: 130, yazi: 'Olayı yaşayan: kurt', punto: 74, r: 'turuncu', an: '@1:olayı', son: '@2-4'}, {t: 'buyuk', x: 1040, w: 780, y: 420, yazi: 'Sahibi kim?', punto: 110, r: 'pembe', an: '@1:sahibi', son: '@2-4'},
      {t: 'buyuk', x: 1040, w: 780, y: 130, yazi: 'Tasma', punto: 130, r: 'sari', an: '@2:köpeklerin', alt: 'Sahibi üstünde yazar', altAn: '@2:sahibinin'},
      {t: 'kagit', x: 1060, y: 500, w: 740, baslik: 'Kurdun defteri', gir: '@3', goster: '@3', isler: [['sahip: 5e30-b1d8', '@3:numarasını']]},
    ]}},
    {ad: 'canli6', gosteri: true, adim: 6, kurulum: GOLEM6, panel: 'scripts/golem_cagir', ortam: O6, duzen: 'esit', on: 0.4, art: 0.8, c: [
      ['Golemim yıkılırsa bana haber versin. Doğar doğmaz defterine beni yazıyorum.', null, 0.2],
      ['Haber scripti hazır. Numarayı golemin defterinden okuyor, sahibini buluyor. Bulduysa yazıyor.', null, 0.2],
      ['Bunu golemin ölüm tetikleyicisine bağlıyorum.', null, 0.2],
      ['Kapatıp çağırıyorum ve bir kez vuruyorum. Yıkıldı, haber de bana geldi!', null, 0.2],
    ], i: [
      ['@0:doğar', 'ekle', 5, '    golem.getStates().setString("sahip", p.getUniqueId());'], ['@1:haber', 'panelbas', 'kayit/golem_haber'], ['@1:okuyor', 'odak', [4]], ['@1:sahibini', 'odak', [5]], ['@1:bulduysa', 'odak', [7]], ['@1!', 'odak', null],
      ['@2:bunu', 'panelbas', 'bolum/npcs'], ['@2:golemin', 'panelbas', 'kayit/golem'], ['@2:golemin', 'panelbas', 'sekme/5'], ['@2:ölüm', 'panelbas', 'alan/oldu'], ['@2:bağlıyorum', 'panelbas', 'blok+'], ['@2:bağlıyorum', 'panelbas', 'tur/script'], ['@2:bağlıyorum', 'panelsec', 'alan/ad', 'golem_haber'],
      ['@3:kapatıp', 'panelbas', 'bitti'], ['@3:kapatıp+6', 'panelkapat'], ['@3:kapatıp+6', 'kamera', ARKA, 1], ['@3:çağırıyorum', 'panelbas', 'esyaSag'], ['@3:vuruyorum', 'panelbas', 'vur/golem'], ['@3:haber', 'fare', 'sohbet'],
    ]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Düdük scripti kurdun defterine sahip satırını yazsın.',
      ['Sonra kurt_haber adında yeni bir script oluştur. Can on ya da altındaysa sahibine içinde yaralı geçen bir mesaj göndersin.', 'Sonra kurt haber adında yeni bir script oluştur. Can on ya da altındaysa sahibine içinde yaralı geçen bir mesaj göndersin.'],
      'Onu kurdun hasar alma tetikleyicisine bağla ve kurda üç kez vur.',
    ], i: [['@0:düdük', 'fare', '19:kurt.follow'], ['@1:yeni', 'fare', 'panel:+'], ['@2:hasar', 'fare', 'panel:bolum/npcs']]},
    {ad: 'sira7', bolum: 'Kendi oyununda', gorev: 7, duzen: 'soru', c: [
      'Şimdi kendi oyununda, dört madde var. Kurdu kur, düdüğü yap, sonra uzaklaşıp bekle.',
      'Son maddede çık ve yeniden gir. Defter kalıcı olduğu için düdük kurdunu hatırlar.',
    ], i: [['@0:kurdu', 'fare', 'madde-0'], ['@0:kurdu', 'isaret', 'madde-0'], ['@1:son', 'fare', 'madde-3']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kurulum: G6, ortam: O6, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      N('Toparlayalım. NPC’yi panel tanımlar, kod çağırır.'),
      'Kimi izleyeceğini kimlik numarasıyla söyle.',
      'Doğurduğun her şeyin bir sonu olsun.',
      'Kurdun numarası sende, seninki kurdunda dursun.',
    ], perde: {gorsel: OZET([['Panel tanımlar, kod çağırır.', '@0:panel'], ['Kimlik numarası şaşmaz.', '@1:kimlik'], ['Her doğanın bir sonu olsun.', '@2:doğurduğun'], ['Numaralar defterlerde durur.', '@3:kurdun']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Kurdun geliyor, izliyor, koruyor, haber veriyor ve isteyince gidiyor. Eline sağlık! Sırada köye iş getiren görevler var.'], i: [['@0:sağlık', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false, kod: C1.join('\n'), tani: {hata: 's1-hata'},
      kilavuz: [
        {ad: 'k-panel', bitti: [{acik: true}, {kod: 'spawnNpc\\(.*setName\\('}]}, {ad: 'k1-dogur', bitti: {kod: 'spawnNpc\\(\\\\"kurt\\\\"'}}, {ad: 'k1-ad', bitti: {kod: 'kurt\\.setName\\([^;]*p\\.getName\\(\\)'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k-cal', bitti: {kod: '^$'}},
      ],
      durum: [
        HATA('s1-hata'),
        {neden: 'blok uzakta', ad: 's1-uzak'}, {neden: 'içinde doğdu', ad: 's1-ic'}, {kod: 'spawnNpc\\(', neden: 'kurt gelmedi', ad: 's1-kimlik'}, {kod: '[^r]p\\.setName\\(|[^t]\\.setName\\(', neden: 'Kurdun adı', ad: 's1-benim'},
        {kod: 'p\\.getName(?!\\()', neden: 'Kurdun adı', ad: 's1-parantez'}, {kod: '\\\\"[^"+]*p\\.getName\\(\\)[^"+]*\\\\"', neden: 'Kurdun adı', ad: 's1-tirnak'}, {kod: 'kurt\\.setName\\(', neden: 'Kurdun adı', ad: 's1-ad'}, {kod: 'spawnNpc\\(', neden: 'Kurdun adı', ad: 's1-adsiz', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false, kod: C2.join('\n'), tani: {hata: 's2-hata'},
      kilavuz: [{ad: 'k-panel', bitti: [{acik: true}, {kod: 'kurt\\.follow\\('}]}, {ad: 'k2-izle', bitti: {kod: 'kurt\\.follow\\(p\\.get(UniqueId|Name)\\(\\)'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k2-cal', bitti: {kod: '^$'}}],
      durum: [
        HATA('s2-hata'),
        {kod: 'follow\\(\\s*p\\s*\\)', ad: 's2-kendisi'}, {kod: 'follow\\(\\s*\\\\"@', ad: 's2-yakin'}, {kod: 'follow\\(\\s*\\\\"\\s*\\\\"', ad: 's2-bos'}, {kod: 'follow\\(\\s*\\\\"', ad: 's2-tirnak'},
        {kod: 'follow\\([^)]*get(UniqueId|Name)(?!\\()', ad: 's2-parantez'}, {kod: 'follow\\(\\s*kurt', ad: 's2-kendi'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false, kod: C3.join('\n'), tani: {hata: 's3-hata'},
      kilavuz: [
        {ad: 'k-panel', bitti: [{acik: true}, {kod: 'getEntity\\(.*setString\\('}]}, {ad: 'k3-yaz', bitti: {kod: 'setString\\(\\\\"\\w+\\\\", *kurt\\.getUniqueId\\(\\)'}}, {ad: 'k3-oku', bitti: {kod: 'getString\\('}}, {ad: 'k3-bul', bitti: {kod: 'getEntity\\('}}, {ad: 'k3-sil', bitti: {kod: '\\.remove\\(\\)'}},
        {ad: 'k3-dur', bitti: {kod: '\\.remove\\(\\).*return'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k3-cal', bitti: {kod: '^$'}},
      ],
      durum: [
        HATA('s3-hata'),
        {neden: 'hâlâ burada', kod: 'setString\\([^;]*[ ,]p\\.getUniqueId', ad: 's3-seninki'}, {neden: 'hâlâ burada', yok: '\\.remove\\(', ad: 's3-silme'}, {neden: 'hâlâ burada', ad: 's3-dur'}, {neden: 'Kurt öldü ama', ad: 's3-olu'}, {neden: 'İlk çalışta', ad: 's3-gelmedi'},
        {neden: 'bir kurt daha', kod: 'setString\\(', yok: 'getEntity\\(', ad: 's3-ara', iyi: true}, {neden: 'bir kurt daha', kod: 'getEntity\\(', yok: 'setString\\(', ad: 's3-yazma'}, {neden: 'bir kurt daha', kod: 'getEntity\\(', ad: 's3-satir'}, {neden: 'bir kurt daha', ad: 's3-basla'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false, kod: {duduk: C3.join('\n'), kurt_koru: K4.join('\n')}, tani: {hata: 's4-hata', bos: 's4-dondu'},
      kilavuz: [
        {ad: 'k-panel', bitti: [{acik: true}, {kod: 'setTarget\\(.*"tik":\\[\\{|"tik":\\[\\{.*setTarget\\('}]}, {ad: 'k4-gez', bitti: {kod: 'for *\\('}}, {ad: 'k4-tur', bitti: {kod: 'getEntityId\\(\\)'}}, {ad: 'k4-hedef', bitti: {kod: 'kurt\\.setTarget\\('}}, {ad: 'k4-npc', bitti: [{panel: 'kayit/kurt'}, {kod: '"tik":\\[\\{'}]},
        {ad: 'k4-sekme', bitti: [{panel: 'alan/tik'}, {panel: 'blok+'}, {kod: '"tik":\\[\\{'}]}, {ad: 'k4-tik', bitti: [{panel: 'blok+'}, {kod: '"tik":\\[\\{'}]}, {ad: 'k4-ekle', bitti: {kod: '"tik":\\[\\{'}}, {ad: 'k4-sec', bitti: {kod: '"tik":\\[\\{[^\\]]*"ad":"kurt_koru"'}}, {ad: 'k4-siklik', bitti: {kod: '"tik":\\[\\{[^\\]]*"siklik":"?([5-9]|\\d\\d)'}},
        {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k4-cagir', bitti: {kod: '^$'}},
      ],
      durum: [
        HATA('s4-hata'),
        {kod: '"tik":\\[\\{[^\\]]*"ad":""', ad: 's4-secilmedi'}, {kod: '"(etkilesim|hasarAldi|oldu|baslatma|hedef)":\\[\\{', yok: '"tik":\\[\\{', ad: 's4-baska'}, {neden: 'kez aradı', ad: 's4-siklik'}, {neden: 'kurdun hedefi var', ad: 's4-tur'},
        {kod: '===? *\\\\"zombie', ad: 's4-kimlik'}, {kod: 'setTarget\\(\\s*(yakin\\s*\\)|i\\s*\\)|kurt)', ad: 's4-hedef'}, {kod: '"tik":\\[\\{', yok: 'setTarget\\(', neden: 'Zombi hâlâ', ad: 's4-bos', iyi: true}, {kod: 'setTarget\\(', yok: '"tik":\\[\\{', ad: 's4-bagla', iyi: true},
      ],
    },
    5: {soru: ['s5-dogru', 's5-degisken', 's5-sunucu'], ipucu: ['s5-ipucu']},
    6: {
      dogru: ['s6-dogru'], goster: 's6-goster', baska: false, kod: {duduk: C6.join('\n'), kurt_haber: H6.join('\n')}, tani: {hata: 's6-hata'},
      kilavuz: [
        {ad: 'k-panel', bitti: [{acik: true}, {kod: '"hasarAldi":\\[\\{'}]}, {ad: 'k6-sahip', bitti: {kod: 'getStates\\(\\)\\.setString\\(\\\\"sahip'}}, {ad: 'k6-yeni', bitti: {kod: '"kurt_haber":'}}, {ad: 'k6-can', bitti: {kod: 'getHp\\(\\)'}}, {ad: 'k6-bul', bitti: {kod: 'getString\\(\\\\"sahip'}}, {ad: 'k6-gonder', bitti: {kod: '\\.send\\('}},
        {ad: 'k4-npc', bitti: [{panel: 'kayit/kurt'}, {kod: '"hasarAldi":\\[\\{'}]}, {ad: 'k4-sekme', bitti: [{panel: 'alan/hasarAldi'}, {panel: 'blok+'}, {kod: '"hasarAldi":\\[\\{'}]}, {ad: 'k6-hasar', bitti: [{panel: 'blok+'}, {kod: '"hasarAldi":\\[\\{'}]}, {ad: 'k4-ekle', bitti: {kod: '"hasarAldi":\\[\\{'}}, {ad: 'k6-sec', bitti: {kod: '"hasarAldi":\\[\\{[^\\]]*"ad":"kurt_haber"'}},
        {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k6-vur', bitti: {kod: '^$'}},
      ],
      durum: [
        HATA('s6-hata'),
        {kod: 'defter\\.setString\\(\\\\"sahip', ad: 's6-defter'}, {kod: 'setString\\(\\\\"sahip\\\\", *p\\.getName', ad: 's6-ad'}, {neden: 'Canı 23', ad: 's6-erken'}, {neden: 'Kerem', ad: 's6-herkes'}, {kod: 'kurt\\.send\\(', ad: 's6-kurda'}, {kod: '"hasarAldi":\\[\\{[^\\]]*"ad":""', ad: 's4-secilmedi'},
        {kod: '"(oldu|etkilesim|baslatma|tik)":\\[\\{', yok: '"hasarAldi":\\[\\{', ad: 's6-olay'}, {kod: '"hasarAldi":\\[\\{', neden: 'sahip satırı yok', ad: 's6-sahip'}, {kod: '"hasarAldi":\\[\\{', yok: 'yaralı', ad: 's6-yazi'}, {kod: 'getHp\\(\\).*\\.send\\(', yok: '"hasarAldi":\\[\\{', ad: 's6-bagla', iyi: true}, {kod: '"hasarAldi":\\[\\{', neden: 'mesajı gelmedi', ad: 's6-gec'},
      ],
    },
    7: {dogru: ['s7-dogru']},
  },
  tepki: {
    // ---- Ortak yönlendirmeler ----
    'k-panel': {c: ['İlk iş paneli açmak. Oyunun altındaki düğmeye bas.'], i: [['@0:oyunun', 'fare', 'panel:panelAc'], ['@0:oyunun', 'isaret', 'panel:panelAc']]},
    'k-kapat': {c: ['Kod yerinde. Paneli kapat, kendisi kaydolur.'], i: [['@0:kapat', 'fare', 'panel:kapat'], ['@0:kapat', 'isaret', 'panel:kapat']]},
    'k-cal': {c: ['Her şey hazır. Düdüğe sağ tıkla ve kurdunu gör.'], i: [['@0:düdüğe', 'fare', 'panel:esyaSag'], ['@0:düdüğe', 'isaret', 'panel:esyaSag']]},
    // ---- 1. Düdük çalınca gelsin ----
    's1-dogru': {c: ['Kurt geldi, adı da üstünde! Onu panelden sen koymadın, scriptin çağırdı.'], i: [['@0', 'kamera', ARKA, 0.9], ['@0', 'kutla', 'oyun']]},
    'k1-dogur': {c: ['Yorum satırının yerine kurdu doğuran emri yaz. Örneği soldaki metinde, oyuncunun yeri de üst satırda hazır.'], i: [['@0:yorum', 'fare', '6:'], ['@0:soldaki', 'fare', 'metin']]},
    'k1-ad': {c: ['Kurt doğuyor. Altındaki satırda ona ad ver, içinde oyuncunun adı olsun.'], i: [['@0:altındaki', 'fare', 'editor']]},
    's1-uzak': {c: ['Kurt doğdu ama çok uzakta. Yerini oyuncunun konumundan al, ilk sayıya da bir ekle.'], i: [['@0:yerini', 'fare', 'panel:panelAc']]},
    's1-ic': {c: ['Kurt tam senin içinde doğdu. İlk sayıya bir ekle, yanında dursun.'], i: [['@0:ilk', 'fare', 'panel:panelAc']]},
    's1-kimlik': {c: ['Düdük çaldı ama gelen yok. Kimliği tırnak içinde ve küçük harfle kurt yaz.'], i: [['@0:kimliği', 'fare', 'panel:panelAc']]},
    's1-benim': {c: ['Bu satır oyuncunun adını değiştirmeye çalışıyor. Noktanın önünde kurt kutusu olmalı.'], i: [['@0:noktanın', 'fare', 'panel:panelAc']]},
    's1-parantez': {c: ['Adı soran emrin sonunda parantezler eksik. Onları ekleyince ad gelir.'], i: [['@0:parantezler', 'fare', 'panel:panelAc']]},
    's1-tirnak': {c: ['Emir tırnağın içinde kalmış, olduğu gibi ad olmuş. Tırnağı kapat ve artıyla ekle.'], i: [['@0:tırnağı', 'fare', 'panel:panelAc']]},
    's1-ad': {c: ['Kurdun bir adı oldu, ama sahibi belli değil. Adın içine oyuncunun adını da ekle.'], i: [['@0:adın', 'fare', 'panel:panelAc']]},
    's1-adsiz': {c: ['Kurt geliyor, en zor kısmı bitti! Şimdi altına ad veren satırı yaz.'], i: [['@0:altına', 'fare', 'panel:panelAc']]},
    's1-hata': {c: ['Satır çalışırken takıldı. Çağıran dünyadır, başta tırnak içinde küçük harfle kurt, sonra üç sayı gelir.'], i: [['@0:çağıran', 'fare', '$yer']]},
    's1-goster': {gosteri: true, kurulum: G1, panel: 'scripts/duduk', ortam: O1, c: [
      ['Yorumun yerine kurdu doğuran emri yazıyorum.', null, 0.2], ['Altına adını veren satır geliyor.', null, 0.2], ['Kapatıp düdüğü çalıyorum. Kurt yanımda!', null, 0.2],
    ], i: [['@0:yorumun', 'degistir', 6, NOT1, '    ' + DOG], ['@1:altına', 'yaz', 7, '    ' + AD], ['@2:kapatıp', 'panelkapat'], ['@2:kapatıp', 'kamera', ARKA, 1], ['@2:çalıyorum', 'panelbas', 'esyaSag'], ['@2:yanımda', 'fare', 'oyun']]},
    // ---- 2. Peşinden gelsin ----
    's2-dogru': {c: ['Kurt artık seni tanıyor. Yürü, dön, koş, hep yanında!'], i: [['@0', 'kutla', 'oyun'], ['@0:yürü', 'fare', 'panel:yer/0']]},
    'k2-izle': {c: ['Ad satırının altına bir satır ekle. Kurt, oyuncunun kimlik numarasını izlesin.'], i: [['@0:ad', 'fare', '7:setName'], ['@0:kurt', 'fare', 'metin']]},
    'k2-cal': {c: ['Şimdi düdüğü çal, sonra kuyunun arkasına yürü.'], i: [['@0:düdüğü', 'fare', 'panel:esyaSag'], ['@0:düdüğü', 'isaret', 'panel:esyaSag'], ['@0:kuyunun', 'fare', 'panel:yer/0']]},
    's2-kendisi': {c: ['Oyuncunun kendisini vermişsin, emir ise yazı istiyor. Hata da çıkmaz, kurt yerinde kalır. Kimlik numarasını ver.'], i: [['@0:kimlik', 'fare', 'panel:panelAc']]},
    's2-yakin': {c: ['Kurt geliyor, ama yanından Kerem geçince onun peşine takılıyor. Sahibinin kimlik numarasını ver.'], i: [['@0:sahibinin', 'fare', 'panel:panelAc']]},
    's2-bos': {c: ['Boş yazı, izlemeyi bırak demektir. İçine oyuncunun kimlik numarası gelmeli.'], i: [['@0:içine', 'fare', 'panel:panelAc']]},
    's2-tirnak': {c: ['Tırnak içindeki yazı olduğu gibi aranır. Tırnakları kaldır, numarayı emir getirsin.'], i: [['@0:tırnakları', 'fare', 'panel:panelAc']]},
    's2-parantez': {c: ['Numarayı soran emrin sonunda parantezler eksik. Ekle, kurt yola çıksın.'], i: [['@0:ekle', 'fare', 'panel:panelAc']]},
    's2-kendi': {c: ['Kurt kendi peşine düştü, o yüzden kıpırdamıyor. İçeride oyuncunun numarası olmalı.'], i: [['@0:içeride', 'fare', 'panel:panelAc']]},
    's2-hata': {c: ['Bu satır çalışırken takıldı. İzleyen kurttur, noktanın önünde o durur. Parantezin içinde de kimi izleyeceği.'], i: [['@0:izleyen', 'fare', '$yer']]},
    's2-goster': {gosteri: true, kurulum: G2, panel: 'scripts/duduk', ortam: OY, c: [
      ['Son satırın altına izleme emrini yazıyorum. İçine sahibinin numarası geliyor.', null, 0.2], ['Kapatıp çağırıyorum ve yürüyorum. Peşimde!', null, 0.2],
    ], i: [['@0:altına', 'ekle', 7, '    ' + IZLE], ['@1:kapatıp', 'panelkapat'], ['@1:kapatıp', 'kamera', ARKA, 1], ['@1:çağırıyorum', 'panelbas', 'esyaSag'], ['@1:yürüyorum', 'panelbas', 'yer/0'], ['@1:yürüyorum+12', 'kamera', KUYU, 1.6, ARKA], ['@1:peşimde', 'fare', 'oyun']]},
    // ---- 3. Bir daha çalınca gitsin ----
    's3-dogru': {c: ['Geldi, gitti, yine geldi. Yüz kere çalsan da köyde en çok bir kurdun olur!'], i: [['@0', 'kutla', 'oyun']]},
    'k3-yaz': {c: ['En alttan başla. Defteri al ve yeni kurdun kimlik numarasını kurt satırına yaz.'], i: [['@0:alttan', 'fare', '8:kurt.follow'], ['@0:defteri', 'fare', 'metin']]},
    'k3-oku': {c: ['Yazdık. Şimdi en başta, doğurmadan evvel, o satırı defterden oku.'], i: [['@0:başta', 'fare', '3:var p']]},
    'k3-bul': {c: ['Numara elinde. Doluysa sunucudan kurdu bul, boşsa kutuya boş koy.'], i: [['@0:numara', 'fare', 'metin']]},
    'k3-sil': {c: ['Eski kurt bulunduysa onu dünyadan kaldır, defterdeki satırını da sil.'], i: [['@0:eski', 'fare', 'editor']]},
    'k3-dur': {c: ['Kaldırdıktan sonra script durmalı. Yoksa aşağı iner ve yenisini doğurur.'], i: [['@0:durmalı', 'fare', 'editor']]},
    'k3-cal': {c: ['Şimdi düdüğü çal. Gelsin, gitsin, bir daha gelsin.'], i: [['@0:düdüğü', 'fare', 'panel:esyaSag'], ['@0:düdüğü', 'isaret', 'panel:esyaSag']]},
    's3-seninki': {c: ['Deftere kurdun değil, senin numaran yazılmış. İkinci çalışta kurt yerine seni buluyor.'], i: [['@0:deftere', 'fare', 'panel:panelAc']]},
    's3-silme': {c: ['Eski kurt bulundu ama hâlâ orada. Onu dünyadan kaldıran emri de yaz.'], i: [['@0:kaldıran', 'fare', 'panel:panelAc']]},
    's3-dur': {c: ['Eskisi gitti, aynı anda yenisi geldi. Kaldırdıktan sonra scripti orada bitir.'], i: [['@0:kaldırdıktan', 'fare', 'panel:panelAc']]},
    's3-olu': {c: ['Kurt ölünce düdük takılıyor. Defterde satır duruyor diye kurt var sanma, bulunan kurda bak.'], i: [['@0:bulunan', 'fare', 'panel:panelAc']]},
    's3-gelmedi': {c: ['İlk çalışta kurt gelmedi, script erken duruyor. Durma emri eski kurt varsa çalışmalı.'], i: [['@0:durma', 'fare', 'panel:panelAc']]},
    's3-ara': {c: ['Numara deftere yazılıyor, güzel! Şimdi en başta onu oku ve eski kurdu ara.'], i: [['@0:başta', 'fare', 'panel:panelAc']]},
    's3-yazma': {c: ['Arıyorsun ama defterde numara yok. Yeni kurt doğunca kimliğini deftere yaz.'], i: [['@0:yeni', 'fare', 'panel:panelAc']]},
    's3-satir': {c: ['Yazdığın satırla okuduğun satırın adı aynı olmalı. İkisinde de kurt yazsın.'], i: [['@0:ikisinde', 'fare', 'panel:panelAc']]},
    's3-basla': {c: ['Her çalışta bir kurt daha geliyor. Kurdun kimliğini deftere yazmakla başla.'], i: [['@0:kurdun', 'fare', 'panel:panelAc']]},
    's3-hata': {c: ['Script takıldı. İlk çalışta defter boştur, boş numara aranmaz. Numara varsa ara, bulunduysa kaldır.'], i: [['@0:numara', 'fare', '$yer']]},
    's3-goster': {gosteri: true, kurulum: G3, panel: 'scripts/duduk', ortam: O1, c: [
      ['En alta, yeni kurdun numarasını deftere yazan satırı koyuyorum.', null, 0.2], ['Başa dönüyorum. Defteri alıp numarayı okuyorum ve eski kurdu arıyorum.', null, 0.2], ['Bulunduysa kaldırıyorum ve burada duruyorum.', null, 0.2],
      ['Kapatıp çalıyorum. Geldi. Bir daha, gitti!', null, 0.2],
    ], i: [
      ['@0:alta', 'ekle', 8, '    ' + YAZ], ['@1:başa', 'degistir', 4, KP, DEF], ['@1:numarayı', 'yaz', 5, `    ${ID}\n    ${ESKI}\n`], ['@2:bulunduysa', 'yaz', 7, `\n${EGER.slice(0, 5).map((x) => '    ' + x).join('\n')}`], ['@2:burada', 'yaz', 12, `\n${EGER.slice(5).map((x) => '    ' + x).join('\n')}\n\n    ${KP}`],
      ['@3:kapatıp', 'panelkapat'], ['@3:kapatıp', 'kamera', ARKA, 1], ['@3:çalıyorum', 'panelbas', 'esyaSag'], ['@3:daha', 'panelbas', 'esyaSag'], ['@3:gitti', 'fare', 'oyun'],
    ]},
    // ---- 4. Sahibini korusun ----
    's4-dogru': {c: ['Gördü, koştu, vurdu! Hedef bitince de yine senin yanına döndü.'], i: [['@0', 'kamera', ARKA, 0.8], ['@0', 'kutla', 'oyun']]},
    'k4-gez': {c: [['kurt_koru scriptini aç. Yorum satırının yerine, yakındakileri baştan sona gezen bir döngü yaz.', 'Kurt koru scriptini aç. Yorum satırının yerine, yakındakileri baştan sona gezen bir döngü yaz.']], i: [['@0:yorum', 'fare', 'editor']]},
    'k4-tur': {c: ['Döngü hazır. İçinde sıradakinin türüne bak, zombi mi diye sor.'], i: [['@0:içinde', 'fare', 'editor']]},
    'k4-hedef': {c: ['Zombiyi bulunca onu kurda hedef göster, sonra dur. Bir hedef yeter.'], i: [['@0:hedef', 'fare', 'metin']]},
    'k4-npc': {c: [N('Kod hazır, şimdi bağlayalım. Panelde NPC bölümüne geç ve kurdu aç.')], i: [['@0:bölümüne', 'fare', 'panel:bolum/npcs'], ['@0:bölümüne', 'isaret', 'panel:bolum/npcs']]},
    'k4-sekme': {c: ['Üstteki sekmelerden davranışı aç, tetikleyiciler orada.'], i: [['@0:davranışı', 'fare', 'panel:sekme/5'], ['@0:davranışı', 'isaret', 'panel:sekme/5']]},
    'k4-tik': {c: ['Biraz aşağı kaydır ve tik tetikleyicisine bas. Kurt yaşadıkça çalışan yer orası.'], i: [['@0:tik', 'fare', 'panel:alan/tik'], ['@0:tik', 'isaret', 'panel:alan/tik']]},
    'k4-ekle': {c: ['Ekle düğmesine bas ve türlerden scripti seç.'], i: [['@0:ekle', 'fare', 'panel:blok+'], ['@0:ekle', 'isaret', 'panel:blok+']]},
    'k4-sec': {c: [['Script kutusundan kurt_koru adını seç.', 'Script kutusundan kurt koru adını seç.']], i: [['@0:kutusundan', 'fare', 'panel:alan/ad'], ['@0:kutusundan', 'isaret', 'panel:alan/ad']]},
    'k4-siklik': {c: ['Sıklık kutusuna on yaz. Böylece saniyede yirmi değil, iki kez bakar.'], i: [['@0:sıklık', 'fare', 'panel:alan/siklik'], ['@0:sıklık', 'isaret', 'panel:alan/siklik']]},
    'k4-cagir': {c: ['Her şey bağlandı. Düdüğü çal ve kurdu izle.'], i: [['@0:düdüğü', 'fare', 'panel:esyaSag'], ['@0:düdüğü', 'isaret', 'panel:esyaSag']]},
    's4-secilmedi': {c: ['Script bloğu eklenmiş ama hangi script olduğu seçilmemiş. Aynı satırı aç ve kutudan seç.'], i: [['@0:aynı', 'fare', 'panel:panelAc']]},
    's4-baska': {c: ['Script başka bir olaya bağlanmış. Kurt hep nöbette olsun diye tik tetikleyicisi gerekiyor.'], i: [['@0:tik', 'fare', 'panel:panelAc']]},
    's4-siklik': {c: ['Kurt zombiyi yeniyor, ama saniyede yirmi kez arıyor. Bloğun sıklık kutusuna on yaz.'], i: [['@0:bloğun', 'fare', 'panel:panelAc']]},
    's4-tur': {c: ['Kurt zombi olmayanlara da saldırıyor. Hedef göstermeden türüne bak.'], i: [['@0:türüne', 'fare', 'panel:panelAc']]},
    's4-dondu': {c: [['Sunucu kilitlendi. Tik satırında düdük scripti varsa her kurt yeni kurt doğurur. Kutudan kurt_koru adını seç, sonra sayfayı yenile.', 'Sunucu kilitlendi. Tik satırında düdük scripti varsa her kurt yeni kurt doğurur. Kutudan kurt koru adını seç, sonra sayfayı yenile.']], i: [['@0:kutudan', 'fare', 'panel:panelAc']]},
    's4-kimlik': {c: ['Türün adı eksik kalmış. Başında minecraft ve iki nokta olmalı, yoksa hiçbiri uymaz.'], i: [['@0:başında', 'fare', 'panel:panelAc']]},
    's4-hedef': {c: ['Hedef olarak tek bir canlı verilmeli. Köşeli parantezle listeden sıradakini seç.'], i: [['@0:köşeli', 'fare', 'panel:panelAc']]},
    's4-bos': {c: ['Bağlantı doğru! Şimdi scriptin içine hedef gösteren döngüyü yaz.'], i: [['@0:scriptin', 'fare', 'panel:panelAc']]},
    's4-bagla': {c: ['Script hazır, ama onu çalıştıran yok. Kurdun kaydında tik tetikleyicisine bağla.'], i: [['@0:kurdun', 'fare', 'panel:panelAc']]},
    's4-hata': {c: ['Script kurdun içinde takıldı. Sıradaki canlıyı köşeli parantezle al, türünü öyle sor.'], i: [['@0:sıradaki', 'fare', '$yer']]},
    's4-goster': {gosteri: true, kurulum: G4, panel: 'scripts/kurt_koru', ortam: O4, c: [
      ['Yorumun yerine listeyi gezen döngüyü yazıyorum. Zombi mi diye bakıyorum, bulunca hedef gösterip duruyorum.', null, 0.2], ['Kurdun davranış sekmesinde tik satırını açıyorum.', null, 0.2],
      ['Scripti seçiyorum, sıklığa on yazıyorum.', null, 0.2], ['Kapatıp çağırıyorum. Zombiyi gördü!', null, 0.2],
    ], i: [
      ['@0:yorumun', 'degistir', 7, NOT4, '    ' + FOR], ['@0:zombi', 'yaz', 8, `    {\n        ${TUR}\n        {`], ['@0:hedef', 'yaz', 10, `\n            ${HEDEF}\n            return;\n        }\n    }`],
      ['@1:kurdun', 'panelbas', 'bolum/npcs'], ['@1:kurdun', 'panelbas', 'kayit/kurt'], ['@1:davranış', 'panelbas', 'sekme/5'], ['@1:tik', 'panelbas', 'alan/tik'], ['@2:scripti', 'panelbas', 'blok+'], ['@2:scripti', 'panelbas', 'tur/script'], ['@2:seçiyorum', 'panelsec', 'alan/ad', 'kurt_koru'], ['@2:sıklığa', 'panelyaz', 'alan/siklik', '10', 3],
      ['@3:kapatıp', 'panelbas', 'bitti'], ['@3:kapatıp+6', 'panelkapat'], ['@3:kapatıp+6', 'kamera', ARKA, 1], ['@3:çağırıyorum', 'panelbas', 'esyaSag'], ['@3:zombiyi', 'fare', 'oyun'],
    ]},
    // ---- 5. Soru ----
    's5-dogru': {c: ['Doğru! Defter kalıcıdır ve her oyuncunun kendi satırı olur.']},
    's5-degisken': {c: ['Değişken sunucu kapanınca silinir. Üstelik bütün oyuncular aynı kutuyu paylaşır. Kalıcı bir yer düşün.']},
    's5-sunucu': {c: ['Orada tek bir kurt satırı olur. İkinci oyuncu düdüğü çalınca birincinin kurdu sahipsiz kalır.']},
    's5-ipucu': {c: ['İki şey düşün. Sunucu kapanınca kaybolmasın, her oyuncuda ayrı dursun.']},
    // ---- 6. Haber versin ----
    's6-dogru': {c: ['Kurdun sahibini biliyor, haberi yalnız ona veriyor! Düdüğü çal, üç kez vur ve mesajı bekle.'], i: [['@0', 'kutla', 'oyun'], ['@0:düdüğü', 'fare', 'panel:esyaSag'], ['@0:mesajı', 'fare', 'sohbet']]},
    'k6-sahip': {c: ['Düdük scriptinde, izleme satırının altına bir satır ekle. Kurdun defterine sahip adıyla oyuncunun numarasını yaz.'], i: [['@0:izleme', 'fare', '19:follow'], ['@0:kurdun', 'fare', 'metin']]},
    'k6-yeni': {c: [['Sahibi yazıldı. Şimdi ekle düğmesiyle kurt_haber adında yeni bir script aç.', 'Sahibi yazıldı. Şimdi ekle düğmesiyle kurt haber adında yeni bir script aç.']], i: [['@0:ekle', 'fare', 'panel:+'], ['@0:ekle', 'isaret', 'panel:+']]},
    'k6-can': {c: ['İlk satırda kurdu al. Canı ondan çoksa script orada bitsin.'], i: [['@0:ilk', 'fare', 'editor']]},
    'k6-bul': {c: ['Şimdi sahibi bul. Numarası kurdun defterinde, sahip satırında duruyor.'], i: [['@0:numarası', 'fare', 'metin']]},
    'k6-gonder': {c: ['Sahibi bulunduysa ona mesaj gönder. İçinde yaralı sözü geçsin.'], i: [['@0:mesaj', 'fare', 'editor']]},
    'k6-hasar': {c: ['Biraz aşağı kaydır ve hasar alma tetikleyicisine bas. Kurda her vuruşta çalışan yer orası.'], i: [['@0:hasar', 'fare', 'panel:alan/hasarAldi'], ['@0:hasar', 'isaret', 'panel:alan/hasarAldi']]},
    'k6-sec': {c: [['Script kutusundan kurt_haber adını seç.', 'Script kutusundan kurt haber adını seç.']], i: [['@0:kutusundan', 'fare', 'panel:alan/ad'], ['@0:kutusundan', 'isaret', 'panel:alan/ad']]},
    'k6-vur': {c: ['Düdüğü çal, sonra kurda üç kez vur. Can ona inince haber gelmeli.'], i: [['@0:düdüğü', 'fare', 'panel:esyaSag'], ['@0:düdüğü', 'isaret', 'panel:esyaSag']]},
    's6-defter': {c: ['Sahip satırı senin defterine yazılıyor, kurt orayı göremez. Kurdun kendi defterini aç.'], i: [['@0:kurdun', 'fare', 'panel:panelAc']]},
    's6-ad': {c: ['Deftere oyuncunun adı yazılmış. Ad değişebilir, kimlik numarasını yaz.'], i: [['@0:kimlik', 'fare', 'panel:panelAc']]},
    's6-erken': {c: ['Kurdun canı yirmi üçken haber geldi. Can ondan çoksa script hiç konuşmasın.'], i: [['@0:can', 'fare', 'panel:panelAc']]},
    's6-herkes': {c: ['Haber yanındaki Kerem’e de gitti. Mesajı herkese değil, bulduğun sahibine gönder.'], i: [['@0:mesajı', 'fare', 'panel:panelAc']]},
    's6-kurda': {c: ['Mesaj kurda gidiyor, o okuyamaz. Defterden bulduğun sahibine gönder.'], i: [['@0:defterden', 'fare', 'panel:panelAc']]},
    's6-olay': {c: ['Haber scripti başka bir olaya bağlanmış. Kurt vuruş yiyince çalışan, hasar alma tetikleyicisidir.'], i: [['@0:kurt', 'fare', 'panel:panelAc']]},
    's6-sahip': {c: ['Haber hazır ama kime gideceği yazmıyor. Düdük scriptinde kurdun defterine sahip satırını ekle.'], i: [['@0:düdük', 'fare', 'panel:panelAc']]},
    's6-yazi': {c: ['Bağlantı tamam. Mesajın içinde yaralı sözü geçmeli, sahibi durumu anlasın.'], i: [['@0:mesajın', 'fare', 'panel:panelAc']]},
    's6-gec': {c: ['Kurdun canı sekize indi, haber gelmedi. Can on ya da altındaysa mesaj gitmeli, sınırına bak.'], i: [['@0:sınırına', 'fare', 'panel:panelAc']]},
    's6-bagla': {c: ['İki script de hazır! Şimdi haberi kurdun hasar alma tetikleyicisine bağla.'], i: [['@0:kurdun', 'fare', 'panel:panelAc']]},
    's6-hata': {c: ['Bir satır boş kutuyla çalıştı. Kurt doğduktan sonra yaz, sahibi de bulunduysa konuş.'], i: [['@0:kurt', 'fare', '$yer']]},
    's6-goster': {gosteri: true, kurulum: G6, panel: 'scripts/duduk', ortam: O6, c: [
      ['Kurt doğduktan sonra, defterine sahibini yazıyorum.', null, 0.2], ['Yeni bir script açıyorum. Can ondan çoksa susuyor, değilse sahibini bulup yazıyor.', null, 0.2],
      ['Bunu kurdun hasar alma tetikleyicisine bağlıyorum.', null, 0.2], ['Kapatıp çağırıyorum. Üçüncü vuruşta haber geldi!', null, 0.2],
    ], i: [
      ['@0:defterine', 'ekle', 19, '    ' + SAHIP], ['@1:yeni', 'panelbas', '+'], ['@1:script', 'panelyaz', 'ad', 'kurt_haber'], ['@1:açıyorum', 'panelbas', 'tamam'], ['@1:can', 'kod', H6],
      ['@2:bunu', 'panelbas', 'bolum/npcs'], ['@2:kurdun', 'panelbas', 'kayit/kurt'], ['@2:kurdun', 'panelbas', 'sekme/5'], ['@2:hasar', 'panelbas', 'alan/hasarAldi'], ['@2:bağlıyorum', 'panelbas', 'blok+'], ['@2:bağlıyorum', 'panelbas', 'tur/script'], ['@2:bağlıyorum', 'panelsec', 'alan/ad', 'kurt_haber'],
      ['@3:kapatıp', 'panelbas', 'bitti'], ['@3:kapatıp+6', 'panelkapat'], ['@3:kapatıp+6', 'kamera', ARKA, 1], ['@3:çağırıyorum', 'panelbas', 'esyaSag'], ['@3:üçüncü', 'panelbas', 'vur/kurt'], ['@3:üçüncü', 'panelbas', 'vur/kurt'], ['@3:üçüncü', 'panelbas', 'vur/kurt'], ['@3:haber', 'fare', 'sohbet'],
    ]},
    's7-dogru': {c: ['Kurdun gerçek oyunda da yanında! Artık istediğin hayvanı böyle eğitebilirsin.']},
  },
  dene: {
    1: [
      ['k1-dogur', [['ipucu']]], ['k-panel', [KAPAT, ['ipucu']]], ['k-kapat', [AC, ['kod', C1], ['ipucu']]], ['k-cal', [KAPAT, ['ipucu']]], ['s1-uzak', [AC, ['kod', F(P1, KP, '', 'var kurt = c.getWorld().spawnNpc("kurt", 0, 64, 40);', AD)], KAPAT, CAL]], ['s1-ic', kodla(F(P1, KP, '', 'var kurt = c.getWorld().spawnNpc("kurt", k.x, k.y, k.z);', AD))],
      ['s1-kimlik', kodla(F(P1, KP, '', 'var kurt = c.getWorld().spawnNpc("Kurt", k.x + 1, k.y, k.z);'))], ['s1-hata', kodla(F(P1, KP, '', 'var kurt = c.getWorld().spawnNpc("Kurt", k.x + 1, k.y, k.z);', AD))], ['s1-adsiz', kodla(F(P1, KP, '', DOG))], ['k1-ad', [AC, ['ipucu']]],
      ['s1-benim', [['kod', F(P1, KP, '', DOG, AD.replace('kurt.', 'p.'))], KAPAT, CAL]], ['s1-parantez', kodla(F(P1, KP, '', DOG, AD.replace('getName()', 'getName')))], ['s1-tirnak', kodla(F(P1, KP, '', DOG, 'kurt.setName("p.getName()\'in kurdu");'))], ['s1-ad', kodla(F(P1, KP, '', DOG, 'kurt.setName("Karabaş");'))],
      ['parantez', kodla(F(P1, KP, '', DOG.replace(');', ';'), AD))], ['s1-dogru', kodla(C1)],
    ],
    2: [
      ['k2-izle', [['ipucu']]], ['k-panel', [KAPAT, ['ipucu']]], ['k-kapat', [AC, ['kod', C2], ['ipucu']]], ['k2-cal', [KAPAT, ['ipucu']]], ...[['s2-kendisi', 'kurt.follow(p);'], ['s2-yakin', 'kurt.follow("@p");'], ['s2-bos', 'kurt.follow("");'], ['s2-tirnak', 'kurt.follow("p.getUniqueId()");'], ['s2-parantez', 'kurt.follow(p.getUniqueId);'], ['s2-kendi', 'kurt.follow(kurt.getUniqueId());'], ['s2-hata', 'p.follow(kurt);']].map(([a, s]) => [a, kodla(F(P1, KP, '', DOG, AD, s))]),
      ['s2-dogru', kodla(C2)],
    ],
    3: [
      ['k3-yaz', [['ipucu']]], ['k-panel', [KAPAT, ['ipucu']]], ['k-kapat', [AC, ['kod', C3], ['ipucu']]], ['k3-cal', [KAPAT, ['ipucu']]], ['s3-basla', kodla(C2)], ['s3-ara', [AC, ['kod', F(P1, KP, DEF, '', DOG, AD, IZLE, YAZ)], KAPAT, CAL]], ['k3-oku', [AC, ['ipucu']]], ['k3-bul', [['kod', DUDUK({es: '', eg: []})], ['ipucu']]], ['k3-sil', [['kod', DUDUK({eg: []})], ['ipucu']]],
      ['k3-dur', [['kod', DUDUK({eg: EGER.filter((x) => !/return/.test(x))})], ['ipucu']]], ['s3-dur', [KAPAT, CAL]], ['s3-silme', kodla(DUDUK({eg: EGER.filter((x) => !/remove/.test(x))}))], ['s3-seninki', kodla(DUDUK({son: [YAZ.replace('kurt.', 'p.')]}))], ['s3-yazma', kodla(DUDUK({son: []}))], ['s3-satir', kodla(DUDUK({id: ID.replace('kurt', 'köpek')}))],
      ['s3-hata', kodla(DUDUK({es: 'var eski = c.getServer().getEntity(id);'}))], ['s3-olu', kodla(DUDUK({es: 'var eski = id ? c.getServer().getEntity(id) : null;', eg: ['if (id)', '{', '    if (eski) eski.remove();', '    defter.reset("kurt");', '    return;', '}']}))], ['s3-gelmedi', kodla(DUDUK({eg: [...EGER.slice(0, 5), '}', 'return;']}))],
      ['s3-dogru', kodla(C3)],
    ],
    4: [
      ['s4-dondu', [...TIKYOL, ['bas', 'alan/tik'], ['bas', 'blok+'], ['bas', 'tur/script'], ['sec', 'alan/ad', 'duduk'], ['bas', 'bitti'], KAPAT, CAL]], ['k4-gez', [['bas', 'bastan'], ['ipucu']]], ['k-panel', [KAPAT, ['ipucu']]], ['k4-tur', [AC, ['kod', F(...KB, FOR, '{', '}')], ['ipucu']]], ['k4-hedef', [['kod', KORU(TUR, '')], ['ipucu']]], ['s4-bagla', [['kod', K4], KAPAT]], ['k4-npc', [AC, ['ipucu']]],
      ['k4-sekme', [['bas', 'bolum/npcs'], ['bas', 'kayit/kurt'], ['ipucu']]], ['k4-tik', [['bas', 'sekme/5'], ['ipucu']]], ['k4-ekle', [['bas', 'alan/tik'], ['ipucu']]], ['k4-sec', [['bas', 'blok+'], ['bas', 'tur/script'], ['ipucu']]], ['s4-secilmedi', [['bas', 'bitti'], KAPAT]],
      ['k4-siklik', [AC, ...TIKYOL, ['bas', 'alan/tik'], ['sec', 'alan/ad', 'kurt_koru'], ['ipucu']]], ['k-kapat', [['yaz', 'alan/siklik', '10'], ['bas', 'bitti'], ['ipucu']]], ['k4-cagir', [KAPAT, ['ipucu']]], ['s4-siklik', [AC, ...TIKYOL, ['bas', 'alan/tik'], ['yaz', 'alan/siklik', '1'], ['bas', 'bitti'], KAPAT, CAL]],
      ['s4-tur', [AC, ...SCR, ['kod', KORU('if (yakin[i].isLivingBase())')], ...TIKYOL, ['bas', 'alan/tik'], ['yaz', 'alan/siklik', '10'], ['bas', 'bitti'], KAPAT, CAL]], ['s4-kimlik', [AC, ...SCR, ['kod', KORU(TUR.replace('minecraft:', ''))], KAPAT, CAL]], ['s4-hedef', [AC, ...SCR, ['kod', KORU(TUR, 'kurt.setTarget(yakin);')], KAPAT, CAL]],
      ['s4-hata', [AC, ...SCR, ['kod', KORU('if (yakin.getEntityId() === "minecraft:zombie")')], KAPAT, CAL]], ['s4-bos', [AC, ...SCR, ['kod', K0], KAPAT, CAL]],
      ['s4-baska', [AC, ...TIKYOL, ['bas', 'alan/tik'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'alan/etkilesim'], ['bas', 'blok+'], ['bas', 'tur/script'], ['sec', 'alan/ad', 'kurt_koru'], ['bas', 'bitti'], ...SCR, ['kod', K4], KAPAT, CAL]],
      ['s4-dogru', [AC, ...TIKYOL, ['bas', 'alan/etkilesim'], ['bas', 'kaldir'], ['bas', 'bitti'], ['bas', 'alan/tik'], ['bas', 'blok+'], ['bas', 'tur/script'], ['sec', 'alan/ad', 'kurt_koru'], ['yaz', 'alan/siklik', '10'], ['bas', 'bitti'], KAPAT]],
    ],
    5: [['s5-degisken', 1], ['s5-sunucu', 2], ['s5-dogru', 0]],
    6: [
      ['k6-sahip', [['ipucu']]], ['k-panel', [KAPAT, ['ipucu']]], ['s6-defter', [AC, ['kod', DUDUK({son: ['defter.setString("sahip", p.getUniqueId());', YAZ]})], KAPAT, CAL]], ['s6-ad', kodla(DUDUK({son: [SAHIP.replace('getUniqueId', 'getName'), YAZ]}))], ['k6-yeni', [AC, ['kod', C6], ['ipucu']]],
      ['k6-can', [['bas', '+'], ['yaz', 'ad', 'kurt_haber'], ['bas', 'tamam'], ['ipucu']]], ['k6-bul', [['kod', H6.slice(0, 4).concat('}')], ['ipucu']]], ['k6-gonder', [['kod', HABER(undefined, '')], ['ipucu']]], ['s6-bagla', [['kod', H6], KAPAT, CAL]], ['k4-npc', [AC, ['ipucu']]],
      ['s6-olay', [...TIKYOL, ['bas', 'alan/oldu'], ['bas', 'blok+'], ['bas', 'tur/script'], ['sec', 'alan/ad', 'kurt_haber'], ['bas', 'bitti'], KAPAT, CAL]], ['k6-hasar', [AC, ...TIKYOL, ['bas', 'alan/oldu'], ['bas', 'kaldir'], ['bas', 'bitti'], ['ipucu']]], ['k6-sec', [['bas', 'alan/hasarAldi'], ['bas', 'blok+'], ['bas', 'tur/script'], ['ipucu']]],
      ['s4-secilmedi', [['bas', 'bitti'], KAPAT, CAL]], ['s6-erken', [AC, ['bas', 'bolum/scripts'], ['bas', 'kayit/kurt_haber'], ['kod', HABER('')], ...TIKYOL, ['bas', 'alan/hasarAldi'], ['sec', 'alan/ad', 'kurt_haber'], ['bas', 'bitti'], KAPAT, CAL]],
      ...[['s6-herkes', HABER(undefined, 'if (sahip) c.send("§cKurdun yaralı!");')], ['s6-kurda', HABER(undefined, 'if (sahip) kurt.send("§cKurdun yaralı!");')], ['s6-yazi', HABER(undefined, 'if (sahip) sahip.send("§cDikkat!");')], ['s6-gec', HABER('if (kurt.getHp() > 5) return;')]].map(([a, k]) => [a, [AC, ['bas', 'bolum/scripts'], ['bas', 'kayit/kurt_haber'], ['kod', k], KAPAT, CAL]]),
      ['k6-vur', [['ipucu']]], ['s6-hata', [AC, ['bas', 'bolum/scripts'], ['bas', 'kayit/duduk'], ['kod', F(P1, SAHIP, ...C3.slice(3, -1).map((x) => x.slice(4)))], KAPAT, CAL]],
      ['s6-sahip', [AC, ['bas', 'kayit/duduk'], ['kod', C3], ['bas', 'kayit/kurt_haber'], ['kod', H6], KAPAT, CAL]], ['s6-dogru', [AC, ['bas', 'kayit/duduk'], ['kod', C6], KAPAT]],
    ],
  },
});
