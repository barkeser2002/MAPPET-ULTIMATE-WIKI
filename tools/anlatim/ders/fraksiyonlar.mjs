// 46. ders: fraksiyonlar. İki taraf, puan ve eşik, öldürene ödül, köylüye vurana ceza, dosta indirim. Biçim: ../OKU.md (panel adımları)
import {GIRIS, OZET} from './sahne/arac.mjs';
/** Altyazıda NPC yazar, ses harf harf okur */
const N = (t, sn) => [t, t.replace(/NPC['’]?/g, 'en pi si'), ...(sn === undefined ? [] : [sn])];
// ---- Adımların başı ve bitmiş hâlleri (dersteki kurulumla aynı) ----
const FRED = (ad) => `{Name:"blockbuster.fred",Skin:"b.a:fred/skins/${ad}.png"}`, HAYVAN = (ad) => `{Name:"minecraft:${ad}"}`;
const HAL = (morph, isim, ek) => ({durumlar: {default: {morph, hiz: 1, baslatma: [{tur: 'script', satirici: true, kod: `c.getSubject().setName("${isim}");`}], ...ek}}});
const MUH = (hasar) => HAL(FRED('muhafiz'), '§9Muhafız', {enCokCan: 40, hasar, hasarGecikme: 20, fraksiyon: 'koylu'}), HAY = (ek) => HAL(FRED('haydut'), '§cHaydut', {enCokCan: 14, hasar: 1, hasarGecikme: 20, ...ek});
const ESIK = (...l) => l.map(([puan, tutum, baslik, renk]) => ({puan, tutum, baslik, renk})), UC = ESIK([30, 'aggressive', 'Düşman', '#ee2222'], [100, 'passive', 'Yabancı', '#aaaaaa'], [1000, 'friendly', 'Dost', '#22ee22']);
const KOYLU = (ek) => ({baslik: '§aKöylüler', renk: '#7fae5a', puan: 50, ...ek}), HAYDUT = (ek) => ({baslik: '§cHaydutlar', renk: '#cc3333', iliski: {koylu: 'aggressive'}, ...ek});
const IKI = {koylu: KOYLU({iliski: {haydut: 'aggressive'}, esik: UC}), haydut: HAYDUT({oyuncu: 'aggressive'})}, KILIC = {0: {id: 'stone_sword', ad: '', lore: []}}, YER = (...l) => l.map(([npc, x, z]) => ({npc, x, z}));
const G1 = {factions: {koylu: KOYLU()}, npcs: {muhafiz: MUH(4), haydut: HAY()}, canlilar: YER(['muhafiz', -4.5, 9.5], ['haydut', 5.5, 9.5])};
const G1B = {factions: {koylu: KOYLU({iliski: {haydut: 'aggressive'}}), haydut: HAYDUT()}, npcs: {muhafiz: MUH(1), haydut: HAY({fraksiyon: 'haydut'})}, canlilar: YER(['muhafiz', -5.5, 4.5], ['haydut', 6.5, 4.5])};
const G2 = {factions: {koylu: KOYLU({iliski: {haydut: 'aggressive'}}), haydut: HAYDUT()}, npcs: {muhafiz: MUH(1)}, canlilar: YER(['muhafiz', -4.5, 9.5])};
const G4 = {items: KILIC, factions: IKI, npcs: {haydut: HAY({fraksiyon: 'haydut', dolas: true, dogar: true, dogGecikme: 60}), muhafiz: MUH(1)}, canlilar: YER(['haydut', 3.5, 8.5])};
const SUC = ['function main(c)', '{', '    var kurban = c.getSubject();', '    var vuran = c.getObject();', '', '}'];
const E1 = '    if (!kurban || !kurban.isNpc()) return;', E2 = '    if (kurban.getFaction() !== "koylu") return;', E3 = '    if (!vuran || !vuran.isPlayer()) return;', CEZA = '    c.executeCommand("/mp faction add " + vuran.getName() + " koylu -30");', AKS = '    vuran.sendActionBar("§cKöylüler bunu unutmayacak.");';
const S5 = (...l) => [...SUC.slice(0, 5), ...l, '}'], SUC2 = S5(E1, E2, E3, '', CEZA, AKS);
/** Sonuç gösterisinin scripti: taklit oyunda isNpc yalnız NPC'de var, muhafız oyuncuya vurunca sohbete hata yazıyor. Burada oyuncu sorularak geçilir. */
const SUC0 = S5(E1.replace('!kurban.isNpc()', 'kurban.isPlayer()'), E2, E3, '', CEZA, AKS);
const G5 = (l, yer = [['koylu', 3.5, 7.5], ['muhafiz', -4.5, 9.5]]) => ({
  items: KILIC, factions: IKI, npcs: {koylu: HAL(FRED('koylu'), '§aKöylü Hasan', {enCokCan: 30, hasar: 0, fraksiyon: 'koylu', dolas: true}), muhafiz: MUH(1), haydut: HAY({fraksiyon: 'haydut'})},
  canlilar: YER(...yer), scripts: {suc: l.join('\n')}, settings: {entity_damaged: [{tur: 'script', ad: 'suc', fonksiyon: ''}]},
});
const NOT7 = '    // İtibar 100 ya da üstüyse fiyat 7 olsun', IND = '    if (defter.getNumber("factions.koylu") >= 100) fiyat = 7;';
const SATICI = (l) => ['var FIYAT = 10;', '', 'function main(c)', '{', '    var p = c.getObject();', '    var defter = p.getStates();', '    var fiyat = FIYAT;', '', ...[l].flat(), '', '    if (defter.getNumber("altin") < fiyat)', '    {', '        p.send("§7Tüccar: §fBu kalkan " + fiyat + " altın. Paran yetmiyor.");', '        return;', '    }', '',
  '    defter.add("altin", -fiyat);', '    p.giveItem(mappet.createItem("minecraft:shield"));', '    p.send("§7Tüccar: §f" + fiyat + " altın aldım. Güle güle kullan.");', '}'];
const GEC7 = SATICI(NOT7).flatMap((x) => (x.startsWith('    defter.add') ? [IND, x] : [x]));
const G7 = {factions: {koylu: IKI.koylu}, npcs: {tuccar: HAL(FRED('tuccar'), '§6Tüccar', {yenilmez: true, bak: true, etkilesim: [{tur: 'script', ad: 'satici', fonksiyon: ''}]})}, canlilar: YER(['tuccar', 0.5, 6.5]), scripts: {satici: SATICI(NOT7).join('\n')}};
// ---- Dünyalar (adımların ortam satırı) ----
const M = {dunya: 'meydan', konum: [0.5, 3.5]};
const O1 = {...M, kip: 1, kontrol: ['cagir:muhafiz', 'cagir:haydut'], konum: [0.5, 1.5], koy: {muhafiz: [-4.5, 9.5], haydut: [5.5, 9.5]}}, O2 = {...M, kip: 0, kontrol: ['gunluk', 'sohbet', 'cagir:muhafiz'], koy: {muhafiz: [-4.5, 9.5]}, defterGoster: true};
const O4 = {...M, kip: 0, kontrol: ['npcVur', 'gunluk', 'sohbet', 'cagir:haydut'], koy: {haydut: [3.5, 8.5]}, defterGoster: true, oyuncular: ['Ece']}, O5 = {...M, kip: 0, kontrol: ['npcVur', 'gunluk', 'sohbet'], defterGoster: true}, O7 = {...M, kip: 0, kontrol: ['npc', 'sohbet', 'gunluk'], defterGoster: true, defter: {altin: 20, 'factions.koylu': 90}};
// ---- Anlatıcının kendi takımları: köpekler, kediler, bir de hortlak ----
const KOPEK = HAL(HAYVAN('wolf'), '§6Köpek', {enCokCan: 40, hasar: 1, hasarGecikme: 20, fraksiyon: 'kopekler'}), KEDI = HAL(HAYVAN('ocelot'), '§eKedi', {enCokCan: 40, hasar: 1, hasarGecikme: 20}), KOPEKLER = (ek) => ({baslik: '§6Köpekler', renk: '#d8932f', puan: 50, ...ek});
const K1 = {factions: {kopekler: KOPEKLER()}, npcs: {kopek: KOPEK, kedi: KEDI}, canlilar: YER(['kopek', -3.5, 4.5], ['kedi', 4.5, 4.5])}, OK1 = {...O1, kontrol: ['cagir:kopek', 'cagir:kedi'], konum: [0.5, -0.5], koy: {kopek: [-3.5, 4.5], kedi: [4.5, 4.5]}};
const K2 = {factions: {kopekler: KOPEKLER({esik: ESIK([100, 'aggressive', 'Hostile', '#ee2222'], [150, 'passive', 'Meraklı', '#aaaaaa'], [1000, 'friendly', 'Dost', '#22ee22'])})}, npcs: {kopek: KOPEK}, canlilar: YER(['kopek', 2.5, 5.5])}, OK2 = {...O2, konum: [0.5, 0.5], kontrol: ['gunluk', 'sohbet']};
const K4 = {items: KILIC, factions: {kopekler: KOPEKLER()}, npcs: {hortlak: HAL(HAYVAN('zombie'), '§2Hortlak', {enCokCan: 7, hasar: 1})}, canlilar: YER(['hortlak', 1.5, 4.5])}, OK4 = {...O4, konum: [0.5, 0.5], kontrol: ['npcVur', 'gunluk', 'cagir:hortlak'], koy: {hortlak: [1.5, 4.5]}, oyuncular: [{ad: 'Ece', x: -1.6, z: 4.6, yaw: -100}]};
const K5 = {items: KILIC, factions: {kopekler: KOPEKLER()}, npcs: {kopek: KOPEK}, canlilar: YER(['kopek', 2.4, 3.6]), settings: {entity_damaged: [{tur: 'script', ad: 'izle', fonksiyon: ''}]}, scripts: {izle: [...SUC.slice(0, 5), '    vuran.send("§e" + kurban.getName() + " §fvuruldu");', '}'].join('\n')}}, OK5 = {...O5, kip: 1, konum: [0.5, 0.5], kontrol: ['npcVur', 'vur'], defterGoster: false, varliklar: [['zombie', -0.9, 2.4], ['zombie', -2.2, 3]]};
/** Oyunda bakış: karşıdan, bir de kuyunun yanından (iki taraf kuyunun arkasında buluşur) */
const ON = {x: 0.5, z: -1.5, yon: 0, egim: 9}, YAN = {x: 5.5, z: 4, yon: 42, egim: 9};
// ---- Canlandırma parçaları ----
const KURT = (o) => ({tur: 'wolf', ...o}), PISI = (o) => ({tur: 'ocelot', ...o}), ASKER = (o) => ({tur: 'player', el: 'iron_sword', ...o}), ESKIYA = (o) => ({tur: 'vindication_illager', ...o});
/** Yan yana üç pencere, altında yazısı: [ad, zaman, yazı, yazının zamanı, renk, oyun ayarları] */
const PEN = (l, bit) => l.flatMap(([ad, an, yazi, yan, r, o], i) => [{t: 'oyun', x: 90 + i * 590, y: 90, w: 560, h: 620, olcek: 0.94, ad, bak: [[0, 0.2, 1.4, 0, 9]], goster: an, gizle: bit, ...o}, {t: 'buyuk', x: 90 + i * 590, w: 560, y: 740, yazi, punto: 60, an: yan, son: bit, r}]);
// ---- Kurulumun JSON yazısında aranacak yerler ----
const TT = '\\\\"', FR = (ad) => `"${ad}":\\{"baslik"(?:(?!"iliski").)*"iliski":\\{[^}]*`, H = FR('haydut') + '"koylu":"', KY = FR('koylu') + '"haydut":"', BAGLI = '"haydut":\\{"durumlar"(?:(?!"canlilar"|"muhafiz":).)*"fraksiyon":"';
const ES = '"koylu":\\{"baslik"(?:(?!"esik").)*"esik":\\[', BIR = '\\{[^}]*\\},', OL = '"haydut":\\{"durumlar"(?:(?!"canlilar"|"muhafiz":|"oldu").)*"oldu":\\[', KOM = OL + '[^\\]]*"komut":"', SOR = 'getNumber\\(' + TT;
/** Eşik düğmesi açıksa bir daha basmaz (açık kalan eşikler yeni adımda da açık geliyor) */
const ESAC = 'esikler"][aria-expanded="false';
// Denemelerde sık geçen işler
const AC = ['bas', 'panelAc'], KP = ['bas', 'kapat'], IP = ['ipucu'], ESK = (i, ad, x) => [ad === 'tutum' ? 'sec' : 'yaz', `esik/${i}/alan/${ad}`, x], KMT = (x) => ['yaz', 'alan/komut', x], OLAC = [AC, ['bas', 'alan/oldu']], SOH = (x) => ['sohbet', x];

export default {
  slug: 'fraksiyonlar', no: 46, seviye: 'orta', baslik: 'Fraksiyonlar',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 1, kurulum: G1B, ortam: {...O1, konum: [0.5, -1]}, duzen: 'oyun', on: 0.4, art: 1.4, c: [
      'Bu dersin sonunda köyde iki taraf olacak.',
      ['Muhafız ile haydut birbirini görünce kapışıyor. Kimse onlara saldır demedi.', null, 0.2],
    ], i: [['@0', 'kamera', {x: 0.5, z: 0.4, yon: 0, egim: 8}, 5, {x: 0.5, z: -2.5, yon: 0, egim: 8}], ['@1:kapışıyor', 'fare', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 5, kurulum: G5(SUC0, [['koylu', 2.2, 6], ['muhafiz', -3.5, 7]]), ortam: O5, duzen: 'oyun', on: 0.4, art: 1.6, c: [
      ['Köy seni de tanıyor. Bir köylüye vuruyorum.', null, 0.2],
      ['Puanım düştü, muhafız bana döndü!', null, 0.7],
    ], i: [['@0:vuruyorum', 'panelbas', 'vur/koylu'], ['@1:puanım', 'fare', 'defter'], ['@1:muhafız', 'fare', 'oyun'], ['@1:döndü', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: G1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Muhafız ile haydut bugüne kadar yan yana duruyordu. Kimin kimden olduğunu bilmiyorlardı.',
      'İki taraf kuracağız. Köy seni puanla tartacak, iyiliğin artacak, kabahatin düşecek. En sonda dosta indirim var.',
    ], perde: {gorsel: GIRIS(46, 'Orta', 'Fraksiyonlar', [['İki taraf ve tutumları', '@1:taraf'], ['Puan ve eşikler', '@1:puanla'], ['Haydut avına ödül', '@1:iyiliğin'], ['Köylüye vurana ceza', '@1:kabahatin'], ['Dosta indirim', '@1:indirim']])}},
    {ad: 'taraf', kisim: 'anlat', bolum: 'İki taraf', gosteri: true, adim: 1, kurulum: G1, ortam: O1, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Fraksiyon, taraf demektir. Mahalle maçındaki takımlar gibi, aynı formayı giyenler aynı taraftadır.',
      'Her takımın ötekine bir tutumu olur. Saldırgan olan, görünce saldırır.',
      'Pasif olan karışmaz, vurulursa karşılık verir. Dost olan hiç dokunmaz.',
      'Tutum tek yönlüdür. Ben sana kızgınsam, sen bana kızgın olmayabilirsin.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 565, y: 70, w: 790, h: 690, ad: 'Köpekler ve kediler', goster: 4, gizle: '@1-6', bak: [[0, 0, 1.4, 0, 9]], canlilar: [
        KURT({ad: 'Köpekler', x: 1.3, z: 5, yon: -90, salla: ['@0:mahalle']}), KURT({x: 2, z: 6.8, yon: -110}), PISI({ad: 'Kediler', x: -1.2, z: 5, yon: 90, salla: ['@0:mahalle+10']}), PISI({x: -2, z: 6.6, yon: 110})]},
      {t: 'buyuk', x: 565, w: 790, y: 800, yazi: 'İki taraf', punto: 104, r: 'sari', an: '@0:taraf', son: '@1-6'},
      ...PEN([
        ['Saldırgan', '@1-2', 'görünce saldırır', '@1:görünce', 'pembe', {canlilar: [KURT({x: 1.4, z: 6, yon: -90}), PISI({x: -2.4, z: 6, yon: 90, yol: [['@1:saldırgan', -2.4, 6], ['@1:görünce+12', 0.2, 6]], salla: ['@1:saldırır', '@1!', '@2+20']})]}],
        ['Pasif', '@2-4', 'vurulursa döner', '@2:vurulursa', 'mavi', {canlilar: [ASKER({x: 1.8, z: 5.6, yon: -100, salla: ['@2:vurulursa']}), PISI({x: -1.6, z: 6, yon: -90, yol: [['@2:karşılık', -1.6, 6], ['@2:karşılık+16', 0.4, 5.8]], salla: ['@2:karşılık+20', '@2:karşılık+44']})]}],
        ['Dost', '@2:dost-6', 'hiç dokunmaz', '@2:hiç', 'yesil', {canlilar: [ASKER({x: 1.4, z: 6, yon: -100, salla: ['@2:hiç']}), PISI({x: -1, z: 6, yon: 90})]}],
      ], '@3-6'),
      {t: 'kagit', x: 150, y: 170, w: 780, baslik: 'Kedilere göre', gir: '@3-2', goster: '@3-2', isler: [['Köpekler: Saldırgan', '@3:kızgınsam']]},
      {t: 'kagit', x: 990, y: 170, w: 780, baslik: 'Köpeklere göre', gir: '@3:sen', goster: '@3:sen', isler: [['Kediler: Pasif', '@3:olmayabilirsin']]},
      {t: 'buyuk', y: 720, yazi: 'İki takım, iki ayrı tutum', punto: 92, r: 'sari', an: '@3:olmayabilirsin'},
    ]}},
    {ad: 'canli1', gosteri: true, adim: 1, kurulum: K1, ortam: OK1, panel: 'factions/kopekler', duzen: 'oyun', on: 0.5, art: 2, c: [
      ['Köpeklerin takımı hazır. Kediler için de bir fraksiyon ekliyorum.', null, 0.2],
      ['İlişkilerine köpekleri koyuyorum. Pasif geldi, saldırgan yapıyorum.', null, 0.3],
      N('Sırada kedinin NPC kaydı var. Fraksiyon kutusundan takımını seçiyorum.', 0.2),
      ['Dünyadaki kedi eski kalıptan. Kapatıp yeniden koyuyorum.', null, 0.3],
      ['Atıldı! Köpek ancak vurulunca dönüyor, çünkü onun tarafına hiçbir şey yazmadım.', null, 0.6],
    ], i: [
      ['@0:kediler', 'panelbas', '+'], ['@0:fraksiyon', 'panelyaz', 'ad', 'kediler'], ['@0:ekliyorum', 'panelbas', 'tamam'], ['@1:köpekleri', 'panelsec', 'iliski+', 'kopekler'], ['@1:saldırgan', 'panelsec', 'iliski/kopekler', 'aggressive'],
      ['@2:NPC', 'panelbas', 'bolum/npcs'], ['@2:kaydı', 'panelbas', 'kayit/kedi'], ['@2:kutusundan', 'panelsec', 'alan/fraksiyon', 'kediler'], ['@3:kapatıp', 'panelkapat'], ['@3:yeniden', 'panelbas', 'cagir/kedi'], ['@3!', 'kamera', ON, 0.1, ON], ['@4', 'fare', 'oyun'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      N('Sıra sende. Haydut fraksiyonunu kur ve haydut NPC’sini ona bağla.'),
      'Bu kez iki taraf da saldırgan olsun, yani ilişkiyi ikisine de yaz. Sonra haydudu yeniden koy.',
    ], i: [['@0:kur', 'fare', 'panel:+'], ['@0:kur', 'isaret', 'panel:+'], ['@1:ikisine', 'fare', 'gorev'], ['@1:haydudu', 'fare', 'panel:cagir/haydut']]},
    // ---- 2 ve 3: puan ve eşik ----
    {ad: 'esik', kisim: 'anlat', bolum: 'Puan ve eşik', gosteri: true, adim: 2, kurulum: G2, ortam: O2, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Köy sana da bakıyor. Her oyuncu için bir not tutar, adı puan.',
      'Notun ne demek olduğunu eşikler söyler. Eşik, bu sayının altındaysa demektir.',
      'Mappet küçükten büyüğe bakar, uyan ilk satırda durur.',
      'Yirmi puan ilk satırda kalır, düşman. Elli puan ikincide, yabancı. Yüz yirmi puan sona düşer, dost.',
      'Hazır ayarda herkes beş yüz puanla, yani dost başlar. Bizim köy o kadar cömert değil.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 110, y: 110, w: 900, h: 720, ad: 'Köy meydanı', goster: 4, gizle: '@1-6', bak: [[0, 0.1, 1, 0, 6]], canlilar: [{tur: 'player', x: 1.5, z: 5.2, yon: -90}, {tur: 'villager', x: -1, z: 5.6, yon: 125, unlem: '@0:not'}, ASKER({x: -2.8, z: 6.8, yon: 130})]},
      {t: 'kagit', x: 110, y: 230, w: 860, baslik: 'Köyün eşikleri', gir: '@1-2', goster: '@1-2', isler: [['30: Düşman', '@1:eşikler'], ['100: Yabancı', '@1:eşikler+8'], ['1000: Dost', '@1:eşikler+16']], okuma: [[1, '@2:küçükten'], [2, '@2:büyüğe'], [3, '@2:uyan'], [1, '@3:yirmi'], [2, '@3:elli'], [3, '@3:yüz']]},
      {t: 'kutu', x: 1300, y: 240, boy: 300, ad: 'Puan', r: 'sari', gir: '@0:not', goster: '@0:not', deger: [['@0:not', '?'], ['@3:yirmi', '20'], ['@3:elli', '50'], ['@3:yüz', '120'], ['@4:beş', '500']]},
      {t: 'buyuk', x: 1080, w: 740, y: 700, yazi: '30’un altındaysa', punto: 74, r: 'sari', an: '@1:sayının', son: '@3-6'},
      {t: 'buyuk', x: 1080, w: 740, y: 700, yazi: '20: Düşman', punto: 104, r: 'pembe', an: '@3:ilk', son: '@3:elli-4'}, {t: 'buyuk', x: 1080, w: 740, y: 700, yazi: '50: Yabancı', punto: 104, r: 'mavi', an: '@3:ikincide', son: '@3:yüz-4'},
      {t: 'buyuk', x: 1080, w: 740, y: 700, yazi: '120: Dost', punto: 104, r: 'yesil', an: '@3:sona', son: '@4-6'}, {t: 'buyuk', x: 1080, w: 740, y: 700, yazi: 'Baştan dost', punto: 100, r: 'yesil', an: '@4:dost', alt: 'hazır ayar', altAn: '@4:dost+8'},
    ]}},
    {ad: 'canli2', gosteri: true, adim: 2, kurulum: K2, ortam: OK2, panel: 'factions/kopekler', duzen: 'oyun', on: 0.5, art: 1.8, c: [
      ['Köpeklerin eşiklerini açıyorum. İlkini yirmi yapıyorum, adı da Kızgın olsun.', null, 0.2],
      ['Kapatıp sohbetten puanımı on yapıyorum. Köpek hemen bana döndü!', null, 0.4],
      ['İki yüz yapınca bırakıyor. Artık dostuz, günlükte de öyle yazıyor.', null, 0.8],
    ], i: [
      ['@0:açıyorum', 'panelbas', ESAC], ['@0:yirmi', 'panelyaz', 'esik/0/alan/puan', '20', 3], ['@0:kızgın', 'panelyaz', 'esik/0/alan/baslik', 'Kızgın', 7], ['@1:kapatıp', 'panelbas', 'esikler'], ['@1:kapatıp+6', 'panelkapat'],
      ['@1:puanımı', 'sohbetyaz', '/mp faction set @p kopekler 10'], ['@1:köpek', 'fare', 'oyun'], ['@2:iki', 'sohbetyaz', '/mp faction set @p kopekler 200'], ['@2:günlükte', 'panelbas', 'gunluk'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Köyün üç eşiğini görevdeki gibi kur, başlıkları da Türkçe yaz.',
      'Sonra puanını yirmi yap ve muhafıza bak. Ardından yüz yirmi yap, günlüğü aç.',
    ], i: [['@0:eşiğini', 'fare', 'panel:esikler'], ['@0:eşiğini', 'isaret', 'panel:esikler'], ['@0:görevdeki', 'fare', 'gorev'], ['@1:günlüğü', 'fare', 'panel:gunluk']]},
    {ad: 'sira3', bolum: 'Hangi puan hangi kutu', gorev: 3, duzen: 'soru', c: [
      'Şimdi köy sensin. Beş oyuncu geldi, her birini puanına göre yerine koy. Tam sınırda duranlara dikkat.',
    ], i: [['@0:beş', 'fare', 'parca-0'], ['@0:yerine', 'fare', 'kutu-0']]},
    // ---- 4: öldürene ödül ----
    {ad: 'kim', kisim: 'anlat', bolum: 'Haydut avı', gosteri: true, adim: 4, kurulum: G4, ortam: O4, duzen: 'tahta', on: 0.6, art: 1.3, c: [
      'Sıra iyilikte. Haydut ölünce köy sevinsin. Ama kimi sevsin?',
      'En yakındaki oyuncu dersen, kenarda seyreden Ece kazanır.',
      'Ölüm tetikleyicisinde özne haydut, nesne onu öldürendir. Öldürenin adını komuta dolar işareti ve süslü parantezle koyarız.',
      'Muhafız öldürürse oraya Muhafız yazılır. Öyle bir oyuncu yok, komut boşa düşer. Tam istediğimiz gibi.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 90, w: 820, h: 780, ad: 'Haydut avı', goster: 4, bak: [[0, 0.2, 0.4, 0, 7]], canlilar: [
        {tur: 'player', ad: 'Ece', x: -1.9, z: 4.9, yon: 95, unlem: '@1:ece', bit: '@3-6'}, ASKER({ad: 'Sen', x: 1.5, z: 4.6, yon: -90, salla: ['@0:ölünce-6', '@2:öldürendir'], bit: '@3-6'}), ESKIYA({x: -0.5, z: 5, yon: -90, bit: '@0:ölünce+4'}),
        ESKIYA({x: -0.5, z: 5, yon: -90, bas: '@2-4', bit: '@2:öldürendir+4'}), ASKER({ad: 'Muhafız', x: 1.5, z: 4.6, yon: -90, bas: '@3-4', salla: ['@3:öldürürse']}), ESKIYA({x: -0.5, z: 5, yon: -90, bas: '@3-4', bit: '@3:öldürürse+4'})],
        parcacik: [['@0:ölünce+4', 'smoke', -0.5, 65, 5, 16, 0.4, 1], ['@2:öldürendir+4', 'smoke', -0.5, 65, 5, 16, 0.4, 1], ['@3:öldürürse+4', 'smoke', -0.5, 65, 5, 16, 0.4, 1]]},
      {t: 'buyuk', x: 1040, w: 800, y: 300, yazi: 'Kim kazansın?', punto: 104, r: 'sari', an: '@0:kimi', son: '@1-6'},
      {t: 'buyuk', x: 1040, w: 800, y: 270, yazi: '@p', punto: 170, kod: true, r: 'pembe', an: '@1', son: '@2-6', alt: 'en yakındaki: Ece', altAn: '@1:ece'},
      {t: 'buyuk', x: 1040, w: 800, y: 130, yazi: '${object_name}', punto: 84, kod: true, r: 'yesil', an: '@2:öldürenin', son: '@3:boşa-6', alt: 'öldürenin adı', altAn: '@2:adını'},
      {t: 'kutu', x: 1110, y: 360, boy: 270, ad: 'özne', r: 'pembe', gir: '@2-2', goster: '@2-2', gizle: '@3-6', deger: [['@2:özne', 'haydut']]},
      {t: 'kutu', x: 1500, y: 360, boy: 270, ad: 'nesne', r: 'yesil', gir: '@2-2', goster: '@2-2', deger: [['@2:nesne', 'Sen'], ['@3:yazılır', 'Muhafız']]},
      {t: 'buyuk', x: 1040, w: 800, y: 790, yazi: 'puan kimseye gitmez', punto: 68, r: 'mavi', an: '@3:boşa'},
    ]}},
    {ad: 'canli4', gosteri: true, adim: 4, kurulum: K4, ortam: OK4, panel: 'npcs/hortlak', duzen: 'oyun', on: 0.5, art: 1.8, c: [
      ['Bunu bir hortlakla yapalım. Ölünce çalışacak işlere bir komut ekliyorum.', null, 0.2],
      ['Fraksiyona ekle. Kime, öldürene. Hangi tarafta, köpeklerde. Kaç puan, beş.', null, 0.2],
      ['Kapatıp yeniden koyuyorum ve vuruyorum.', null, 0.3],
      ['Elli beş oldu! Beş puan, varsayılan ellinin üstüne geldi. Ece seyretti, almadı.', null, 0.6],
    ], i: [
      ['@0:bunu', 'panelbas', 'sekme/5'], ['@0:ölünce', 'panelbas', 'alan/oldu'], ['@0:komut', 'panelbas', 'blok+'], ['@0:ekliyorum', 'panelbas', 'tur/command'],
      ['@1:fraksiyona', 'panelyaz', 'alan/komut', '/mp faction add '], ['@1:öldürene', 'panelyaz', 'alan/komut', '${object_name} '], ['@1:köpeklerde', 'panelyaz', 'alan/komut', 'kopekler '], ['@1:beş', 'panelyaz', 'alan/komut', '5'],
      ['@2:kapatıp', 'panelbas', 'bitti'], ['@2:kapatıp+6', 'panelkapat'], ['@2:koyuyorum', 'panelbas', 'cagir/hortlak'], ['@2:vuruyorum', 'panelbas', 'vur/hortlak'], ['@3:elli', 'fare', 'defter'], ['@3:elli', 'isaret', 'defter', '@3:ece'], ['@3:ece', 'fare', 'oyun'],
    ]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Haydudu öldüren oyuncu köyden on puan alsın, seyreden almasın.',
      'Komutu yaz, haydudu yeniden koy.',
    ], i: [['@0:öldüren', 'fare', 'panel:sekme/5'], ['@0:öldüren', 'isaret', 'panel:sekme/5'], ['@1:haydudu', 'fare', 'panel:cagir/haydut']]},
    // ---- 5: köylüye vurana ceza ----
    {ad: 'suc', kisim: 'anlat', bolum: 'Köylüye vurursan', gosteri: true, adim: 5, kurulum: G5(SUC), ortam: O5, duzen: 'tahta', on: 0.6, art: 1.3, c: [
      'Kötülüğün de bir bedeli olsun. Köylüye vuran otuz puan kaybetsin.',
      N('NPC’nin kendi hasar tetikleyicisi, kimin vurduğunu söylemez. Sunucu ayarlarındaki hasar olayı söyler.'),
      'Ama o olay dünyadaki herkes için çalışır. Zombi, tavuk, oyuncu, hepsi gelir.',
      N('Biz de kapıya bir bekçi koyarız. Vurulan NPC mi? Köyden mi? Vuran oyuncu mu? Biri hayırsa, işlem biter.'),
    ], perde: {gorsel: [
      {t: 'oyun', x: 110, y: 110, w: 860, h: 740, ad: 'Köy meydanı', goster: 4, bak: [[0, 0.2, 0.2, 0, 6]], canlilar: [
        ASKER({x: 1.4, z: 4.8, yon: -90, salla: ['@0:vuran'], bit: '@2-4'}), {tur: 'villager', x: -0.8, z: 5, yon: 120, unlem: '@0:vuran+4', bit: '@2-4'},
        {tur: 'zombie', x: 1.8, z: 5, yon: 180, bas: '@2:zombi-4', unlem: '@2:zombi'}, {tur: 'chicken', x: 0.2, z: 4.4, yon: 180, bas: '@2:tavuk-4', unlem: '@2:tavuk'}, {tur: 'player', x: -1.6, z: 5, yon: 180, bas: '@2:oyuncu-4', unlem: '@2:oyuncu'}]},
      {t: 'buyuk', x: 1040, w: 800, y: 330, yazi: '-30', punto: 210, r: 'pembe', an: '@0:otuz', son: '@1-6', alt: 'köylü puanı', altAn: '@0:puan'},
      {t: 'kagit', x: 1040, y: 150, w: 800, baslik: 'Kim vurdu?', gir: '@1-2', goster: '@1-2', gizle: '@2-6', isler: [['NPC tetikleyicisi: bilmez', '@1:tetikleyicisi'], ['Hasar olayı: bilir', '@1:olayı']]},
      {t: 'buyuk', x: 1040, w: 800, y: 330, yazi: 'Hepsi için çalışır', punto: 88, r: 'sari', an: '@2-2', son: '@3-6'},
      {t: 'kagit', x: 1040, y: 150, w: 800, baslik: 'Bekçinin soruları', gir: '@3-2', goster: '@3-2', isler: [['Vurulan NPC mi?', '@3:vurulan'], ['Köylü tarafından mı?', '@3:köyden'], ['Vuran oyuncu mu?', '@3:vuran']]},
      {t: 'buyuk', x: 1040, w: 800, y: 790, yazi: 'Biri hayırsa: dur', punto: 80, r: 'pembe', an: '@3:hayırsa'},
    ]}},
    {ad: 'canli5', gosteri: true, adim: 5, kurulum: K5, ortam: OK5, duzen: 'esit', on: 0.5, art: 1.5, c: [
      ['Hasar olayına bir script bağladım, kime vurulduğunu yazıyor. Köpek, yazdı. Zombi, onu da yazdı.', null, 0.2],
      ['Zombiye vurmak sayılmasın. Bir soru ekliyorum, vurulan zombiyse geri dön.', null, 0.3],
      ['Kapatıp öteki zombiye vuruyorum. Ses yok! Köpekte yine yazıyor.', null, 0.3],
    ], i: [
      ['@0:köpek', 'panelbas', 'vur/kopek'], ['@0:zombi', 'panelbas', 'vur'], ['@0:onu', 'fare', 'sohbet'], ['@1-6', 'panelac', 'scripts/izle'], ['@1:sayılmasın', 'fare', '6:vuran.send'], ['@1:ekliyorum', 'ekle', 5, '    if (kurban.getEntityId() === "minecraft:zombie") return;\n'],
      ['@2:kapatıp', 'panelkapat'], ['@2:zombiye', 'panelbas', 'vur'], ['@2:ses', 'fare', 'sohbet'], ['@2:köpekte', 'panelbas', 'vur/kopek'], ['@2:yazıyor', 'fare', 'sohbet'],
    ]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Olay scripte bağlı, üç soruyu da sen yaz.',
      'Hepsinden geçen köylü puanından otuz kaybetsin. Hayduda ya da zombiye vuran kaybetmesin.',
    ], i: [['@0:üç', 'fare', '5:'], ['@0:üç', 'fare', 'gorev'], ['@1:otuz', 'fare', 'gorev']]},
    {ad: 'soru', bolum: 'Kısa soru', soru: 6, duzen: 'soru', c: ['Kısa bir soru. Köyün varsayılan puanı elli. Yeni gelen oyuncuya on puan ekledin, defterinde ne yazar?']},
    // ---- 7: dosta indirim ----
    {ad: 'indirim', bolum: 'Zor hali: dosta indirim', gosteri: true, adim: 7, kurulum: G7, ortam: O7, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Son iş, dosta indirim. Doksan puanım var, bir kalkan alıyorum. On altın gitti.', null, 0.3],
      ['Tüccarın scriptinde fiyat bir kutuda duruyor. Sonra paran yetiyor mu diye bakıyor, en sonda altını alıyor.', null, 0.3],
      ['İndirim, para sorusundan önce gelmeli. Yoksa sekiz altını olan dost boşuna geri çevrilir.', null, 0.2],
      ['Köy puanın da defterinde bir satır, adı burada yazıyor. Script onu altın gibi okur.', null, 0.2],
    ], i: [
      ['@0:doksan', 'fare', 'defter'], ['@0:doksan', 'isaret', 'defter', '@0:kalkan'], ['@0:alıyorum', 'panelbas', 'npc/tuccar'], ['@0:gitti', 'fare', 'sohbet'],
      ['@1-6', 'panelac', 'scripts/satici'], ['@1:fiyat', 'odak', [7]], ['@1:fiyat', 'fare', '7:fiyat'], ['@1:paran', 'odak', [11, 12, 13, 14, 15]], ['@1:paran', 'fare', '11:if'], ['@1:sonda', 'odak', [17, 18, 19]],
      ['@2:indirim', 'odak', [9]], ['@2:indirim', 'fare', '9:// İtibar'], ['@2:indirim', 'isaret', '9:// İtibar 100 ya da üstüyse fiyat 7 olsun', '@2!'], ['@3', 'odak', null], ['@3-6', 'panelkapat'], ['@3:defterinde', 'fare', 'defter'], ['@3:adı', 'isaret', 'defter', '@3!'],
    ]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Köylü puanı yüz ya da üstü olana fiyat yedi olsun. Ötekiler on ödesin.',
      'Notun yerine tek satır yeter.',
    ], i: [['@0:yüz', 'fare', 'gorev'], ['@1:notun', 'fare', '9://'], ['@1:notun', 'isaret', '9:// İtibar 100 ya da üstüyse fiyat 7 olsun']]},
    {ad: 'sira8', bolum: 'Kendi oyununda', gorev: 8, duzen: 'soru', c: [
      'Şimdi kendi dünyanda, beş madde var. Yaratıcı moddaki oyuncuya kimse saldırmaz, aklında olsun. Oyunun yanında değilse geç, sonra dönersin.',
    ], i: [['@0:beş', 'fare', 'madde-0'], ['@0:geç', 'fare', 'gorev']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kurulum: G7, ortam: O7, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Tutum tek yönlüdür, ikisi de başlatsın istersen iki tarafa da yazarsın.',
      'Eşik, bu sayının altındaysa demektir.',
      'Ödül verirken en yakındakine değil, nesneye bakarsın.',
      'Herkes için çalışan olayda, gereksizleri baştan elersin.',
      'Puan defterde bir satırdır, script okuyup karar verir.',
    ], perde: {gorsel: OZET([['Tutum tek yönlü, iki tarafa da yaz.', '@0:tutum'], ['Eşik: bu sayının altındaysa.', '@1'], ['Ödül en yakına değil, öldürene.', '@2'], ['Büyük olayda baştan ele.', '@3'], ['Puan defterde bir satır.', '@4']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Köy artık seni tanıyor, eline sağlık! Sıradaki derste haydutlardan topladıklarını işe yarar eşyalara çevireceksin.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [
        {ad: 'k1-ekle', bitti: {kod: '"haydut":\\{"baslik"'}}, {ad: 'k1-haydut', bitti: {kod: H + 'aggressive'}}, {ad: 'k1-koylu', bitti: {kod: KY + 'aggressive'}}, {ad: 'k1-npc', bitti: {kod: BAGLI + 'haydut"'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k1-koy', bitti: {yapti: '^cagir:haydut'}},
      ],
      durum: [
        {neden: 'adında bir fraksiyon yok', kod: '"(?!koylu")[^"{}]+":\\{"baslik"', ad: 's1-ad'}, {neden: '^(?![\\s\\S]*yeniden koy düğmesine)[\\s\\S]*adında bir fraksiyon yok', ad: 's1-yok'},
        {kod: '"muhafiz":\\{"durumlar"(?:(?!"canlilar"|"haydut":).)*"fraksiyon":"(?!koylu")', ad: 's1-muhafiz'}, {neden: 'seçili değil', kod: BAGLI + 'koylu"', ad: 's1-npckoylu'}, {neden: 'seçili değil', kod: `^(?=.*${H}aggressive)(?=.*${KY}aggressive)`, ad: 's1-npc', iyi: true},
        {kod: H + '(passive|friendly)', ad: 's1-haydutpasif'}, {kod: KY + '(passive|friendly)', ad: 's1-koylupasif'}, {neden: '^(?![\\s\\S]*yeniden koy düğmesine)[\\s\\S]*seçili değil', ad: 's1-npcsiz'},
        {neden: '^(?![\\s\\S]*(ilk darbeyi|seçili değil))[\\s\\S]*Muhafız hayduda', ad: 's1-koylutek'}, {neden: '^(?![\\s\\S]*(Muhafız hayduda|seçili değil))[\\s\\S]*ilk darbeyi', ad: 's1-hayduttek'}, {neden: '^(?![\\s\\S]*seçili değil)[\\s\\S]*Muhafız hayduda', ad: 's1-ikisi'},
        {neden: '^haydut: yeniden koy', ad: 's1-koy', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false,
      kilavuz: [
        {ad: 'k2-ac', bitti: [{panel: 'esik/0/alan/puan'}, {kod: ES + '\\{"puan":30\\b'}]}, {ad: 'k2-ilk', bitti: {kod: ES + '\\{"puan":30,"tutum":"aggressive","baslik":"(?!Hostile"|")'}}, {ad: 'k2-iki', bitti: {kod: ES + BIR + '\\{"puan":100,"tutum":"passive","baslik":"(?!Neutral"|")'}},
        {ad: 'k2-uc', bitti: {kod: ES + '(?:' + BIR + ')+\\{"puan":\\d+,"tutum":"friendly","baslik":"(?!Friendly"|")'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k2-yirmi', bitti: {yapti: '^komut:/?mp faction (set|add)'}},
      ],
      durum: [
        {kod: '"haydut":\\{"baslik"(?:(?!"esik").)*"esik":\\[(?!\\{"puan":100,"tutum":"aggressive","baslik":"Hostile")', ad: 's2-haydut'}, {kod: '"koylu":\\{"baslik":"[^"]*","renk":"[^"]*","puan":(?!50,)', ad: 's2-puan'}, {neden: '20 puanlı oyuncuya', ad: 's2-yirmi'},
        {neden: '30 puanlı oyuncu Pasif', kod: ES + '\\{"puan":(?!30\\b|100\\b)\\d', ad: 's2-otuz'}, {neden: '30 puanlı oyuncu Pasif', kod: ES + '\\{"puan":100\\b', ad: 's2-ilk'}, {neden: '30 puanlı|99 puanın', ad: 's2-ikitutum'},
        {neden: '100 puan Dost', kod: ES + '\\{[^}]*\\}(,\\{[^}]*\\})?\\]', ad: 's2-silindi'}, {neden: '100 puan Dost', kod: ES + BIR + '\\{"puan":(?!100\\b)\\d', ad: 's2-iki'}, {neden: '100 puan Dost', ad: 's2-uctutum'},
        {neden: 'başlığı ""', ad: 's2-bos'}, {neden: 'başlığı "(Hostile|Neutral|Friendly)', ad: 's2-ingilizce'}, {neden: '^Sohbete', ad: 's2-dene', iyi: true},
      ],
    },
    3: {dogru: ['s3-dogru'], ipucu: ['s3-ipucu'], tasi: {0: 's3-sifir', 1: 's3-otuz', 2: 's3-doksan', 3: 's3-yuz', 4: 's3-besbin'}},
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false,
      kilavuz: [
        {ad: 'k4-oldu', bitti: {kod: OL + '\\{[^\\]]*"tur":"(command|script|state)"'}}, {ad: 'k4-komut', bitti: [{kod: KOM + '/?mp faction add \\$\\{(object|player)_name\\} koylu 10"'}, {kod: OL + '[^\\]]*"tur":"script"'}]}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k4-koy', bitti: {yapti: '^cagir:haydut'}},
      ],
      durum: [
        {neden: 'puan gelmedi', kod: '"haydut":\\{"durumlar"(?:(?!"canlilar"|"muhafiz":).)*("(etkilesim|hasarAldi|tik|hedefAldi|carpisma|dogdu)":\\[\\{|"baslatma":\\[\\{[^\\]]*\\},\\{)', yok: OL + '\\{', ad: 's4-liste'},
        {kod: KOM + '"', ad: 's4-boskomut', iyi: true}, {kod: KOM + '[^"]*(?<!\\$)\\{', ad: 's4-dolar'}, {kod: KOM + '[^"]*\\{(subject|npc)', ad: 's4-ozne'}, {neden: 'kenarda duran|yanındaki Ece', ad: 's4-ece'}, {neden: 'Puan 10\\.', kod: KOM + '[^"]*faction set', ad: 's4-set'},
        {neden: 'Puan 10\\.', kod: OL + '[^\\]]*"tur":"state"', ad: 's4-durum'}, {neden: 'Puan [1-4]?\\d\\.', kod: KOM + '[^"]* -\\d', ad: 's4-eksi'}, {neden: 'Puan -?\\d', ad: 's4-miktar'}, {neden: 'puan gelmedi', kod: KOM + '(?!/?mp faction add )[^"]', ad: 's4-bas'}, {neden: 'puan gelmedi', kod: KOM + '[^"]', ad: 's4-sira'},
        {neden: '^(?![\\s\\S]*Dünyadaki haydut)[\\s\\S]*puan gelmedi', ad: 's4-bos'}, {neden: '^Dünyadaki haydut', ad: 's4-koy', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false, kod: {suc: SUC2.join('\n')},
      kilavuz: [
        {ad: 'k5-npc', bitti: {kod: 'isNpc\\(\\)|getNpcId\\(\\)'}}, {ad: 'k5-taraf', bitti: {kod: 'getFaction\\(\\)|getNpcId\\(\\)'}}, {ad: 'k5-oyuncu', bitti: {kod: 'isPlayer\\(\\)'}}, {ad: 'k5-komut', bitti: {kod: 'faction add .*koylu -30'}}, {ad: 'k-kapat', bitti: {acik: false}},
      ],
      durum: [
        {kod: `getFaction\\(\\)\\s*===?\\s*${TT}koylu${TT}\\s*\\)\\s*(\\{(\\s|\\\\n)*)?return`, ad: 's5-ters'}, {kod: '(\\|\\||if \\()\\s*(kurban\\.isNpc|vuran\\.isPlayer)\\(\\)\\s*\\)\\s*(\\{(\\s|\\\\n)*)?return', ad: 's5-unlem'}, {kod: '(getFaction|isNpc|isPlayer|getName)(?!\\()\\b', ad: 's5-parantez'}, {kod: 'getFaction\\(\\)\\s*[!=]==?\\s*koylu\\b', ad: 's5-tirnak'},
        {neden: 'puan değişmedi', kod: `faction add${TT}|${TT}koylu -?\\d`, ad: 's5-bosluk'}, {neden: 'puan değişmedi', kod: 'executeCommand\\([^;]*kurban\\.getName', ad: 's5-kurban'}, {neden: 'Hayduda ya da zombiye', ad: 's5-koysuz'}, {neden: 'Köylüye haydut vurdu', ad: 's5-ep'},
        {neden: 'Puan (5[1-9]|[6-9]\\d)', ad: 's5-arti'}, {neden: 'Puan -\\d', ad: 's5-sifirdan'}, {neden: 'Puan \\d+, 20 olmalı', ad: 's5-miktar'},
        {neden: 'puan değişmedi', kod: 'executeCommand', ad: 's5-komut'}, {neden: 'puan değişmedi', kod: 'getFaction', ad: 's5-komutsuz', iyi: true}, {neden: 'puan değişmedi', kod: 'isNpc', ad: 's5-yarim', iyi: true}, {neden: 'puan değişmedi', ad: 's5-bos'},
      ],
    },
    6: {soru: ['s6-dogru', 's6-on', 's6-set'], ipucu: ['s6-ipucu']},
    7: {
      dogru: ['s7-dogru'], goster: 's7-goster', baska: false, kod: {satici: SATICI(IND).join('\n')},
      kilavuz: [{ad: 'k7-sart', bitti: {kod: SOR + 'factions\\.koylu'}}, {ad: 'k7-yuz', bitti: {kod: '>= ?100|> ?99'}}, {ad: 'k7-fiyat', bitti: {kod: 'fiyat ?= ?7'}}, {ad: 'k-kapat', bitti: {acik: false}}],
      durum: [
        {kod: 'getFactions\\(\\)', ad: 's7-uye'}, {kod: '\\)\\s*(\\{(\\s|\\\\n)*)?fiyat\\s*===?\\s*7', ad: 's7-soru'}, {kod: `koylu${TT}\\)\\s*>\\s*100`, ad: 's7-dahil'}, {kod: `koylu${TT}\\)\\s*<=?\\s*\\d`, ad: 's7-ters'}, {kod: `${SOR}(?!factions\\.koylu${TT}|altin${TT}\\) <)`, ad: 's7-satir'},
        {neden: '^Dostun 8 altını', kod: `koylu${TT}\\)\\s*===?\\s*100`, ad: 's7-tamyuz'}, {neden: '^Dostun 8 altını', ad: 's7-gec'}, {neden: '99 puanlı oyuncunun', ad: 's7-hep'}, {neden: '100 puanlı oyuncunun 20 altını (?!10 )', ad: 's7-fiyat'},
        {neden: '100 puanlı', kod: `koylu${TT}\\)[^;]*fiyat\\s*=\\s*7`, ad: 's7-buyuk'}, {neden: '100 puanlı', ad: 's7-yok'},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    'k-kapat': {c: ['Panelde işin bitti. Kapat, kendisi kaydolur.'], i: [['@0:kapat', 'fare', 'panel:kapat'], ['@0:kapat', 'isaret', 'panel:kapat']]},
    // 1: iki taraf
    's1-dogru': {c: ['Birbirini gördüler ve kapıştılar. Hiçbirine saldır demedin!'], i: [['@0', 'kutla', 'oyun']]},
    'k1-ekle': {c: ['Fraksiyonlar bölümünde ekle düğmesine bas, adını haydut koy.'], i: [['@0:fraksiyonlar', 'fare', 'panel:panelAc'], ['@0:fraksiyonlar', 'fare', 'panel:bolum/factions'], ['@0:ekle', 'fare', 'panel:+'], ['@0:ekle', 'isaret', 'panel:+']]},
    'k1-haydut': {c: ['Haydut fraksiyonunu aç. İlişkilerine köylüyü ekle ve tutumunu Saldırgan yap.'], i: [['@0:haydut', 'fare', 'panel:kayit/haydut'], ['@0:ilişkilerine', 'fare', 'panel:iliski+'], ['@0:ilişkilerine', 'isaret', 'panel:iliski+'], ['@0:tutumunu', 'fare', 'panel:iliski/koylu']]},
    'k1-koylu': {c: ['Haydut tarafı tamam. Soldan köylü fraksiyonunu aç, orada da haydudu Saldırgan yap.'], i: [['@0:soldan', 'fare', 'panel:kayit/koylu'], ['@0:soldan', 'isaret', 'panel:kayit/koylu'], ['@0:orada', 'fare', 'panel:iliski+']]},
    'k1-npc': {c: [N('İki ilişki de hazır. NPC’ler bölümünde haydudu aç, genel sekmesindeki fraksiyon kutusundan haydudu seç.')], i: [['@0:bölümünde', 'fare', 'panel:bolum/npcs'], ['@0:bölümünde', 'isaret', 'panel:bolum/npcs'], ['@0:aç', 'fare', 'panel:kayit/haydut'], ['@0:kutusundan', 'fare', 'panel:alan/fraksiyon'], ['@0:kutusundan', 'isaret', 'panel:alan/fraksiyon']]},
    'k1-koy': {c: ['Kayıtlar hazır. Haydudu yeniden koy ve izle.'], i: [['@0:haydudu', 'fare', 'panel:cagir/haydut'], ['@0:haydudu', 'isaret', 'panel:cagir/haydut']]},
    's1-ad': {c: ['Fraksiyonun adı başka olmuş. Küçük harfle haydut olsun, soldaki adlandır düğmesiyle düzelt.'], i: [['@0:soldaki', 'fare', 'panel:panelAc'], ['@0:adlandır', 'fare', 'panel:adlandir']]},
    's1-yok': {c: ['Haydudu koydun, ama hâlâ bir tarafı yok. Fraksiyonlar bölümünde ekle düğmesine bas.'], i: [['@0:fraksiyonlar', 'fare', 'panel:panelAc'], ['@0:ekle', 'fare', 'panel:+']]},
    's1-muhafiz': {c: ['Muhafız da taraf değiştirmiş! Onun fraksiyonu köylü kalsın, haydudunkini değiştir.'], i: [['@0:onun', 'fare', 'panel:panelAc'], ['@0:onun', 'fare', 'panel:kayit/muhafiz']]},
    's1-npckoylu': {c: ['Haydut şimdi köylülerin takımında. Fraksiyon kutusunda haydudu seç.'], i: [['@0:kutusunda', 'fare', 'panel:panelAc'], ['@0:kutusunda', 'fare', 'panel:alan/fraksiyon']]},
    's1-npc': {c: [N('İlişkiler hazır. Sıra formada, NPC’ler bölümünde hayduda fraksiyonunu seç.')], i: [['@0:bölümünde', 'fare', 'panel:panelAc'], ['@0:bölümünde', 'fare', 'panel:bolum/npcs'], ['@0:hayduda', 'fare', 'panel:kayit/haydut']]},
    's1-npcsiz': {c: [N('Fraksiyon var, ama haydut henüz ona bağlı değil. NPC kaydının genel sekmesinde fraksiyonunu seç.')], i: [['@0:kaydının', 'fare', 'panel:panelAc'], ['@0:kaydının', 'fare', 'panel:bolum/npcs']]},
    's1-haydutpasif': {c: ['Haydutların köylüye tutumu Saldırgan değil. Eklenen ilişki Pasif gelir, yanındaki listeden değiştir.'], i: [['@0:listeden', 'fare', 'panel:panelAc'], ['@0:listeden', 'fare', 'panel:kayit/haydut']]},
    's1-koylupasif': {c: ['Köylülerin hayduda tutumu Saldırgan değil. Köylü fraksiyonunda onu listeden değiştir.'], i: [['@0:köylü', 'fare', 'panel:panelAc'], ['@0:listeden', 'fare', 'panel:kayit/koylu']]},
    's1-koylutek': {c: ['Haydut tarafı tamam, ama muhafız hâlâ aldırmıyor. Köylünün ilişkilerine de haydudu ekle.'], i: [['@0:muhafız', 'fare', 'oyun'], ['@0:köylünün', 'fare', 'panel:panelAc'], ['@0:ilişkilerine', 'fare', 'panel:kayit/koylu']]},
    's1-hayduttek': {c: ['Muhafız hazır, ama haydut ilk darbeyi bekliyor. Haydut fraksiyonunun ilişkilerine köylüyü ekle.'], i: [['@0:muhafız', 'fare', 'oyun'], ['@0:fraksiyonunun', 'fare', 'panel:panelAc'], ['@0:ilişkilerine', 'fare', 'panel:kayit/haydut']]},
    's1-ikisi': {c: ['Herkes takımında, ama kimse kimseye kızgın değil. İki fraksiyonun ilişkilerine de ötekini Saldırgan ekle.'], i: [['@0:ilişkilerine', 'fare', 'panel:panelAc'], ['@0:ilişkilerine', 'fare', 'panel:bolum/factions']]},
    's1-koy': {c: ['Kayıtlar tamam! Dünyadaki haydut eski kalıptan, onu yeniden koy.'], i: [['@0:onu', 'fare', 'panel:cagir/haydut'], ['@0:onu', 'isaret', 'panel:cagir/haydut']]},
    's1-goster': {gosteri: true, kurulum: G1, ortam: O1, panel: 'factions/koylu', art: 1.8, c: [
      ['Haydut fraksiyonunu ekliyorum, başlığını ve rengini yazıyorum.', null, 0.2], ['İlişkilerinde köylüyü saldırgan yapıyorum.', null, 0.3], ['Köylünün ilişkilerinde de haydudu.', null, 0.3], N('NPC kaydında haydudun fraksiyonunu seçiyorum.', 0.2), ['Kapatıp ikisini de yeniden koyuyorum. Kapıştılar!', null, 0.3],
    ], i: [
      ['@0:haydut', 'panelbas', '+'], ['@0:haydut+4', 'panelyaz', 'ad', 'haydut'], ['@0:ekliyorum', 'panelbas', 'tamam'], ['@0:başlığını', 'panelyaz', 'alan/baslik', '§cHaydutlar'], ['@0:rengini', 'panelsec', 'alan/renk', '#cc3333'], ['@0:rengini+4', 'panelyaz', 'alan/renk', '', '0'], // renk kutusu yalnız input olayını dinliyor: ikinci iş hiçbir şey silmeden onu yollar
     
      ['@1:köylüyü', 'panelsec', 'iliski+', 'koylu'], ['@1:saldırgan', 'panelsec', 'iliski/koylu', 'aggressive'], ['@2:köylünün', 'panelbas', 'kayit/koylu'], ['@2:ilişkilerinde', 'panelsec', 'iliski+', 'haydut'], ['@2:haydudu', 'panelsec', 'iliski/haydut', 'aggressive'],
      ['@3:NPC', 'panelbas', 'bolum/npcs'], ['@3:haydudun', 'panelbas', 'kayit/haydut'], ['@3:fraksiyonunu', 'panelsec', 'alan/fraksiyon', 'haydut'], ['@4:kapatıp', 'panelkapat'], ['@4:ikisini', 'panelbas', 'cagir/haydut'], ['@4:yeniden', 'panelbas', 'cagir/muhafiz'], ['@4:kapıştılar-6', 'kamera', YAN, 0.6], ['@4:kapıştılar', 'fare', 'oyun'],
    ]},
    // 2: eşikler
    's2-dogru': {c: ['Eşikler çalışıyor! Yirmi puanda muhafız sana döner. Yüz yirmi yapınca bırakır, günlükte de Dost yazar.'], i: [['@0', 'kutla', 'oyun'], ['@0:yüz', 'fare', 'sohbetKutusu'], ['@0:günlükte', 'fare', 'panel:gunluk']]},
    'k2-ac': {c: ['Köylü fraksiyonunun altında, puan eşikleri kısmında bir düğme var. Ona basınca üç eşik açılır.'], i: [['@0:köylü', 'fare', 'panel:panelAc'], ['@0:köylü', 'fare', 'panel:kayit/koylu'], ['@0:düğme', 'fare', 'panel:esikler'], ['@0:düğme', 'isaret', 'panel:esikler']]},
    'k2-ilk': {c: ['İlk eşiğin puanı otuz, tutumu Saldırgan, başlığı da Düşman olsun.'], i: [['@0:puanı', 'fare', 'panel:esik/0/alan/puan'], ['@0:puanı', 'isaret', 'panel:esik/0/alan/puan'], ['@0:başlığı', 'fare', 'panel:esik/0/alan/baslik']]},
    'k2-iki': {c: ['İlki tamam. İkincinin puanını yüz, başlığını Yabancı yap. Tutumu Pasif kalsın.'], i: [['@0:puanını', 'fare', 'panel:esik/1/alan/puan'], ['@0:puanını', 'isaret', 'panel:esik/1/alan/puan'], ['@0:başlığını', 'fare', 'panel:esik/1/alan/baslik']]},
    'k2-uc': {c: ['Üçüncünün puanı ve tutumu zaten doğru. Başlığına Dost yaz.'], i: [['@0:başlığına', 'fare', 'panel:esik/2/alan/baslik'], ['@0:başlığına', 'isaret', 'panel:esik/2/alan/baslik']]},
    'k2-yirmi': {c: ['Şimdi dene. Sohbete görevdeki komutu yaz, puanın yirmi olsun.'], i: [['@0:sohbete', 'fare', 'sohbetKutusu'], ['@0:sohbete', 'isaret', 'sohbetKutusu'], ['@0:görevdeki', 'fare', 'gorev']]},
    's2-haydut': {c: ['Bunlar haydutların eşikleri. Soldaki listeden köylü fraksiyonunu aç, oradakileri düzenle.'], i: [['@0:soldaki', 'fare', 'panel:panelAc'], ['@0:soldaki', 'fare', 'panel:kayit/koylu']]},
    's2-puan': {c: ['Değişen kutu, başlangıç puanı. Onu elli yap, eşikler biraz daha aşağıda.'], i: [['@0:onu', 'fare', 'panel:panelAc'], ['@0:onu', 'fare', 'panel:alan/puan'], ['@0:eşikler', 'fare', 'panel:esikler']]},
    's2-yirmi': {c: ['Yirmi puanlı oyuncuya kimse kızmadı. İlk eşik otuz ve Saldırgan olmalı.'], i: [['@0:ilk', 'fare', 'panel:panelAc'], ['@0:ilk', 'fare', 'panel:esik/0/alan/tutum']]},
    's2-otuz': {c: ['Otuz puanlı da düşman sayıldı. Eşik, altındaysa demektir, ilk kutuya tam otuz yaz.'], i: [['@0:ilk', 'fare', 'panel:panelAc'], ['@0:ilk', 'fare', 'panel:esik/0/alan/puan']]},
    's2-ilk': {c: ['İlk eşik hâlâ yüz, doksan puanlı bile düşman. Onu otuz yap.'], i: [['@0:onu', 'fare', 'panel:panelAc'], ['@0:onu', 'fare', 'panel:esik/0/alan/puan']]},
    's2-ikitutum': {c: ['Otuz ile yüz arasındaki oyuncuya köy karışmasın. İkinci eşiğin tutumu Pasif olmalı.'], i: [['@0:ikinci', 'fare', 'panel:panelAc'], ['@0:ikinci', 'fare', 'panel:esik/1/alan/tutum']]},
    's2-silindi': {c: ['Üçüncü eşik gitmiş, dost olmanın yolu kalmadı. Eşik ekle, bin ve Dost yap.'], i: [['@0:ekle', 'fare', 'panel:panelAc'], ['@0:ekle', 'fare', 'panel:esik+']]},
    's2-iki': {c: ['Yüz puanlı oyuncu hâlâ yabancı. İkinci eşiğin puanını yüz yap.'], i: [['@0:ikinci', 'fare', 'panel:panelAc'], ['@0:ikinci', 'fare', 'panel:esik/1/alan/puan']]},
    's2-uctutum': {c: ['Yüz puan son satıra düşüyor, ama orası dost değil. Üçüncünün tutumunu Dost yap.'], i: [['@0:üçüncünün', 'fare', 'panel:panelAc'], ['@0:üçüncünün', 'fare', 'panel:esik/2/alan/tutum']]},
    's2-bos': {c: ['Bir eşiğin başlığı boş kalmış. Oyuncu günlükte onu okur, bir ad yaz.'], i: [['@0:ad', 'fare', 'panel:panelAc'], ['@0:ad', 'fare', 'panel:esik/0/alan/baslik']]},
    's2-ingilizce': {c: ['Puanlar doğru. Başlıklar İngilizce kalmış, oyuncu onları günlükte görür. Türkçe yaz.'], i: [['@0:başlıklar', 'fare', 'panel:panelAc'], ['@0:başlıklar', 'fare', 'panel:esik/0/alan/baslik']]},
    's2-dene': {c: ['Eşikler tamam! Şimdi sohbetten puanını yirmi yap ve muhafıza bak.'], i: [['@0:sohbetten', 'fare', 'sohbetKutusu'], ['@0:sohbetten', 'isaret', 'sohbetKutusu']]},
    's2-goster': {gosteri: true, kurulum: G2, ortam: O2, panel: 'factions/koylu', c: [
      ['Eşikleri açıyorum. İlki otuz, adı Düşman.', null, 0.2], ['İkincisi yüz, Yabancı.', null, 0.3], ['Üçüncüsü de Dost.', null, 0.3], ['Kapatıp puanımı yirmi yapıyorum. Muhafız bana döndü!', null, 0.3], ['Yüz yirmi yapınca bırakıyor.', null, 1],
    ], i: [
      ['@0:açıyorum', 'panelbas', ESAC], ['@0:otuz', 'panelyaz', 'esik/0/alan/puan', '30', 3], ['@0:düşman', 'panelyaz', 'esik/0/alan/baslik', 'Düşman', 7], ['@1:yüz', 'panelyaz', 'esik/1/alan/puan', '100', 3], ['@1:yabancı', 'panelyaz', 'esik/1/alan/baslik', 'Yabancı', 7], ['@2:dost', 'panelyaz', 'esik/2/alan/baslik', 'Dost', 8],
      ['@3:kapatıp', 'panelkapat'], ['@3:puanımı', 'sohbetyaz', '/mp faction set @p koylu 20'], ['@3:muhafız', 'fare', 'oyun'], ['@4', 'sohbetyaz', '/mp faction set @p koylu 120'], ['@4:bırakıyor', 'panelbas', 'gunluk'],
    ]},
    // 3: puanları yerleştir
    's3-dogru': {c: ['Beşi de yerinde! Sınırdaki sayı hep bir üst kutuya düşüyor.']},
    's3-ipucu': {c: ['Eşikler otuz, yüz ve bin. Her sayı için sor, bu eşiğin altında mı? İlk evet, kutusudur.'], i: [['@0:eşikler', 'fare', 'metin']]},
    's3-sifir': {c: ['Sıfır, en küçük puan. İlk eşiğin altında mı, bir düşün.']},
    's3-otuz': {c: ['Eşik, altındaysa diyordu. Otuz, otuzun altında mı?']},
    's3-doksan': {c: ['Doksan dokuz yüze çok yakın. Ama yüzün altında mı, üstünde mi?']},
    's3-yuz': {c: ['Tam sınırda duruyor. Yüz, yüzün altında değilse hangi satıra kalır?']},
    's3-besbin': {c: ['Beş bin hiçbir eşiğin altında değil. Mappet o zaman en sondaki satırı kullanır.']},
    // 4: haydut avı
    's4-dogru': {c: ['Vuran kazanır, seyreden kazanmaz! Şimdi haydudu yen, iki vuruş yeter. Sonra günlüğe bak.'], i: [['@0', 'kutla', 'oyun'], ['@0:haydudu', 'fare', 'panel:vur/haydut'], ['@0:günlüğe', 'fare', 'panel:gunluk']]},
    'k4-oldu': {c: [N('Haydudun davranış sekmesinde NPC ölüm tetikleyicisini aç. Ekle de ve komutu seç.')], i: [['@0:haydudun', 'fare', 'panel:panelAc'], ['@0:davranış', 'fare', 'panel:sekme/5'], ['@0:ölüm', 'fare', 'panel:alan/oldu'], ['@0:ölüm', 'isaret', 'panel:alan/oldu'], ['@0:ekle', 'fare', 'panel:blok+'], ['@0:komutu', 'fare', 'panel:tur/command']]},
    'k4-komut': {c: ['Komutu görevdeki sırayla yaz. Kime, hangi taraf, kaç puan. Kime yerine öldürenin adını koy.'], i: [['@0:komutu', 'fare', 'panel:alan/oldu'], ['@0:komutu', 'fare', 'panel:alan/komut'], ['@0:komutu', 'isaret', 'panel:alan/komut'], ['@0:görevdeki', 'fare', 'gorev']]},
    'k4-koy': {c: ['Komut hazır. Haydudu yeniden koy, yeni kalıptan çıksın.'], i: [['@0:haydudu', 'fare', 'panel:cagir/haydut'], ['@0:haydudu', 'isaret', 'panel:cagir/haydut']]},
    's4-liste': {c: ['Komut başka bir tetikleyiciye girmiş, ölünce çalışmıyor. Ölüm tetikleyicisine ekle.'], i: [['@0:ölüm', 'fare', 'panel:panelAc'], ['@0:ölüm', 'fare', 'panel:alan/oldu']]},
    's4-boskomut': {c: ['Komut bloğu yerinde, içi boş. Kime, hangi taraf, kaç puan, sırayla yaz.'], i: [['@0:sırayla', 'fare', 'panel:panelAc'], ['@0:sırayla', 'fare', 'panel:alan/oldu']]},
    's4-dolar': {c: ['Süslü parantezin önünde dolar işareti yok. Onsuz Mappet yazıyı olduğu gibi okur, kimseyi bulamaz.'], i: [['@0:dolar', 'fare', 'panel:panelAc'], ['@0:dolar', 'fare', 'panel:alan/oldu']]},
    's4-ozne': {c: ['Bu ad, ölen haydudun adı. Öldüren kişi nesne, onun adını koy.'], i: [['@0:nesne', 'fare', 'gorev'], ['@0:onun', 'fare', 'panel:panelAc'], ['@0:onun', 'fare', 'panel:alan/oldu']]},
    's4-ece': {c: ['Muhafız öldürdü, puanı kenardaki oyuncu kaptı. En yakındaki yerine öldürenin adını yaz.'], i: [['@0:öldürenin', 'fare', 'panel:panelAc'], ['@0:öldürenin', 'fare', 'panel:alan/oldu']]},
    's4-set': {c: [['Bu komut puanı baştan on yapıyor. Üstüne eklemek için set yerine add yaz.', 'Bu komut puanı baştan on yapıyor. Üstüne eklemek için set yerine ed yaz.']], i: [['@0:üstüne', 'fare', 'panel:panelAc'], ['@0:üstüne', 'fare', 'panel:alan/oldu']]},
    's4-durum': {c: ['Durum bloğu sıfırdan başladı, puan on kaldı. Komutla eklersen köyün varsayılan ellisinden başlar.'], i: [['@0:komutla', 'fare', 'panel:panelAc'], ['@0:komutla', 'fare', 'panel:alan/oldu']]},
    's4-eksi': {c: ['Haydudu yenen puan kaybetti! Sayının önündeki eksiyi sil.'], i: [['@0:sayının', 'fare', 'panel:panelAc'], ['@0:sayının', 'fare', 'panel:alan/oldu']]},
    's4-miktar': {c: ['Puan doğru kişiye geldi, yalnız sayısı farklı. Komutun sonuna on yaz.'], i: [['@0:komutun', 'fare', 'panel:panelAc'], ['@0:komutun', 'fare', 'panel:alan/oldu']]},
    's4-bas': {c: ['Komutun başı tutmuyor. Görevin üstündeki komutu baştan yaz, yalnız kişiyi değiştir.'], i: [['@0:görevin', 'fare', 'gorev'], ['@0:baştan', 'fare', 'panel:panelAc']]},
    's4-sira': {c: ['Komut çalıştı ama puan gelmedi. Sırası şöyle, öldürenin adı, köylü, on.'], i: [['@0:sırası', 'fare', 'panel:panelAc'], ['@0:sırası', 'fare', 'panel:alan/oldu']]},
    's4-bos': {c: ['Haydut öldü, kimse puan almadı. Ölüm tetikleyicisine bir komut ekle.'], i: [['@0:ölüm', 'fare', 'panel:panelAc'], ['@0:ölüm', 'fare', 'panel:sekme/5']]},
    's4-koy': {c: ['Komut doğru! Dünyadaki haydut bunu bilmiyor, onu yeniden koy.'], i: [['@0:onu', 'fare', 'panel:cagir/haydut'], ['@0:onu', 'isaret', 'panel:cagir/haydut']]},
    's4-goster': {gosteri: true, kurulum: G4, ortam: O4, panel: 'npcs/haydut', c: [
      ['Davranış sekmesinde ölüm tetikleyicisine bir komut ekliyorum.', null, 0.2], ['Öldürene, köylüden, on puan.', null, 0.2], ['Kapatıp yeniden koyuyorum. İki vuruş, altmış puan!', null, 0.3],
    ], i: [
      ['@0:davranış', 'panelbas', 'sekme/5'], ['@0:ölüm', 'panelbas', 'alan/oldu'], ['@0:komut', 'panelbas', 'blok+'], ['@0:ekliyorum', 'panelbas', 'tur/command'], ['@1:öldürene', 'panelyaz', 'alan/komut', '/mp faction add ${object_name} '], ['@1:köylüden', 'panelyaz', 'alan/komut', 'koylu 10'],
      ['@2:kapatıp', 'panelbas', 'bitti'], ['@2:kapatıp+6', 'panelkapat'], ['@2:koyuyorum', 'panelbas', 'cagir/haydut'], ['@2:iki', 'panelbas', 'vur/haydut'], ['@2:vuruş', 'panelbas', 'vur/haydut'], ['@2:altmış', 'fare', 'defter'],
    ]},
    // 5: suç
    's5-dogru': {c: ['Bekçi görevde! Şimdi Köylü Hasan’a bir kez vur, muhafız sana dönecek.'], i: [['@0', 'kutla', 'oyun'], ['@0:köylü', 'fare', 'panel:vur/koylu'], ['@0:köylü', 'isaret', 'panel:vur/koylu']]},
    'k5-npc': {c: [N('İlk soruyla başla. Vurulan yoksa ya da NPC değilse, geri dön.')], i: [['@0:ilk', 'fare', 'panel:panelAc'], ['@0:vurulan', 'fare', 'panel:kayit/suc'], ['@0:geri', 'fare', 'gorev']]},
    'k5-taraf': {c: ['İkinci soru. Vurulanın fraksiyonu köylü değilse, geri dön.'], i: [['@0:vurulanın', 'fare', 'gorev']]},
    'k5-oyuncu': {c: ['Üçüncü soru vuran için. O bir oyuncu değilse, geri dön.'], i: [['@0:vuran', 'fare', 'gorev']]},
    'k5-komut': {c: ['Bekçi hazır, sırada ceza var. Komutla, vuranın adına köylü puanı ekle, sayı eksi otuz.'], i: [['@0:komutla', 'fare', 'gorev']]},
    's5-ters': {c: ['Şu an köylüyse geri dönüyor, tam tersi. Köylü değilse dönsün, ilk eşittirin yerine ünlem koy.'], i: [['@0:köylü', 'fare', 'panel:panelAc']]},
    's5-unlem': {c: ['Doğru kişiyi geri gönderiyorsun. Sorunun başına ünlem koy, değilse dönsün.'], i: [['@0:sorunun', 'fare', 'panel:panelAc']]},
    's5-parantez': {c: ['Bir sorunun sonunda parantez yok. Aç kapa parantezi koymazsan soru hiç sorulmaz.'], i: [['@0:aç', 'fare', 'panel:panelAc']]},
    's5-tirnak': {c: ['Köylü burada bir yazı. Tırnak içine al, yoksa Mappet onu kutu adı sanır.'], i: [['@0:tırnak', 'fare', 'panel:panelAc']]},
    's5-bosluk': {c: ['Komutta iki sözcük birbirine yapışıyor. Tırnağın içinde, adın iki yanına da boşluk bırak.'], i: [['@0:tırnağın', 'fare', 'panel:panelAc']]},
    's5-kurban': {c: ['Cezayı vurulan köylüye yazmışsın. Komuta vuranın adını koy.'], i: [['@0:komuta', 'fare', 'panel:panelAc']]},
    's5-koysuz': {c: ['Hayduda ya da zombiye vurunca da ceza geldi. Vurulanın fraksiyonunu da sor.'], i: [['@0:vurulanın', 'fare', 'panel:panelAc']]},
    's5-ep': {c: ['Köylüye haydut vurdu, puan senden düştü. Vuran oyuncu mu diye sor, komuta da onun adını koy.'], i: [['@0:vuran', 'fare', 'panel:panelAc']]},
    's5-arti': {c: ['Köylüye vuran puan kazandı! Sayının önüne eksi koy.'], i: [['@0:sayının', 'fare', 'panel:panelAc']]},
    's5-sifirdan': {c: [['Puan elliden değil, sıfırdan düştü. Ekleyen komutu kullan, faction add.', 'Puan elliden değil, sıfırdan düştü. Ekleyen komutu kullan, fekşın ed.']], i: [['@0:ekleyen', 'fare', 'panel:panelAc']]},
    's5-miktar': {c: ['Puan düştü ama otuz değil. Muhafız dönsün istiyorsan eksi otuz yaz.'], i: [['@0:eksi', 'fare', 'panel:panelAc']]},
    's5-komut': {c: ['Komut çalıştı ama puan değişmedi. Sırası şöyle, vuranın adı, köylü, eksi otuz.'], i: [['@0:sırası', 'fare', 'panel:panelAc']]},
    's5-komutsuz': {c: ['Elemen hazır, ama ceza yok. Soruların altına puanı düşüren komutu yaz.'], i: [['@0:soruların', 'fare', 'panel:panelAc']]},
    's5-yarim': {c: ['Bekçinin ilk sorusu hazır. Sıradaki, vurulan köylü tarafından mı?'], i: [['@0:sıradaki', 'fare', 'panel:panelAc']]},
    's5-bos': {c: [N('Script hâlâ boş, vuran da ceza almıyor. İlk satırı yaz, NPC değilse geri dön.')], i: [['@0:ilk', 'fare', 'panel:panelAc']]},
    's5-goster': {gosteri: true, kurulum: G5(SUC, [['koylu', 3.5, 7.5], ['muhafiz', -6, 12]]), ortam: O5, panel: 'scripts/suc', c: [
      N('Üç soru yazıyorum. NPC mi, köylü mü, vuran oyuncu mu?', 0.2), ['Hepsinden geçene ceza, eksi otuz. Bir de uyarı yazısı.', null, 0.2], ['Kapatıp köylüye vuruyorum. Muhafız bana döndü!', null, 0.3],
    ], i: [
      ['@0:NPC', 'ekle', 5, E1], ['@0:köylü', 'ekle', 6, E2], ['@0:vuran', 'ekle', 7, E3], ['@1:ceza', 'ekle', 8, '\n' + CEZA], ['@1:uyarı', 'ekle', 10, AKS], ['@2:kapatıp', 'panelkapat'], ['@2:vuruyorum', 'panelbas', 'vur/koylu'], ['@2:döndü', 'fare', 'oyun'],
    ]},
    // 6: soru
    's6-dogru': {c: ['Evet, altmış! İlk ekleme, varsayılan puanın üstüne gelir.']},
    's6-on': {c: ['Satır yoktu, ama ekleme sıfırdan başlamaz. Köyün varsayılan puanını hatırla.']},
    's6-set': {c: ['Satır yoksa ekleme onu kendisi açar. Peki hangi sayıdan başlar?']},
    's6-ipucu': {c: ['Hortlağı vurunca beş puan eklemiştik, defterde kaç yazmıştı?']},
    // 7: indirim
    's7-dogru': {c: ['Aynı tüccar, iki fiyat! Bir kalkan al, sonra sohbetten on puan ekle ve bir tane daha al.'], i: [['@0', 'kutla', 'oyun'], ['@0:kalkan', 'fare', 'panel:npc/tuccar'], ['@0:sohbetten', 'fare', 'sohbetKutusu']]},
    'k7-sart': {c: ['Notun yerine bir eğer yaz. Defterden köylü puanını oku, satırın adı görevde var.'], i: [['@0:notun', 'fare', 'panel:panelAc'], ['@0:notun', 'fare', '9:'], ['@0:satırın', 'fare', 'gorev']]},
    'k7-yuz': {c: ['Puanı okudun. Şimdi sor, yüz ya da üstü mü? Büyük ve eşittir yan yana.'], i: [['@0:sor', 'fare', '9:']]},
    'k7-fiyat': {c: ['Şart hazır. Tutarsa fiyat kutusuna yedi koy.'], i: [['@0:fiyat', 'fare', '7:fiyat']]},
    's7-uye': {c: ['Köyde puanı olan herkes indirim aldı. Listede olmasına değil, puanının kaç olduğuna bak.'], i: [['@0:puanının', 'fare', 'panel:panelAc']]},
    's7-soru': {c: ['İki eşittir soru sorar, fiyatı değiştirmez. Yediyi koymak için tek eşittir yaz.'], i: [['@0:yediyi', 'fare', 'panel:panelAc']]},
    's7-dahil': {c: ['Tam yüz puanlı dost indirimi alamadı. Yüzün kendisi de dahil, büyük ya da eşit yaz.'], i: [['@0:yüzün', 'fare', 'panel:panelAc']]},
    's7-ters': {c: ['İşaret ters duruyor, indirim yabancıya gitti. Yüz ya da üstü için büyük ya da eşit yaz.'], i: [['@0:yüz', 'fare', 'panel:panelAc']]},
    's7-satir': {c: [['Defterde bu adla bir puan yok. Satırın adı factions, nokta, koylu.', 'Defterde bu adla bir puan yok. Satırın adı fekşıns, nokta, köylü.']], i: [['@0:satırın', 'fare', 'panel:panelAc']]},
    's7-tamyuz': {c: ['Yalnız tam yüz puanlı indirim aldı, yüz elli puanlı alamadı. Büyük ya da eşit yaz.'], i: [['@0:büyük', 'fare', 'panel:panelAc']]},
    's7-gec': {c: ['Dostun sekiz altını vardı, indirimi göremeden geri çevrildi. Satırını para sorusunun üstüne taşı.'], i: [['@0:satırını', 'fare', 'panel:panelAc']]},
    's7-hep': {c: ['Doksan dokuz puanlı da indirim aldı. Yalnız yüz ya da üstü olana yedi olsun.'], i: [['@0:yalnız', 'fare', 'panel:panelAc']]},
    's7-fiyat': {c: ['İndirim var ama fiyat yedi değil. Kutuya tam yedi koy.'], i: [['@0:kutuya', 'fare', 'panel:panelAc']]},
    's7-buyuk': {c: ['Şart doğru, fiyat değişmiyor. Küçük harfli fiyat kutusuna yaz, büyük harfli olan çoktan okundu.'], i: [['@0:küçük', 'fare', 'panel:panelAc']]},
    's7-yok': {c: ['Yüz puanlı dost hâlâ on altın ödüyor. Notun yerine soruyu yaz, puanı yüz ya da üstü mü?'], i: [['@0:notun', 'fare', 'panel:panelAc']]},
    's7-goster': {gosteri: true, kurulum: G7, ortam: O7, panel: 'scripts/satici', c: [
      ['Notun yerine soruyu yazıyorum. Köylü puanı yüz ya da üstüyse, fiyat yedi.', null, 0.2], ['Kapatıp bir kalkan alıyorum, on altın.', null, 0.2], ['Puanıma on ekliyorum, bir tane daha. Yedi altın!', null, 0.4],
    ], i: [['@0:yazıyorum', 'degistir', 9, NOT7, IND], ['@1:kapatıp', 'panelkapat'], ['@1:alıyorum', 'panelbas', 'npc/tuccar'], ['@2:puanıma', 'sohbetyaz', '/mp faction add @p koylu 10'], ['@2:daha', 'panelbas', 'npc/tuccar'], ['@2:yedi', 'fare', 'sohbet']]},
    's8-dogru': {c: ['Kendi köyünde de artık taraflar var!']},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['k1-ekle', [IP]], ['s1-ad', [['bas', '+'], ['yaz', 'ad', 'haydutlar'], ['bas', 'tamam'], KP]], ['k1-haydut', [AC, ['bas', 'adlandir'], ['yaz', 'ad', 'haydut'], ['bas', 'tamam'], IP]], ['s1-haydutpasif', [['sec', 'iliski+', 'koylu'], KP]], ['k1-koylu', [AC, ['sec', 'iliski/koylu', 'aggressive'], IP]],
      ['s1-koylupasif', [['bas', 'kayit/koylu'], ['sec', 'iliski+', 'haydut'], KP]], ['k1-npc', [AC, ['sec', 'iliski/haydut', 'aggressive'], IP]], ['s1-npc', [KP]], ['s1-npckoylu', [AC, ['bas', 'bolum/npcs'], ['bas', 'kayit/haydut'], ['sec', 'alan/fraksiyon', 'koylu'], KP]], ['k-kapat', [AC, ['sec', 'alan/fraksiyon', 'haydut'], IP]], ['s1-koy', [KP]], ['k1-koy', [IP]],
      ['s1-muhafiz', [AC, ['bas', 'kayit/muhafiz'], ['sec', 'alan/fraksiyon', 'haydut'], KP]], ['s1-koylutek', [AC, ['sec', 'alan/fraksiyon', 'koylu'], ['bas', 'bolum/factions'], ['bas', 'kayit/koylu'], ['bas', 'iliski/haydut/sil'], KP]], ['s1-ikisi', [AC, ['bas', 'kayit/haydut'], ['bas', 'iliski/koylu/sil'], KP]], ['s1-hayduttek', [AC, ['bas', 'kayit/koylu'], ['sec', 'iliski+', 'haydut'], ['sec', 'iliski/haydut', 'aggressive'], KP]],
      ['s1-yok', [['bas', 'bastan'], ['bas', 'cagir/haydut']]], ['s1-npcsiz', [AC, ['bas', 'bolum/factions'], ['bas', '+'], ['yaz', 'ad', 'haydut'], ['bas', 'tamam'], KP]],
      ['s1-dogru', [AC, ['sec', 'iliski+', 'koylu'], ['sec', 'iliski/koylu', 'aggressive'], ['bas', 'kayit/koylu'], ['sec', 'iliski+', 'haydut'], ['sec', 'iliski/haydut', 'aggressive'], ['bas', 'bolum/npcs'], ['bas', 'kayit/haydut'], ['sec', 'alan/fraksiyon', 'haydut'], KP]],
    ],
    2: [
      ['k2-ac', [IP]], ['k2-ilk', [['bas', 'esikler'], IP]], ['s2-ilk', [ESK(0, 'baslik', 'Düşman'), KP]], ['s2-puan', [AC, ['yaz', 'alan/puan', '30'], KP]], ['s2-otuz', [AC, ['yaz', 'alan/puan', '50'], ESK(0, 'puan', '31'), KP]], ['s2-yirmi', [AC, ESK(0, 'puan', '30'), ESK(0, 'tutum', 'passive'), KP]], ['s2-iki', [AC, ESK(0, 'tutum', 'aggressive'), KP]],
      ['k2-iki', [AC, IP]], ['s2-ikitutum', [ESK(1, 'puan', '100'), ESK(1, 'tutum', 'aggressive'), KP]], ['s2-uctutum', [AC, ESK(1, 'tutum', 'passive'), ESK(2, 'tutum', 'passive'), KP]], ['s2-silindi', [AC, ['bas', 'esik/2/sil'], KP]],
      ['s2-bos', [AC, ESK(1, 'baslik', 'Yabancı'), ['bas', 'esik+'], ESK(2, 'puan', '1000'), ESK(2, 'tutum', 'friendly'), KP]], ['s2-ingilizce', [AC, ESK(2, 'baslik', 'Friendly'), KP]], ['k2-uc', [AC, IP]], ['s2-haydut', [ESK(2, 'baslik', 'Dost'), ['bas', 'kayit/haydut'], ESK(0, 'puan', '30'), KP]],
      ['k-kapat', [AC, ESK(0, 'puan', '100'), IP]], ['s2-dene', [KP]], ['k2-yirmi', [IP]], ['s2-dogru', [SOH('/mp faction set @p koylu 20')]],
    ],
    3: [['s3-ipucu', [IP]], ['s3-sifir', [['tasi', 1, 2]]], ['s3-otuz', [['tasi', 2, 1]]], ['s3-doksan', [['tasi', 3, 3]]], ['s3-yuz', [['tasi', 4, 2]]], ['s3-besbin', [['tasi', 5, 1]]], ['s3-dogru', [['tasi', 4, 3], ['tasi', 5, 3], ['tasi', 2, 2], ['tasi', 3, 2], ['tasi', 1, 1]]]],
    4: [
      ['k4-oldu', [IP]], ['s4-koy', [['bas', 'sekme/5'], ['bas', 'alan/oldu'], ['bas', 'blok+'], ['bas', 'tur/command'], KMT('/mp faction add ${object_name} koylu 10'), ['bas', 'bitti'], KP]], ['k4-koy', [IP]], ['s4-bos', [...OLAC, ['bas', 'kaldir'], ['bas', 'bitti'], KP, ['bas', 'cagir/haydut']]], ['s4-liste', [AC, ['bas', 'sekme/5'], ['bas', 'alan/hasarAldi'], ['bas', 'blok+'], ['bas', 'tur/command'], KMT('/mp faction add ${object_name} koylu 10'), ['bas', 'bitti'], KP]], ['s4-boskomut', [...OLAC, ['bas', 'blok+'], ['bas', 'tur/command'], ['bas', 'bitti'], KP]], ['k4-komut', [...OLAC, IP]],
      ['s4-ece', [KMT('/mp faction add @p koylu 10'), ['bas', 'bitti'], KP]], ['s4-dolar', [...OLAC, KMT('/mp faction add {object_name} koylu 10'), ['bas', 'bitti'], KP]], ['s4-ozne', [...OLAC, KMT('/mp faction add ${subject_name} koylu 10'), ['bas', 'bitti'], KP]], ['s4-set', [...OLAC, KMT('/mp faction set ${object_name} koylu 10'), ['bas', 'bitti'], KP]],
      ['s4-miktar', [...OLAC, KMT('/mp faction add ${object_name} koylu 20'), ['bas', 'bitti'], KP]], ['s4-eksi', [...OLAC, KMT('/mp faction add ${object_name} koylu -10'), ['bas', 'bitti'], KP]], ['s4-sira', [...OLAC, KMT('/mp faction add ${object_name} 10 koylu'), ['bas', 'bitti'], KP]], ['s4-bas', [...OLAC, KMT('faction ${object_name} koylu 10'), ['bas', 'bitti'], KP]],
      ['s4-durum', [...OLAC, ['bas', 'kaldir'], ['bas', 'blok+'], ['bas', 'tur/state'], ['yaz', 'alan/anahtar', 'factions.koylu'], ['sec', 'alan/mod', 'ekle'], ['yaz', 'alan/deger', '10'], ['sec', 'alan/hedef', 'object'], ['bas', 'bitti'], KP]],
      ['s4-dogru', [...OLAC, ['bas', 'kaldir'], ['bas', 'blok+'], ['bas', 'tur/command'], KMT('/mp faction add ${object_name} koylu 10'), ['bas', 'bitti'], KP]],
    ],
    5: [
      ['k5-npc', [IP]], ['s5-bos', [['kod', S5('    // bekçi')], KP]], ['k5-taraf', [AC, ['kod', S5(E1)], IP]], ['s5-yarim', [KP]], ['k5-oyuncu', [AC, ['kod', S5(E1, E2)], IP]], ['s5-ters', [['kod', S5(E1, E2.replace('!==', '==='), E3, CEZA)], KP]], ['s5-unlem', [AC, ['kod', S5(E1.replace('!kurban.', 'kurban.'), E2, E3, CEZA)], KP]], ['s5-parantez', [AC, ['kod', S5(E1, E2.replace('()', ''), E3, CEZA)], KP]],
      ['s5-tirnak', [AC, ['kod', S5(E1, E2.replace(/"/g, ''), E3, CEZA)], KP]], ['k5-komut', [AC, ['kod', S5(E1, E2, E3)], IP]], ['s5-komutsuz', [KP]], ['s5-bosluk', [AC, ['kod', S5(E1, E2, E3, CEZA.replace('" koylu', '"koylu'))], KP]], ['s5-kurban', [AC, ['kod', S5(E1, E2, E3, CEZA.replace('vuran.', 'kurban.'))], KP]], ['s5-koysuz', [AC, ['kod', S5(E1, E3, CEZA)], KP]],
      ['s5-ep', [AC, ['kod', S5(E1, E2, '    c.executeCommand("/mp faction add @p koylu -30");')], KP]], ['s5-arti', [AC, ['kod', S5(E1, E2, E3, CEZA.replace('-30', '30'))], KP]], ['s5-sifirdan', [AC, ['kod', S5(E1, E2, E3, CEZA.replace('add', 'set'))], KP]], ['s5-miktar', [AC, ['kod', S5(E1, E2, E3, CEZA.replace('-30', '-10'))], KP]], ['s5-komut', [AC, ['kod', S5(E1, E2, E3, CEZA.replace('koylu -30', '-30 koylu'))], KP]],
      ['k-kapat', [AC, ['kod', SUC2], IP]], ['s5-dogru', [KP]],
    ],
    6: [['s6-ipucu', [IP]], ['s6-on', 1], ['s6-set', 2], ['s6-dogru', 0]],
    7: [
      ['k7-sart', [IP]], ['s7-yok', [['kod', SATICI('    // indirim')], KP]], ['k7-yuz', [AC, ['kod', SATICI(IND.replace('>= 100) fiyat = 7', '> 0) fiyat = 10'))], IP]], ['s7-dahil', [['kod', SATICI(IND.replace('>=', '>'))], KP]], ['s7-ters', [AC, ['kod', SATICI(IND.replace('>=', '<'))], KP]], ['s7-soru', [AC, ['kod', SATICI(IND.replace('fiyat = 7', 'fiyat == 7'))], KP]],
      ['s7-satir', [AC, ['kod', SATICI(IND.replace('factions.', ''))], KP]], ['s7-tamyuz', [AC, ['kod', SATICI(IND.replace('>=', '=='))], KP]], ['s7-gec', [AC, ['kod', GEC7], KP]], ['s7-hep', [AC, ['kod', SATICI('    fiyat = 7;')], KP]], ['s7-uye', [AC, ['kod', SATICI('    if (p.getFactions().contains("koylu")) fiyat = 7;')], KP]],
      ['s7-fiyat', [AC, ['kod', SATICI(IND.replace('= 7', '= 3'))], KP]], ['k7-fiyat', [AC, IP]], ['s7-buyuk', [['kod', SATICI(IND.replace('fiyat = 7', 'FIYAT = 7'))], KP]], ['s7-dogru', [AC, ['kod', SATICI(IND)], KP]],
    ],
  },
};
