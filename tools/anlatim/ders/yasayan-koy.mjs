// 54. ders: yaşayan köy (orta seviyenin projesi). Kapı, muhtar, itibar, günlük iş, kopuk bağ, gece baskını. Biçim: ../OKU.md (panel adımları)
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
// ---- Söyleyiş: yazıda koy_av, seste "köy av" ----
const OKU = {NPC: 'en pi si', NBT: 'en be te', '!gorev': 'ünlem görev', '!ekmek': 'ünlem ekmek', koy_kapi: 'köy kapı', koy_av: 'köy av', koy_halk: 'köy halk', koy_haydut: 'köy haydut', koy_muhur: 'köy mühür', koy_tanidik: 'köy tanıdık', koy_odul: 'köy ödül', koy_baskin: 'köy baskın', koy_gece: 'köy gece', koy_gunluk: 'köy günlük', koy_: 'köy', giris: 'giriş', cikis: 'çıkış', olum: 'ölüm', fonksiyon: 'fonksiyon'};
const N = (s, bekle) => [s, Object.entries(OKU).reduce((t, [a, b]) => t.replace(new RegExp(`(?<![\\p{L}_])${a}(?![\\p{L}_])`, 'gu'), b), s), ...(bekle === undefined ? [] : [bekle])];
// ---- Kayıtlar (dersin kurulumlarıyla aynı parçalar) ----
const SC = (ad, fonksiyon = '') => ({tur: 'script', siklik: 1, ad, fonksiyon, satirici: false, kod: ''}), KILIC = {id: 'stone_sword', ad: '', lore: []}, SES = {koy_muzigi: {dosya: 'Köy Müziği.mp3', mb: 4.2, sn: 96}};
const BOLGE = (o = {}) => [{id: 'region', ad: 'Köy', x: 0, y: 64, z: 12, gecilir: true, varlik: false, etkin: {kip: 'kosul', bloklar: [], ifade: ''}, gecikme: 0, siklik: 3, giris: [], cikis: [], tik: [], durumYaz: false, durum: '', hedef: 'global', eklemeli: true, birKez: false, sekiller: [{tur: 'box', x: 0, y: 0, z: 0, bx: 9, by: 4, bz: 9}], ...o}];
const KAPILI = {giris: [SC('koy_kapi', 'giris')], cikis: [SC('koy_kapi', 'cikis')]};
const KISI = (kilik, ad, o) => ({durumlar: {default: {morph: `{Name:"blockbuster.fred",Skin:"b.a:fred/skins/${kilik}.png"}`, hiz: 1, ...o, baslatma: [{tur: 'script', satirici: true, kod: `c.getSubject().setName("${ad}");`}], ...(o.yenilmez ? {} : o.son)}}});
const KOYLU = (kilik, ad, d) => { const k = KISI(kilik, ad, {yenilmez: true, bak: true}); k.durumlar.default.etkilesim = [{tur: 'dialogue', ad: d}]; return k; };
const KOMUT = '/mp faction add ${object_name} koy_halk 10', TARAFLI = {fraksiyon: 'koy_haydut', oldu: [{tur: 'command', siklik: 1, komut: KOMUT}]};
const HAYDUT = (son = {}, o = {}) => { const k = KISI('haydut', '§cHaydut', {yol: 8, enCokCan: 14, hasar: 1, hasarGecikme: 20, dogar: true, dogGecikme: 100, ...o}); Object.assign(k.durumlar.default, son); return k; };
const KIMLER = (h) => ({koy_muhtar: KOYLU('muhtar', '§6Muhtar', 'koy_muhtar'), koy_ayla: KOYLU('demirci', '§6Demirci Ayla', 'koy_ayla'), koy_haydut: h});
const IKI = [{npc: 'koy_muhtar', x: -3.5, z: 5.5}, {npc: 'koy_ayla', x: 4.5, z: 5.5}], UCU = [[-4.5, 13.5], [0.5, 14.5], [4.5, 13.5]].map(([x, z]) => ({npc: 'koy_haydut', x, z})), BESI = [...IKI, ...UCU];
const KONUS = (soz, y1, y2, alt) => ({ana: 1, dugum: [{no: 1, tur: 'tepki', x: 190, y: 10, metin: soz}, {no: 2, tur: 'yanit', x: 20, y: 110, metin: y1}, {no: 3, tur: 'yanit', x: 360, y: 110, metin: y2}, ...(alt ? [{no: 4, x: 20, y: 220, ...alt}] : [])], bag: [[1, 2], [1, 3], ...(alt ? [[2, 4]] : [])]});
const SOZ = (gorev) => ({koy_muhtar: KONUS('Hoş geldin ${player_name}. Köyün derdi bitmiyor.', 'Yapabileceğim bir iş var mı?', 'Kolay gelsin.', gorev && {tur: 'gorev', gorev, atla: false}), koy_ayla: KONUS('Hoş geldin ${player_name}. Ocak sıcak.', 'Tezgâhı kullanabilir miyim?', 'Sonra gelirim.', {tur: 'masa', masa: 'koy_tezgah'})});
const NBT = '{State:{Id:"koy_haydut"}}', AV = (nbt = '', bitti = []) => ({koy_av: {baslik: '§6Meydandaki Haydutlar', oyku: 'Üç haydut meydana çöktü. Muhtar onları gönderecek birini arıyor.', hedefler: [{tur: 'oldur', varlik: 'mappet:npc', n: 3, nbt, mesaj: 'Haydutları gönder ${count}/${total}'}], oduller: [{id: 'emerald', n: 3}], bitti}}), AVT = AV(NBT, [SC('koy_muhur')]);
const HALK = {koy_halk: {baslik: '§aÇınar Köyü', renk: '#7fae5a', puan: 50, iliski: {koy_haydut: 'aggressive'}, esik: [[30, 'aggressive', 'Düşman', '#ee2222'], [80, 'passive', 'Yabancı', '#aaaaaa'], [1000, 'friendly', 'Dost', '#22ee22']].map(([puan, tutum, baslik, renk]) => ({puan, tutum, baslik, renk}))}, koy_haydut: {baslik: '§cHaydutlar', renk: '#cc3333', iliski: {koy_halk: 'aggressive'}, oyuncu: 'aggressive'}};
const KOSUL = {tur: 'faction', degil: false, veya: false, id: 'koy_halk', durum: 'score', kiyas: '>=', deger: 80, hedef: 'subject'}, GIRDI = [{id: 'iron_ingot', n: 2}, {id: 'stick', n: 1}];
const TEZGAH = (...bloklar) => ({koy_tezgah: {baslik: "§6Ayla'nın Tezgâhı", eylem: '', tarif: [{baslik: 'Demir Kılıç', kategori: 'Silah', girdi: GIRDI, cikti: [{id: 'iron_sword', n: 1}]}, {baslik: 'Köy Kılıcı', kategori: 'Silah', girdi: GIRDI, cikti: [{id: 'iron_sword', n: 1, ad: '§6Köy Kılıcı'}], gorunur: {kip: 'kosul', bloklar, ifade: ''}}]}});
const PARA = (d, c) => ({0: KILIC, 1: {id: 'iron_ingot', n: d}, 2: {id: 'stick', n: c}});
// ---- Scriptler ----
const IC = (...l) => l.map((x) => (x ? '    ' + x : x)), F = (ad, ...l) => [`function ${ad}(c)`, '{', ...IC(...l), '}'], FP = (ad, ...l) => [`function ${ad}(p)`, '{', ...IC(...l), '}'], METIN = (l) => l.join('\n') + '\n';
const SELAM = 'var selam = defter.has("koy_tanidik") ? "§7Yine hoş geldin " + p.getName() : "§7Hoş geldin, yabancı";', TANI = 'defter.setNumber("koy_tanidik", 1);', NOT3 = '// İlk gelen "Hoş geldin, yabancı" görsün, tanıdık olan kendi adını';
const KAPI = (bas, alt = 'selam') => [...F('sustur', 'var defter = c.getSubject().getStates();', 'var tutamac = defter.getString("koy_muzik");', '', 'if (tutamac) c.getWorld().fadeAudio(tutamac, 0, 40);', '', 'defter.reset("koy_muzik");'), '',
  ...F('giris', 'var p = c.getSubject();', 'var defter = p.getStates();', ...bas, 'p.sendTitleDurations(10, 40, 10);', 'p.sendTitle("§6Çınar Köyü");', `p.sendSubtitle(${alt});`, '', 'sustur(c);', 'defter.setString("koy_muzik", p.playStaticAudio("koy_muzigi", true, 0.6, 1.0) || "");'), '', ...F('cikis', 'sustur(c);')];
const YABANCI = '"§7Hoş geldin, yabancı"', KAPI0 = KAPI(['', NOT3], YABANCI), KAPI1 = KAPI([SELAM, '', TANI]);
const MUHUR = F('main', 'var e = mappet.createItem("minecraft:gold_nugget", 1);', 'var nbt = e.getData();', '', 'nbt.setString("muhur", "koy");', 'e.setData(nbt);', 'e.setDisplayName("§6Köy Mührü");', 'e.addLore("§7Muhtarın güvendiği kişiye verilir.");', '', 'c.getSubject().giveItem(e);');
const NOT6 = '// Sayı doldu: işaretle, 2 altın külçe ver, haber ver', ISARET = 'defter.setNumber("koy_odul", 1);', VER = 'p.giveItem(mappet.createItem("minecraft:gold_ingot", 2));', HABER = 'p.send("§aBugünün işi tamam. İki altın senin.");';
const GUNLUK = (...son) => ['var ADET = 2;', '', 'function bugun()', '{', ...IC('var t = new Date();', '', 'return t.getFullYear() + "-" + (t.getMonth() + 1) + "-" + t.getDate();'), '}', '',
  ...FP('muhurVar', 'var canta = p.getInventory();', '', 'for (var i = 0; i < canta.size(); i++)', '{', '    if (canta.getStack(i).getData().getString("muhur") === "koy") return true;', '}', '', 'return false;'), '',
  ...FP('yenile', 'var defter = p.getStates();', '', 'if (defter.getString("koy_gun") === bugun()) return;', '', 'defter.setString("koy_gun", bugun());', 'defter.setNumber("koy_sayi", 0);', 'defter.setNumber("koy_odul", 0);'), '',
  ...F('sohbet', 'var p = c.getSubject();', 'var defter = p.getStates();', '', 'if (String(c.getValue("message") || "").trim().toLowerCase() !== "!gorev") return;', '', 'c.cancel();', '', 'if (!muhurVar(p))', '{', '    p.send("§7Köy mührü olmayana iş verilmez. Önce muhtara uğra.");', '    return;', '}', '', 'yenile(p);', '', 'var kalan = ADET - defter.getNumber("koy_sayi");', '',
    'if (defter.getNumber("koy_odul") === 1)', '{', '    p.send("§7Bugünlük bu kadar. Yarın yine gel.");', '    return;', '}', '', 'if (kalan > 0)', '{', '    p.send("§6Bugünün işi: §f" + kalan + " haydut daha yen.");', '    return;', '}', '', ...son), '',
  ...F('olum', 'var olen = c.getSubject();', 'var p = c.getObject();', '', 'if (!p || !p.isPlayer() || !olen.isNPC()) return;', 'if (olen.getNpcId() !== "koy_haydut") return;', '', 'yenile(p);', 'p.getStates().add("koy_sayi", 1);')];
const GUN0 = GUNLUK(NOT6), GUN1 = GUNLUK(ISARET, VER, HABER), S6 = GUN0.indexOf('    ' + NOT6) + 1;
const NOT8 = ['// Gündüzse: dagit(c), koy_baskin 0 olsun, bitir', '// Bu gece baskın olduysa: bitir', '// Yoksa: koy_baskin 1 olsun, baskin(c)'], DAL = (soru, ...l) => [soru, '{', ...IC(...l), '}'];
const GUNDUZ = 'if (saat < 13000 || saat > 23000)', SIFIR = 'koy.setNumber("koy_baskin", 0);', OLDU = 'if (koy.getNumber("koy_baskin") === 1) return;', BIR = 'koy.setNumber("koy_baskin", 1);', SABAH = DAL(GUNDUZ, 'dagit(c);', SIFIR, 'return;');
const GECE = (...son) => ['var SAYI = 3;', 'var YER = [[-5.5, 13.5], [0.5, 14.5], [5.5, 13.5]];', '', ...F('haydutlar', 'var yakin = Java.from(c.getWorld().getEntities(0.5, 65, 12.5, 30));', 'var l = [];', '', 'for (var i = 0; i < yakin.length; i++)', '{', '    if (yakin[i].isNPC() && yakin[i].getNpcId() === "koy_haydut") l.push(yakin[i]);', '}', '', 'return l;'), '',
  ...F('dagit', 'var l = haydutlar(c);', '', 'for (var i = 0; i < l.length; i++) l[i].remove();'), '', ...F('baskin', 'for (var i = 0; i < SAYI; i++)', '{', '    c.getWorld().spawnNpc("koy_haydut", YER[i][0], 64, YER[i][1]);', '}', '', 'c.send("§cHaydutlar köye indi!");'), '',
  ...F('main', 'var koy = c.getServer().getStates();', 'var saat = c.getWorld().getTime() % 24000;', '', ...son)];
const GECE0 = GECE(...NOT8), GECE1 = GECE(...SABAH, '', OLDU, '', BIR, 'baskin(c);'), S8 = GECE0.indexOf('    ' + NOT8[0]) + 1;
// ---- Adımların başı ve dünyası (ders dosyasıyla aynı) ----
const KS = METIN(KAPI1), MS = METIN(MUHUR), YERLER = [['Köye gir', 0.5, 4.8], ['Köyden çık', 0.5, 0.5]], M = {dunya: 'meydan', kip: 0, varliklar: []};
const K3 = {scripts: {koy_kapi: METIN(KAPI0)}, sounds: SES, blocks: BOLGE()};
const K4 = {sounds: SES, scripts: {koy_kapi: KS, koy_muhur: MS}, blocks: BOLGE(KAPILI), items: {0: KILIC}, npcs: KIMLER(HAYDUT()), canlilar: BESI, dialogues: SOZ(), quests: AV()};
const K5 = {...K4, items: PARA(4, 2), dialogues: SOZ('koy_av'), quests: AVT, factions: HALK, crafting: TEZGAH()};
const TAM = {...K5, npcs: KIMLER(HAYDUT(TARAFLI)), crafting: TEZGAH(KOSUL)}, {items: _, ...TAM6} = TAM, OLAY = {player_chat: [SC('koy_gunluk', 'sohbet')], entity_death: [SC('koy_gunluk', 'olum')]};
const K6 = {...TAM6, scripts: {...TAM.scripts, koy_gunluk: METIN(GUN0)}, settings: {}}, K7S = {...TAM, items: PARA(2, 1), scripts: {...TAM.scripts, koy_gunluk: METIN(GUN1)}, settings: OLAY}, K7 = {...K7S, dialogues: SOZ('koy_avi')};
const K8 = {scripts: {koy_kapi: KS, koy_gece: METIN(GECE0)}, blocks: BOLGE({...KAPILI, siklik: 20}), sounds: SES, items: {0: KILIC}, npcs: KIMLER(HAYDUT(TARAFLI, {dogar: false, dogGecikme: 0})), canlilar: IKI, factions: HALK};
export const KURULUM = {3: K3, 4: K4, 5: K5, 6: K6, 7: K7, 8: K8};
const MUHURLU = {id: 'gold_nugget', ad: '§6Köy Mührü', lore: ['§7Muhtarın güvendiği kişiye verilir.'], etiket: {muhur: 'koy'}};
const O3 = {...M, konum: [0.5, 0.5], kontrol: ['yuru'], yerler: YERLER, defterGoster: true}, O4 = {...M, konum: [0.5, 1.5], kontrol: ['npc', 'npcVur', 'gunluk'], gorus: 0};
const O5 = {...M, konum: [0.5, 2.5], kontrol: ['npc', 'npcVur', 'cagir:koy_haydut', 'gunluk'], koy: {koy_haydut: [0.5, 11.5]}, defterGoster: true}, O6 = {...M, konum: [0.5, 0.5], kontrol: ['npcVur', 'sohbet', 'gun'], esyalar: ['stone_sword', MUHURLU], defterGoster: true};
const O7 = {...M, konum: [0.5, 0.5], kontrol: ['yuru', 'npc', 'npcVur', 'sohbet', 'gunluk'], yerler: YERLER, defterGoster: true}, O8 = {...M, konum: [0.5, 0.5], kontrol: ['yuru', 'gece', 'npcVur'], yerler: YERLER, defterGoster: true};
/** Bana sonucu göster: haydutların canı az, biri bir vuruşta gider */
const KSON = {...K7S, npcs: KIMLER(HAYDUT(TARAFLI, {enCokCan: 7, dogar: false}))}, ONDE = {x: 0.5, z: -1.6, yon: 0, egim: 8}, MEYDAN = {x: 0.5, z: 0.4, yon: 0, egim: 10};
// ---- Örnekler: pazar kapısı, fırın, kandil ----
const DP = ['var p = c.getSubject();', 'var defter = p.getStates();'];
const PAZAR = {scripts: {pazar: METIN(F('giris', ...DP, '', 'p.sendTitle(soz);'))}, blocks: BOLGE({ad: 'Pazar', giris: [SC('pazar', 'giris')]})};
const FIRIN = METIN(F('sohbet', ...DP, '', 'if (c.getValue("message") !== "!ekmek") return;', 'if (defter.getNumber("ekmek") === 1) return;', '', 'p.giveItem(mappet.createItem("bread", 3));', 'p.sendd("§6Afiyet olsun.");', 'defter.setNumber("ekmek", 1);')), KFIRIN = {scripts: {firin: FIRIN}, settings: {player_chat: [SC('firin', 'sohbet')]}}, OFIRIN = {...M, konum: [0.5, 0.5], kontrol: ['sohbet'], defterGoster: true, varliklar: [['villager', 1.8, 4.6], ['chicken', -2.2, 6]]};
const KANDIL = {scripts: {kandil: METIN(F('main', 'var koy = c.getServer().getStates();', 'var saat = c.getWorld().getTime() % 24000;', '', GUNDUZ + ' return;', '', 'c.send("§6Kandiller yandı!");'))}, blocks: BOLGE({siklik: 20, tik: [SC('kandil')]})};
// ---- Tahta ----
const D = (ad, x1, y1, z1, x2, y2, z2, al = () => true) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) if (al(x, y, z)) l.push([ad, x, y, z]); return l; };
const DUVAR = D('planks', -3, 65, 6, 3, 67, 10, (x, y, z) => (Math.abs(x) === 3 || z === 6 || z === 10) && !(x === 0 && z === 6 && y < 67)), CATI = [...D('stonebrick', -4, 68, 5, 4, 68, 11), ...D('stonebrick', -2, 69, 6, 2, 69, 10)], KOY2 = KOY3.slice(1);
const KIM = (tur, x, z, o) => ({tur, x, z, yon: 180, ...o}), SOL = (o) => ({t: 'oyun', x: 100, y: 90, w: 940, h: 880, gir: 4, bak: [[0, 0.5, 1.2, 0, 7]], ...o}), SAG = (yazi, y, r, an, son, o = {}) => ({t: 'buyuk', x: 1090, w: 730, y, yazi, punto: 96, r, an, ...(son ? {son} : {}), ...o}), KAGIT = (baslik, y, isler, gir, gizle) => ({t: 'kagit', x: 1090, y, w: 730, baslik, gir, goster: gir, ...(gizle ? {gizle} : {}), isler});
const SIS = (z, x, zz) => [z, 'cloud', x, 65, zz, 16, 0.5, 0.5];
// ---- Kurulumun JSON yazısındaki yerler ----
const BAGM = '"koy_muhtar":\\{"ana"(?:(?!"koy_ayla":\\{"ana").)*"bag":\\[[^"]*', GIRL = '"giris":\\[\\{[^\\]]*', CIKL = '"cikis":\\[\\{[^\\]]*', TIKL = '"tik":\\[\\{[^\\]]*', BITL = '"bitti":\\[\\{[^\\]]*', CHAT = '"player_chat":\\[\\{[^\\]]*', OLUM = '"entity_(?:death|damaged)":\\[\\{[^\\]]*', Q = '\\\\"';
const YAZDI3 = `(?:set\\w+|add)\\(${Q}koy_tanidik`, SORDU3 = `(?:has|get\\w+)\\(${Q}koy_tanidik`, ISARET6 = `(?:setNumber|add)\\(${Q}koy_odul${Q}, *1`, SORDU8 = `(?:has|get\\w+)\\(${Q}koy_baskin`, BIR8 = `(?:setNumber\\(${Q}koy_baskin${Q}, *[1-9]|add\\(${Q}koy_baskin)`, SIFIR8 = `(?:setNumber\\(${Q}koy_baskin${Q}, *0|reset\\(${Q}koy_baskin)`;
// ---- Kısa yollar ----
const KAPAT = ['bas', 'kapat'], AC = ['bas', 'panelAc'], IPU = ['ipucu'], BAS = ['bas', 'bastan'], BIT = ['bas', 'bitti'], B = (...l) => l.map((x) => ['bas', x]), yaz = (y, m) => ['yaz', y, m], sec = (y, m) => ['sec', y, m], kod = (l) => ['kod', l], SOR = ['sohbet', '!gorev'];
const GO = (z, yol) => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]], PA = (z) => [[z, 'fare', 'panel:panelAc']], ED = (z) => [[z, 'fare', 'editor']], ACIK = {acik: true}, SONRA = {kod: '^$'}, KUT = ['@0', 'kutla', 'oyun'];
// Deneme işleri. T: listeye script bağlar, SKR: script açar, HAY: haydudun ölüm listesi, KIL: Köy Kılıcı koşulu
const T = (liste, ad, fonk) => [...B('alan/' + liste, 'blok+', 'tur/script'), ...(ad ? [sec('alan/ad', ad)] : []), ...(fonk ? [yaz('alan/fonksiyon', fonk)] : []), BIT], BOL = B('bolum/regions'), SKR = (ad) => B('bolum/scripts', 'kayit/' + ad), GC = [...BOL, ...T('giris', 'koy_kapi', 'giris'), ...T('cikis', 'koy_kapi', 'cikis')];
const E = (ust, tur) => B(`dugum/${ust}`, 'dugum+', `dugumtur/${tur}`), O = (a, b) => B(`cikis/${a}`, `dugum/${b}`), DIY = B('bolum/dialogues', 'kayit/koy_muhtar'), GOR = B('bolum/quests', 'kayit/koy_av'), HNBT = 'hedef/0/alan/nbt', MUH = T('bitti', 'koy_muhur'), GKUT = [...DIY, ...E(2, 'gorev'), sec('alan/gorev', 'koy_av')], GBAG = [...GKUT, ...O(2, 4)];
const HAY = (komut) => [...B('sekme/5', 'alan/oldu', 'blok+', 'tur/command'), ...(komut ? [yaz('alan/komut', komut)] : []), BIT], HAYD = (komut) => [...B('bolum/npcs', 'kayit/koy_haydut', 'sekme/5', 'alan/oldu'), yaz('alan/komut', komut), BIT], KIL = (...l) => [...B('bolum/crafting', 'kayit/koy_tezgah', 'tarif/1', 'alan/gorunur'), ...l], KFR = (id = 'koy_halk', deger = '80') => [...B('blok+', 'tur/faction'), sec('alan/id', id), yaz('alan/deger', deger)], TARAF = sec('alan/fraksiyon', 'koy_haydut');
const OL = (olay, ad, fonk) => [...B('bolum/settings', 'kayit/' + olay, 'tetik/' + olay, 'blok+', 'tur/script'), ...(ad ? [sec('alan/ad', ad)] : []), ...(fonk ? [yaz('alan/fonksiyon', fonk)] : []), BIT], OLD = (olay, ...l) => [...B('bolum/settings', 'kayit/' + olay, 'tetik/' + olay), ...l, BIT], IKISI = [...OL('player_chat', 'koy_gunluk', 'sohbet'), ...OL('entity_death', 'koy_gunluk', 'olum')];
const TIK = (ad = 'koy_gece', fonk) => [...BOL, ...T('tik', ad, fonk)];

export default ders({
  slug: 'yasayan-koy', no: 54, seviye: 'orta', baslik: 'Yaşayan köy',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 7, kurulum: KSON, ortam: {...O7, kontrol: ['yuru', 'npc', 'npcVur'], defterGoster: false}, duzen: 'oyun', on: 0.8, art: 0.8, c: [
      ['Köyün kapısından giriyorum. Müzik başladı, köy beni karşıladı!', null, 0.3],
      ['Muhtarın bir derdi var. Üç haydut varmış, işi alıyorum.', null, 0.5],
      ['Bir, iki, üç!', null, 0.5],
      ['Muhtara dönüyorum. Zümrütler geldi, yanında bir de köy mührü!', null, 0.4],
    ], i: [['@0:kapısından', 'panelbas', 'yer/0'], ['@1:muhtarın', 'panelbas', 'npc/koy_muhtar'], ['@1:üç', 'panelbas', 'yanit/0'], ['@1:alıyorum', 'panelbas', 'gorev/koy_av'], ['@1!', 'panelbas', 'konusma/kapat'],
      ['@2:bir', 'panelbas', 'vur/koy_haydut'], ['@2:iki', 'panelbas', 'vur/koy_haydut'], ['@2:üç', 'panelbas', 'vur/koy_haydut'], ['@3:muhtara', 'panelbas', 'npc/koy_muhtar'], ['@3:dönüyorum', 'panelbas', 'yanit/0'], ['@3:zümrütler', 'panelbas', 'gorev/koy_av'], ['@3:mührü', 'fare', 'hotbar'], ['@3!', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 7, kurulum: KSON, ortam: {...O7, kontrol: ['npc', 'sohbet'], defterGoster: false, esyalar: ['stone_sword', {id: 'iron_ingot', n: 2}, 'stick', MUHURLU], defter: {'factions.koy_halk': 80}}, duzen: 'oyun', on: 0.4, art: 0.9, c: [
      ['Köy artık bana güveniyor. Ayla da özel kılıcını yalnız dostlarına döver.', null, 0.3],
      ['Sohbete yazıyorum, bugünün işi hazır. Yarın yenisi gelecek. Bunların hepsini sen bağlayacaksın.', null, 0.6],
    ], i: [['@0:ayla', 'panelbas', 'npc/koy_ayla'], ['@0:özel', 'panelbas', 'yanit/0'], ['@0:kılıcını', 'panelbas', 'uretsec/1'], ['@0:döver', 'panelbas', 'uret'], ['@0!', 'kutla', 'oyun'], ['@1-6', 'panelbas', 'konusma/kapat'], ['@1-5', 'panelbas', 'konusma/kapat#1'], ['@1:sohbete', 'sohbetyaz', '!gorev'], ['@1:bugünün', 'fare', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 3, kurulum: K3, ortam: O3, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Bu, orta seviyenin son projesi. Yeni bir şey öğrenmeyeceksin. Bildiğin parçaları birbirine bağlayacaksın.',
      'Köyün kapısı, muhtarın görevi, itibar, günlük iş ve sonda bir gece baskını. Kurmak sende, ben hangi dersten geldiğini hatırlatırım.',
    ], perde: {gorsel: GIRIS(54, 'Orta', 'Yaşayan köy', [['Köyün kapısı', '@1:kapısı'], ['Muhtarın görevi', '@1:muhtarın'], ['İtibar ve kılıç', '@1:itibar'], ['Günlük iş', '@1:günlük'], ['Gece baskını', '@1:gece']], '@1', 'Sen kuracaksın')}},
    {ad: 'plan', kisim: 'anlat', bolum: 'Kâğıtta plan', gosteri: true, adim: 3, kurulum: K3, ortam: O3, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Usta, köyü kâğıtta kurmaya başlar. Parça, adı, bir de neye bağlı olduğu.',
      'Ev yapar gibi. Temel hiçbir şeye bağlı değildir. Duvar temele, çatı duvara oturur.',
      'Köyde de kapı ve kişiler tek başına durur. Konuşma kişiye, görev konuşmaya, tezgâh itibara bağlanır.',
      'Her parçadan sonra bir kez oyna. On parçayı kurup sonra denersen, hangisi bozuk bulamazsın.',
    ], perde: {gorsel: [
      SOL({ad: 'Kurma sırası', bak: [[0, 0.5, -3.6, 0, 6]], canlilar: [KIM('player', -2.2, 3.2, {ad: 'Usta', yon: 320, el: 'planks', salla: ['@0:kâğıtta', '@1:temel', '@1:duvar', '@1:çatı', '@3:oyna']}), KOY2[1]], ek: [['@1:temel', D('stonebrick', -3, 64, 6, 3, 64, 10)], ['@1:duvar', DUVAR], ['@1:çatı', CATI]], parcacik: [SIS('@1:temel', 0.5, 6), SIS('@1:duvar', 0.5, 6), SIS('@1:çatı', 0.5, 6)]}),
      KAGIT('Her parça için', 130, [['Ne işe yarar', '@0:parça'], ['Adı', '@0:adı'], ['Neye bağlı', '@0:bağlı']], 6, '@1-4'),
      SAG('Çatı', 170, 'pembe', '@1:çatı', '@2-4'), SAG('Duvar', 420, 'turuncu', '@1:duvar', '@2-4'), SAG('Temel', 670, 'sari', '@1:temel', '@2-4'),
      KAGIT('Köyün sırası', 130, [['Kapı ve kişiler', '@2:kapı'], ['Konuşmalar', '@2:konuşma'], ['Görev', '@2:görev'], ['İtibar ve tezgâh', '@2:tezgâh']], '@2-2'), SAG('Kur, oyna, devam', 740, 'yesil', '@3:oyna', undefined, {punto: 80}),
    ]}},
    {ad: 'sira1', gorev: 1, duzen: 'soru', c: [
      'Sıra sende. Köyün sekiz parçası var. Hazır panel yetiyorsa birine, script gerekiyorsa öbürüne taşı.',
    ], i: [['@0:sekiz', 'fare', 'parca-0'], ['@0:panel', 'fare', 'kutu-0'], ['@0:script', 'fare', 'kutu-1']]},
    {ad: 'soru', soru: 2, duzen: 'soru', on: 0.4, c: [N('Kısa bir soru. Köydeki bütün adlar koy_ ile başlayacak. Neden uğraşıyoruz?')]},
    // ---- 3: köyün kapısı ----
    {ad: 'defterci', kisim: 'anlat', bolum: 'Köyün kapısı', gosteri: true, adim: 3, kurulum: K3, ortam: O3, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Kapıda bir ziyaretçi defteri düşün. Görevli bakar, adın yoksa yabancısın. Sonra adını yazar, yarın seni tanır.',
      'Tersini yapsaydı, yazıp sonra baksaydı, ilk gelen bile tanıdık çıkardı. Yani sor, sonra yaz.',
    ], perde: {gorsel: [
      SOL({ad: 'Köyün kapısı', gizle: '@1-4', baslik: ['@0:yabancısın', '§7Yabancı', '@0:sonra-6'], canlilar: [KIM('villager', -1.6, 6, {ad: 'Görevli', salla: ['@0:bakar', '@0:yazar']}), KIM('player', 1.4, 5.4, {ad: 'Ece', yol: [[0, 3.4, 4], ['@0:görevli', 1.4, 5.4]], unlem: '@0:tanır'}), KOY2[1]]}),
      KAGIT('Ziyaretçi defteri', 130, [['Can', 10], ['Ece', '@0:yazar']], 6, '@1-4'), SAG('Sor', 560, 'mavi', '@0:bakar', '@1-4'), SAG('Sonra yaz', 740, 'yesil', '@0:yazar', '@1-4'),
      SOL({ad: 'Tersi olsaydı', gir: '@1-2', goster: '@1-2', baslik: ['@1:tanıdık', '§eTanıdık!'], canlilar: [KIM('villager', -1.6, 6, {ad: 'Görevli', salla: ['@1:yazıp', '@1:baksaydı']}), KIM('player', 1.4, 5.4, {ad: 'İlk gelen', unlem: '@1:tanıdık'}), KOY2[1]]}),
      KAGIT('Ziyaretçi defteri', 130, [['İlk gelen', '@1:yazıp']], '@1-2'), SAG('Herkes tanıdık', 480, 'pembe', '@1:tanıdık', '@1:yani'), SAG('Sor, sonra yaz', 480, 'yesil', '@1:sor#1', undefined),
    ]}},
    {ad: 'canli3', kisim: 'anlat', gosteri: true, adim: 3, kurulum: PAZAR, panel: 'scripts/pazar', ortam: {...O3, yerler: [['Pazara gir', 0.5, 4.8], ['Pazardan çık', 0.5, 0.5]], varliklar: [['villager', 2.4, 7.5], ['chicken', -1.6, 8]]}, duzen: 'esit', on: 0.4, art: 0.8, c: [
      ['Pazarda deneyelim. Defterde satır varsa yine sen, yoksa ilk gelişin.', null, 0.2],
      ['Sorudan hemen sonra satırı yazıyorum.', null, 0.2],
      ['Kapatıp giriyorum. İlk gelişin dedi.', null, 0.4],
      ['Çıkıp yeniden giriyorum. Tanıdı beni!', null, 0.6],
    ], i: [
      ['@0:defterde', 'ekle', 4, '    var soz = defter.has("geldi") ? "§aYine sen!" : "§eİlk gelişin!";'], ['@1:satırı', 'ekle', 5, '    defter.setNumber("geldi", 1);'], ['@2:kapatıp', 'panelkapat'], ['@2:kapatıp', 'kamera', ONDE, 0.8], ['@2:giriyorum', 'panelbas', 'yer/0'], ['@2:dedi', 'fare', 'oyun'],
      ['@3:çıkıp', 'panelbas', 'yer/1'], ['@3:giriyorum', 'panelbas', 'yer/0'], ['@3:tanıdı', 'fare', 'defter'], ['@3!', 'kutla', 'oyun'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Köyün kapısı ilk geleni yabancı saysın, tanıdığı adıyla karşılasın. Müzik satırları hazır, onları kendi sesin dersinden tanıyorsun.',
      N('Sonra girişi giris fonksiyonuna, çıkışı cikis fonksiyonuna bağla. Bunu bölge dersinde yapmıştın.'),
    ], i: [['@0:köyün', 'fare', 'editor'], ['@0:adıyla', 'fare', 'metin'], ['@1:girişi', 'fare', 'panel:bolum/regions'], ['@1:girişi', 'isaret', 'panel:bolum/regions']]},
    // ---- 4: muhtarın derdi ----
    {ad: 'uckopuk', kisim: 'anlat', bolum: 'Muhtarın derdi', gosteri: true, adim: 4, kurulum: K4, ortam: O4, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Muhtarın görevi hazır, üç bağı eksik. Kimi sayacak? Şu hâliyle Ayla bile haydut sayılıyor.',
      'Bitince mührü kim verecek, görevi kim sunacak?',
      'Mühür neden ödül listesinde değil? Adı aynı bir altın parçasını herkes yapar. Gizli etiketi yalnız script yapıştırır.',
    ], perde: {gorsel: [
      SOL({ad: 'Meydan', gizle: '@2-4', canlilar: [KIM('villager', -2.4, 6, {ad: 'Muhtar', salla: ['@0:muhtarın', '@1:sunacak'], unlem: '@1:sunacak'}), KIM('player', 2.8, 6, {ad: 'Ayla', el: 'iron_axe', salla: ['@0:ayla'], unlem: '@0:ayla'}), KIM('player', 0.6, 9.4, {ad: 'Haydut', el: 'stone_sword', salla: ['@0:kimi', '@0:haydut']})]}),
      KAGIT('Eksik üç bağ', 130, [['Kimi sayacak?', '@0:kimi'], ['Mührü kim verecek?', '@1:mührü'], ['Görevi kim sunacak?', '@1:sunacak']], 6, '@2-4'), SAG('Ayla da mı?', 700, 'pembe', '@0:ayla', '@1-4'),
      KAGIT('Örste yapılan', 110, [['Adı: Köy Mührü', '@2:adı'], ['Etiketi yok', '@2:herkes']], '@2-2'), KAGIT('Scriptin verdiği', 560, [['Adı: Köy Mührü', '@2:gizli'], ['Gizli etiket: koy', '@2:yapıştırır']], '@2:gizli'),
      SOL({ad: 'Mühür', gir: '@2-2', goster: '@2-2', elde: [[0, 'gold_nugget']], esyalar: [[0, 'gold_nugget', -20], [1, 'gold_nugget', '@2:gizli']], canlilar: [KIM('villager', -1.4, 6, {ad: 'Muhtar', salla: ['@2:adı', '@2:gizli'], unlem: '@2:yapıştırır'}), KOY2[1]], vur: ['@2:herkes', '@2:script'], baslik: ['@2:yapıştırır', '§aBu gerçek!']}),
    ]}},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      N('Sıra sende. Görev panelinde yalnız haydutları saydır, bitince mühür scriptini çalıştır. Eşleşen NBT kutusunu görev dersinden tanıyorsun.'),
      'Sonra görevi muhtarın iş yanıtına bağla, görev zinciri dersindeki gibi. Kapat ve baştan sona oyna.',
    ], i: [['@0:haydutları', 'fare', 'panel:' + HNBT], ['@0:kutusunu', 'fare', 'panel:' + HNBT], ['@0:kutusunu', 'isaret', 'panel:' + HNBT], ['@1:muhtarın', 'fare', 'panel:bolum/dialogues']]},
    // ---- 5: itibar ----
    {ad: 'puan', kisim: 'anlat', bolum: 'İtibar kılıcı açsın', gosteri: true, adim: 5, kurulum: K5, ortam: O5, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Köy seni elli puanla tanır. Her haydut on puan. Altmış, yetmiş, seksen. Artık dostsun!',
      'Ayla özel kılıcı yalnız dostlara gösterir. Haydut tezgâhı tanımaz, ikisi yalnızca aynı puana bakar.',
    ], perde: {gorsel: [
      SOL({ad: 'Meydan', canlilar: [KIM('player', -2.6, 8.6, {ad: 'Haydut', el: 'stone_sword', bit: '@0:altmış'}), KIM('player', 0.6, 9.4, {ad: 'Haydut', el: 'stone_sword', bit: '@0:yetmiş'}), KIM('player', 3.6, 8.6, {ad: 'Haydut', el: 'stone_sword', bit: '@0:seksen'}), KIM('villager', 1.8, 6, {ad: 'Ayla', bas: '@1-2', salla: ['@1:ayla', '@1:gösterir'], unlem: '@1:gösterir'})], elde: [[0, 'stone_sword'], ['@1:gösterir', 'iron_sword']], esyalar: [[0, 'stone_sword', -20], [0, 'iron_sword', '@1:gösterir']], vur: ['@0:altmış-6', '@0:yetmiş-6', '@0:seksen-6'], parcacik: [SIS('@0:altmış', -2.6, 8.6), SIS('@0:yetmiş', 0.6, 9.4), SIS('@0:seksen', 3.6, 8.6), SIS('@1-2', 1.8, 6)], baslik: ['@0:dostsun', '§aDost', '@1-4']}),
      {t: 'kutu', x: 1270, y: 130, boy: 370, ad: 'köy puanı', r: 'yesil', gir: 6, goster: 6, deger: [['@0:elli', '50'], ['@0:altmış', '60'], ['@0:yetmiş', '70'], ['@0:seksen', '80']]}, SAG('80 ve üstü: dost', 720, 'yesil', '@0:dostsun', '@1:özel-4', {punto: 84}), SAG('Köy Kılıcı açıldı', 720, 'sari', '@1:gösterir', undefined, {punto: 84}),
    ]}},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Haydudu kendi tarafına al, ölünce öldürene on puan ver. Komutu fraksiyonlar dersinde yazmıştın.',
      'Köy Kılıcı da seksen ve üstünde görünsün, üretim masası dersindeki koşulla. Sonra haydudu yeniden koy, üçünü gönder ve kılıcı döv.',
    ], i: [['@0:tarafına', 'fare', 'panel:alan/fraksiyon'], ['@0:tarafına', 'isaret', 'panel:alan/fraksiyon'], ['@0:ölünce', 'fare', 'panel:sekme/5'], ['@1:kılıcı', 'fare', 'panel:bolum/crafting']]},
    // ---- 6: günlük iş ----
    {ad: 'bilet', kisim: 'anlat', bolum: 'Her gün yeni iş', gosteri: true, adim: 6, kurulum: K6, ortam: O6, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Mührü olan, her gün iki haydut yenip iki altın alacak. Günde bir kez.',
      'Kapıdaki görevli bileti yırtar, sonra içeri alır. Yırtmayı sona bırakırsa aynı bilet yeniden kullanılır.',
    ], perde: {gorsel: [
      SOL({ad: 'Gösteri çadırı', canlilar: [KIM('villager', -1.6, 6, {ad: 'Görevli', salla: ['@1:yırtar', '@1:alır']}), KIM('player', 1.2, 5.4, {ad: 'Ece', el: 'paper', salla: ['@0:mührü', '@0:günde', '@1:yeniden'], yol: [[0, 1.2, 5.4], ['@1:içeri', 1.2, 5.4], ['@1:alır+20', 1, 9.6]]})], ek: [[0, [...D('wool', -3, 64, 11, 3, 66, 11), ...D('wool', -3, 67, 11, 3, 67, 13)]]], parcacik: [['@1:yırtar', 'crit', -0.2, 65.4, 5.6, 20, 0.4, 0.4]]}),
      KAGIT('Günün işi', 130, [['İki haydut yen', '@0:iki'], ['İki altın al', '@0:iki#2'], ['Günde bir kez', '@0:günde']], 6, '@1-4'),
      SAG('1. Yırt', 200, 'yesil', '@1:yırtar'), SAG('2. İçeri al', 430, 'mavi', '@1:içeri'), SAG('Sona kalırsa', 700, 'pembe', '@1:yırtmayı', undefined, {punto: 80, alt: 'aynı bilet, bir daha', altAn: '@1:yeniden'}),
    ]}},
    {ad: 'canli6', kisim: 'anlat', gosteri: true, adim: 6, kurulum: KFIRIN, ortam: OFIRIN, duzen: 'esit', on: 0.4, art: 0.8, c: [
      ['Fırıncı günde bir kez üç ekmek veriyor. İstiyorum, geldi. Ama scriptin bir satırı bozuk.', null, 0.3],
      ['Bir daha istiyorum. Üç ekmek daha! Bozuk satırda takılıyor, işarete hiç varamıyor.', null, 0.6],
      ['İşareti ödülün üstüne taşıyorum.', null, 0.3],
      ['İstiyorum, üç ekmek. Bir daha istiyorum, bu kez vermiyor. Bozuk satır duruyor ama fırın soyulmuyor!', null, 0.6],
    ], i: [
      ['@0:istiyorum', 'sohbetyaz', '!ekmek'], ['@0:geldi', 'fare', 'hotbar'], ['@1:istiyorum', 'sohbetyaz', '!ekmek'], ['@1:üç', 'fare', 'hotbar'], ['@1:bozuk', 'panelac', 'scripts/firin'], ['@1:takılıyor', 'fare', '10:p.sendd'], ['@1:işarete', 'isaret', '11:defter.setNumber', '@1!'],
      ['@2:işareti', 'degistir', 11, '    defter.setNumber("ekmek", 1);', '}'], ['@2:işareti', 'degistir', 12, '}', ''], ['@2:üstüne', 'ekle', 8, '    defter.setNumber("ekmek", 1);'], ['@3-20', 'panelkapat'], ['@3:istiyorum', 'sohbetyaz', '!ekmek'], ['@3:üç', 'fare', 'hotbar'], ['@3:istiyorum#2', 'sohbetyaz', '!ekmek'], ['@3:vermiyor', 'fare', 'defter'], ['@3:soyulmuyor', 'kutla', 'oyun'],
    ]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Yorumun yerine üç satır yaz. İşaretle, iki altını ver, haber ver.',
      N('Sonra sunucu ayarlarında sohbet mesajını sohbet fonksiyonuna, varlık ölümünü olum fonksiyonuna bağla. Günlük görev derslerindeki gibi.'),
    ], i: [['@0:yorumun', 'fare', 'editor'], ['@0:işaretle', 'fare', 'metin'], ['@1:sunucu', 'fare', 'panel:bolum/settings'], ['@1:sunucu', 'isaret', 'panel:bolum/settings']]},
    // ---- 7: baştan sona bir tur ----
    {ad: 'rehber', kisim: 'anlat', bolum: 'Baştan sona bir tur', gosteri: true, adim: 7, kurulum: K7, ortam: O7, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Bütün parçalar yerinde. Şimdi yapımcı şapkanı çıkar, köye ilk kez gelen bir arkadaş ol.',
      'Yalnız dün akşam bir görevin adı kısaldı ve köyde bir yer sustu.',
      'Telefon numaranı değiştirmek gibi. Rehberinde eski numaran duran sana ulaşamaz. Mappet de rehberi senin yerine düzeltmez.',
    ], perde: {gorsel: [
      SOL({ad: 'Köy', canlilar: [KIM('villager', -2, 6, {ad: 'Muhtar', salla: ['@2:rehberinde'], unlem: '@2:ulaşamaz'}), KIM('player', 1.6, 5.4, {ad: 'Arkadaşın', yol: [[0, 4, 3.4], ['@0:gelen', 1.6, 5.4]], salla: ['@0:arkadaş', '@1:sustu', '@2:rehberinde']}), KOY2[1]], sohbet: [['@1:sustu', '§7Burada görev yok...']]}),
      KAGIT('Yalnız oyna', 130, [['Panele bakma', '@0:çıkar'], ['Takıldığın yere dikkat', '@0:arkadaş']], 6, '@1-4'),
      SAG('Dün: koy_avi', 170, 'pembe', '@1:dün', undefined, {punto: 84}), SAG('Bugün: koy_av', 360, 'yesil', '@1:kısaldı', undefined, {punto: 84}), KAGIT('Muhtarın rehberi', 590, [['Aranan: koy_avi', '@2:eski'], ['Böyle biri yok', '@2:ulaşamaz']], '@2:rehberinde'),
    ]}},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Köye gir, muhtarın işini bitir, kılıcı döv, sohbetten günün işini iste.',
      'Bir yerde takılacaksın. Neyin koptuğunu bul, panelden düzelt ve tura devam et.',
    ], i: [['@0:köye', 'fare', 'panel:yer/0'], ['@0:köye', 'isaret', 'panel:yer/0'], ['@1:panelden', 'fare', 'panel:panelAc']]},
    // ---- 8: gece baskını ----
    {ad: 'canli8', kisim: 'anlat', bolum: 'Zor hali: gece baskını', gosteri: true, adim: 8, kurulum: KANDIL, ortam: {...O8, varliklar: [['villager', 2.4, 7.5]]}, duzen: 'esit', on: 0.4, art: 1.2, c: [
      ['Gece olunca köyde kandiller yansın. Giriyorum, geceyi açıyorum.', null, 0.3],
      ['Her saniye yeniden söylüyor! Tik durmadan çalışır, bu gece söylediğini bilmez.', null, 1.2],
      ['Köyün defterine, yani sunucununkine soruyorum. Söylendiyse dur. Söylenmediyse yaz, sonra söyle.', null, 0.3],
      ['Kapatıp yeniden giriyorum. Bir kez söyledi ve sustu.', null, 1.4],
    ], i: [
      ['@0:giriyorum', 'panelbas', 'yer/0'], ['@0:geceyi', 'panelbas', 'ayar/gece'], ['@1:söylüyor', 'fare', 'sohbet'], ['@1:söylüyor', 'isaret', 'sohbet', '@1!'], ['@2-24', 'panelbas', 'yer/1'], ['@2-6', 'panelac', 'scripts/kandil'], ['@2:söylendiyse', 'ekle', 7, '    if (koy.getNumber("kandil") === 1) return;'], ['@2:söylenmediyse', 'ekle', 8, '    koy.setNumber("kandil", 1);'],
      ['@3:kapatıp', 'panelkapat'], ['@3:giriyorum', 'panelbas', 'yer/0'], ['@3:bir', 'fare', 'sohbet'], ['@3:söyledi', 'etiket', 'sohbet', 'Tek yeni satır', 'yesil', '@3!+40'], ['@3!', 'fare', 'defter'],
    ]},
    {ad: 'karar', kisim: 'anlat', gosteri: true, adim: 8, kurulum: K8, ortam: O8, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Baskın da üç karar. Gündüzse haydutları dağıt, satırı sıfırla, dur.',
      'Bu gece olduysa dur. Olmadıysa satırı bir yap, baskını başlat.',
      'Haydut kalmadıysa yolla dersen, üçünü yener yenmez üç tane daha iner.',
    ], perde: {gorsel: [
      SOL({ad: 'Gündüz', gizle: '@1-4', canlilar: [KIM('villager', -2, 6, {ad: 'Muhtar'}), KIM('player', 0.8, 8.6, {ad: 'Haydut', el: 'stone_sword', bit: '@0:dağıt'}), KIM('player', 3.4, 9, {ad: 'Haydut', el: 'stone_sword', bit: '@0:dağıt+8'})], parcacik: [SIS('@0:dağıt', 0.8, 8.6), SIS('@0:dağıt+8', 3.4, 9)]}),
      SOL({ad: 'Gece', saat: 18000, gir: '@1-2', goster: '@1-2', canlilar: [KIM('villager', -2, 6, {ad: 'Muhtar', unlem: '@1:baskını'}), ...[-1, 1.4, 3.8].flatMap((x, n) => [KIM('player', x, 8.8, {ad: 'Haydut', el: 'stone_sword', bas: '@1:başlat', bit: `@2:üçünü+${n * 5}`, salla: ['@1:başlat+14']}), KIM('player', x, 8.8, {ad: 'Haydut', el: 'iron_sword', bas: `@2:üç#2+${n * 4}`, salla: ['@2:iner']})])], sohbet: [['@1:başlat', '§cHaydutlar köye indi!'], ['@2:daha', '§cHaydutlar köye indi!'], ['@2:iner', '§cHaydutlar köye indi!']], vur: ['@2:üçünü', '@2:üçünü+7', '@2:üçünü+14'], parcacik: [SIS('@1:başlat', -1, 8.8), SIS('@1:başlat', 1.4, 8.8), SIS('@1:başlat', 3.8, 8.8), SIS('@2:üç#2', 1.4, 8.8)]}),
      {t: 'maddeler', x: 1090, y: 110, w: 740, baslik: 'Üç karar', simge: 'numara', r: 'turuncu', punto: 60, an: 6, maddeler: [['Gündüzse dağıt', '@0:gündüzse'], ['Olduysa dur', '@1:olduysa'], ['Yoksa başlat', '@1:olmadıysa']]}, SAG('Hiç bitmez!', 760, 'pembe', '@2:daha'),
    ]}},
    {ad: 'sira8', gorev: 8, duzen: 'esit', c: [
      'Sıra sende. Üç kararı sırayla yaz, dağıtan ve baskın yapan işler hazır. Satır, dünya durumları dersindeki gibi sunucunun defterinde dursun.',
      'Sonra scripti bölgenin tik tetikleyicisine bağla, bölge dersindeki gibi. Köye gir ve geceyi aç.',
    ], i: [['@0:üç', 'fare', 'editor'], ['@0:sırayla', 'fare', 'metin'], ['@1:bölgenin', 'fare', 'panel:bolum/regions'], ['@1:bölgenin', 'isaret', 'panel:bolum/regions']]},
    // ---- 9: kendi oyununda ----
    {ad: 'sira9', bolum: 'Kendi oyununda', gorev: 9, duzen: 'soru', c: [
      'Şimdi kendi dünyanda, on iki madde var. Kurar kurmaz oyna, sonra işaretle.',
      'Bitince dünyanın klasörünü olduğu gibi kopyala, köyünün yedeği olsun.',
    ], i: [['@0:madde', 'fare', 'madde-0'], ['@0:işaretle', 'isaret', 'madde-0'], ['@1:bitince', 'fare', 'madde-11']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 8, kurulum: K8, ortam: O8, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Bağsız olandan başla, her parçadan sonra oyna.',
      'Tanımak için sor, sonra yaz. Ödül için işaretle, sonra ver.',
      'Ad değişirse eski adın geçtiği her yeri sen düzeltirsin.',
    ], perde: {gorsel: OZET([['Kur, oyna, sonrakine geç.', '@0:başla'], ['Sor, sonra yaz.', '@1:sor'], ['İşaretle, sonra ver.', '@1:işaretle'], ['Eski adı her yerde düzelt.', '@2:eski']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Kapısı, muhtarı, düşmanı ve gecesi olan bir köyün var. Orta seviyeyi bitirdin, eline sağlık! Zor seviyede bu köyün scriptlerini, üç ay sonra bile bir bakışta anlaşılır hâle getireceğiz.'], i: [['@0:sağlık', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {dogru: ['s1-dogru'], ipucu: ['s1-ipucu'], tasi: {0: 's1-konusma', 1: 's1-gorev', 2: 's1-itibar', 3: 's1-tezgah', 4: 's1-karsila', 5: 's1-komut', 6: 's1-muhur', 7: 's1-gun'}},
    2: {ipucu: ['s2-ipucu'], soru: ['s2-dogru', 's2-bag', 's2-harf']},
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false, kod: {koy_kapi: METIN(KAPI1)}, tani: {hata: 's3-hata', mainyok: 's3-fonk'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK, {kod: YAZDI3 + '.*' + GIRL + '"fonksiyon":"giris".*' + CIKL + '"fonksiyon":"cikis"'}]}, {ad: 'k3-sor', bitti: {kod: SORDU3}}, {ad: 'k3-yaz', bitti: {kod: YAZDI3}}, {ad: 'k3-alt', bitti: {yok: `sendSubtitle\\(${Q}`}},
        {ad: 'k3-bolge', bitti: [{panel: 'alan/giris'}, {panel: 'blok+'}, {kod: GIRL + '"fonksiyon":"giris"'}]}, {ad: 'k3-giris', bitti: {kod: GIRL + '"ad":"koy_kapi".*?"fonksiyon":"giris"'}}, {ad: 'k3-cikis', bitti: {kod: CIKL + '"ad":"koy_kapi".*?"fonksiyon":"cikis"'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k3-yuru', bitti: SONRA},
      ],
      durum: [
        {neden: 'satırda hata', ad: 's3-hata'}, {kod: TIKL + '"ad":"koy_kapi"', ad: 's3-tik'}, {kod: '[^r]p\\.(?:has|setNumber|getNumber)\\(', ad: 's3-kisi'},
        {neden: 'başlık çıkmadı', kod: GIRL + '"ad":""', ad: 's3-secilmedi'}, {neden: 'başlık çıkmadı', kod: GIRL + '"fonksiyon":"(?!giris")', ad: 's3-fonk'}, {neden: 'başlık çıkmadı', kod: '"giris":\\[\\](?:.*)"cikis":\\[\\{', ad: 's3-yalnizcikis'}, {neden: 'başlık çıkmadı', yok: SORDU3 + '|' + GIRL, ad: 's3-yok'}, {neden: 'başlık çıkmadı', kod: '"giris":\\[\\]', ad: 's3-girissiz', iyi: true}, {neden: 'başlık çıkmadı', ad: 's3-baslik'},
        {neden: 'ilk kez giren', kod: YAZDI3 + '.*' + SORDU3, ad: 's3-sira'}, {neden: 'ilk kez giren', kod: `sendSubtitle\\(${Q}selam`, ad: 's3-tirnak'}, {neden: 'ilk kez giren', ad: 's3-ters'},
        {neden: 'alt başlık "yine', ad: 's3-adsiz'}, {neden: 'İkinci gelişte', yok: YAZDI3, kod: SORDU3, ad: 's3-yazma'}, {neden: 'İkinci gelişte', kod: SORDU3 + `.*sendSubtitle\\(${Q}`, ad: 's3-alt', iyi: true}, {neden: 'İkinci gelişte', kod: SORDU3, ad: 's3-harf'}, {neden: 'İkinci gelişte', ad: 's3-eski'}, {neden: 'satırı yok', ad: 's3-satir'},
        {neden: 'müzik sürüyor', kod: '"cikis":\\[\\]', ad: 's3-cikissiz', iyi: true}, {neden: 'müzik sürüyor|birden çalıyor', ad: 's3-cikis'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false,
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK, {kod: BAGM + '\\[2,[4-9]\\].*"nbt":"\\{State:\\{Id:.*' + BITL + '"ad":"koy_muhur"'}]}, {ad: 'k4-nbt', bitti: {kod: `"nbt":"\\{ *State *: *\\{ *Id *: *${Q}koy_haydut`}}, {ad: 'k4-bitti', bitti: [{panel: 'blok+'}, {kod: '"bitti":\\[\\{'}]}, {ad: 'k4-muhur', bitti: {kod: BITL + '"ad":"koy_muhur"'}},
        {ad: 'k4-gec', bitti: [{panel: 'dugum+'}, {kod: '"tur":"gorev"'}]}, {ad: 'k4-ekle', bitti: {kod: '"tur":"gorev"'}}, {ad: 'k4-sec', bitti: {kod: '"gorev":"koy_av"'}}, {ad: 'k4-bag', bitti: {kod: BAGM + '\\[2,[4-9]\\]'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k4-al', bitti: {yapti: '^gorev:alindi:koy_av$'}}, {ad: 'k4-teslim', bitti: SONRA},
      ],
      durum: [
        {kod: '"aninda":true', ad: 's4-aninda'}, {neden: 'konuşma açılmadı', ad: 's4-giris'}, {neden: 'görev gelmedi', kod: '"tur":"zincir"', ad: 's4-zincir'}, {neden: 'görev gelmedi(?:.|\\n)*Ayla ölünce', yok: '"tur":"gorev"', ad: 's4-yok'}, {neden: 'görev gelmedi', yok: '"tur":"gorev"', ad: 's4-yanit', iyi: true}, {neden: 'görev gelmedi', kod: '"gorev":""', ad: 's4-sec'},
        {neden: 'görev gelmedi', kod: BAGM + '\\[1,[4-9]\\]', ad: 's4-tepki'}, {neden: 'görev gelmedi', kod: BAGM + '\\[3,[4-9]\\]', ad: 's4-obur'}, {neden: 'görev gelmedi', ad: 's4-bag'},
        {neden: 'Ayla ölünce', kod: '"nbt":""', ad: 's4-nbt'}, {neden: 'Ayla ölünce', ad: 's4-bozuk'}, {neden: 'görev 3 saydı', ad: 's4-adet'}, {neden: 'Üç haydut öldü', ad: 's4-kimlik'},
        {neden: 'köy mührü gelmedi', kod: '"red":\\[\\{', ad: 's4-red'}, {neden: 'köy mührü gelmedi', kod: '"oduller":\\[[^\\]]*gold_nugget', ad: 's4-odul'}, {neden: 'köy mührü gelmedi', kod: BITL + '"ad":""', ad: 's4-secilmedi'}, {neden: 'köy mührü gelmedi', kod: BITL + '"fonksiyon":"[^"]', ad: 's4-fonk'}, {neden: 'köy mührü gelmedi', kod: '"bitti":\\[\\{', ad: 's4-yanlis'}, {neden: 'köy mührü gelmedi', ad: 's4-muhur'},
        {neden: 'zümrüt var', ad: 's4-zumrut'}, {neden: 'Muhtardan görevi al', ad: 's4-oyna', iyi: true}, {neden: 'Haydutları gönder, sonra', ad: 's4-teslim', iyi: true},
      ],
    },
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false,
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK, {kod: '"fraksiyon":"koy_haydut".*"oldu":\\[\\{.*"tur":"faction"'}]}, {ad: 'k5-taraf', bitti: {kod: '"fraksiyon":"koy_haydut"'}}, {ad: 'k5-oldu', bitti: {kod: '"oldu":\\[\\{'}}, {ad: 'k5-komut', bitti: {kod: '"komut":"/?mp faction add \\$\\{(?:object|player)_name\\} koy_halk 10"'}},
        {ad: 'k5-masa', bitti: [{panel: 'tarif/1'}, {panel: 'blok+'}, {kod: '"tur":"faction"'}]}, {ad: 'k5-kosul', bitti: {kod: '"tur":"faction"'}}, {ad: 'k5-kim', bitti: {kod: '"tur":"faction"[^}]*"id":"koy_halk"'}}, {ad: 'k5-seksen', bitti: [{kod: '"kiyas":">=","deger":80'}, {kod: '"kiyas":">","deger":79'}, {kod: '"durum":"friendly"'}]}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k5-koy', bitti: {yapti: '^cagir:koy_haydut$'}}, {ad: 'k5-dov', bitti: SONRA},
      ],
      durum: [
        {neden: 'fraksiyonu "koy_halk"', ad: 's5-halk'}, {neden: 'fraksiyonu "', ad: 's5-taraf'}, {neden: 'puanı gelmedi', kod: '"hasarAldi":\\[\\{', ad: 's5-liste'}, {neden: 'puanı gelmedi', yok: '"oldu":\\[\\{', ad: 's5-oldu'}, {neden: 'puanı gelmedi', kod: '"komut":""', ad: 's5-bos'}, {neden: 'puanı gelmedi', kod: '"komut":"[^"$]*\\{', ad: 's5-dolar'}, {neden: 'puanı gelmedi', kod: 'subject_name', ad: 's5-ozne'}, {neden: 'puanı gelmedi', ad: 's5-komut'},
        {neden: 'hayduttan sonra puan', kod: 'faction set', ad: 's5-set'}, {neden: 'hayduttan sonra puan', ad: 's5-miktar'}, {neden: 'bir NPC öldürdü', ad: 's5-ece'},
        {neden: 'Hiç puanı olmayan', kod: '"Demir Kılıç"(?:(?!"Köy Kılıcı").)*"tur":"faction"', ad: 's5-demir'}, {neden: 'Hiç puanı olmayan', yok: '"tur":"faction"', ad: 's5-kosul', iyi: true}, {neden: 'Hiç puanı olmayan', ad: 's5-tutum'}, {neden: '80 puanlı oyuncu', kod: '"id":"","durum"', ad: 's5-kimsiz'}, {neden: '80 puanlı oyuncu', kod: '"kiyas":">","deger":80', ad: 's5-buyuk'}, {neden: '80 puanlı oyuncu', kod: '"tur":"faction"[^}]*"hedef":"(?:object|global)"', ad: 's5-hedef'}, {neden: '80 puanlı oyuncu|79 puanla', ad: 's5-sinir'},
        {neden: 'Haydudu yeniden koy', ad: 's5-koy', iyi: true}, {neden: 'Üç haydut gönder', ad: 's5-dov', iyi: true},
      ],
    },
    6: {
      dogru: ['s6-dogru'], goster: 's6-goster', baska: false, kod: {koy_gunluk: METIN(GUN1)}, tani: {hata: 's6-hata', mainyok: 's6-fonk'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK, {kod: ISARET6 + '.*' + CHAT + '"fonksiyon":"sohbet".*' + OLUM + '"fonksiyon":"olum"'}]}, {ad: 'k6-isaret', bitti: {kod: ISARET6}}, {ad: 'k6-ver', bitti: {kod: 'gold_ingot'}}, {ad: 'k6-haber', bitti: {kod: 'gold_ingot.*\\.send\\w*\\(.*function olum'}},
        {ad: 'k6-ayar', bitti: [{panel: 'kayit/player_chat'}, {panel: 'blok+'}, {kod: CHAT}]}, {ad: 'k6-sohbet', bitti: {kod: CHAT + '"ad":"koy_gunluk".*?"fonksiyon":"sohbet"'}}, {ad: 'k6-olum', bitti: {kod: OLUM + '"ad":"koy_gunluk".*?"fonksiyon":"olum"'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k6-dene', bitti: SONRA},
      ],
      durum: [
        {neden: 'defter is not defined|p is not defined', ad: 's6-disarida'}, {neden: 'satırda hata', ad: 's6-hata'}, {kod: '"(?:player_chat|entity_death)":\\[\\{[^\\]]*"ad":"koy_(?:kapi|muhur)"', ad: 's6-yanlis'}, {kod: CHAT + '"fonksiyon":"olum"', ad: 's6-ters'}, {neden: 'main function', kod: '"fonksiyon":"[ÖOöo]l[ÜUüu]m"', yok: OLUM + '"fonksiyon":"olum"', ad: 's6-harf'}, {neden: 'main function', ad: 's6-fonk'},
        {neden: 'cevap:', kod: CHAT + '"ad":""', ad: 's6-secilmedi'}, {neden: 'cevap:', yok: ISARET6 + '|gold_ingot|' + CHAT, ad: 's6-yok'}, {neden: 'cevap:', ad: 's6-bagsiz', iyi: true}, {neden: 'koy_sayi 0', kod: '"player_death":\\[\\{', ad: 's6-oyuncu'}, {neden: 'koy_sayi 0', ad: 's6-olum', iyi: true},
        {neden: 'İş bitti, 0', yok: 'function sohbet.*giveItem.*function olum', ad: 's6-odemesiz'}, {neden: 'İş bitti, 0', ad: 's6-esya'}, {neden: 'İş bitti', ad: 's6-adet'}, {neden: 'Üç kez !gorev', ad: 's6-tekrar'}, {neden: 'önce eşya veriliyor', ad: 's6-sira'},
      ],
    },
    7: {
      dogru: ['s7-dogru'], goster: 's7-goster', baska: false,
      kilavuz: [
        {ad: 'k7-gir', bitti: {yapti: '^bolge:gir:0$'}}, {ad: 'k7-konus', bitti: {yapti: '^npc:konus:koy_muhtar$'}}, {ad: 'k7-ac', bitti: [ACIK, {kod: '"gorev":"koy_av"|"quests":\\{"koy_avi"'}]}, {ad: 'k7-kutu', bitti: [{panel: 'alan/gorev'}, {kod: '"gorev":"koy_av"|"quests":\\{"koy_avi"'}]}, {ad: 'k7-sec', bitti: {kod: '"gorev":"koy_av"|"quests":\\{"koy_avi"'}}, {ad: 'k-kapat', bitti: {acik: false}},
        {ad: 'k7-al', bitti: {yapti: '^gorev:alindi:'}}, {ad: 'k7-teslim', bitti: {yapti: '^gorev:bitti:'}}, {ad: 'k7-dov', bitti: {yapti: '^uretildi:koy_tezgah:Köy Kılıcı$'}}, {ad: 'k7-yaz', bitti: SONRA},
      ],
      durum: [
        {neden: 'görev gelmedi', kod: '"gorev":""', ad: 's7-bos'}, {neden: 'görev gelmedi', yok: '"tur":"gorev"', ad: 's7-silindi'}, {neden: 'günlükte yok', ad: 's7-ikinci'}, {neden: 'Köye gir düğmesiyle', ad: 's7-gir', iyi: true}, {neden: 'görev gelmedi', ad: 's7-girdi', iyi: true},
        {neden: 'Muhtardan görevi al', ad: 's7-al', iyi: true}, {neden: 'ödülü muhtardan al', ad: 's7-teslim', iyi: true}, {neden: 'durak: Ayla', ad: 's7-dov', iyi: true}, {neden: 'durak: Sohbete', ad: 's7-yaz', iyi: true},
      ],
    },
    8: {
      dogru: ['s8-dogru'], goster: 's8-goster', baska: false, kod: {koy_gece: METIN(GECE1)}, tani: {hata: 's8-hata', mainyok: 's8-yanlis'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK, {kod: BIR8 + '.*' + TIKL + '"ad":"koy_gece"'}]}, {ad: 'k8-gunduz', bitti: {kod: 'saat *[<>]|saat\\) *[<>]'}}, {ad: 'k8-sifir', bitti: {kod: SIFIR8}}, {ad: 'k8-oldu', bitti: {kod: SORDU8}}, {ad: 'k8-isaret', bitti: {kod: BIR8}}, {ad: 'k8-baslat', bitti: {kod: ' baskin\\(c\\);'}}, {ad: 'k8-bolge', bitti: [{panel: 'alan/tik'}, {panel: 'blok+'}, {kod: TIKL}]}, {ad: 'k8-tik', bitti: {kod: TIKL + '"ad":"koy_gece"'}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k8-dene', bitti: SONRA},
      ],
      durum: [
        {neden: 'main function', ad: 's8-yanlis'}, {neden: 'getWorld', ad: 's8-elibos'}, {neden: 'satırda hata|hata verdi', ad: 's8-hata'}, {kod: TIKL + '"fonksiyon":"[^"]', ad: 's8-fonk'}, {neden: 'Gündüz vakti(?:.|\\n)*Gece köyde 0', ad: 's8-ters'}, {neden: 'Gündüz vakti', yok: 'saat *[<>]', ad: 's8-gunduzsuz'}, {neden: 'Gündüz vakti', kod: 'saat *[<>][^)]*&&', ad: 's8-ve'}, {neden: 'Gündüz vakti', ad: 's8-dur'},
        {neden: 'Gece köyde 0', kod: TIKL + '"ad":""', ad: 's8-secilmedi'}, {neden: 'Gece köyde 0', yok: 'saat *[<>]|' + TIKL, ad: 's8-yok'}, {neden: 'Gece köyde 0', kod: '"tik":\\[\\]', yok: TIKL, ad: 's8-tiksiz', iyi: true}, {neden: 'Gece köyde 0', kod: BIR8 + '.*' + SORDU8, ad: 's8-sira'}, {neden: 'Gece köyde 0', ad: 's8-baslat'},
        {neden: 'Gece köyde', yok: SORDU8, ad: 's8-sormadi'}, {neden: 'Gece köyde', ad: 's8-isaretsiz'}, {neden: 'Üç haydut yenildi', ad: 's8-kalmadi'}, {neden: 'Sabah oldu', ad: 's8-dagit'}, {neden: 'İkinci gece', ad: 's8-sifir'},
      ],
    },
    9: {dogru: ['s9-dogru']},
  },
  tepki: {
    // ---- Ortak yönlendirmeler ----
    'k-panel': {c: ['Panel kapalı. Oyunun altındaki düğmeyle aç, kaldığın yerden sürdürelim.'], i: GO('@0:düğmeyle', 'panelAc')},
    'k-kapat': {c: ['Bağlar yerinde. Paneli kapat, kendisi kaydolur.'], i: GO('@0:kapat', 'kapat')},
    // ---- 1. Plan ----
    's1-dogru': {c: ['Sekizi de yerinde! Görünen iş panelde, hatırlayan ve karar veren iş kodda.']},
    's1-ipucu': {c: ['Şunu sor. Bu iş için panelde hazır bir bölüm var mı, yoksa bir şeyi hatırlayıp karar mı vermesi gerekiyor?']},
    's1-konusma': {c: ['Konuşmayı diyalog dersinde tek satır kod yazmadan kurmuştun. Öbür kutuya bak.']},
    's1-gorev': {c: ['Öldürme hedefi ve sayısı görev panelinde hazır duruyor. Kod yazman gerekmez.']},
    's1-itibar': {c: ['Bu iş ölüm listesinde tek bir komut. Komutun yeri de panel.']},
    's1-tezgah': {c: ['Tarifleri üretim masası dersinde kutu doldurarak yapmıştın. Bir daha düşün.']},
    's1-karsila': {c: ['Kimin ilk kez geldiğini hatırlamak gerekiyor. Panelin hazır başlığı bunu ayırt edemez.']},
    's1-komut': {c: ['Yazılanı okuyup sohbetten gizlemek gerekiyor. Bunun hazır kutusu yok.']},
    's1-muhur': {c: ['Adı ve açıklamayı panel yapar, ama gizli etiketi eşyaya ancak bir emir koyar.']},
    's1-gun': {c: ['Takvime bakmak ve bugün aldın mı diye sormak gerekiyor. Bu karar kimin işi?']},
    // ---- 2. Soru ----
    's2-dogru': {c: [N('Evet! Panelde koy_ yazınca bütün köy karşına gelir, başka bir görevle de karışmaz.')]},
    's2-bag': {c: ['Mappet için ad yalnızca addır, bağları tek tek sen kurarsın. Başka ne işe yarar?']},
    's2-harf': {c: ['Güzel alışkanlık ama baştaki eki açıklamaz. Dünyana bir gün zindan da eklersen ne olur?']},
    's2-ipucu': {c: ['Altı ay sonrasını düşün. Yüzlerce kayıt arasından yalnız köyünkileri nasıl bulursun?']},
    // ---- 3. Köyün kapısı ----
    's3-dogru': {c: ['Köyün kapısı seni tanıyor!', ['Gir, çık, bir daha gir. Alt başlığın değiştiğini göreceksin.', null, 4]], i: [KUT, ...GO('@1:gir', 'yer/0'), ['@1:çık', 'fare', 'panel:yer/1']]},
    'k3-sor': {c: [N('Yorum satırının yerine soruyu yaz. Defterde koy_tanidik satırı varsa yine hoş geldin ve adı, yoksa yabancı.')], i: [...ED('@0:yorum'), ['@0:yoksa', 'fare', 'metin']]},
    'k3-yaz': {c: [N('Soru hazır. Hemen altında deftere koy_tanidik satırını yaz ki yarın tanısın.')], i: ED('@0:altında')},
    'k3-alt': {c: ['Seçtiğin yazı kutuda bekliyor. Alt başlık satırındaki hazır yazının yerine o kutuyu koy.'], i: ED('@0:alt')},
    'k3-bolge': {c: ['Script tamam. Bölgeler bölümüne geç, giriş tetikleyicisini bul.'], i: GO('@0:bölgeler', 'bolum/regions')},
    'k3-giris': {c: [N('Girişe script ekle. Adı koy_kapi, fonksiyonu giris.')], i: [['@0:girişe', 'fare', 'panel:alan/giris'], ['@0:ekle', 'fare', 'panel:blok+'], ['@0:fonksiyonu', 'fare', 'panel:alan/fonksiyon']]},
    'k3-cikis': {c: [N('Çıkış tetikleyicisine de aynı scripti ekle, bu kez fonksiyonu cikis olsun.')], i: [['@0:çıkış', 'fare', 'panel:alan/cikis'], ['@0:çıkış', 'isaret', 'panel:alan/cikis'], ['@0:fonksiyonu', 'fare', 'panel:alan/fonksiyon']]},
    'k3-yuru': {c: ['Köye gir, köyden çık, sonra bir daha gir.'], i: GO('@0:gir', 'yer/0')},
    's3-hata': {c: ['Kapı scripti bu satırda takıldı. İşaretler ve harfler tamam mı, görevdeki adla karşılaştır.'], i: [['@0:satırda', 'fare', '$yer']]},
    's3-tik': {c: ['Karşılama tik listesinde kalmış, içeride durdukça yeniden çalışıyor. Oradan kaldır, giriş listesine ekle.'], i: PA('@0:kaldır')},
    's3-kisi': {c: ['Bu soruyu oyuncunun kendisine sormuşsun. Hatırlayan yer onun defteri, noktadan önce defter dursun.'], i: PA('@0:defteri')},
    's3-secilmedi': {c: [N('Girişe bir script eklenmiş ama hangisi olduğu boş. Listeden koy_kapi seç.')], i: PA('@0:listeden')},
    's3-fonk': {c: [N('Script bulundu, içindeki iş bulunamadı. Girişin fonksiyon kutusunda giris yazmalı, Türkçe harf olmadan.')], i: PA('@0:kutusunda')},
    's3-yalnizcikis': {c: ['Çıkış bağlı ama girişte çalışan bir şey yok. Aynı scripti giriş tetikleyicisine de ekle.'], i: PA('@0:giriş#2')},
    's3-yok': {c: ['Köye girdin, kimse karşılamadı. Scriptteki yorum satırıyla başla, ardından bölgeye bağla.'], i: PA('@0:scriptteki')},
    's3-girissiz': {c: ['Script hazır, güzel! Bölge onu henüz tanımıyor. Bölgeler bölümünde giriş tetikleyicisine ekle.'], i: PA('@0:bölgeler')},
    's3-baslik': {c: ['Giriş bağlı ama başlık çıkmıyor. Scriptte başlığı basan satır duruyor mu, bir bak.'], i: PA('@0:scriptte')},
    's3-sira': {c: ['İşte tuzak! Deftere yazıp sonra sormuşsun, ilk gelen bile tanıdık çıktı. Soruyu yazma satırının üstüne al.'], i: PA('@0:soruyu')},
    's3-tirnak': {c: ['Ekranda selam sözcüğünün kendisi çıktı. Bir kutunun içini göstermek için tırnakları kaldır.'], i: PA('@0:tırnakları')},
    's3-ters': {c: ['İlk gelen yabancı yazısını görmedi. Soru işaretinden sonra tanıdık, iki noktadan sonra yabancı yazısı dursun.'], i: PA('@0:soru')},
    's3-adsiz': {c: ['Tanıdık karşılandı ama kendi adını görmedi. Yazının sonuna adı isteyen emri ekle, parantezleriyle ve tırnakların dışında.'], i: PA('@0:adı#2')},
    's3-yazma': {c: [N('Defterde soruyorsun ama yazan yok, herkes hep yabancı. Sorunun altında koy_tanidik satırını yaz.')], i: PA('@0:altında')},
    's3-alt': {c: ['Doğru yazıyı seçtin, ekrana hâlâ eskisi basılıyor. Alt başlık satırında kutunun adını kullan.'], i: PA('@0:alt')},
    's3-harf': {c: [N('Yazdığın satırla sorduğun satır tutmuyor. İkisi de harfi harfine koy_tanidik olmalı.')], i: PA('@0:ikisi')},
    's3-eski': {c: ['Bölge bağlı, köy karşılıyor! Ama herkese yabancı diyor. Yorum satırının yerine deftere soran satırı yaz.'], i: PA('@0:yorum')},
    's3-satir': {c: [N('Karşılama doğru çalışıyor, satırın adı farklı. Oyuncunun defterindeki satır tam olarak koy_tanidik olsun.')], i: PA('@0:satır#2')},
    's3-cikissiz': {c: ['Karşılama tamam! Yalnız müzik köyden çıkınca da çalıyor. Çıkış tetikleyicisini de aynı scripte bağla.'], i: PA('@0:çıkış')},
    's3-cikis': {c: [N('Köyden çıkınca müzik susmuyor. Çıkış listesinde koy_kapi seçili, fonksiyonu da cikis olmalı.')], i: PA('@0:çıkış')},
    's3-goster': {gosteri: true, kurulum: K3, panel: 'scripts/koy_kapi', ortam: O3, c: [
      ['Deftere soruyorum, tanıdıksa adıyla, değilse yabancı.', null, 0.2], ['Altına satırı yazıyorum. Alt başlık artık seçtiğim yazıyı gösteriyor.', null, 0.2], ['Bölgede girişi ve çıkışı aynı scripte bağlıyorum.', null, 0.2], ['Kapatıp giriyorum. İlk geliş, yabancı!', null, 0.8],
    ], i: [
      ['@0:deftere', 'ekle', 14, '    ' + SELAM], ['@1:altına', 'degistir', 17, NOT3, TANI], ['@1:alt#2', 'degistir', 20, YABANCI, 'selam'], ['@2', 'panelbas', 'bolum/regions'], ['@2:girişi', 'panelbas', 'alan/giris'], ['@2:girişi', 'panelbas', 'blok+'], ['@2:girişi', 'panelbas', 'tur/script'], ['@2:girişi', 'panelsec', 'alan/ad', 'koy_kapi'], ['@2:girişi', 'panelyaz', 'alan/fonksiyon', 'giris'], ['@2:girişi', 'panelbas', 'bitti'],
      ['@2:çıkışı', 'panelbas', 'alan/cikis'], ['@2:çıkışı', 'panelbas', 'blok+'], ['@2:çıkışı', 'panelbas', 'tur/script'], ['@2:çıkışı', 'panelsec', 'alan/ad', 'koy_kapi'], ['@2:çıkışı', 'panelyaz', 'alan/fonksiyon', 'cikis'], ['@2:çıkışı', 'panelbas', 'bitti'], ['@3:kapatıp', 'panelkapat'], ['@3:giriyorum', 'panelbas', 'yer/0'], ['@3!', 'fare', 'oyun'],
    ]},
    // ---- 4. Muhtarın derdi ----
    's4-dogru': {c: ['Konuşma, görev, mühür. Üçü de birbirine bağlandı!'], i: [KUT, ['@0:mühür', 'fare', 'hotbar']]},
    'k4-nbt': {c: [N('Hedefteki Eşleşen NBT kutusuna haydudun kimliğini yaz. İç içe iki süslü, State ve Id büyük harfle başlar.')], i: GO('@0:kutusuna', HNBT)},
    'k4-bitti': {c: ['Hedef tamam. Aşağı in, Tamamlandığında satırını aç.'], i: GO('@0:satırını', 'alan/bitti')},
    'k4-muhur': {c: [N('Script ekle, listeden koy_muhur seç. Fonksiyon boş kalsın.')], i: [['@0:ekle', 'fare', 'panel:blok+'], ['@0:listeden', 'fare', 'panel:alan/ad']]},
    'k4-gec': {c: ['Görev tarafı bitti. Diyaloglar bölümüne geç, muhtarın konuşmasını aç.'], i: [['@0:bitti', 'fare', 'panel:bitti'], ...GO('@0:diyaloglar', 'bolum/dialogues'), ['@0:muhtarın', 'fare', 'panel:kayit/koy_muhtar']]},
    'k4-ekle': {c: ['İş var mı yanıtını seç, düğüm ekle de ve Görevi seç.'], i: [['@0:yanıtını', 'fare', 'panel:dugum/2'], ...GO('@0:düğüm', 'dugum+')]},
    'k4-sec': {c: [N('Görev kutusu boş geldi. Listeden koy_av seç.')], i: GO('@0:listeden', 'alan/gorev')},
    'k4-bag': {c: ['Yanıtın altındaki yuvarlağa, sonra yeni kutuya bas.'], i: [...GO('@0:yuvarlağa', 'cikis/2'), ['@0:yeni', 'fare', 'panel:dugum/4']]},
    'k4-al': {c: ['Şimdi oyna. Muhtarla konuş, işi sor ve görevi kabul et.'], i: GO('@0:muhtarla', 'npc/koy_muhtar')},
    'k4-teslim': {c: ['Görev sende. Üç haydudu gönder, muhtara dön, aynı yanıtla teslim et.'], i: [['@0:haydudu', 'fare', 'panel:vur/koy_haydut'], ['@0:muhtara', 'fare', 'panel:npc/koy_muhtar']]},
    's4-aninda': {c: ['Görevde anında tamamlama açık kalmış, muhtara dönmeden bitiyor. O işareti kaldır.'], i: PA('@0:işareti')},
    's4-giris': {c: ['Muhtar susuyor, konuşmanın girişi değişmiş. Hoş geldin kutusunu yeniden giriş düğümü yap.'], i: PA('@0:hoş')},
    's4-zincir': {c: ['Eklediğin kutu görev zinciri, burada tek görev var. Düz Görev kutusunu seç.'], i: PA('@0:düz')},
    's4-yok': {c: ['Üç bağ da bekliyor. Görev panelindeki hedefle başla, yalnız haydutları saysın.'], i: PA('@0:hedefle')},
    's4-yanit': {c: ['Görev kendi işini biliyor, güzel! Onu sunan yok. Muhtarın iş yanıtının altına Görev kutusu ekle.'], i: PA('@0:muhtarın')},
    's4-sec': {c: [N('Kutu eklenmiş ama hangi görev olduğu boş. Listeden koy_av seç.')], i: PA('@0:listeden')},
    's4-tepki': {c: ['Görev muhtarın ilk sözüne bağlanmış, yanıtlar kayboldu. Oku iş var mı yanıtından çek.'], i: PA('@0:oku')},
    's4-obur': {c: ['Görev, kolay gelsin yanıtının altında kalmış. Oku iş var mı yanıtından çek.'], i: PA('@0:oku')},
    's4-bag': {c: ['Görev kutusu boşta duruyor. İş var mı yanıtının yuvarlağından başlat, görev kutusunda bitir.'], i: PA('@0:yuvarlağından')},
    's4-nbt': {c: [N('Muhtar görevi veriyor! Ama görev Ayla’yı bile sayıyor. Hedefin Eşleşen NBT kutusunu doldur.')], i: PA('@0:hedefin')},
    's4-bozuk': {c: ['Süzgeç dolu ama okunamadı, görev yine herkesi sayıyor. İki süslü açılıp iki süslü kapanmalı, kimlik tırnak içinde.'], i: PA('@0:süslü')},
    's4-adet': {c: ['Sayım doğru, istenen sayı değişmiş. Hedefte üç haydut yazmalı.'], i: PA('@0:hedefte')},
    's4-kimlik': {c: [N('Haydutlar düştü ama sayılmadı. State ve Id büyük harfle başlar, kimlik tam olarak koy_haydut.')], i: PA('@0:kimlik')},
    's4-red': {c: ['Mühür scripti reddedince çalışan listede. Onu Tamamlandığında satırına taşı.'], i: PA('@0:tamamlandığında')},
    's4-odul': {c: ['Ödül listesindeki altın parçasının gizli etiketi yok, köy onu tanımaz. Mührü Tamamlandığında çalışan script versin.'], i: PA('@0:tamamlandığında')},
    's4-secilmedi': {c: [N('Tamamlandığında satırına script eklenmiş ama hangisi olduğu boş. Listeden koy_muhur seç.')], i: PA('@0:listeden')},
    's4-fonk': {c: ['Mühür scriptinde o adda bir iş yok. Fonksiyon kutusunu boş bırak, kendisi başlar.'], i: PA('@0:kutusunu')},
    's4-yanlis': {c: [N('Görev bitince başka bir script çalışıyor. Tamamlandığında satırında koy_muhur seçili olsun.')], i: PA('@0:seçili')},
    's4-muhur': {c: [N('Teslim tuttu, zümrütler geldi! Mühür gelmedi. Görevin Tamamlandığında satırına koy_muhur scriptini ekle.')], i: PA('@0:tamamlandığında')},
    's4-zumrut': {c: ['Mühür tamam, zümrütler değişmiş. Ödülde üç zümrüt dursun.'], i: PA('@0:ödülde')},
    's4-oyna': {c: ['Üç bağ da yerinde! Şimdi oyna. Muhtarla konuş, işi sor, kabul et.'], i: GO('@0:muhtarla', 'npc/koy_muhtar')},
    's4-teslim': {c: ['Görev sende. Her haydut iki vuruş ister. Üçünü gönder, muhtara dön ve teslim et.'], i: [['@0:vuruş', 'fare', 'panel:vur/koy_haydut'], ['@0:muhtara', 'fare', 'panel:npc/koy_muhtar']]},
    's4-goster': {gosteri: true, kurulum: K4, panel: 'quests/koy_av', ortam: O4, c: [
      ['Hedefe haydudun kimliğini yazıyorum.', null, 0.8], ['Tamamlandığında satırında mühür scripti çalışacak.', null, 0.2], ['Muhtarın iş yanıtının altına Görev kutusu ekliyor, yanıttan bağlıyorum.', null, 0.2], ['Kapatıp işi soruyorum. Görev geldi, kabul ettim!', null, 0.6],
    ], i: [
      ['@0:kimliğini', 'panelyaz', HNBT, NBT], ['@1', 'panelbas', 'alan/bitti'], ['@1:satırında', 'panelbas', 'blok+'], ['@1:mühür', 'panelbas', 'tur/script'], ['@1:scripti', 'panelsec', 'alan/ad', 'koy_muhur'], ['@1!', 'panelbas', 'bitti'],
      ['@2', 'panelbas', 'bolum/dialogues'], ['@2:muhtarın', 'panelbas', 'kayit/koy_muhtar'], ['@2:yanıtının', 'panelbas', 'dugum/2'], ['@2:altına', 'panelbas', 'dugum+'], ['@2:görev', 'panelbas', 'dugumtur/gorev'], ['@2:ekliyor', 'panelsec', 'alan/gorev', 'koy_av'], ['@2:yanıttan', 'panelbas', 'cikis/2'], ['@2:bağlıyorum', 'panelbas', 'dugum/4'],
      ['@3:kapatıp', 'panelkapat'], ['@3:kapatıp', 'kamera', ONDE, 1], ['@3:soruyorum', 'panelbas', 'npc/koy_muhtar'], ['@3:görev', 'panelbas', 'yanit/0'], ['@3:kabul', 'panelbas', 'gorev/koy_av'],
    ]},
    // ---- 5. İtibar ----
    's5-dogru': {c: ['Köy Kılıcı elinde! Haydut, puan ve tezgâh aynı deftere bakıyor.'], i: [KUT, ['@0:puan', 'fare', 'defter']]},
    'k5-taraf': {c: [N('Haydudun genel sekmesinde fraksiyon kutusu boş. Listeden koy_haydut seç.')], i: GO('@0:kutusu', 'alan/fraksiyon')},
    'k5-oldu': {c: [N('Davranış sekmesinde NPC ölüm tetikleyicisini aç, bir komut ekle.')], i: [...GO('@0:davranış', 'sekme/5'), ['@0:ölüm', 'fare', 'panel:alan/oldu'], ['@0:komut', 'fare', 'panel:blok+']]},
    'k5-komut': {c: [N('Komutta sıra şu. Kime, hangi taraf, kaç puan. Kime yerine öldürenin adı, taraf koy_halk, puan on.')], i: [...GO('@0:komutta', 'alan/komut'), ['@0:taraf', 'fare', 'metin']]},
    'k5-masa': {c: ['Haydut tamam. Üretim masaları bölümünde Ayla’nın tezgâhını, içinde Köy Kılıcı tarifini aç.'], i: [['@0:tamam', 'fare', 'panel:bitti'], ...GO('@0:üretim', 'bolum/crafting'), ['@0:tezgâhını', 'fare', 'panel:kayit/koy_tezgah'], ['@0:tarifini', 'fare', 'panel:tarif/1']]},
    'k5-kosul': {c: ['Köy Kılıcı tarifinin görünür koşulunu aç, bir fraksiyon bloğu ekle.'], i: [['@0:kılıcı', 'fare', 'panel:tarif/1'], ...GO('@0:görünür', 'alan/gorunur'), ['@0:bloğu', 'fare', 'panel:blok+']]},
    'k5-kim': {c: [N('Hangi tarafın puanı? Listeden koy_halk seç.')], i: GO('@0:listeden', 'alan/id')},
    'k5-seksen': {c: ['Karşılaştırma büyük ya da eşit, değer seksen olsun.'], i: [['@0:karşılaştırma', 'fare', 'panel:alan/kiyas'], ...GO('@0:değer', 'alan/deger')]},
    'k5-koy': {c: ['Dünyadaki haydutlar eski kaydın kopyası. Haydudu yeniden koy.'], i: GO('@0:yeniden', 'cagir/koy_haydut')},
    'k5-dov': {c: ['Haydudu gönder, yeniden koy, üç kez. Puan seksen olunca Ayla’ya tezgâhı sor ve kılıcı döv.'], i: [['@0:gönder', 'fare', 'panel:vur/koy_haydut'], ['@0:puan', 'fare', 'defter'], ['@0:ayla’ya', 'fare', 'panel:npc/koy_ayla']]},
    's5-taraf': {c: [N('Haydut henüz kimsenin tarafında değil. Kendi kaydında fraksiyonunu koy_haydut yap.')], i: PA('@0:kaydında')},
    's5-halk': {c: [N('Haydut köylülerin tarafına geçmiş! Fraksiyon kutusunda koy_haydut seçili olsun.')], i: PA('@0:kutusunda')},
    's5-liste': {c: ['Komut hasar listesinde duruyor, ölünce çalışmıyor. Onu ölüm tetikleyicisine taşı.'], i: PA('@0:ölüm')},
    's5-oldu': {c: ['Taraf tamam. Haydut ölünce puan veren yok. Ölüm tetikleyicisine bir komut ekle.'], i: PA('@0:ölüm')},
    's5-bos': {c: ['Komut bloğu eklenmiş, içi boş. Kime, hangi taraf, kaç puan, sırayla yaz.'], i: PA('@0:sırayla')},
    's5-dolar': {c: ['Süslü parantezin önündeki dolar işareti eksik. O olmadan ad yerine geçmiyor.'], i: PA('@0:dolar')},
    's5-ozne': {c: ['Burada özne ölen hayduttur, puan ona gitti. Öldüren kişi nesnedir, yani object.'], i: PA('@0:nesnedir')},
    's5-komut': {c: [N('Komut çalıştı ama puan köye yazılmadı. Sıra öldüren, koy_halk ve on olmalı.')], i: PA('@0:sıra')},
    's5-set': {c: ['Puan eklenmedi, on yapıldı. Komutta set yerine add kullan.'], i: PA('@0:add')},
    's5-miktar': {c: ['Puan geliyor, miktarı farklı. Her haydut tam on puan getirsin.'], i: PA('@0:on')},
    's5-ece': {c: ['Haydudu bir köylü yendi, puanı yakındaki oyuncu kaptı. En yakını değil, öldüreni yaz.'], i: PA('@0:öldüreni')},
    's5-demir': {c: ['Koşul Demir Kılıcın üstünde kalmış, özel kılıç herkese açık. Koşulu Köy Kılıcı tarifine koy.'], i: PA('@0:koşulu')},
    's5-kosul': {c: ['Puan artık geliyor! Köy Kılıcı ise herkese görünüyor. Tarifin görünür koşuluna bir fraksiyon bloğu ekle.'], i: PA('@0:tarifin')},
    's5-tutum': {c: ['Koşul var ama yabancı da kılıcı görüyor. Puanı seç, seksen ve üstü olsun, değil işareti kapalı kalsın.'], i: PA('@0:puanı')},
    's5-kimsiz': {c: [N('Koşulda hangi taraf olduğu boş. Listeden koy_halk seç.')], i: PA('@0:listeden')},
    's5-buyuk': {c: ['Üç haydut tam seksen eder, büyüktür ise seksen birden başlar. Büyük ya da eşiti seç.'], i: PA('@0:eşiti')},
    's5-hedef': {c: ['Koşul başka birine bakıyor. Tezgâhı açan oyuncuya baksın, hedefi özne yap.'], i: PA('@0:hedefi')},
    's5-sinir': {c: [N('Sınır tam seksende değil. Taraf koy_halk, karşılaştırma büyük ya da eşit, değer seksen.')], i: PA('@0:taraf')},
    's5-koy': {c: ['Kayıtlar kusursuz! Dünyadaki haydutlar ise eski kopya. Haydudu yeniden koy.'], i: GO('@0:yeniden', 'cagir/koy_haydut')},
    's5-dov': {c: ['Yeni haydut geldi. Üç kez gönder, puanı izle, seksen olunca Ayla’nın tezgâhında kılıcı döv.'], i: [['@0:gönder', 'fare', 'panel:vur/koy_haydut'], ['@0:puanı', 'fare', 'defter'], ['@0:ayla’nın', 'fare', 'panel:npc/koy_ayla']]},
    's5-goster': {gosteri: true, kurulum: K5, panel: 'npcs/koy_haydut', ortam: O5, c: [
      ['Haydudu kendi tarafına alıyorum.', null, 0.2], ['Ölünce öldürene on puan.', null, 0.2], ['Köy Kılıcının koşulu, köy puanı seksen ve üstü.', null, 0.2], ['Kapatıp yeniden koyuyorum. İki vuruş, altmış puan!', null, 0.6],
    ], i: [
      ['@0:tarafına', 'panelsec', 'alan/fraksiyon', 'koy_haydut'], ['@1', 'panelbas', 'sekme/5'], ['@1:ölünce', 'panelbas', 'alan/oldu'], ['@1:ölünce', 'panelbas', 'blok+'], ['@1:ölünce', 'panelbas', 'tur/command'], ['@1:öldürene', 'panelyaz', 'alan/komut', KOMUT], ['@1!', 'panelbas', 'bitti'],
      ['@2', 'panelbas', 'bolum/crafting'], ['@2', 'panelbas', 'kayit/koy_tezgah'], ['@2:kılıcının', 'panelbas', 'tarif/1'], ['@2:koşulu', 'panelbas', 'alan/gorunur'], ['@2:koşulu', 'panelbas', 'blok+'], ['@2:koşulu', 'panelbas', 'tur/faction'], ['@2:köy#2', 'panelsec', 'alan/id', 'koy_halk'], ['@2:seksen', 'panelyaz', 'alan/deger', '80', 1], ['@2!', 'panelbas', 'bitti'],
      ['@3:kapatıp', 'panelkapat'], ['@3:kapatıp', 'kamera', MEYDAN, 1], ['@3:koyuyorum', 'panelbas', 'cagir/koy_haydut'], ['@3:iki', 'panelbas', 'vur/koy_haydut'], ['@3:vuruş', 'panelbas', 'vur/koy_haydut'], ['@3:altmış', 'fare', 'defter'],
    ]},
    // ---- 6. Günlük iş ----
    's6-dogru': {c: ['Köyün günlük işi hazır, hem de günde yalnız bir kez öder!', [N('Şimdi oyna. !gorev yaz, iki haydut gönder, bir daha yaz.')[0], N('Şimdi oyna. !gorev yaz, iki haydut gönder, bir daha yaz.')[1], 5]], i: [KUT, ['@1:gorev', 'fare', 'sohbetKutusu'], ['@1:haydut', 'fare', 'panel:vur/koy_haydut'], ['@1:gorev', 'isaret', 'sohbetKutusu']]},
    'k6-isaret': {c: [N('Yorumun yerine ilk satır. Defterde koy_odul satırını bir yap, ödemeden önce işaretlensin.')], i: [...ED('@0:yorumun')]},
    'k6-ver': {c: ['İşaret kondu. Altına iki altın külçe veren satırı yaz.'], i: ED('@0:altına')},
    'k6-haber': {c: ['Altın veriliyor. Bir satır daha, oyuncuya işin bittiğini haber ver.'], i: ED('@0:satır')},
    'k6-ayar': {c: ['Script tamam. Şimdi sunucu ayarları bölümüne geç, sohbet mesajı olayını bul.'], i: GO('@0:sunucu', 'bolum/settings')},
    'k6-sohbet': {c: [N('Sohbet mesajına script ekle. Adı koy_gunluk, fonksiyonu sohbet.')], i: [['@0:mesajına', 'fare', 'panel:kayit/player_chat'], ['@0:ekle', 'fare', 'panel:tetik/player_chat'], ['@0:adı', 'fare', 'panel:alan/ad'], ['@0:fonksiyonu', 'fare', 'panel:alan/fonksiyon']]},
    'k6-olum': {c: [N('Sıra ölümde. Varlık öldü olayına aynı scripti ekle, fonksiyonu olum olsun, Türkçe harf olmadan.')], i: [['@0:varlık', 'fare', 'panel:kayit/entity_death'], ['@0:varlık', 'isaret', 'panel:kayit/entity_death'], ['@0:fonksiyonu', 'fare', 'panel:alan/fonksiyon']]},
    'k6-dene': {c: [N('Sohbete !gorev yaz, iki haydut gönder, bir daha yaz.')], i: GO('@0:sohbete', 'sohbetKutusu').map((x) => [x[0], x[1], 'sohbetKutusu'])},
    's6-disarida': {c: ['Bu satırlar bir işin dışında kalmış, defteri tanımıyor. Onları sohbet işinin içine, yorumun yerine al.'], i: [['@0:satırlar', 'fare', '$yer']]},
    's6-hata': {c: ['Script bu satırda takıldı. Satır defterin, eşyayı üreten mappet, veren ise oyuncu.'], i: [['@0:satırda', 'fare', '$yer']]},
    's6-yanlis': {c: [N('Olay başka bir scripte bağlı. İki olayda da koy_gunluk seçili olmalı.')], i: PA('@0:seçili')},
    's6-ters': {c: [N('İki iş yer değiştirmiş. Sohbet mesajı sohbet fonksiyonuna, varlık ölümü olum fonksiyonuna gider.')], i: PA('@0:sohbet')},
    's6-harf': {c: [N('Scriptte o adda bir iş yok. Fonksiyonun adı olum, Türkçe harf olmadan.')], i: PA('@0:fonksiyonun')},
    's6-fonk': {c: [N('Olay scripti çalıştırdı ama hangi iş olduğunu bulamadı. Fonksiyon kutularına sohbet ve olum yaz.')], i: PA('@0:kutularına')},
    's6-secilmedi': {c: [N('Sohbet olayına script eklenmiş ama hangisi olduğu boş. Listeden koy_gunluk seç.')], i: PA('@0:listeden')},
    's6-yok': {c: ['Günlük iş daha uyuyor. Scriptteki yorumun yerine ödeme satırlarını yazarak başla.'], i: PA('@0:yorumun')},
    's6-bagsiz': {c: ['Ödeme satırları güzel! Ama scripti uyandıran yok. Sunucu ayarlarında sohbet mesajına bağla.'], i: PA('@0:sunucu')},
    's6-oyuncu': {c: ['Bu olay oyuncu ölünce çalışır. Haydut bir varlık, scripti varlık öldü olayına bağla.'], i: PA('@0:varlık')},
    's6-olum': {c: [N('Sohbet cevap veriyor! Haydutlar ise sayılmıyor. Varlık öldü olayını olum fonksiyonuna bağla.')], i: PA('@0:varlık')},
    's6-odemesiz': {c: ['İş bitti, altın gelmedi. Yorumun yerinde iki altın külçe veren satır dursun.'], i: PA('@0:yorumun')},
    's6-esya': {c: ['Ödeme çalıştı ama gelen altın külçe değil. Eşyanın adında gold ve ingot olmalı.'], i: PA('@0:adında')},
    's6-adet': {c: ['Altın geldi, sayısı farklı. Eşyayı üretirken adet olarak iki yaz.'], i: PA('@0:adet')},
    's6-tekrar': {c: [N('Oyuncu üst üste yazdı, altınları topladı! Defterde koy_odul satırını sayı olarak bir yap.')], i: PA('@0:defterde')},
    's6-sira': {c: ['Altın işaretten önce veriliyor. Fırındaki gibi, işaret satırını ödülün üstüne taşı.'], i: PA('@0:üstüne')},
    's6-goster': {gosteri: true, kurulum: K6, panel: 'scripts/koy_gunluk', ortam: O6, c: [
      ['Yorumun yerine işaretliyorum, iki altını veriyorum, haber veriyorum.', null, 0.2], [N('Sohbet mesajını sohbet fonksiyonuna bağlıyorum.')[0], null, 0.2], ['Varlık ölümünü de öbür fonksiyona.', null, 0.2], ['Kapatıp yazıyorum. Bugünün işi, iki haydut!', null, 0.8],
    ], i: [
      ['@0:yorumun', 'degistir', S6, NOT6, ISARET], ['@0:altını', 'ekle', S6, '    ' + VER], ['@0:haber', 'ekle', S6 + 1, '    ' + HABER], ['@1', 'panelbas', 'bolum/settings'], ['@1', 'panelbas', 'kayit/player_chat'], ['@1:mesajını', 'panelbas', 'tetik/player_chat'], ['@1:mesajını', 'panelbas', 'blok+'], ['@1:mesajını', 'panelbas', 'tur/script'], ['@1:sohbet#2', 'panelsec', 'alan/ad', 'koy_gunluk'], ['@1:fonksiyonuna', 'panelyaz', 'alan/fonksiyon', 'sohbet'], ['@1!', 'panelbas', 'bitti'],
      ['@2', 'panelbas', 'kayit/entity_death'], ['@2:varlık', 'panelbas', 'tetik/entity_death'], ['@2:varlık', 'panelbas', 'blok+'], ['@2:varlık', 'panelbas', 'tur/script'], ['@2:öbür', 'panelsec', 'alan/ad', 'koy_gunluk'], ['@2:fonksiyona', 'panelyaz', 'alan/fonksiyon', 'olum'], ['@2!', 'panelbas', 'bitti'], ['@3:kapatıp', 'panelkapat'], ['@3:yazıyorum', 'sohbetyaz', '!gorev'], ['@3:bugünün', 'fare', 'sohbet'],
    ]},
    // ---- 7. Tur ----
    's7-dogru': {c: ['Kapıdan günlük işe kadar durmadan yürüdün. Yaşayan bir köyün var!'], i: [KUT]},
    'k7-gir': {c: ['Tura kapıdan başla. Köye gir düğmesine bas.'], i: GO('@0:köye', 'yer/0')},
    'k7-konus': {c: ['Kapı çalışıyor. Sırada muhtar var, konuş ve iş sor.'], i: GO('@0:muhtar', 'npc/koy_muhtar')},
    'k7-ac': {c: ['İş sordun, görev gelmedi. Kopan yer burası. Paneli aç, muhtarın konuşmasına bak.'], i: GO('@0:paneli', 'panelAc')},
    'k7-kutu': {c: ['Diyaloglar bölümünde muhtarın konuşmasını aç, yanıtın altındaki Görev kutusunu seç.'], i: [...GO('@0:diyaloglar', 'bolum/dialogues'), ['@0:konuşmasını', 'fare', 'panel:kayit/koy_muhtar'], ['@0:kutusunu', 'fare', 'panel:dugum/4']]},
    'k7-sec': {c: [N('Kutu hâlâ eski adı arıyor. Listeden bugünkü adı seç, koy_av.')], i: GO('@0:listeden', 'alan/gorev')},
    'k7-al': {c: ['Bağ kuruldu. Muhtarla yeniden konuş, görevi kabul et.'], i: GO('@0:muhtarla', 'npc/koy_muhtar')},
    'k7-teslim': {c: ['Üç haydudu gönder, her biri iki vuruş. Sonra muhtara dön ve teslim et.'], i: [['@0:gönder', 'fare', 'panel:vur/koy_haydut'], ['@0:muhtara', 'fare', 'panel:npc/koy_muhtar']]},
    'k7-dov': {c: ['Ayla’ya tezgâhı sor. İki kılıçtan Köy Kılıcını seç ve üret.'], i: GO('@0:ayla’ya', 'npc/koy_ayla')},
    'k7-yaz': {c: [N('Son durak sohbet. !gorev yaz ve gönder.')], i: [['@0:sohbet', 'fare', 'sohbetKutusu'], ['@0:sohbet', 'isaret', 'sohbetKutusu']]},
    's7-bos': {c: ['Görev kutusunda artık hiçbir ad yok. Listeden köyün görevini seç.'], i: PA('@0:listeden')},
    's7-silindi': {c: ['Görev kutusu silinmiş, muhtarın verecek işi kalmadı. Yanıtın altına yeniden ekle ve bağla.'], i: PA('@0:yanıtın')},
    's7-ikinci': {c: ['Köyde şimdi iki av görevi var, biri fazla. Eklediğini sil, muhtarın kutusunda duranı seç.'], i: PA('@0:sil')},
    's7-gir': {c: ['Tura kapıdan başla, köye gir. Bir arkadaş da öyle yapardı.'], i: GO('@0:köye', 'yer/0')},
    's7-girdi': {c: ['Kapı seni tanıdı, müzik de çalıyor. Şimdi muhtara iş sor. Cevap gelmezse kopan yeri buldun demektir.'], i: GO('@0:muhtara', 'npc/koy_muhtar')},
    's7-al': {c: ['Buldun! Kopan bağ yeniden kuruldu. Muhtara bir daha sor, bu kez görev gelecek.'], i: [['@0', 'kutla', 'oyun'], ...GO('@0:muhtara', 'npc/koy_muhtar')]},
    's7-teslim': {c: ['Görev sende. Üç haydudu gönder, muhtara dön ve ödülünü al.'], i: [['@0:gönder', 'fare', 'panel:vur/koy_haydut'], ['@0:muhtara', 'fare', 'panel:npc/koy_muhtar']]},
    's7-dov': {c: ['Mühür çantanda, köy sana güveniyor. Ayla’ya git, Köy Kılıcını döv.'], i: GO('@0:ayla’ya', 'npc/koy_ayla')},
    's7-yaz': {c: [N('Kılıç elinde! Son durak sohbet, !gorev yaz.')], i: [['@0:sohbet', 'fare', 'sohbetKutusu'], ['@0:sohbet', 'isaret', 'sohbetKutusu']]},
    's7-goster': {gosteri: true, kurulum: K7, ortam: O7, duzen: 'esit', c: [
      ['Köye giriyorum, kapı tamam. Muhtara iş soruyorum. Sunacak görev yok diyor, demek ki burada kopmuş.', null, 0.3], [N('Muhtarın Görev kutusu hâlâ eski adı arıyor. Listeden koy_av seçiyorum.')[0], N('Muhtarın Görev kutusu hâlâ eski adı arıyor. Listeden koy_av seçiyorum.')[1], 0.3], ['Kapatıp yeniden soruyorum. Görev geldi! Turun kalanı senin.', null, 0.6],
    ], i: [
      ['@0:giriyorum', 'panelbas', 'yer/0'], ['@0:muhtara', 'panelbas', 'npc/koy_muhtar'], ['@0:soruyorum', 'panelbas', 'yanit/0'], ['@1-6', 'panelac', 'dialogues/koy_muhtar'], ['@1:kutusu', 'panelbas', 'dugum/4'], ['@1:listeden', 'panelsec', 'alan/gorev', 'koy_av'],
      ['@2:kapatıp', 'panelkapat'], ['@2:soruyorum', 'panelbas', 'npc/koy_muhtar'], ['@2:görev', 'panelbas', 'yanit/0'], ['@2:geldi', 'panelbas', 'gorev/koy_av'],
    ]},
    // ---- 8. Gece ----
    's8-dogru': {c: ['Gecede tek baskın, sabah sakin bir köy!', ['Köye gir, geceyi aç ve haydutları gönder. Yenileri gelmeyecek.', null, 5]], i: [KUT, ...GO('@1:köye', 'yer/0'), ['@1:geceyi', 'fare', 'panel:ayar/gece']]},
    'k8-gunduz': {c: ['İlk karar gündüz. Saat gece aralığının dışındaysa haydutları dağıt ve dur.'], i: [...ED('@0:ilk'), ['@0:saat', 'fare', 'metin']]},
    'k8-sifir': {c: [N('Gündüzken bir iş daha var. Köyün defterinde koy_baskin satırını sıfır yap, yarın gece yine olsun.')], i: ED('@0:köyün')},
    'k8-oldu': {c: ['Gündüz tamam. İkinci karar, bu gece baskın olduysa dur. Köyün defterine sor.'], i: ED('@0:ikinci')},
    'k8-isaret': {c: [N('Son karar. Baskın olmadıysa koy_baskin satırını bir yap.')], i: ED('@0:baskın')},
    'k8-baslat': {c: ['Satır işaretlendi. Altında baskını yapan işi çağır.'], i: ED('@0:altında')},
    'k8-bolge': {c: ['Üç karar da yazıldı. Bölgeler bölümüne geç, tik tetikleyicisini bul.'], i: GO('@0:bölgeler', 'bolum/regions')},
    'k8-tik': {c: [N('Tik tetikleyicisine script ekle, koy_gece seç. Fonksiyon boş kalsın.')], i: [...GO('@0:tik', 'alan/tik'), ['@0:ekle', 'fare', 'panel:blok+'], ['@0:seç', 'fare', 'panel:alan/ad']]},
    'k8-dene': {c: ['Köye gir, geceyi aç ve bekle.'], i: [...GO('@0:köye', 'yer/0'), ['@0:geceyi', 'fare', 'panel:ayar/gece']]},
    's8-yanlis': {c: [N('Tik listesinde aranan iş bulunamadı. Script koy_gece olsun, fonksiyon kutusu boş kalsın.')], i: PA('@0:tik')},
    's8-elibos': {c: ['Hazır işler elleri boş çağrılmış. Dağıtan da baskın yapan da parantezin içinde olayın kutusunu bekliyor.'], i: PA('@0:parantezin')},
    's8-hata': {c: ['Gece scripti bu satırda takıldı. Parantezlere bak, bir de soru sorarken üç eşittir koyduğuna.'], i: [['@0:satırda', 'fare', '$yer']]},
    's8-fonk': {c: ['Tik listesinde fonksiyon yazılı, kararlar atlanıyor. O kutuyu boş bırak, script kararlarla başlasın.'], i: PA('@0:kutuyu')},
    's8-ters': {c: ['Gece ile gündüz yer değiştirmiş, baskın güneş altında geliyor. On üç binden küçük ya da yirmi üç binden büyükse gündüzdür.'], i: PA('@0:küçük')},
    's8-gunduzsuz': {c: ['Güneş tepede ama haydutlar geliyor. İlk karar olarak saate bak, gündüzse dağıt ve dur.'], i: PA('@0:ilk')},
    's8-ve': {c: ['Saat aynı anda hem küçük hem büyük olamaz, o yüzden gündüz hiç tutmuyor. Araya ve yerine ya da koy.'], i: PA('@0:araya')},
    's8-dur': {c: ['Gündüz kararı çalışıyor ama durmuyor, alttaki baskına kadar iniyor. Süslünün sonunda işi bitir.'], i: PA('@0:süslünün')},
    's8-secilmedi': {c: [N('Tik listesine script eklenmiş, hangisi olduğu boş. Listeden koy_gece seç.')], i: PA('@0:listeden')},
    's8-yok': {c: ['Gece oldu, kimse gelmedi. Yorumların yerine üç kararı yaz, gündüzden başla.'], i: PA('@0:yorumların')},
    's8-tiksiz': {c: ['Kararlar hazır, güzel! Ama onları soran yok. Scripti bölgenin tik tetikleyicisine bağla.'], i: PA('@0:bölgenin')},
    's8-sira': {c: ['Satırı işaretleyip sonra sormuşsun, baskın hep olmuş görünüyor. Soruyu işaretin üstüne al.'], i: PA('@0:soruyu')},
    's8-baslat': {c: ['Gece kararına ulaşıyor ama haydut inmiyor. En sonda baskını yapan işi çağır.'], i: PA('@0:sonda')},
    's8-sormadi': {c: ['Her saniye üç haydut daha iniyor! Baskından önce köyün defterine sor, bu gece olduysa dur.'], i: PA('@0:köyün')},
    's8-isaretsiz': {c: [N('Soru var ama cevabını yazan yok, baskın durmadan sürüyor. Başlatmadan hemen önce koy_baskin satırını bir yap.')], i: PA('@0:satırını')},
    's8-kalmadi': {c: ['İşte tuzak! Üçü yenilince yenileri geldi. Haydut kaldı mı diye değil, bu gece baskın oldu mu diye sor.'], i: PA('@0:oldu')},
    's8-dagit': {c: ['Sabah oldu, haydutlar gitmedi. Gündüz kararında dağıtan işi çağır.'], i: PA('@0:gündüz')},
    's8-sifir': {c: [N('İlk gece tamam, ikinci gece kimse gelmedi. Gündüz kararında koy_baskin satırını sıfırla.')], i: PA('@0:gündüz')},
    's8-goster': {gosteri: true, kurulum: K8, panel: 'scripts/koy_gece', ortam: O8, c: [
      ['Gündüzse dağıt, sıfırla, dur.', null, 0.2], ['Bu gece olduysa dur.', null, 0.2], ['Olmadıysa satırı bir yapıyorum, baskını başlatıyorum.', null, 0.2], ['Scripti bölgenin tik listesine bağlıyorum.', null, 0.2], ['Kapatıp giriyorum, geceyi açıyorum. İşte geldiler!', null, 1],
    ], i: [
      ['@0:gündüzse', 'degistir', S8, NOT8[0], SABAH.map((x, i) => (i ? '    ' + x : x)).join('\n')], ['@1:olduysa', 'degistir', S8 + 6, '    ' + NOT8[1], '\n    ' + OLDU], ['@2:satırı', 'degistir', S8 + 8, '    ' + NOT8[2], '\n    ' + BIR], ['@2:baskını', 'ekle', S8 + 9, '    baskin(c);'],
      ['@3', 'panelbas', 'bolum/regions'], ['@3:bölgenin', 'panelbas', 'alan/tik'], ['@3:tik', 'panelbas', 'blok+'], ['@3:listesine', 'panelbas', 'tur/script'], ['@3:bağlıyorum', 'panelsec', 'alan/ad', 'koy_gece'], ['@3!', 'panelbas', 'bitti'], ['@4:kapatıp', 'panelkapat'], ['@4:giriyorum', 'panelbas', 'yer/0'], ['@4:geceyi', 'panelbas', 'ayar/gece'], ['@4:geldiler', 'fare', 'oyun'],
    ]},
    // ---- 9. Kendi oyununda ----
    's9-dogru': {c: ['On ikisi de tamam! Artık köyüne arkadaşını çağırabilirsin.'], i: [KUT]},
  },
  dene: {
    1: [['s1-ipucu', [IPU]], ['s1-konusma', [['tasi', 1, 2]]], ['s1-gorev', [['tasi', 2, 2]]], ['s1-itibar', [['tasi', 3, 2]]], ['s1-tezgah', [['tasi', 4, 2]]], ['s1-karsila', [['tasi', 5, 1]]], ['s1-komut', [['tasi', 6, 1]]], ['s1-muhur', [['tasi', 7, 1]]], ['s1-gun', [['tasi', 8, 1]]], ['s1-dogru', [1, 2, 3, 4, 5, 6, 7, 8].map((n) => ['tasi', n, n < 5 ? 1 : 2])]],
    2: [['s2-ipucu', [IPU]], ['s2-bag', 1], ['s2-harf', 2], ['s2-dogru', 0]],
    3: [
      ['k3-sor', [IPU]], ['s3-yok', [KAPAT, ...B('yer/0')]], ['k-panel', [IPU]], ['k3-yaz', [AC, kod(KAPI([SELAM, ''], YABANCI)), IPU]], ['k3-alt', [kod(KAPI([SELAM, '', TANI], YABANCI)), IPU]], ['s3-girissiz', [KAPAT]], ['k3-bolge', [AC, kod(KAPI1), IPU]], ['k3-giris', [...BOL, ...B('alan/giris'), IPU]],
      ['s3-secilmedi', [...B('blok+', 'tur/script'), BIT, KAPAT]], ['s3-fonk', [AC, ...B('alan/giris'), sec('alan/ad', 'koy_kapi'), yaz('alan/fonksiyon', 'giriş'), BIT, KAPAT]], ['k3-cikis', [AC, ...B('alan/giris'), yaz('alan/fonksiyon', 'giris'), BIT, IPU]], ['s3-cikissiz', [KAPAT]], ['s3-cikis', [AC, ...T('cikis', 'koy_kapi', 'giris'), KAPAT]],
      ['s3-yalnizcikis', [BAS, ...BOL, ...T('cikis', 'koy_kapi', 'cikis'), KAPAT]], ['s3-tik', [BAS, kod(KAPI1), ...BOL, ...T('tik', 'koy_kapi', 'giris'), KAPAT]],
      ['s3-eski', [BAS, ...GC, KAPAT]], ['s3-alt', [AC, ...SKR('koy_kapi'), kod(KAPI([SELAM, '', TANI], YABANCI)), KAPAT]], ['s3-sira', [AC, kod(KAPI([TANI, '', SELAM])), KAPAT]], ['s3-tirnak', [AC, kod(KAPI([SELAM, '', TANI], '"selam"')), KAPAT]], ['s3-ters', [AC, kod(KAPI([SELAM.replace('defter.has', '!defter.has'), '', TANI])), KAPAT]],
      ['s3-yazma', [AC, kod(KAPI([SELAM])), KAPAT]], ['s3-adsiz', [AC, kod(KAPI([SELAM.replace(' + p.getName()', ''), '', TANI])), KAPAT]], ['s3-harf', [AC, kod(KAPI([SELAM, '', TANI.replace('koy_tanidik', 'koy_tanıdık'), 'defter.setNumber("koy_tanidik2", 1);'])), KAPAT]], ['s3-satir', [AC, kod(KAPI([SELAM, '', TANI].map((x) => x.replace('koy_tanidik', 'tanidik')))), KAPAT]],
      ['s3-kisi', [AC, kod(KAPI([SELAM.replace('defter.has', 'p.has'), '', TANI])), KAPAT]], ['s3-baslik', [AC, kod(KAPI1.filter((x) => !/sendTitle/.test(x))), KAPAT]], ['k-kapat', [AC, kod(KAPI1), IPU]], ['s3-dogru', [KAPAT]],
    ],
    4: [
      ['k4-nbt', [IPU]], ['s4-yok', [KAPAT, ...B('npc/koy_muhtar')]], ['k-panel', [IPU]], ['k4-bitti', [AC, yaz(HNBT, NBT), IPU]], ['k4-muhur', [...B('alan/bitti'), IPU]], ['k4-gec', [...B('blok+', 'tur/script'), sec('alan/ad', 'koy_muhur'), BIT, IPU]], ['s4-yanit', [KAPAT]], ['k4-ekle', [AC, ...DIY, IPU]], ['k4-sec', [...E(2, 'gorev'), IPU]], ['s4-sec', [KAPAT]],
      ['k4-bag', [AC, ...B('dugum/4'), sec('alan/gorev', 'koy_av'), IPU]], ['s4-bag', [KAPAT]], ['s4-tepki', [AC, ...O(1, 4), KAPAT]], ['s4-obur', [BAS, ...GKUT, ...O(3, 4), KAPAT]], ['s4-zincir', [BAS, ...DIY, ...E(2, 'zincir'), ...O(2, 4), KAPAT]], ['s4-giris', [BAS, ...DIY, ...B('dugum/2', 'giris-yap'), KAPAT]],
      ['s4-nbt', [BAS, ...GBAG, KAPAT]], ['s4-bozuk', [AC, ...GOR, yaz(HNBT, '{State:{Id:"koy_haydut"}'), KAPAT]], ['s4-kimlik', [AC, yaz(HNBT, '{state:{id:"koy_haydut"}}'), KAPAT]], ['s4-adet', [AC, yaz(HNBT, NBT), yaz('hedef/0/alan/n', '5'), KAPAT]], ['s4-muhur', [AC, yaz('hedef/0/alan/n', '3'), KAPAT]], ['s4-red', [AC, ...T('red', 'koy_muhur'), KAPAT]],
      ['s4-odul', [AC, ...B('alan/red', 'kaldir'), BIT, ...B('oduller+'), sec('oduller/1/id', 'gold_nugget'), KAPAT]], ['s4-secilmedi', [AC, ...B('oduller/1/sil'), ...T('bitti'), KAPAT]], ['s4-yanlis', [AC, ...B('alan/bitti'), sec('alan/ad', 'koy_kapi'), BIT, KAPAT]], ['s4-fonk', [AC, ...B('alan/bitti'), sec('alan/ad', 'koy_muhur'), yaz('alan/fonksiyon', 'ver'), BIT, KAPAT]],
      ['s4-zumrut', [AC, ...B('alan/bitti'), yaz('alan/fonksiyon', ''), BIT, yaz('oduller/0/n', '1'), KAPAT]], ['s4-aninda', [AC, yaz('oduller/0/n', '3'), ...B('alan/aninda'), KAPAT]], ['k-kapat', [AC, ...B('alan/aninda'), IPU]], ['s4-oyna', [KAPAT]], ['k4-al', [IPU]], ['s4-teslim', B('npc/koy_muhtar', 'yanit/0', 'gorev/koy_av')], ['k4-teslim', [IPU]], ['s4-dogru', [['cozum']]],
    ],
    5: [
      ['k5-taraf', [IPU]], ['s5-taraf', [KAPAT, ...B('npc/koy_ayla')]], ['k-panel', [IPU]], ['s5-halk', [AC, sec('alan/fraksiyon', 'koy_halk'), KAPAT]], ['k5-oldu', [AC, TARAF, IPU]], ['s5-oldu', [KAPAT]], ['s5-liste', [AC, ...B('sekme/5', 'alan/hasarAldi', 'blok+', 'tur/command'), yaz('alan/komut', KOMUT), BIT, KAPAT]],
      ['s5-bos', [AC, ...B('alan/hasarAldi', 'kaldir'), BIT, ...HAY(), KAPAT]], ['k5-komut', [AC, ...B('alan/oldu'), IPU]], ['s5-dolar', [yaz('alan/komut', KOMUT.replace('$', '')), BIT, KAPAT]], ['s5-ozne', [AC, ...HAYD(KOMUT.replace('object', 'subject')), KAPAT]], ['s5-komut', [AC, ...HAYD('/mp faction add ${object_name} 10 koy_halk'), KAPAT]], ['s5-set', [AC, ...HAYD(KOMUT.replace('add', 'set')), KAPAT]], ['s5-miktar', [AC, ...HAYD(KOMUT.replace('10', '30')), KAPAT]], ['s5-ece', [AC, ...HAYD(KOMUT.replace('${object_name}', '@p')), KAPAT]],
      ['k5-masa', [AC, ...HAYD(KOMUT), IPU]], ['s5-kosul', [KAPAT]], ['s5-demir', [AC, ...B('bolum/crafting', 'kayit/koy_tezgah', 'tarif/0', 'alan/gorunur'), ...KFR(), BIT, KAPAT]], ['k5-kosul', [AC, ...B('tarif/0', 'alan/gorunur', 'kaldir'), BIT, ...B('tarif/1'), IPU]], ['k5-kim', [...B('alan/gorunur', 'blok+', 'tur/faction'), IPU]], ['s5-kimsiz', [yaz('alan/deger', '80'), BIT, KAPAT]],
      ['k5-seksen', [AC, ...KIL(sec('alan/id', 'koy_halk'), yaz('alan/deger', '0')), IPU]], ['s5-buyuk', [yaz('alan/deger', '80'), sec('alan/kiyas', '>'), BIT, KAPAT]], ['s5-sinir', [AC, ...KIL(sec('alan/kiyas', '>='), yaz('alan/deger', '100'), BIT), KAPAT]], ['s5-hedef', [AC, ...KIL(yaz('alan/deger', '80'), sec('alan/hedef', 'object'), BIT), KAPAT]], ['s5-tutum', [AC, ...KIL(sec('alan/hedef', 'subject'), sec('alan/durum', 'passive'), BIT), KAPAT]],
      ['k-kapat', [AC, ...KIL(sec('alan/durum', 'score'), BIT), IPU]], ['s5-koy', [KAPAT]], ['k5-koy', [IPU]], ['s5-dov', B('cagir/koy_haydut')], ['k5-dov', [IPU]], ['s5-dogru', [['cozum']]],
    ],
    6: [
      ['k6-isaret', [IPU]], ['s6-yok', [KAPAT, SOR]], ['k-panel', [IPU]], ['k6-ver', [AC, kod(GUNLUK(ISARET)), IPU]], ['k6-haber', [kod(GUNLUK(ISARET, VER)), IPU]], ['k6-ayar', [kod(GUN1), IPU]], ['s6-bagsiz', [KAPAT]], ['k6-sohbet', [AC, ...B('bolum/settings'), IPU]], ['s6-secilmedi', [...OL('player_chat'), KAPAT]], ['s6-yanlis', [AC, ...OLD('player_chat', sec('alan/ad', 'koy_kapi')), KAPAT]],
      ['s6-fonk', [AC, ...OLD('player_chat', sec('alan/ad', 'koy_gunluk')), KAPAT]], ['s6-ters', [AC, ...OLD('player_chat', yaz('alan/fonksiyon', 'olum')), KAPAT]], ['s6-olum', [AC, ...OLD('player_chat', yaz('alan/fonksiyon', 'sohbet')), KAPAT]], ['k6-olum', [AC, IPU]], ['s6-oyuncu', [...OL('player_death', 'koy_gunluk', 'olum'), KAPAT]], ['s6-harf', [AC, ...OLD('player_death', ['bas', 'kaldir']), ...OL('entity_death', 'koy_gunluk', 'ölüm'), KAPAT]],
      ['s6-odemesiz', [BAS, ...IKISI, KAPAT]], ['s6-esya', [AC, ...SKR('koy_gunluk'), kod(GUNLUK(ISARET, VER.replace('gold_ingot', 'gold_nugget'), HABER)), KAPAT]], ['s6-adet', [AC, kod(GUNLUK(ISARET, VER.replace('2)', '1)'), HABER)), KAPAT]], ['s6-tekrar', [AC, kod(GUNLUK(VER, HABER)), KAPAT]], ['s6-sira', [AC, kod(GUNLUK(VER, ISARET, HABER)), KAPAT]],
      ['s6-hata', [AC, kod(GUNLUK(ISARET, VER.replace('p.giveItem', 'p.giveItems'), HABER)), KAPAT]], ['s6-disarida', [AC, kod([...GUN0, '', ISARET]), KAPAT]], ['k-kapat', [AC, kod(GUN1), IPU]], ['s6-dogru', [KAPAT]],
    ],
    7: [
      ['k7-gir', [IPU]], ['s7-girdi', B('yer/0')], ['k7-konus', [IPU]], ['k7-ac', [...B('npc/koy_muhtar', 'yanit/0'), IPU]], ['k7-kutu', [AC, IPU]], ['k7-sec', [...DIY, ...B('dugum/4'), IPU]], ['s7-bos', [sec('alan/gorev', ''), KAPAT]], ['s7-silindi', [AC, ...DIY, ...B('dugum/4', 'sil'), KAPAT]], ['s7-ikinci', [BAS, AC, ...B('bolum/quests', '+'), yaz('ad', 'koy_avi'), ...B('tamam'), KAPAT]],
      ['s7-gir', [BAS, AC, ...B('bolum/npcs'), KAPAT, ...B('npc/koy_ayla')]], ['k-kapat', [...B('konusma/kapat', 'yer/0', 'npc/koy_muhtar', 'konusma/kapat'), AC, ...DIY, ...B('dugum/4'), sec('alan/gorev', 'koy_av'), IPU]], ['s7-al', [KAPAT]], ['k7-al', [IPU]], ['s7-teslim', B('npc/koy_muhtar', 'yanit/0', 'gorev/koy_av')], ['k7-teslim', [IPU]],
      ['s7-dov', [...B('konusma/kapat', 'vur/koy_haydut', 'vur/koy_haydut', 'vur/koy_haydut', 'vur/koy_haydut', 'vur/koy_haydut', 'vur/koy_haydut', 'npc/koy_muhtar', 'yanit/0', 'gorev/koy_av')]], ['k7-dov', [IPU]], ['s7-yaz', B('npc/koy_ayla', 'yanit/0', 'uretsec/1', 'uret')], ['k7-yaz', [IPU]], ['s7-dogru', [['cozum']]],
    ],
    8: [
      ['k8-gunduz', [IPU]], ['s8-yok', [KAPAT, ...B('yer/0')]], ['k-panel', [IPU]], ['k8-sifir', [AC, kod(GECE(...DAL(GUNDUZ, 'dagit(c);', 'return;'))), IPU]], ['k8-oldu', [kod(GECE(...SABAH)), IPU]], ['k8-isaret', [kod(GECE(...SABAH, '', OLDU)), IPU]], ['k8-baslat', [kod(GECE(...SABAH, '', OLDU, '', BIR)), IPU]], ['k8-bolge', [kod(GECE1), IPU]], ['s8-tiksiz', [KAPAT]], ['k8-tik', [AC, ...BOL, IPU]],
      ['s8-secilmedi', [...T('tik'), KAPAT]], ['s8-yanlis', [AC, ...B('alan/tik'), sec('alan/ad', 'koy_kapi'), BIT, KAPAT]], ['s8-fonk', [AC, ...B('alan/tik'), sec('alan/ad', 'koy_gece'), yaz('alan/fonksiyon', 'baskin'), BIT, KAPAT]], ['s8-baslat', [AC, ...SKR('koy_gece'), kod(GECE(...SABAH, '', OLDU, '', BIR)), ...BOL, ...B('alan/tik'), yaz('alan/fonksiyon', ''), BIT, KAPAT]], ['s8-sira', [AC, ...SKR('koy_gece'), kod(GECE(...SABAH, '', BIR, OLDU, 'baskin(c);')), KAPAT]],
      ['s8-sormadi', [AC, kod(GECE(...SABAH, '', BIR, 'baskin(c);')), KAPAT]], ['s8-isaretsiz', [AC, kod(GECE(...SABAH, '', OLDU, '', 'baskin(c);')), KAPAT]], ['s8-kalmadi', [AC, kod(GECE(...SABAH, '', 'if (haydutlar(c).length) return;', '', BIR, 'baskin(c);')), KAPAT]], ['s8-dagit', [AC, kod(GECE1.filter((x) => x !== '        dagit(c);')), KAPAT]], ['s8-sifir', [AC, kod(GECE1.filter((x) => x !== '        ' + SIFIR)), KAPAT]],
      ['s8-dur', [AC, kod(GECE1.filter((x) => x !== '        return;' || 0)), KAPAT]], ['s8-ve', [AC, kod(GECE1.map((x) => x.replace('||', '&&'))), KAPAT]], ['s8-ters', [AC, kod(GECE1.map((x) => x.replace('saat < 13000 || saat > 23000', 'saat > 13000 && saat < 23000').replace('dagit(c);', 'dagit(c); '))), KAPAT]], ['s8-gunduzsuz', [AC, kod(GECE(OLDU, '', BIR, 'baskin(c);')), KAPAT]], ['s8-hata', [AC, kod(GECE1.map((x) => x.replace('=== 1) return', '= 1) return'))), KAPAT]], ['s8-elibos', [AC, kod(GECE1.map((x) => x.replace('    baskin(c);', '    baskin();'))), KAPAT]],
      ['k-kapat', [AC, kod(GECE1), IPU]], ['s8-dogru', [KAPAT]],
    ],
  },
});
