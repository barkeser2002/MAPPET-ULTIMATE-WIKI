// 126. ders: mezuniyet projesi, kursun son dersi. Konu seçmek, planı puanlamak, iz sürmek, perde ve kilit, kendi projen, bozma denemesi, paket, mezuniyet. Biçim: ../OKU.md (panel adımları)
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const TEK = (h) => new RegExp(`(?<![\\p{L}\\p{N}_])${h}(?![\\p{L}\\p{N}_])`, 'gu');
const SOZ = [['states\\.json', 'steyts ceyson'], ['NPC', 'en pi si'], ['npcs', 'en pi siz'], ['npc', 'en pi si'], ['mp', 'em pi'], ['summon', 'samın'], ['security', 'sekyuriti'], ['approve', 'ıpruv'], ['export', 'eksport'], ['dialogues', 'dayılogs'], ['quests', 'kuests'], ['scripts', 'skripts'], ['ogg', 'o ge ge'], ['world', 'vörld'], ['audio', 'odiyo'],
  ['degirmen_plan', 'değirmen plan'], ['degirmen', 'değirmen'], ['yetkiliMi', 'yetkili mi'], ['kedi_dert', 'kedi dert'], ['kedi_bul', 'kedi bul'], ['kedi_bulundu', 'kedi bulundu'], ['cali', 'çalı'], ['album', 'albüm'], ['getStates', 'get steyts'], ['createUI', 'kriyeyt yu ay'], ['openUI', 'opın yu ay'], ['giveItem', 'giv aytım'], ['return', 'ritörn'], ['id', 'ay di'], ['giris', 'giriş'], ['arkadas', 'arkadaş'], ['seninki', 'seninki'], ['NaN', 'nan'], ['PNG', 'pe ne ge']].map(([a, b]) => [TEK(a), b]);
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları ----
const IC = (...l) => l.map((x) => (x ? '    ' + x : x)), F = (ad, ...l) => [`function ${ad}`, '{', ...IC(...l), '}'], M = (l) => l.join('\n') + '\n', OZNE = 'var p = c.getSubject();', EKRAN = 'var ekran = p.getUIContext();', KAPALI = 'if (ekran.isClosed()) return;';
const YETKI = ['var YETKILILER = ["oyuncu"];', '', ...F('yetkiliMi(p)', 'return !!p && p.isPlayer() && YETKILILER.indexOf(String(p.getName()).toLowerCase()) >= 0;')], KOMUTLU = (komut) => `if (String(c.getValue("message") || "").trim().toLowerCase() !== "${komut}") return;`, KUTUB = 'kutu.getCurrent().rxy(0.5, 0.25).w(150).anchor(0.5, 0);';
// ---- Rüzgârlı Değirmen (3, 4 ve 8. adımlar) ----
const SIFIR = 'kutu.button("§cUnu sıfırla").id("sifirla").h(18);', KOSULLU = 'if (yetkiliMi(p)) ' + SIFIR, KILIT0 = 'if (ekran.getLast() === "sifirla")', KILIT1 = 'if (ekran.getLast() === "sifirla" && yetkiliMi(p))';
const DEG = (ust, pencere, kilit) => [...ust, ...F('karsila(c)', OZNE, '', 'p.sendTitle("§6Rüzgârlı Değirmen");', 'p.sendSubtitle("§7Un: " + c.getServer().getStates().getNumber("degirmen_un") + " çuval");'), '',
  ...F('bitti(c)', 'c.getServer().getStates().add("degirmen_un", 3);', 'c.send("§e" + c.getSubject().getName() + " değirmeni kurtardı. Üç çuval un geldi.");'), '', ...F('sohbet(c)', KOMUTLU('!degirmen'), '', 'c.cancel();', 'panoAc(c);'), '',
  ...F('panoAc(c)', OZNE, 'var un = c.getServer().getStates().getNumber("degirmen_un");', 'var ui = mappet.createUI(c, "dugme").background();', 'var kutu = ui.column(4);', '', KUTUB, 'kutu.label("§6Rüzgârlı Değirmen").h(12);', 'kutu.label("§7Un: " + un + " çuval").id("un").h(12);', 'kutu.button("1 una 1 ekmek").id("ekmek").h(18);', ...pencere, '', 'p.openUI(ui);'), '',
  ...F('dugme(c)', OZNE, EKRAN, 'var koy = c.getServer().getStates();', '', KAPALI, '', 'if (ekran.getLast() === "ekmek" && koy.getNumber("degirmen_un") >= 1)', '{', '    koy.add("degirmen_un", -1);', '    p.giveItem(mappet.createItem("minecraft:bread", 1));', '}', '', ...[kilit].flat(), '{', '    koy.setNumber("degirmen_un", 0);', '}', '', 'ekran.get("un").label("§7Un: " + koy.getNumber("degirmen_un") + " çuval");')];
const DEG0 = DEG([], [SIFIR], KILIT0), DEG1 = DEG([...YETKI, ''], ['', KOSULLU], KILIT1);
const SC = (ad, fonksiyon = '') => ({tur: 'script', siklik: 1, ad, fonksiyon, satirici: false, kod: ''}), KILIC = {id: 'stone_sword', ad: '', lore: []}, FRED = (x) => `{Name:"blockbuster.fred",Skin:"b.a:fred/skins/${x}.png"}`;
const BOLGE = (ad, bz, o = {}) => [{id: 'region', ad, x: 0, y: 64, z: 10, gecilir: true, varlik: false, etkin: {kip: 'kosul', bloklar: [], ifade: ''}, gecikme: 0, siklik: 3, giris: [], cikis: [], tik: [], durumYaz: false, durum: '', hedef: 'global', eklemeli: true, birKez: false, sekiller: [{tur: 'box', x: 0, y: 0, z: 0, bx: 6, by: 3, bz}], ...o}];
const KISI = (kilik, ad, diyalog) => ({durumlar: {default: {morph: FRED(kilik), hiz: 1, yenilmez: true, bak: true, baslatma: [{tur: 'script', satirici: true, kod: `c.getSubject().setName("${ad}");`}], etkilesim: [{tur: 'dialogue', ad: diyalog}]}}});
const KONUS = (soz, y1, y2, gorev) => ({ana: 1, dugum: [{no: 1, tur: 'tepki', x: 190, y: 10, metin: soz}, {no: 2, tur: 'yanit', x: 20, y: 110, metin: y1}, {no: 3, tur: 'yanit', x: 360, y: 110, metin: y2}, {no: 4, x: 20, y: 220, tur: 'gorev', gorev, atla: false}], bag: [[1, 2], [1, 3], [2, 4]]});
const GOREV = (baslik, oyku, hedef, id, n, o = {}) => ({baslik, oyku, hedefler: [hedef], oduller: [{id, n}], ...o}), ZOMBI = (o = {}) => ({tur: 'oldur', varlik: 'minecraft:zombie', n: 3, ...o});
const DNPC = {degirmen_usta: KISI('koylu', '§6Değirmenci', 'degirmen_dert')}, DDIY = {degirmen_dert: KONUS('Hoş geldin ${player_name}. Zombiler un çuvallarına dadandı.', 'Ben hallederim.', 'Bana bakma, acelem var.', 'degirmen_zombi')}, DGOR = {degirmen_zombi: GOREV('§6Çuvalların Bekçisi', 'Üç zombiyi değirmenden uzaklaştır.', ZOMBI({nbt: '', mesaj: ''}), 'bread', 5, {bitti: [SC('degirmen', 'bitti')]})}, OLAY = (ad, fonk = 'sohbet') => ({player_chat: [SC(ad, fonk)]});
const ALANLAR = [['npc', '       ', "NPC'ler: oyuncu kiminle konuşuyor?"], ['diyalog', '   ', 'Diyaloglar: sağ tıklayınca hangisi açılıyor?'], ['gorev', '     ', 'Görevler: konuşma hangisini veriyor?'], ['bolge', '     ', 'Bölgeler: girince hangi fonksiyon çalışıyor?'], ['kalici', '    ', 'Script: un sayısı hangi satırda duruyor?'], ['arayuz', '    ', 'Script: pencereyi hangi fonksiyon açıyor?'], ['yetki', '      ', 'Script: "bu kişi yapabilir mi?" diye soran fonksiyon']];
const PLAN = (...d) => ['var PLAN = {', ...ALANLAR.map(([ad, bos, not], i) => `    ${ad}: ${d[i]?.[0] === '~' ? d[i].slice(1) : `"${d[i] ?? ''}"`}${i < 6 ? ',' : ''}${bos}// ${not}`), '};'], DOLU = ['degirmen_usta', 'degirmen_dert', 'degirmen_zombi', 'karsila', 'degirmen_un', 'panoAc', 'yok'];
const DEGIRMEN = (scripts) => ({scripts, settings: OLAY('degirmen'), npcs: DNPC, canlilar: [{npc: 'degirmen_usta', x: -2.5, z: 9.5}], dialogues: DDIY, quests: DGOR, blocks: BOLGE('Değirmen', 6, {giris: [SC('degirmen', 'karsila')]}), items: {0: KILIC}});
const K3 = DEGIRMEN({degirmen: M(DEG0), degirmen_plan: M(PLAN())}), K4 = DEGIRMEN({degirmen: M(DEG0)});
// ---- 5: iskelet script ve gece bekçisi ----
const PROJE = ['// Proje:', '// Kime, kaç dakika:', '// Önek (bütün adların başı):', '', ...YETKI, '', '// Bölgenin girişine bağla', ...F('giris(c)', OZNE, ''), '', '// Sunucu ayarları, Oyuncu: sohbet mesajı', ...F('sohbet(c)', OZNE, 'var mesaj = String(c.getValue("message") || "").trim();', ''), '', '// Pencereyi kur: mappet.createUI(c, "dugme")', ...F('pencere(c)', OZNE, ''), '', '// Pencerede bir düğmeye basılınca', ...F('dugme(c)', OZNE, EKRAN, '', KAPALI, '')];
const BOSLAR = {settings: {}, npcs: {}, dialogues: {}, quests: {}, chains: {}, factions: {}, crafting: {}, events: {}}, K5 = {scripts: {proje: M(PROJE)}, ...BOSLAR, blocks: BOLGE('Alan', 5), items: {0: KILIC}};
const BEKCI = [...YETKI, '', ...F('giris(c)', OZNE, '', 'p.getStates().add("bekci_gelis", 1);', 'p.sendTitle("§6Bekçinin Evi");', 'p.sendSubtitle("§7Kapı " + (c.getServer().getStates().getNumber("bekci_kapi") === 1 ? "açık" : "kapalı"));'), '', ...F('sohbet(c)', KOMUTLU('!bekci'), '', 'c.cancel();', 'pencere(c);'), '',
  ...F('pencere(c)', OZNE, 'var ui = mappet.createUI(c, "dugme").background();', 'var kutu = ui.column(4);', '', KUTUB, 'kutu.label("§6Bekçinin Evi").h(12);', 'kutu.label("§7Geliş sayın: " + p.getStates().getNumber("bekci_gelis")).h(12);', 'kutu.button("Meşale al").id("mesale").h(18);', '', 'if (yetkiliMi(p)) kutu.button("§cKapıyı aç ya da kapat").id("kapi").h(18);', '', 'p.openUI(ui);'), '',
  ...F('dugme(c)', OZNE, EKRAN, 'var defter = p.getStates();', 'var koy = c.getServer().getStates();', '', KAPALI, '', 'if (ekran.getLast() === "mesale")', '{', '    if (defter.getNumber("bekci_mesale") === 1)', '    {', '        p.send("§7Meşaleni zaten aldın.");', '        return;', '    }', '', '    defter.setNumber("bekci_mesale", 1);', '    p.giveItem(mappet.createItem("minecraft:torch", 4));', '}', '', 'if (ekran.getLast() === "kapi" && yetkiliMi(p))', '{', '    koy.setNumber("bekci_kapi", 1 - koy.getNumber("bekci_kapi"));', '    p.send("§aKapı değişti.");', '}')];
const BSOZ = ['Dur! Kim var orada? Ha, ${player_name}.', 'Geceyi birlikte bekleyelim mi?', 'Uyumaya gidiyorum.'];
const KBEKCI = {...K5, scripts: {bekci: M(BEKCI)}, settings: OLAY('bekci'), npcs: {bekci_usta: KISI('muhafiz', '§7Gece Bekçisi', 'bekci_dert')}, dialogues: {bekci_dert: KONUS(...BSOZ, 'bekci_nobet')}, quests: {bekci_nobet: GOREV('§6Gece Nöbeti', 'Üç zombiyi evden uzak tut.', ZOMBI(), 'emerald', 2)}, blocks: BOLGE('Alan', 5, {giris: [SC('bekci', 'giris')]})};
// ---- 6: un bağışı ----
const ADET = 'var adet = Number(parca[1]);', EKMEK = 'p.giveItem(mappet.createItem("minecraft:bread", 1));', BEKLE = 'if (!(adet >= 1) || adet !== Math.floor(adet) || adet > defter.getNumber("degirmen_altin"))', KULLAN = (soz = '§cKullanım: !un 5 (en çok paran kadar)') => ['', BEKLE, '{', `    p.send("${soz}");`, '    return;', '}'], BIRKEZ = ['if (p.getStates().has("degirmen_ekmek")) return;', '', 'p.getStates().setNumber("degirmen_ekmek", 1);'];
const BAGIS = (bekci = [], ekmek = []) => [...F('sohbet(c)', OZNE, 'var defter = p.getStates();', 'var parca = String(c.getValue("message") || "").trim().split(/\\s+/);', '', 'if (parca[0] !== "!un") return;', '', 'c.cancel();', '', ADET, ...bekci, '', 'defter.add("degirmen_altin", -adet);', 'c.getServer().getStates().add("degirmen_un", adet);', 'p.send("§e" + adet + " altınlık un aldın.");'), '',
  ...F('giris(c)', OZNE, '', ...ekmek, EKMEK, 'p.send("§7Değirmenci sana sıcak bir ekmek uzattı.");')];
const BAGIS1 = BAGIS(KULLAN(), BIRKEZ), K6 = {scripts: {degirmen_bagis: M(BAGIS())}, settings: OLAY('degirmen_bagis'), blocks: BOLGE('Değirmen', 5, {giris: [SC('degirmen_bagis', 'giris')]})};
// ---- 8: iki sunucu ----
const MOD = Object.fromEntries(['mappet', 'mclib', 'metamorph'].map((x) => [`mods/${x}-1.12.2.jar`, {boy: 1, gun: '1 Aralık'}])), SNC = (dosya) => ({dosya: {...MOD, ...dosya}, konsol: ['[Server thread/INFO]: Done (4.812s)! For help, type "help" or "?"'], yedeksiz: true}), DUN = (l) => Object.fromEntries(Object.entries(l).map(([y, ic]) => ['world/mappet/' + y, {ic, gun: 'dün'}]));
const K8 = {scripts: {}, quests: {}, dialogues: {}, npcs: {}, settings: {}, guvenlik: {ben: 'Kaptan', opler: ['Kaptan'], acik: false, onay: {}}, sunucu: {
  arkadas: SNC({'world/mappet-packs': {klasor: true}, 'world/level.dat': {boy: 1, gun: 'bugün'}, 'world/mappet/audio': {klasor: true}}),
  seninki: SNC({...DUN({'quests/degirmen_zombi.json': DGOR.degirmen_zombi, 'dialogues/degirmen_dert.json': DDIY.degirmen_dert, 'npcs/degirmen_usta.json': DNPC.degirmen_usta, 'scripts/degirmen.js': M(DEG1), 'scripts/degirmen.json': {benzersiz: true}, 'states.json': {degirmen_un: 41}, 'settings.json': {player_chat: 'degirmen'}}), 'world/mappet/audio/degirmen.ogg': {boy: 1, gun: 'dün'}}),
}};
// ---- Gösterilerin dünyaları ----
const MEYDAN = {ad: 'Oyuncu', dunya: 'meydan', kip: 0, konum: [0.5, 1.5]}, DYER = [['Değirmene gir', 0.5, 9.5], ['Değirmenden çık', 0.5, 0.5]], AYER = [['Alana gir', 0.5, 10.5], ['Alandan çık', 0.5, 0.5]], CANAVAR = {canavar: 'hafif', canavarYeri: [4.5, 12.5]};
const O3 = {...MEYDAN, kontrol: ['yuru', 'npc', 'vur', 'canavar', 'sohbet'], yerler: DYER, ...CANAVAR, sunucuDefter: {degirmen_un: 4}}, O4 = {...MEYDAN, kontrol: ['sohbet'], sunucuDefter: {degirmen_un: 5}, defterGoster: true};
const O5 = {...MEYDAN, kontrol: ['yuru', 'npc', 'npcVur', 'vur', 'canavar', 'gunluk', 'sohbet'], yerler: AYER, ...CANAVAR, defterGoster: true}, O6 = {dunya: 'meydan', kip: 0, konum: [0.5, 1.5], kontrol: ['yuru', 'sohbet'], yerler: DYER, defter: {degirmen_altin: 20}, sunucuDefter: {degirmen_un: 3}, defterGoster: true}, O8 = {kontrol: ['sunucu', 'sohbet'], ad: 'Oyuncu'};
/** Bana sonucu göster: üç hırsız, her biri bir vuruşta gider */
const HIRSIZ = {durumlar: {default: {morph: FRED('haydut'), hiz: 1, yol: 8, enCokCan: 5, can: 5, dogar: false, baslatma: [{tur: 'script', satirici: true, kod: 'c.getSubject().setName("§cÇuval Hırsızı");'}]}}};
const KSON = {...DEGIRMEN({degirmen: M(DEG1)}), npcs: {...DNPC, hirsiz: HIRSIZ}, canlilar: [{npc: 'degirmen_usta', x: -2.5, z: 11.5}, ...[[3.5, 11.5], [2.2, 13], [4.8, 13.2]].map(([x, z]) => ({npc: 'hirsiz', x, z}))], quests: {degirmen_zombi: GOREV('§6Çuvalların Bekçisi', 'Üç hırsızı değirmenden uzaklaştır.', {tur: 'oldur', varlik: 'mappet:npc', n: 3, nbt: '{State:{Id:"hirsiz"}}', mesaj: 'Hırsızlar ${count}/${total}'}, 'bread', 5, {bitti: [SC('degirmen', 'bitti')]})}};
const OSON = {...MEYDAN, kontrol: ['yuru', 'npc', 'npcVur', 'sohbet'], yerler: DYER, sunucuDefter: {degirmen_un: 4}, varliklar: [], gorus: 0};
/** 3. adımın örneği: kayıp kedi */
const KEDI = M([...F('cali(c)', OZNE, '', 'p.sendTitle("§6Miyav!");', 'p.getStates().setNumber("kedi_bulundu", 1);'), '', ...F('album(c)', OZNE, 'var ui = mappet.createUI(c, "kapat");', '', 'ui.label("Kedi albümü").rxy(0.5, 0.3).wh(120, 20).anchor(0.5, 0.5);', 'p.openUI(ui);')]);
const KKEDI = {scripts: {kedi: KEDI}, npcs: {kedi_nine: KISI('koylu', '§6Nine', 'kedi_dert')}, canlilar: [{npc: 'kedi_nine', x: -1.5, z: 6.5}], dialogues: {kedi_dert: KONUS('Kedim sabahtan beri yok.', 'Ben ararım.', 'Dönmüştür.', 'kedi_bul')}, quests: {kedi_bul: GOREV('§6Kayıp Kedi', 'Çalıların arkasına bak.', {tur: 'topla', esya: {id: 'string', n: 1}}, 'cookie', 3)}, blocks: BOLGE('Çalı', 4, {giris: [SC('kedi', 'cali')]})};
/** 4. adımın örneği: fırın. Kaan usta değil */
const USTAMI = 'if (ekran.getLast() === "kapat")', USTALI = 'if (ekran.getLast() === "kapat" && ustaMi(p))';
const FIRIN = [...F('ustaMi(p)', 'return p.getName() === "Usta";'), '', ...F('sohbet(c)', KOMUTLU('!firin'), '', 'c.cancel();', 'pencere(c);'), '', ...F('pencere(c)', OZNE, 'var ui = mappet.createUI(c, "dugme");', 'var kutu = ui.column(4);', '', 'kutu.getCurrent().rxy(0.5, 0.3).w(120).anchor(0.5, 0);', 'kutu.button("1 ekmek").id("ekmek").h(18);', 'if (ustaMi(p)) kutu.button("Fırını kapat").id("kapat").h(18);', 'p.openUI(ui);'), '',
  ...F('dugme(c)', OZNE, EKRAN, '', USTAMI, '{', '    c.getServer().getStates().setNumber("firin_acik", 0);', '    c.send("§cFırın kapandı!");', '}')], HILE = [...F('sohbet(c)', KOMUTLU('!hile'), '', 'c.cancel();', '', '// Penceresi sahte, paketi gerçek', 'var ui = mappet.createUI("firin", "dugme");', 'var kutu = ui.column(4);', '', 'kutu.getCurrent().rxy(0.5, 0.3).w(170).anchor(0.5, 0);', 'kutu.label("§cHile programı").h(12);', 'kutu.button("kapat paketini yolla").id("kapat").h(18);', 'c.getSubject().openUI(ui);')], KFIRIN = {scripts: {firin: M(FIRIN), hile: M(HILE)}, settings: {player_chat: [SC('firin', 'sohbet'), SC('hile', 'sohbet')]}}, SF = FIRIN.indexOf('    ' + USTAMI) + 1;
const OFIRIN = {...MEYDAN, ad: 'Kaan', kontrol: ['sohbet'], sunucuDefter: {firin_acik: 1}, defterGoster: true, varliklar: [['villager', 2.4, 5.5]]};
/** 5. adımın örneği: balıkçı dede */
const BAL = (giris = [], pencere = [], dugme = []) => [...F('giris(c)', OZNE, '', ...giris), '', ...F('sohbet(c)', KOMUTLU('!balik'), '', 'c.cancel();', 'pencere(c);'), '', ...F('pencere(c)', OZNE, '', ...pencere), '', ...F('dugme(c)', OZNE, EKRAN, '', KAPALI, '', ...dugme)];
const DEDE = (etki) => ({durumlar: {default: {morph: FRED('tuccar'), yenilmez: true, bak: true, baslatma: [{tur: 'script', satirici: true, kod: 'c.getSubject().setName("§6Balıkçı Dede");'}], etkilesim: etki}}}), TUT = {balik_tut: GOREV('§6Üç Balık', 'Dedenin oltası kırıldı, ona üç balık getir.', {tur: 'topla', esya: {id: 'fish', n: 3}}, 'cooked_fish', 2)}, KOVA = {0: {id: 'fish', n: 3}};
const DSOZ = ['Oltam kırıldı. Üç balık lazım.', 'Ben tutarım.'], KDEDE = {scripts: {balik: M(BAL())}, npcs: {balik_dede: DEDE([])}, dialogues: {}, quests: TUT, blocks: BOLGE('İskele', 5), items: KOVA}, KISKELE = {...KDEDE, npcs: {balik_dede: DEDE([{tur: 'dialogue', ad: 'balik_dert'}])}, dialogues: {balik_dert: KONUS(...DSOZ, 'Kolay gelsin.', 'balik_tut')}, settings: OLAY('balik'), canlilar: [{npc: 'balik_dede', x: 2.5, z: 7}], blocks: BOLGE('İskele', 5, {giris: [SC('balik', 'giris')]})};
const GIR5 = ['p.sendTitle("§bBalıkçı İskelesi");', 'p.getStates().add("balik_gelis", 1);'], PEN5 = ['var ui = mappet.createUI(c, "dugme");', '', 'ui.button("Yem al").id("yem").rxy(0.5, 0.4).wh(120, 20).anchor(0.5, 0.5);', 'p.openUI(ui);'], DUG5 = ['if (ekran.getLast() === "yem") p.giveItem(mappet.createItem("minecraft:wheat_seeds", 4));'], YAN = (l) => l.map((x) => (x ? '    ' + x : x)).join('\n');
const ODEDE = {...MEYDAN, konum: [0.5, 3.5], kontrol: ['npc', 'sohbet'], varliklar: []}, OISKELE = {...MEYDAN, kontrol: ['yuru', 'sohbet'], yerler: [['İskeleye gir', 0.5, 8.5], ['İskeleden çık', 0.5, 0.5]], defterGoster: true, varliklar: []};
/** 6. adımın örneği: çiçekçi */
const CICEK = F('sohbet(c)', OZNE, 'var defter = p.getStates();', 'var parca = String(c.getValue("message") || "").trim().split(/\\s+/);', '', 'if (parca[0] !== "!cicek") return;', '', 'c.cancel();', '', ADET, '', 'defter.add("altin", -adet);', 'defter.add("cicek", adet);', 'p.send("§d" + adet + " çiçek senin.");'), KCICEK = {scripts: {cicek: M(CICEK)}, settings: OLAY('cicek')}, OCICEK = {...MEYDAN, kontrol: ['sohbet'], defter: {altin: 10, cicek: 0}, defterGoster: true, varliklar: [['villager', -1.8, 5]]};
const BEKCI6 = ['', 'if (!(adet >= 1))', '{', '    p.send("§cKullanım: !cicek 3");', '    return;', '}'];
// ---- Tahta. x artı sol, x eksi sağ taraftır ----
const KUP = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const BOS = KUP('air', -11, 64, 1, 11, 71, 14), KIM = (tur, ad, x, z, o) => ({tur, ...(ad ? {ad} : {}), x, z, yon: 180, ...o}), TABELA = (l, y = 66.2) => l.map(([ad, x, o]) => ({tur: 'chicken', ad, x: x + 0.5, y, z: 8.5, yon: 180, ...o}));
const OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 4, bak: [[0, 0.5, 0.6, 0, 1]], ...o}), GENIS = (ad, o) => OYUN(210, 40, 1500, 800, ad, o), BY = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), ALT = (l, punto = 104) => l.map(([yazi, r, an, son]) => BY(0, 1920, 890, yazi, punto, r, an, son));
const KAGIT = (x, y, w, baslik, isler, an, son) => ({t: 'kagit', x, y, w, baslik, gir: an, goster: an, ...(son ? {gizle: son} : {}), isler}), DUMAN = (an, x, y, z, n = 16) => [an, 'cloud', x, y, z, n, 0.6, 0.2], PARLA = (an, x, y, z, n = 18) => [an, 'happyVillager', x, y, z, n, 0.7, 0.1], FISEK = (an, x, y = 69, z = 10) => [[an, 'fireworksSpark', x, y, z, 60, 1.3, 0.25], [/\+\d+$/.test(an) ? an.replace(/\d+$/, (n) => +n + 6) : `${an}+6`, 'totem', x, y, z, 40, 1, 0.2]];
// Yolculuk: beş anı, yan yana
const ANI = [[6, 'bookshelf'], [3, 'ender_chest'], [0, 'lit_furnace'], [-3, 'gold_block'], [-6, 'grass']], YOLDA = [...BOS, ...KUP('grass_path', -9, 63, 5, 9, 63, 6), ...ANI.map(([x, ad]) => [ad, x, 64, 8]), ['stonebrick', -3, 65, 8], ['pumpkin', -3, 66, 8]];
// Kale ve kulübe
const KALE = [KUP('stonebrick', -7, 64, 10, 7, 64, 10), KUP('stonebrick', -7, 65, 10, -1, 66, 10), KUP('stonebrick', -7, 64, 6, -7, 65, 9), KUP('stonebrick', 4, 65, 10, 7, 65, 10)], SOK = (l) => l.map(([, ...y]) => ['air', ...y.slice(0, 3)]);
const KULUBE = [...KUP('planks', -2, 64, 9, 2, 66, 9), ...KUP('planks', -2, 64, 10, -2, 66, 12), ...KUP('planks', 2, 64, 10, 2, 66, 12), ...KUP('log', -3, 67, 8, 3, 67, 12), ...KUP('glass', -1, 65, 9, -1, 65, 9), ...KUP('glass', 1, 65, 9, 1, 65, 9), ['air', 0, 64, 9], ['air', 0, 65, 9]], ISIK = [['glowstone', 0, 66, 11], ['glowstone', -1, 65, 9], ['glowstone', 1, 65, 9], ['torch', -2, 65, 8], ['torch', 2, 65, 8]];
// Duvardaki kapı
const DUVAR = [...KUP('brick_block', -4, 64, 9, 4, 67, 9), ['iron_door', -1, 64, 9, 0], ['iron_door', -1, 65, 9, 0]], KIR = (n) => [[['air', 0, 64, 9]], [['air', 0, 65, 9]], [['air', 1, 65, 9], ['air', 1, 64, 9]]][n];
// Dükkân: perde ve kilit
const DUKKAN = [...BOS, ...KUP('planks', -5, 63, 5, 5, 63, 10), ...KUP('planks', -5, 64, 11, 5, 67, 11), ...KUP('planks', 3, 64, 7, 5, 64, 7), ['hay_block', 4, 65, 7], ['gold_block', -1, 64, 10], ['gold_block', 0, 64, 10], ['chest', -1, 65, 10], ['chest', 0, 65, 10]], PERDE = KUP('wool', -2, 64, 9, 1, 66, 9, 14), PARMAK = KUP('iron_bars', -2, 64, 9, 1, 66, 9);
// Beş durak: ışıklar
const DX = [6, 3, 0, -3, -6], HAT = [...BOS, ...KUP('stonebrick', -9, 63, 5, 9, 63, 6), ...DX.flatMap((x) => [['fence', x, 64, 8], ['redstone_lamp', x, 65, 8]])], YAK = (x) => [['glowstone', x, 65, 8]], SONDUR = DX.map((x) => ['redstone_lamp', x, 65, 8]);
// Deneme arabası: her karede bir blok sağa
const ARABA = (x) => [...KUP('concrete', x - 1, 64, 8, x + 1, 64, 8, 14), ['glass', x, 65, 8], ['concrete', x + 1, 65, 8, 14]], PISTTE = [6, 5, 4, 3, 2, 1, 0, -1], PIST = [...BOS, ...KUP('concrete', -9, 63, 6, 9, 63, 10, 7), ...KUP('stonebrick', -4, 64, 7, -3, 66, 9)];
// Pasta masası
const MASA = [...BOS, ...KUP('planks', -6, 63, 5, 6, 63, 10), ...KUP('planks', -6, 64, 11, 6, 67, 11), ['chest', 3, 64, 8]], MASA2 = [...KUP('crafting_table', -4, 64, 8, -3, 64, 8), ['torch', 0, 64, 8], ['torch', -1, 64, 8]];
// Mezuniyet sahnesi
const SAHNE = [...BOS, ...KUP('planks', -7, 64, 8, 7, 64, 12), ...KUP('wool', -7, 65, 13, 7, 69, 13, 11), ...KUP('wool', -7, 69, 12, 7, 69, 12, 4), ...KUP('log', -8, 64, 12, -8, 69, 12), ...KUP('log', 8, 64, 12, 8, 69, 12), ...[-7, -4, 4, 7].map((x) => ['glowstone', x, 68, 12]), ...KUP('carpet', 0, 65, 8, 0, 65, 12, 14), ...KUP('wool', 0, 63, 3, 0, 63, 7, 14)];
// ---- Kurulumun JSON yazısındaki yerler ----
const Q = '\\\\"', ALAN3 = {npc: 'degirmen_usta', diyalog: 'degirmen_dert', gorev: 'degirmen_zombi', bolge: '[^"]*karsila', kalici: 'degirmen_un', arayuz: '[^"]*panoAc', yetki: '[Yy]ok'}, YAZILI = (a) => `${a}: *${Q}${ALAN3[a]}`, HEPSI3 = Object.keys(ALAN3).map(YAZILI).join('.*');
const LISTE = (ad) => `"${ad}":\\[\\{[^\\]]*`, GIRIS5 = LISTE('giris'), CHAT = LISTE('player_chat'), DIYET = LISTE('etkilesim') + '"tur":"dialogue"', DIYSEC = LISTE('etkilesim') + '"tur":"dialogue"[^}]*"ad":"[^"]', GBAG = '"no":(\\d+),[^}]*"tur":"(?:gorev|zincir)".*"bag":\\[(?:\\[\\d+,\\d+\\],)*\\[\\d+,\\1\\]', KAZANC = '"oduller":\\[\\{"id":"[^"]|"bitti":\\[\\{';
const YAZDI5 = 'getStates\\(\\)\\.(?:set|add)|(?:defter|koy|satir|durum)\\w*\\.(?:set|add)|"durumYaz":true|"tur":"state"', OYUNDA = 'is not|undefined|null|cannot|TypeError', SORAN = '(?<!function )yetkiliMi\\(';
const TIR = '(?:[^"\\\\]|\\\\.)*', SONL = (y) => `${y}${TIR}"\\]`, KOMUTSUZ = '(?:' + SONL('Bu kopyadaki konsol şunları bilir') + '|' + SONL('Kullanım: /?mp ') + ')', ADSIZ = SONL('adlı script dosyası yok'), SONK = (y, ek = TIR) => `"> (?:/)?${y}${ek}"(?:,"(?!> )${TIR}")*\\]`;
const ARKADA = '"arkadas":\\{(?:(?!"seninki":\\{).)*', ZIPYER = '"world/mappet-packs/degirmen\\.zip":\\{"zip":\\{"pack\\.json":\\{[^}]*\\}', ZIPARK = ARKADA + ZIPYER + ',', ZIPBOS = ARKADA + ZIPYER + '\\}', ZIPSEN = '"seninki":\\{.*"world/mappet-packs/degirmen\\.zip":', SESARK = ARKADA + '"world/mappet/audio/degirmen\\.ogg":', ALINDI = '"scripts":\\{"degirmen":', ONAYLI = '"onay":\\{"degirmen":', OLAY8 = CHAT + '"ad":"degirmen"[^\\]]*"fonksiyon":"sohbet"';
/** Denetimlerin nedenleri alt alta gelir: durum yalnız ilkine baksın */
const ILK = (l) => l.map((x) => (x.neden && !x.hata && x.neden[0] !== '^' ? {...x, neden: `^.*(?:${x.neden})`} : x));
// ---- Cevap denemeleri ----
const AC = ['bas', 'panelAc'], KAPAT = ['bas', 'kapat'], KAYDET = ['bas', 'kaydet'], BSN = ['bas', 'bastan'], IPU = ['ipucu'], BIT = ['bas', 'bitti'], b = (...l) => l.map((x) => ['bas', x]), yaz = (y, m) => ['yaz', y, m], sec = (y, d) => ['sec', y, d], kod = (l) => ['kod', l], KNS = (...l) => l.flatMap((x) => [yaz('snc/komut', x), ['bas', 'snc/gonder']]);
const D4 = (ust, pencere, kilit, f = (l) => l) => [kod(DEG(ust, pencere, kilit).map(f)), KAPAT], UST = [...YETKI, ''], D6 = (bekci, ekmek) => [AC, kod(BAGIS(bekci, ekmek)), KAPAT], B6 = (kosul, ...ic) => ['', `if (${kosul})`, '{', ...IC(...ic), '}'], DOG6 = 'p.send("§cKullanım: !un 5");';
const YENI = (bolum, ad) => [...b('bolum/' + bolum, '+'), yaz('ad', ad), ...b('tamam')], DUGUM = (no, tur, metin) => [...(no ? b('dugum/' + no) : []), ...b('dugum+', 'dugumtur/' + tur), ...(metin ? [yaz('alan/metin', metin)] : [])], OK5 = (a, z) => b('cikis/' + a, 'dugum/' + z), ZOM5 = [...b('hedef+/oldur'), sec('hedef/0/alan/varlik', 'minecraft:zombie'), yaz('hedef/0/alan/n', '3')], ODUL5 = [...b('oduller+'), sec('oduller/0/id', 'bread')];
const PR = (g = [], s = [], w = [], d = []) => ['// Proje: Karanlık Kule', '', ...YETKI, '', ...F('giris(c)', OZNE, ...g), '', ...F('sohbet(c)', OZNE, 'var mesaj = String(c.getValue("message") || "").trim();', ...s), '', '// Pencereyi kur: mappet.createUI(c, "dugme")', ...F('pencere(c)', OZNE, ...w), '', ...F('dugme(c)', OZNE, EKRAN, KAPALI, ...d)];
const G5 = ['p.sendTitle("§6Karanlık Kule");', 'p.getStates().add("kule_gelis", 1);'], S5 = ['if (mesaj === "!kule") pencere(c);'], W5 = (kimlik, ...ek) => ['var ui = mappet.createUI(c, "dugme").background();', 'var kutu = ui.column(4);', KUTUB, `kutu.button("Selam ver")${kimlik}.h(18);`, ...ek], ACU = 'p.openUI(ui);', KID = '.id("selam")', ISIK5 = 'kutu.button("Işığı yak").id("isik").h(18);', D5 = ['if (ekran.getLast() === "selam") p.send("§eSelam!");'], YAK5 = (ek = '') => `if (ekran.getLast() === "isik"${ek}) c.getServer().getStates().setNumber("kule_isik", 1);`;
const KULE = PR(G5, S5, W5(KID, 'if (yetkiliMi(p)) ' + ISIK5, ACU), [...D5, YAK5(' && yetkiliMi(p)')]), KOD5 = (l) => [AC, ...b('bolum/scripts'), kod(l), KAPAT], ETKI5 = [...b('sekme/5', 'alan/etkilesim', 'blok+', 'tur/dialogue'), sec('alan/ad', 'kule_dert'), BIT], BAGLA5 = (yer, fonk) => [...b(...yer, 'blok+', 'tur/script'), sec('alan/ad', 'proje'), yaz('alan/fonksiyon', fonk), BIT];
const KISI5 = [...YENI('npcs', 'kule_usta'), sec('alan/morph', FRED('koylu'))], DIY5 = [...YENI('dialogues', 'kule_dert'), ...DUGUM(0, 'tepki', 'Kule karanlık kaldı.'), ...b('giris-yap'), ...DUGUM(1, 'yanit', 'Yardım edeyim.'), ...OK5(1, 2)], GOR5 = [...YENI('quests', 'kule_isik'), yaz('alan/baslik', 'Kulenin Işığı'), ...ZOM5, ...ODUL5], KUTU5 = [...b('bolum/dialogues'), ...DUGUM(2, 'gorev'), sec('alan/gorev', 'kule_isik'), ...OK5(2, 3)], ALDIR = b('npc/kule_usta', 'yanit/0', 'gorev/kule_isik', 'konusma/kapat');
// ---- Kısa yollar ----
const BASILI = (yol) => ({panel: `${yol}"][aria-pressed="true"][data-p="${yol}`}), IS = (z, yol) => [[z, 'fare', 'panel:' + yol], [z, 'isaret', 'panel:' + yol]], ED = (z) => [[z, 'fare', 'editor']], KUTI = (z) => [[z, 'fare', 'sohbetKutusu'], [z, 'isaret', 'sohbetKutusu']], KUT = ['@0', 'kutla', 'oyun'], ACIK = {acik: true}, SONRA = {kod: '^$'};
const BAS = (z, ...l) => l.map((x) => [z, 'panelbas', x]), SEC = (z, yol, d) => [z, 'panelsec', yol, d], YZ = (z, yol, m, n) => [z, 'panelyaz', yol, m, ...(n ? [n] : [])], KOMUT = (z, yazi) => [[z, 'fare', 'panel:snc/komut'], [z, 'etiket', 'panel:snc/komut', yazi, 'sari', '@0+900']], KN = (z, yazi) => [[z, 'panelyaz', 'snc/komut', yazi], [z, 'panelbas', 'snc/gonder']];
const EX = 'mp pack export ', IM = 'mp pack import ', AP = 'mp security approve ', TURLER = 'npcs dialogues quests scripts', SUM = '/mp npc summon ', PK = ['dosya/world', 'dosya/world/mappet-packs'], ZIP = PK[1] + '/degirmen.zip', SESK = ['dosya/world', 'dosya/world/mappet', 'dosya/world/mappet/audio'], OGG = SESK[2] + '/degirmen.ogg';

export default ders(oku({
  slug: 'mezuniyet-projesi', no: 126, seviye: 'zor', baslik: 'Mezuniyet projesi',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 5, kurulum: KSON, ortam: OSON, duzen: 'oyun', on: 0.8, art: 0.8, c: [
      ['Küçük bir dünya. Kapısından giriyorum, yer bana adını söylüyor.', null, 0.4],
      ['Değirmencinin derdi var. Un çuvallarına üç hırsız dadanmış, işi alıyorum.', null, 0.6],
      ['Bir, iki, üç!', null, 0.7],
      ['Haber veriyorum. Beş ekmek bana, üç çuval un köye!', null, 0.4],
    ], i: [...BAS('@0:kapısından', 'yer/0'), ...BAS('@1:değirmencinin', 'npc/degirmen_usta'), ...BAS('@1:üç', 'yanit/0'), ...BAS('@1:alıyorum', 'gorev/degirmen_zombi'), ...BAS('@1!', 'konusma/kapat'), ...BAS('@2:bir', 'vur/hirsiz'), ...BAS('@2:iki', 'vur/hirsiz'), ...BAS('@2:üç', 'vur/hirsiz'),
      ...BAS('@3:haber', 'npc/degirmen_usta'), ...BAS('@3:veriyorum', 'yanit/0'), ...BAS('@3:beş', 'gorev/degirmen_zombi'), ['@3!', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 5, kurulum: KSON, ortam: OSON, duzen: 'oyun', on: 0.4, art: 1, c: [
      ['Sohbete yazıyorum, penceresi açıldı. Bir un, bir ekmek.', null, 0.6],
      'Bunu tek bir kişi, iki akşamda kurdu. Bugün aynısını sen yapacaksın, hem de kendi fikrinle.',
    ], i: [['@0:sohbete', 'sohbetyaz', '!degirmen'], ...BAS('@0:bir', 'ui/ekmek'), ['@1:kendi', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 3, kurulum: K3, ortam: O3, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Yüz yirmi altıncı ders. Kursun son dersi.',
      'Bugüne kadar konuyu ben seçtim, sen yaptın. Bugün konu senin. Seçecek, puanlayacak, kuracak, bozmaya çalışacak, sonunda başkasının eline vereceksin.',
    ], perde: {gorsel: GIRIS(126, 'Zor', 'Mezuniyet projesi', [['Fikrini seç', '@1:seçecek'], ['Planını puanla', '@1:puanlayacak'], ['Kendi projeni kur', '@1:kuracak'], ['Bozmayı dene', '@1:bozmaya'], ['Başkasının eline ver', '@1:başkasının']], '@1', 'Bugün konu senin')}},
    {ad: 'yolculuk', kisim: 'anlat', gosteri: true, adim: 3, kurulum: K3, ortam: O3, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Arkana bir bak. İlk derste sohbete tek bir satır yazdırmıştın, merhaba.',
      'Sonra bir şans kutusu kurdun. Ardından muhtarı, demircisi ve gecesi olan bir köy.',
      'Geçen derste dev bir heykeli yayına hazırladın. Şimdi sıra senin aklındakinde.',
    ], perde: {gorsel: [
      GENIS('Buraya kadar geldiğin yol', {ek: [[0, YOLDA], ['@2:senin', [['beacon', -6, 64, 8]]]], sohbet: [['@0:merhaba', 'Merhaba!']],
        canlilar: [...TABELA([['Ders 1', 6, {bas: 4}], ['Ders 18', 3, {bas: '@1:şans'}], ['Ders 54', 0, {bas: '@1:muhtarı'}], ['Ders 125', -3, {bas: '@2:dev', y: 68.2}], ['Senin projen', -6, {bas: '@2:senin'}]].map(([ad, x, o]) => [ad, x, {y: 66.2, ...o}])),
          KIM('player', 'Sen', 8, 5.6, {yol: [[0, 8, 5.6], [30, 6.5, 5.6], ['@1', 6.5, 5.6], ['@1:şans', 3.5, 5.6], ['@1:ardından', 3.5, 5.6], ['@1:demircisi', 0.5, 5.6], ['@2', 0.5, 5.6], ['@2:heykeli', -2.5, 5.6], ['@2:şimdi', -2.5, 5.6], ['@2:senin', -5.5, 5.6]], salla: ['@0:merhaba', '@1:kurdun', '@1:köy', '@2:hazırladın', '@2:aklındakinde']})],
        parcacik: [PARLA('@1:şans', 3.5, 65.6, 8), PARLA('@1:muhtarı', 0.5, 65.6, 8), PARLA('@2:dev', -2.5, 67.4, 8), PARLA('@2:senin', -5.5, 65.6, 8, 30)]}),
      ...ALT([['Bir satır: Merhaba!', 'sari', '@0:sohbete', '@1-4'], ['Bir şans kutusu', 'turuncu', '@1:şans', '@1:ardından-4'], ['Yaşayan bir köy', 'yesil', '@1:ardından', '@2-4'], ['Boss arenası', 'pembe', '@2:dev', '@2:şimdi-4'], ['Şimdi: senin fikrin', 'mavi', '@2:şimdi']]),
    ]}},
    // ---- 1: konu ----
    {ad: 'iki', kisim: 'anlat', bolum: 'Konunu seç', gosteri: true, adim: 3, kurulum: K3, ortam: O3, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'İki akşamın var. Birinci akşam iskelet, ikinci akşam kalan parçalar.',
      'Efe kocaman bir kale istedi. İkinci akşam bittiğinde elinde yarım kalmış duvarlar vardı.',
      'Ece küçük bir kulübe seçti. Kapısı var, ışığı yanıyor, ilk misafiri de geldi.',
      'Fikrin büyükse, içinden tek bir sahne seç. Onu bitir, sonra büyüt.',
    ], perde: {gorsel: [
      GENIS('İki akşam', {saat: 11500, ek: [[0, BOS], ['@1:kocaman', KALE[0]], ['@1:kale', KALE[1]], ['@1:ikinci', KALE[2]], ['@1:elinde', KALE[3]], ['@2-2', [...SOK(KALE.flat()), ...KULUBE]], ['@2:ışığı', ISIK]],
        canlilar: [KIM('player', 'Efe', 3.4, 6.4, {bas: '@0:birinci', bit: '@2-2', el: 'stonebrick', salla: ['@0:birinci', '@1:kocaman', '@1:kale', '@1:elinde'], unlem: '@1:yarım'}), KIM('player', 'Ece', 3.4, 6.4, {bas: '@2-2', el: 'planks', salla: ['@2:küçük', '@2:ışığı', '@3:tek']}), KIM('villager', 'Misafir', -7, 6, {bas: '@2:ilk', yol: [['@2:ilk', -7, 6], ['@2:geldi', -1, 7]], salla: ['@3:bitir']})],
        parcacik: [DUMAN('@1:kocaman', 0.5, 65, 9.4), DUMAN('@1:kale', -3, 66, 9.4), DUMAN('@2-2', 0.5, 65, 8, 30), PARLA('@2:ışığı', 0.5, 66, 8.4), PARLA('@3:büyüt', 0.5, 67, 8.4, 30)]}),
      ...ALT([['1. akşam: iskelet', 'sari', '@0:birinci', '@0:ikinci-4'], ['2. akşam: kalan parçalar', 'turuncu', '@0:ikinci', '@1-4'], ['Büyük kale: yarım kaldı', 'pembe', '@1:kocaman', '@2-4'], ['Küçük kulübe: bitti!', 'yesil', '@2:küçük', '@3-4'], ['Tek sahne seç, bitir', 'mavi', '@3:tek']]),
    ]}},
    {ad: 'sira1', gorev: 1, duzen: 'soru', on: 0.3, c: ['Sıra sende. Yedi fikir var. İki akşama sığanları ilk kutuya, ötekileri sonraya taşı.'], i: [['@0:yedi', 'fare', 'parca-0'], ['@0:ilk', 'fare', 'kutu-0'], ['@0:sonraya', 'fare', 'kutu-1']]},
    // ---- 2: plan ----
    {ad: 'kagit', bolum: 'Planı puanla', gosteri: true, adim: 3, kurulum: K3, ortam: O3, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Kâğıttaki kapıyı silgiyle silersin. Duvardaki kapıyı ise kazmayla.',
      'O yüzden planını, daha kurmadan puanla. Beş soru yeter.',
      'İki akşama sığıyor mu? Yedi parça var mı? Birbirine bağlı mı? Ters giderse ne olacağı yazıyor mu? Başkası yardımsız oynar mı?',
    ], perde: {gorsel: [
      GENIS('Kapı yanlış yere konmuş', {gizle: '@1-4', bak: [[0, 0.5, 2.6, 0, 3]], ek: [[0, [...BOS, ...DUVAR]], ['@0:duvardaki', KIR(0)], ['@0:kapıyı#2', KIR(1)], ['@0:kazmayla', KIR(2)]], canlilar: [KIM('player', 'Usta', 2.8, 6.8, {el: 'iron_pickaxe', yon: 160, salla: ['@0:duvardaki', '@0:kapıyı#2', '@0:ise', '@0:kazmayla']})], parcacik: [DUMAN('@0:duvardaki', 0.5, 64.6, 8.6), DUMAN('@0:kapıyı#2', 0.5, 65.6, 8.6), DUMAN('@0:kazmayla', 1.5, 65, 8.6, 26)]}),
      BY(0, 1920, 890, 'Kâğıtta: bir dakika', 104, 'yesil', '@0', '@0:duvardaki-4'), BY(0, 1920, 890, 'Duvarda: bütün akşam', 104, 'pembe', '@0:duvardaki', '@1-4'),
      {t: 'maddeler', x: 260, y: 130, w: 1450, baslik: 'Plana beş soru', simge: 'numara', r: 'turuncu', punto: 70, an: '@1', maddeler: [['İki akşama sığıyor mu?', '@2'], ['Yedi parça var mı?', '@2:yedi'], ['Birbirine bağlı mı?', '@2:birbirine'], ['Ters giderse ne olur?', '@2:ters'], ['Başkası yardımsız oynar mı?', '@2:başkası']]},
    ]}},
    {ad: 'sira2', gorev: 2, duzen: 'soru', on: 0.3, c: ['Sıra sende. Arkadaşının değirmen planı sayfada. Satır satır puanla, eksiği olanı düzeltilmeli kutusuna at.'], i: [['@0:planı', 'fare', 'metin'], ['@0:satır', 'fare', 'parca-0'], ['@0:düzeltilmeli', 'fare', 'kutu-1']]},
    // ---- 3: iz sürmek ----
    {ad: 'iz', bolum: 'Yedi parçayı bul', gosteri: true, adim: 3, kurulum: KKEDI, panel: 'npcs/kedi_nine', ortam: {...MEYDAN, kontrol: ['npc', 'sohbet'], varliklar: []}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Başkasının projesini okumak iz sürmektir. Her kayıt, sıradakinin adını söyler.',
      ['Bu, kayıp kedi projesi. İz nineden başlıyor. Etkileşimini açıyorum, kedi_dert diyaloğu.', null, 0.4],
      ['Diyalogdaki sarı kutu da kedi_bul görevini veriyor. Üç parça bulundu bile.', null, 0.4],
      ['Bölgenin girişinde kedi scripti var, fonksiyonu cali. Demek kalanı o scriptte.', null, 0.4],
      'İşte. Kalıcı satır kedi_bulundu, pencereyi de album açıyor.',
    ], i: [['@0:kayıt', 'fare', 'panel:kayit/kedi_nine'], ...BAS('@1:başlıyor', 'sekme/5'), ...BAS('@1:açıyorum', 'alan/etkilesim'), ['@1:kedi#2', 'fare', 'panel:alan/ad'], ...BAS('@2-20', 'bitti', 'bolum/dialogues'), ...BAS('@2:diyalogdaki', 'kayit/kedi_dert'), ...BAS('@2:sarı', 'dugum/4'), ['@2:görevini', 'fare', 'panel:alan/gorev'], ...BAS('@3-14', 'bolum/regions'), ...BAS('@3:girişinde', 'alan/giris'), ['@3:fonksiyonu', 'fare', 'panel:alan/fonksiyon'],
      ...BAS('@3:demek', 'bitti'), ...BAS('@4-14', 'bolum/scripts'), ...BAS('@4-14', 'kayit/kedi'), ['@4:kalıcı', 'isaret', '6:kedi_bulundu', '@4!'], ['@4:pencereyi', 'fare', '9:album']]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Değirmeni oyna, sonra panelde iz sür. Bulduğun yedi adı degirmen_plan scriptine, tırnakların içine yaz.',
      'Yedi parçadan biri bu projede yok. Onun karşısına yok yaz.',
    ], i: [['@0:oyna', 'fare', 'oyun'], ['@0:panelde', 'fare', 'panel:bolum/npcs'], ['@0:tırnakların', 'fare', 'editor']]},
    // ---- 4: perde ve kilit ----
    {ad: 'perde', bolum: 'Perde ve kilit', gosteri: true, adim: 4, kurulum: K4, ortam: O4, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Dükkânda kasa, perdenin arkasında durur. Müşteri görmez, bu nezakettir.',
      'Peki biri perdeyi aralarsa? İşte o zaman kilit gerekir.',
      'Düğmeyi gizlemek perdedir. Perdeyi oyuncunun bilgisayarı çizer. Kilit ise sunucudadır, düğmenin işi yapılırken yetki sorar.',
    ], perde: {gorsel: [
      GENIS('Dükkân', {bak: [[0, 0.5, 2, 0, 3]], ek: [[0, DUKKAN], ['@0:perdenin', PERDE], ['@1:aralarsa', SOK(PERDE)], ['@1:kilit', PARMAK], ['@2:gizlemek', PERDE.map(([a, x, y, , m]) => [a, x, y, 8, m])], ['@2:kilit', PERDE.map(([, x, y]) => ['air', x, y, 8])]],
        canlilar: [KIM('villager', 'Fırıncı', 4.4, 8.6, {salla: ['@0:nezakettir', '@1:kilit']}), KIM('player', 'Müşteri', -4, 6, {yon: 200, yol: [['@1', -4, 6], ['@1:perdeyi', -2.4, 7.4]], salla: ['@1:aralarsa', '@1:gerekir', '@2:sorar'], unlem: '@1:aralarsa'})], parcacik: [DUMAN('@1:aralarsa', -0.5, 65, 8.6), PARLA('@1:kilit', -0.5, 65.5, 8.4)]}),
      ...ALT([['Perde: müşteri görmez', 'mavi', '@0:müşteri', '@1-4'], ['Perde aralandı!', 'pembe', '@1:aralarsa', '@1:işte-4'], ['Kilit: açamaz', 'yesil', '@1:işte', '@2-4'], ['Düğmeyi gizle: perde', 'mavi', '@2:gizlemek', '@2:kilit-4'], ['İşte yetki sor: kilit', 'yesil', '@2:kilit']]),
    ]}},
    {ad: 'firin1', gosteri: true, adim: 4, kurulum: KFIRIN, ortam: OFIRIN, duzen: 'oyun', on: 0.4, art: 1, c: [
      ['Fırında deneyelim. Kaan usta değil. Pencereyi açıyor, yalnız ekmek düğmesi var. Perde tamam.', null, 0.3],
      ['Ama hileli bir oyuncu, görmediği düğmenin paketini elle yollar. Fırın kapandı!', null, 0.6],
    ], i: [['@0:pencereyi', 'sohbetyaz', '!firin'], ['@0:ekmek', 'fare', 'panel:ui/ekmek'], ...BAS('@1', 'ui-kapat'), ['@1:hileli', 'sohbetyaz', '!hile'], ...BAS('@1:yollar', 'ui/kapat'), ['@1:kapandı', 'fare', 'defter']]},
    {ad: 'firin2', gosteri: true, adim: 4, kurulum: KFIRIN, panel: 'scripts/firin', ortam: {...OFIRIN, sira: 2}, duzen: 'esit', on: 0.4, art: 1, c: [
      ['Kilidi, işin yapıldığı yere koyuyorum. Basılan düğme bu mu, basan da usta mı?', null, 0.5],
      ['Kapatıp aynı paketi bir daha yolluyorum. Fırın açık kaldı!', null, 0.8],
    ], i: [['@0:kilidi', 'fare', `${SF}:if (ekran`], ['@0:düğme', 'degistir', SF, USTAMI, USTALI], ['@0!', 'isaret', `${SF}:&& ustaMi`, '@1-4'], ['@1', 'panelkapat'], ['@1:aynı', 'sohbetyaz', '!hile'], ...BAS('@1:yolluyorum', 'ui/kapat'), ['@1:açık', 'fare', 'defter'], ['@1!', 'kutla', 'oyun']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. yetkiliMi fonksiyonunu yaz, listede yalnız oyuncu olsun, küçük harfle.',
      'Onu iki yerde sor. Düğmeyi çizerken bir, düğmenin işinde iki. Ekmek düğmesi herkese açık kalsın.',
    ], i: [['@0:yaz', 'fare', 'editor'], ['@0:oyuncu', 'fare', 'metin'], ['@1:düğmeyi', 'fare', 'editor']]},
    // ---- 5: kendi projen ----
    {ad: 'duraklar', bolum: 'Kendi projeni kur', gosteri: true, adim: 5, kurulum: K5, ortam: O5, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Şimdi sıra senin projende. Yolda beş durak var. İskelet, bölge, kalıcı satır, pencere, yetki.',
      'Her durakta in ve oyna. Işık yanıyorsa yola devam et.',
      'Hepsini kurup en sonda denersen, beş ışık birden söner. Bozuk olan hangisi, bulamazsın.',
    ], perde: {gorsel: [
      GENIS('Beş durak', {ek: [[0, HAT], ['@0:iskelet', YAK(6)], ['@0:bölge', YAK(3)], ['@0:kalıcı', YAK(0)], ['@0:pencere', YAK(-3)], ['@0:yetki', YAK(-6)], ['@1-2', SONDUR], ['@1:oyna', YAK(6)], ['@1:devam', YAK(3)], ['@2:söner', SONDUR]],
        canlilar: [...TABELA([['İskelet', 6, {bas: '@0:iskelet'}], ['Bölge', 3, {bas: '@0:bölge'}], ['Kalıcı satır', 0, {bas: '@0:kalıcı'}], ['Pencere', -3, {bas: '@0:pencere'}], ['Yetki', -6, {bas: '@0:yetki'}]]), KIM('player', 'Sen', 8.4, 5.6, {yol: [[0, 8.4, 5.6], ['@1', 8.4, 5.6], ['@1:durakta', 6.5, 5.6], ['@1:yola', 6.5, 5.6], ['@1:et', 3.5, 5.6], ['@2', 3.5, 5.6], ['@2:denersen', -5.5, 5.6]], salla: ['@1:oyna', '@1!'], unlem: '@2:söner'})],
        parcacik: [PARLA('@1:oyna', 6.5, 65.8, 7.6), PARLA('@1:devam', 3.5, 65.8, 7.6), ...DX.map((x) => ['@2:söner', 'smoke', x + 0.5, 66, 7.8, 14, 0.3, 0.05])]}),
      ...ALT([['Beş durak, sırayla', 'sari', '@0:yolda', '@1-4'], ['Kur, oyna, yola devam', 'yesil', '@1:her', '@2-4'], ['Hangisi bozuk? Belli değil', 'pembe', '@2:söner']]),
    ]}},
    {ad: 'kopru', gosteri: true, adim: 5, kurulum: KDEDE, panel: 'dialogues', ortam: ODEDE, duzen: 'esit', on: 0.4, art: 1, c: [
      ['Balıkçı projesinin iskeleti. Dede hazır, görevi hazır, arada köprü yok. O köprü diyalogdur.', null, 0.3],
      ['Dedenin sözü, giriş düğümü o. Altına bir yanıt, yanıtın altına görev kutusu. Oklarla bağlıyorum.', null, 1.4],
      ['Dedenin etkileşimine de bu diyaloğu ekliyorum.', null, 0.8],
      ['Kapatıp dedeyi çağırıyorum. Konuştu, görevi verdi. İlk durağın ışığı yandı!', null, 0.5],
    ], i: [...BAS('@0:hazır', '+'), YZ('@0:arada', 'ad', 'balik_dert'), ...BAS('@0:köprü#2', 'tamam'), ...BAS('@1', 'dugum+', 'dugumtur/tepki'), YZ('@1:sözü', 'alan/metin', DSOZ[0]), ...BAS('@1:giriş', 'giris-yap'), ...BAS('@1:altına', 'dugum+', 'dugumtur/yanit'), YZ('@1:yanıt', 'alan/metin', DSOZ[1]), ...BAS('@1:altına#2', 'dugum+', 'dugumtur/gorev'), SEC('@1:görev', 'alan/gorev', 'balik_tut'), ...BAS('@1:oklarla', 'cikis/1', 'dugum/2', 'cikis/2', 'dugum/3'),
      ...BAS('@2-10', 'bolum/npcs', 'kayit/balik_dede'), ...BAS('@2:etkileşimine', 'sekme/5', 'alan/etkilesim'), ...BAS('@2:diyaloğu', 'blok+', 'tur/dialogue'), SEC('@2:ekliyorum', 'alan/ad', 'balik_dert'), ...BAS('@2!', 'bitti'), ['@3', 'panelkapat'], ['@3:dedeyi', 'sohbetyaz', SUM + 'balik_dede default 2.5 64 7'], ...BAS('@3:konuştu', 'npc/balik_dede'), ...BAS('@3:görevi', 'yanit/0'), ['@3!', 'kutla', 'oyun']]},
    {ad: 'pencere', gosteri: true, adim: 5, kurulum: KISKELE, panel: 'scripts/balik', ortam: OISKELE, duzen: 'esit', on: 0.4, art: 1, c: [
      ['Kalan duraklar scriptte. Bölgeye girince bir başlık, bir de defterde bir satır.', null, 0.4],
      ['Pencereyi kuruyorum, id verdiğim bir düğme koyuyorum, açıyorum. Düğmenin işi de alttaki fonksiyonda.', null, 0.6],
      ['Kapatıp iskeleye giriyorum, satır yazıldı. Komutumla pencere açıldı, düğme yemi verdi!', null, 0.6],
    ], i: [['@0:bölgeye', 'ekle', 4, YAN(GIR5)], ['@1', 'ekle', 20, YAN(PEN5)], ['@1:düğmenin', 'ekle', 33, YAN(DUG5)], ['@2', 'panelkapat'], ...BAS('@2:giriyorum', 'yer/0'), ['@2:satır', 'fare', 'defter'], ['@2:komutumla', 'sohbetyaz', '!balik'], ...BAS('@2:düğme', 'ui/yem'), ['@2!', 'fare', 'hotbar']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende, bu kez baştan sona. Boş meydan, Alan adlı bir bölge ve iskelet bir script seni bekliyor. Konu, adlar, sözler, ödül, hepsi senin.',
      'NPC koymak için alana yürü, sohbete eğik çizgi mp npc summon, yanına da kimliğini yaz.',
      'Acele yok, yaptıkların saklanıyor. Takılırsan ipucu iste, sıradaki tek işi söylerim.',
    ], i: [['@0:boş', 'fare', 'oyun'], ['@0:script', 'fare', 'editor'], ['@0:konu', 'fare', 'panel:bolum/npcs'], ['@1:sohbete', 'fare', 'metin']]},
    // ---- 6: bozma denemesi ----
    {ad: 'araba', bolum: 'Bozmayı dene', gosteri: true, adim: 6, kurulum: K6, ortam: O6, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Yeni arabayı satmadan evvel duvara çarptırırlar. Bozulacaksa burada bozulsun.',
      'Sen de projene dört soru sor. İki kez yaparsam? Eksi yazarsam? Boş bırakırsam? Tam ortasında çıkarsam?',
    ], perde: {gorsel: [
      GENIS('Deneme pisti', {gizle: '@1-4', ek: [[0, [...PIST, ...ARABA(7)]], ...PISTTE.map((x, i) => [`@0:satmadan+${i * 5}`, [...SOK(ARABA(x + 1)), ...ARABA(x)]])], canlilar: [KIM('villager', 'Usta', 7.6, 10.4, {salla: ['@0:satmadan', '@0:bozulacaksa']}), KIM('player', 'Sen', -7, 6.4, {unlem: '@0:duvara', el: 'paper', salla: ['@0:burada']})],
        parcacik: [DUMAN(`@0:satmadan+36`, -2.4, 65, 8.5, 40), [`@0:satmadan+36`, 'crit', -2.4, 65.4, 8.4, 40, 0.7, 0.4], [`@0:satmadan+44`, 'smoke', -1, 65.6, 8.4, 30, 0.6, 0.1], ['@0:bozulacaksa', 'smoke', -1, 65.6, 8.4, 30, 0.6, 0.1]]}),
      BY(0, 1920, 890, 'Bozulacaksa burada bozulsun', 104, 'pembe', '@0:bozulacaksa', '@1-4'),
      {t: 'maddeler', x: 260, y: 150, w: 1450, baslik: 'Dört soru', simge: 'numara', r: 'pembe', punto: 80, an: '@1', maddeler: [['İki kez yaparsam?', '@1:iki'], ['Eksi yazarsam?', '@1:eksi'], ['Boş bırakırsam?', '@1:boş'], ['Tam ortasında çıkarsam?', '@1:tam']]},
    ]}},
    {ad: 'cicek', gosteri: true, adim: 6, kurulum: KCICEK, ortam: OCICEK, duzen: 'esit', on: 0.4, art: 1, c: [
      ['Çiçekçide on altınım var. Eksi üç çiçek istiyorum. Altınım on üç oldu! Dükkân bana para verdi.', null, 0.4],
      ['Sayının altına bir bekçi koyuyorum. Bir ve üstü değilse, doğrusunu söyle ve dön.', null, 0.6],
      ['Kapatıp yine eksi yazıyorum, geçmedi. Harf yazıyorum, o da geçmedi. Altın yerinde duruyor!', null, 0.5],
    ], i: [['@0:eksi', 'sohbetyaz', '!cicek -3'], ['@0:altınım#2', 'fare', 'defter'], ['@1-18', 'panelac', 'scripts/cicek'], ['@1:sayının', 'ekle', 11, YAN(BEKCI6)], ['@2', 'panelkapat'], ['@2:eksi', 'sohbetyaz', '!cicek -3'], ['@2:harf', 'sohbetyaz', '!cicek elma'], ['@2:altın', 'fare', 'defter']]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende. Değirmende artık un satılıyor. Düzeltmeden boz. Sohbete ünlem un, boşluk, eksi elli yaz ve defterine bak.',
      'Sonra bekçini koy. Yalnız bir ve üstü tam sayı, en çok da parası kadar. Ekmek ise herkese bir kez.',
    ], i: [...KUTI('@0:sohbete'), ['@0:defterine', 'fare', 'defter'], ['@1:bekçini', 'fare', 'editor'], ['@1:ekmek', 'fare', 'metin']]},
    // ---- 7: soru ----
    {ad: 'soru', soru: 7, bolum: 'Bitti mi?', duzen: 'soru', on: 0.4, c: ['Kısa bir soru. Projen çalışıyor, içinden bir ses bir şey daha ekle diyor. Bittiğini nasıl anlarsın?']},
    // ---- 8: arkadaşının sunucusu ----
    {ad: 'pasta', bolum: 'Zor hali: başka sunucuda', gosteri: true, adim: 8, kurulum: K8, ortam: O8, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Arkadaşına doğum günü pastası götürüyorsun. Pasta kutuda. Mum, masa ve davetliler kutuda değil.',
      'Paket de öyle. Ses dosyası, sunucu ayarı ve dünyaya koydukların kutuya girmez, onları ayrıca taşırsın.',
      'Kendi defterini ise hiç götürme. Kırk bir çuval un, senin köyünün emeği.',
    ], perde: {gorsel: [
      GENIS('Arkadaşının evi', {gizle: '@1-4', bak: [[0, 0.5, 1.8, 0, 6]], ek: [[0, MASA], ['@0:mum', MASA2.slice(1)], ['@0:masa', MASA2]], canlilar: [KIM('player', 'Sen', 4.6, 7.2, {el: 'cake', salla: ['@0:götürüyorsun', '@0:kutuda']}), KIM('player', 'Arkadaşın', -5, 6.6, {bas: '@0:davetliler', unlem: '@0:davetliler', salla: ['@0:değil']})], parcacik: [PARLA('@0:kutuda', 3.5, 65.4, 7.8), DUMAN('@0:mum', -0.2, 64.8, 8.2), DUMAN('@0:masa', -3, 64.8, 8.2)]}),
      BY(0, 1920, 890, 'Kutuda: pasta', 104, 'yesil', '@0:kutuda', '@0:mum-4'), BY(0, 1920, 890, 'Kutuda değil: mum ve masa', 104, 'pembe', '@0:mum', '@1-4'),
      KAGIT(200, 150, 740, 'degirmen.zip', [['npcs', '@1'], ['dialogues', '@1+8'], ['quests', '@1+16'], ['scripts', '@1+24']], '@1'), KAGIT(1000, 150, 740, 'Ayrıca taşı', [['degirmen.ogg', '@1:ses'], ['Sohbet olayı', '@1:sunucu'], ['Değirmenci ve bölge', '@1:dünyaya']], '@1:ses'),
      BY(0, 1920, 800, 'Defterini götürme: 41 çuval', 104, 'pembe', '@2'),
    ]}},
    {ad: 'sira8', gorev: 8, duzen: 'esit', c: [
      'Sıra sende. Paketi seninki sunucusunda yap. Dört tür yazacaksın, npcs, dialogues, quests ve scripts.',
      'Paketi ve sesi arkadas sunucusuna kopyala. Orada içeri al, onayla. Sonra panelden sohbet olayını bağla ve komutu dene.',
    ], i: [['@0:seninki', 'fare', 'panel:snc/seninki'], ['@0:yap', 'fare', 'panel:snc/komut'], ['@1:arkadas', 'fare', 'panel:snc/arkadas'], ['@1:panelden', 'fare', 'metin']]},
    // ---- 9: kendi dünyanda ----
    {ad: 'sira9', bolum: 'Kendi oyununda yap', gorev: 9, duzen: 'soru', on: 0.4, c: [
      'Son görev burada değil, kendi dünyanda. On üç madde var, hepsini oynayarak işaretle.',
      'Son madde tanıtım yazın. Projeni hiç görmemiş biri, üç cümlede oynamak istesin. Liste bitince sertifikan açılır.',
    ], i: [['@0:madde', 'fare', 'madde-0'], ['@0:işaretle', 'isaret', 'madde-0'], ['@1:tanıtım', 'fare', 'madde-12']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kurulum: K6, ortam: O6, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Küçük seç, kâğıtta puanla. Durak durak kur, her durakta oyna.',
      'Kilidi sunucuya koy, sonra kendin bozmaya çalış.',
      'Biri senden yardım almadan oynayabiliyorsa, projen bitmiştir.',
    ], perde: {gorsel: OZET([['Küçük seç, kâğıtta puanla', '@0:küçük'], ['Kur, oyna, yola devam', '@0:durak'], ['Kilit sunucuda durur', '@1'], ['Kendin bozmayı dene', '@1:kendin'], ['Yardımsız oynanıyorsa bitti', '@2']])}},
    // ---- Mezuniyet ----
    {ad: 'mezuniyet', bolum: 'Mezuniyet', gosteri: true, adim: 6, kurulum: K6, ortam: O6, duzen: 'tahta', on: 0.7, art: 2.2, c: [
      'Şimdi sahneye gel. Yüz yirmi altı ders evvel buraya tek bir merhabayla girmiştin.',
      ['Bak kimler gelmiş. Köyün muhtarı, demirci Ayla, değirmenci, kedisini arayan nine. Hepsi seni alkışlıyor.', null, 0.6],
      ['Kırmızı satırlar gördün, okudun. Takıldın, yeniden denedin. Bunu sana kimse vermedi, sen kazandın.', null, 0.5],
      'Tebrikler, mezun oldun!',
    ], perde: {gorsel: [
      GENIS('Mezuniyet töreni', {saat: 11900, bak: [[0, 0.5, 0.6, 0, 3], ['@0:merhabayla', 0.5, 1.6, 0, 1], ['@1', 0.5, 3, 0, -1], ['@2', 0.5, 3, 0, -1], ['@2:sen', 0.5, 4.2, 0, -3], ['@3', 0.5, 4.2, 0, -3], ['@3!+30', 0.5, 3, 0, -3]], ek: [[0, SAHNE]],
        canlilar: [KIM('player', 'Sen', 0.5, 4.4, {y: 64, bit: '@0:merhabayla', yon: 0, yol: [[0, 0.5, 4.4], ['@0:sahneye', 0.5, 4.4], ['@0:merhabayla', 0.5, 7.4]]}), KIM('player', 'Sen', 0.5, 9.4, {y: 65, bas: '@0:merhabayla', bit: '@2:sen', salla: ['@1:alkışlıyor', '@2:okudun', '@2:denedin']}), KIM('player', 'Sen', 0.5, 9.4, {y: 65, bas: '@2:sen', el: 'paper', salla: ['@2:kazandın', '@3', '@3!', '@3!+20']}),
          ...[['villager', 'Muhtar', 5.6, '@1:muhtarı'], ['player', 'Ayla', 3.2, '@1:ayla'], ['villager', 'Değirmenci', -2.2, '@1:değirmenci'], ['villager', 'Nine', -4.6, '@1:nine'], ['ocelot', 'Kedi', -5.8, '@1:nine+10']].map(([tur, ad, x, an], i) => KIM(tur, ad, x, tur === 'ocelot' ? 8.8 : 10, {y: 65, bas: an, salla: [an, ...[0, 9, 18, 27].map((k) => `@1:alkışlıyor+${k + i}`), ...[0, 9, 18, 27, 36, 45].map((k) => `@3+${k + i}`)]}))],
        parcacik: [...['muhtarı', 'ayla', 'değirmenci', 'nine'].map((w, i) => DUMAN(`@1:${w}`, [5.6, 3.2, -2.2, -4.6][i], 66, 9.8, 12)), PARLA('@2:sen', 0.5, 67, 9), ...FISEK('@1:alkışlıyor', 5), ...FISEK('@1:alkışlıyor+14', -4), ...FISEK('@3', 0.5, 70), ...FISEK('@3:mezun', 6), ...FISEK('@3:mezun+10', -5), ...FISEK('@3!+6', 2, 70), ...FISEK('@3!+18', -2, 69), ...FISEK('@3!+30', 5, 70)], sohbet: [['@0:merhabayla', 'Merhaba!']]}),
      BY(0, 1920, 890, '126 ders, bir yolculuk', 104, 'sari', '@0:yüz', '@1-4'), BY(0, 1920, 890, 'Hepsi seni alkışlıyor!', 104, 'turuncu', '@1:hepsi', '@2-4'), BY(0, 1920, 890, 'Bunu sen kazandın', 104, 'mavi', '@2:sen', '@3-4'), BY(0, 1920, 880, 'Mezun oldun!', 140, 'yesil', '@3'),
      ...[[420, '@3'], [1500, '@3+8'], [960, '@3:mezun'], [600, '@3!+10'], [1320, '@3!+18']].map(([x, an]) => ({t: 'kutlama', x, y: 760, an})),
    ]}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1.2, c: ['Adını sertifika sayfasına yaz, belgeni indir. Bu yolu seninle yürümek çok güzeldi. Artık usta sensin. Emeğine sağlık, ikinci projende görüşürüz!'], i: [['@0:adını', 'kutla', 'oyun'], ['@0:emeğine', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {dogru: ['s1-dogru'], ipucu: ['s1-ipucu'], tasi: {0: 's1-degirmen', 1: 's1-boss', 2: 's1-zindan', 3: 's1-yirmi', 4: 's1-kosu', 5: 's1-ev', 6: 's1-kedi'}},
    2: {dogru: ['s2-dogru'], ipucu: ['s2-ipucu'], tasi: {0: 's2-boy', 1: 's2-usta', 2: 's2-sifir', 3: 's2-girince', 4: 's2-defter', 5: 's2-ekmek', 6: 's2-bitince'}},
    3: {
      dogru: ['s3-dogru'], goster: 's3-goster', baska: false, kod: {degirmen: M(DEG0), degirmen_plan: M(PLAN(...DOLU))},
      kilavuz: [{ad: 'k-panel', bitti: [ACIK, {kod: HEPSI3}]}, ...Object.keys(ALAN3).map((a) => ({ad: 'k3-' + a, bitti: {kod: YAZILI(a)}})), {ad: 'k-kaydet', bitti: SONRA}],
      durum: [
        {neden: 'plan scripti yok', ad: 's3-scriptyok'}, {neden: 'okunamıyor', ad: 's3-okunmuyor'},
        ...Object.keys(ALAN3).flatMap((a) => [{neden: a + ' karşısı boş', ad: 's3-' + a, iyi: true}, {neden: a + ' karşısında', ad: `s3-${a}yanlis`}]),
      ],
    },
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false, kod: {degirmen: M(DEG1)},
      kilavuz: [{ad: 'k-panel', bitti: [ACIK, {kod: 'yetkiliMi\\(p\\)\\).*yetkiliMi\\(p\\)\\)'}]}, {ad: 'k4-fonk', bitti: {kod: 'function yetkiliMi|yetkiliMi *='}}, {ad: 'k4-pencere', bitti: {kod: `yetkiliMi\\(p\\)[^;]*id\\(${Q}sifirla`}}, {ad: 'k4-kilit', bitti: {kod: `getLast\\(\\).*${Q}sifirla${Q}.*yetkiliMi\\(p\\)|yetkiliMi\\(p\\)[^;]*getLast\\(\\) *===? *${Q}sifirla`}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k4-dene', bitti: SONRA}],
      durum: ILK([
        {hata: 'oyunda', neden: 'yetkiliMi"? is not defined', ad: 's4-yazilmadi'}, {hata: 'oyunda', neden: 'YETKILILER"? is not defined', ad: 's4-listeyok'}, {hata: 'oyunda', neden: OYUNDA, ad: 's4-hata'},
        {neden: 'yetkiliMi"? is not defined', ad: 's4-yazilmadi'}, {neden: 'YETKILILER"? is not defined', ad: 's4-listeyok'}, {neden: 'hata verdi', ad: 's4-hata'}, {neden: 'açık bir pencere yok', ad: 's4-pencereyok'},
        {neden: 'sıfırlama düğmesini görmüyor', yok: `id\\(${Q}sifirla`, ad: 's4-silindi'}, {neden: 'sıfırlama düğmesini görmüyor', kod: `\\[ *${Q}oyuncu`, ad: 's4-harf'}, {neden: 'sıfırlama düğmesini görmüyor', ad: 's4-gormuyor'}, {neden: 'düğmeye bastı, un', ad: 's4-calismiyor'},
        {neden: 'ekranında duruyor', yok: 'yetkiliMi', ad: 's4-yok', iyi: true}, {neden: 'ekranında duruyor', kod: 'if *\\(yetkiliMi\\)', ad: 's4-parantez'}, {neden: 'ekranında duruyor', yok: SORAN, ad: 's4-cagir', iyi: true}, {neden: 'ekranında duruyor(?:.|\\n)*sahte paket', ad: 's4-herkes'}, {neden: 'ekranında duruyor', ad: 's4-perde', iyi: true},
        {neden: 'ekmek düğmesini de görmüyor', ad: 's4-ekmekgizli'}, {neden: 'sahte paket', ad: 's4-paket', iyi: true}, {neden: 'ekmek düğmesine bastı', ad: 's4-ekmek'},
      ]),
    },
    5: {
      dogru: ['s5-dogru'], goster: 's5-goster', baska: false, tani: {mainyok: 's5-hata', hata: 's5-hata', taninmadi: 's5-hata'},
      kilavuz: [
        {ad: 'k-panel', bitti: [ACIK, {kod: GBAG}]}, {ad: 'k5-npc', bitti: {kod: '"npcs":\\{"'}}, {ad: 'k5-gorunus', bitti: {kod: '"morph":"[^"]'}}, {ad: 'k5-diyalog', bitti: {kod: '"dialogues":\\{"'}}, {ad: 'k5-tepki', bitti: {kod: '"tur":"tepki"'}}, {ad: 'k5-girisd', bitti: {kod: '"ana":\\d'}}, {ad: 'k5-yanit', bitti: {kod: '"tur":"yanit"'}}, {ad: 'k5-ok', bitti: {kod: '"bag":\\[\\['}},
        {ad: 'k5-etki', bitti: {kod: DIYSEC}}, {ad: 'k5-gorev', bitti: {kod: '"(?:quests|chains)":\\{"'}}, {ad: 'k5-hedef', bitti: [{kod: '"hedefler":\\[\\{'}, {kod: '"chains":\\{"'}]}, {ad: 'k5-odul', bitti: {kod: KAZANC}}, {ad: 'k5-kutu', bitti: {kod: '"tur":"(?:gorev|zincir)"'}}, {ad: 'k5-gbag', bitti: {kod: GBAG}},
        {ad: 'k-kapat', bitti: [{acik: false}, {yapti: '^gorev:alindi:'}]}, {ad: 'k5-cagir', bitti: [{yapti: '^komut:/?mp npc summon'}, {yapti: '^npc:konus:'}, {yapti: '^gorev:alindi:'}]}, {ad: 'k5-al', bitti: {yapti: '^gorev:alindi:'}}, {ad: 'k5-bitir', bitti: {yapti: '^gorev:bitti:'}},
        {ad: 'k-panel', bitti: [ACIK, {kod: SORAN + '.*' + GIRIS5}]}, {ad: 'k5-giris', bitti: {kod: '"(?:giris|tik|cikis)":\\[\\{|"durumYaz":true'}}, {ad: 'k5-satir', bitti: {kod: YAZDI5}}, {ad: 'k5-pencere', bitti: {kod: 'openUI\\('}}, {ad: 'k5-dugme', bitti: {kod: `\\.id\\(${Q}`}}, {ad: 'k5-sohbet', bitti: {kod: '"player_\\w+":\\[\\{'}},
        {ad: 'k5-yetki', bitti: {kod: SORAN}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k5-gir', bitti: {yapti: '^bolge:gir:'}}, {ad: 'k5-son', bitti: SONRA},
      ],
      durum: ILK([
        {hata: 'oyunda', neden: 'main function|No such function|fonksiyonu yok', ad: 's5-fonk'}, {hata: 'oyunda', neden: OYUNDA, ad: 's5-hata'}, {hata: 'oyunda', kod: '\\.send\\w*\\(\\s*[\\p{L}_]+\\s*\\)', ad: 's5-hata'},
        {neden: 'main function|No such function|fonksiyonu yok', ad: 's5-fonk'}, {neden: 'hata verdi.*close quote', ad: 's5-tirnak'}, {neden: 'hata verdi.*(?:Expected|found)', ad: 's5-parantez'}, {neden: 'hata verdi', ad: 's5-hata'},
        {neden: 'hiç NPC yok', ad: 's5-npcyok', iyi: true}, {neden: 'konuşma açılmadı', yok: '"tur":"dialogue"', ad: 's5-etkilesim', iyi: true}, {neden: 'konuşma açılmadı', kod: '"dialogues":\\{\\}', ad: 's5-diyalogyok', iyi: true}, {neden: 'konuşma açılmadı', yok: DIYSEC, ad: 's5-diyalogsec'}, {neden: 'konuşma açılmadı', yok: '"tur":"tepki"', ad: 's5-tepkiyok', iyi: true}, {neden: 'konuşma açılmadı', kod: '"ana":null', ad: 's5-girisdugum'}, {neden: 'konuşma açılmadı', ad: 's5-konusma'},
        {neden: 'yanıt görev vermiyor', kod: '"quests":\\{\\}', ad: 's5-gorevyok', iyi: true}, {neden: 'yanıt görev vermiyor', yok: '"tur":"(?:gorev|zincir)"', ad: 's5-gorevkutu', iyi: true}, {neden: 'yanıt görev vermiyor', kod: '"tur":"gorev"[^}]*"gorev":""', ad: 's5-gorevsec'}, {neden: 'yanıt görev vermiyor', ad: 's5-bag'},
        {neden: 'görünüşü yok', ad: 's5-gorunus'}, {neden: 'görevin başlığı', ad: 's5-baslik'}, {neden: 'görevin hedefi', ad: 's5-hedef'}, {neden: 'öldürme hedefinde varlık', ad: 's5-varlik'}, {neden: 'öldürme hedefinde sayı', ad: 's5-sayi'}, {neden: 'kimlikli NPC', ad: 's5-kimlik'}, {neden: 'eşya seçilmemiş', ad: 's5-esya'}, {neden: 'tamam saymadı', ad: 's5-saymadi'}, {neden: 'teslim alan yok', ad: 's5-teslim'}, {neden: 'hiçbir şey kazanmıyor', ad: 's5-odul', iyi: true},
        {neden: 'Dünyada bölge yok', ad: 's5-bolgeyok'}, {neden: 'yapacağı bir iş yok', ad: 's5-girisbos', iyi: true}, {neden: 'Bölgeye girildi', kod: GIRIS5 + '"ad":""', ad: 's5-bolgesec'}, {neden: 'Bölgeye girildi', ad: 's5-sessiz'}, {neden: 'kendi satırı oluşmadı', ad: 's5-satir', iyi: true},
        {neden: 'yoldan pencere açılmadı', yok: 'createUI\\([^)]*\\)(?!\\\\n)', ad: 's5-pencereyok', iyi: true}, {neden: 'yoldan pencere açılmadı', yok: 'openUI\\(', ad: 's5-openui'}, {neden: 'yoldan pencere açılmadı', yok: '"player_\\w+":\\[\\{', ad: 's5-sohbetbag'}, {neden: 'yoldan pencere açılmadı', ad: 's5-komut'},
        {neden: 'id.si olan bir düğme yok', ad: 's5-id'}, {neden: 'hiçbir şey olmadı', ad: 's5-dugme'}, {neden: 'hiçbiri iş yapmadı', ad: 's5-isyok', iyi: true}, {neden: 'paketi elle yollayan', ad: 's5-paket'}, {neden: 'Misafir de yapabiliyor', ad: 's5-herkes', iyi: true},
        {neden: 'Bölgene gir', ad: 's5-gir', iyi: true}, {neden: 'görevi ondan al', ad: 's5-al', iyi: true}, {neden: 'bir kez bitir', ad: 's5-bitir', iyi: true},
      ]),
    },
    6: {
      dogru: ['s6-dogru'], goster: 's6-goster', baska: false, kod: {degirmen_bagis: M(BAGIS1)},
      kilavuz: [{ad: 'k6-boz', bitti: {yapti: '^sohbet:\\s*!un\\s*(?:-|0|$|[^\\d\\s])'}}, {ad: 'k-panel', bitti: [ACIK, {kod: 'if *\\([^{]*adet.*degirmen_ekmek|has\\(.*adet *[<>]'}]}, {ad: 'k6-bekci', bitti: {kod: 'if *\\([^;{]*adet'}}, {ad: 'k6-don', bitti: {kod: 'adet *[<>](?:(?!function giris).)*return;(?:(?!function giris).)*add\\('}}, {ad: 'k6-cok', bitti: {kod: `degirmen_altin${Q}\\)`}}, {ad: 'k6-ekmek', bitti: {kod: 'function giris.*(?:has|getNumber)\\('}}, {ad: 'k6-isaret', bitti: {kod: 'function giris.*(?:set\\w+|add)\\('}}, {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k6-dene', bitti: SONRA}],
      durum: ILK([
        {hata: 'oyunda', neden: OYUNDA, ad: 's6-hata'}, {neden: 'hata verdi|is not|undefined', ad: 's6-hata'},
        {neden: '^!un 5 yazıldı: altın 20, un 3\\.', ad: 's6-durdu'}, {neden: '^!un 5 yazıldı', ad: 's6-bes'}, {neden: '^Kalan 15', ad: 's6-hepsi'}, {neden: '^"!un -50" yazınca', ad: 's6-eksi', iyi: true}, {neden: '^"!un (?:0)?" yazınca|^"!un(?: beş)?" yazınca', ad: 's6-nan'}, {neden: '^"!un 1\\.5" yazınca', ad: 's6-kesir'}, {neden: 'hiçbir cevap görmedi', ad: 's6-cevapsiz'}, {neden: '5000 un aldı', ad: 's6-cok'},
        {neden: 'oyuncuda 0 ekmek', ad: 's6-ekmeksiz'}, {neden: 'dört kez girip', kod: 'function giris.*has\\(', ad: 's6-isaretsiz'}, {neden: 'dört kez girip', ad: 's6-ekmek', iyi: true}, {neden: 'Bir kez de kendin boz', ad: 's6-boz', iyi: true},
      ]),
    },
    7: {ipucu: ['s7-ipucu'], soru: ['s7-fikir', 's7-ben', 's7-dogru', 's7-kisa']},
    8: {
      dogru: ['s8-dogru'], goster: 's8-goster', baska: false,
      kilavuz: [
        {ad: 'k8-ac', bitti: [{panel: 'snc/komut'}, {kod: ONAYLI}]}, {ad: 'k8-paket', bitti: [{kod: ZIPSEN}, {kod: ZIPARK}]}, {ad: 'k8-kopya', bitti: [{kod: ZIPARK}, {panel: 'snc/panosil'}]}, {ad: 'k8-yapistir', bitti: {kod: ZIPARK}}, {ad: 'k8-ses', bitti: [{kod: SESARK}, {panel: 'snc/panosil'}]}, {ad: 'k8-sesyap', bitti: {kod: SESARK}}, {ad: 'k8-al', bitti: {kod: ALINDI}}, {ad: 'k8-onay', bitti: {kod: ONAYLI}},
        {ad: 'k8-panel', bitti: [{kod: OLAY8}, {panel: 'bolum/settings'}]}, {ad: 'k8-olay', bitti: {kod: OLAY8}}, {ad: 'k8-dene', bitti: SONRA},
      ],
      durum: ILK([
        {neden: 'defteri de gitmiş', ad: 's8-defter'}, {neden: '^degirmen\\.zip|eksik tür|onaysız', kod: KOMUTSUZ, ad: 's-komut'}, {neden: '^degirmen\\.zip', kod: SONK(EX + '\\S+ [^"]*,'), ad: 's8-virgul'}, {neden: '^degirmen\\.zip', kod: SONL('bir içerik türü değil'), ad: 's8-turadi'}, {neden: '^degirmen\\.zip', kod: ARKADA + 'degirmen\\.zip":\\{"zip"', ad: 's8-ziyer'}, {neden: '^degirmen\\.zip', kod: '"seninki":\\{.*"> (?:/)?' + IM, ad: 's8-evde'},
        {neden: '^degirmen\\.zip', kod: ZIPSEN, ad: 's8-kopyala', iyi: true}, {neden: '^degirmen\\.zip', kod: '"world/mappet-packs/[^"]+\\.zip"', ad: 's8-ad'}, {neden: '^degirmen\\.zip', ad: 's8-paket', iyi: true}, {neden: 'npcs, dialogues, quests, scripts\\.', kod: ZIPBOS, ad: 's8-burada'}, {neden: 'npcs, dialogues, quests, scripts\\.', kod: ADSIZ, ad: 's8-erken'}, {neden: 'npcs, dialogues, quests, scripts\\.', ad: 's8-al', iyi: true}, {neden: 'eksik tür', ad: 's8-eksik'},
        {neden: 'onaysız', kod: ADSIZ, ad: 's8-onayad'}, {neden: 'onaysız', ad: 's8-onay', iyi: true}, {neden: 'degirmen\\.ogg arkadas', ad: 's8-ses', iyi: true}, {neden: 'pencere açılmadı', kod: CHAT + '"ad":""', ad: 's8-sec'}, {neden: 'pencere açılmadı', kod: CHAT + '"fonksiyon":"(?!sohbet")', ad: 's8-fonk'}, {hata: 'oyunda', neden: 'main function|No such function|fonksiyonu yok', ad: 's8-fonk'}, {neden: 'pencere açılmadı', ad: 's8-olay', iyi: true}, {neden: 'bir kez kendin dene', ad: 's8-dene', iyi: true},
      ]),
    },
    9: {dogru: ['s9-dogru']},
  },
  tepki: {
    // ---- Ortak ----
    'k-panel': {c: ['Panel kapalı. Oyunun altındaki düğmeyle aç, kaldığın yerden sürdürelim.'], i: IS('@0:düğmeyle', 'panelAc')},
    'k-kapat': {c: ['Bu parça hazır. Paneli kapat, kendisi kaydolur. Sonra oyunda dene.'], i: IS('@0:kapat', 'kapat')},
    'k-kaydet': {c: ['Yedi boşluk da dolu. Kaydet düğmesine bas.'], i: IS('@0:kaydet', 'kaydet')},
    's-komut': {c: ['Konsol bu komutu tanımadı. Paket komutları mp pack diye başlar, onay mp security diye. Harflerine bak.'], i: [['@0:harflerine', 'fare', 'panel:snc/komut']]},
    // ---- 1. Konu ----
    's1-dogru': {c: ['Yedisi de yerinde! Bitmiş küçük proje, yarım kalmış büyük projeden her zaman iyidir.']},
    's1-ipucu': {c: ['Fikrin içindeki yerleri, görevleri ve sistemleri say. Hepsinden birer taneyse sığar.']},
    's1-degirmen': {c: ['Tek kişi, tek görev, tek pencere. Buna gerçekten iki akşamdan fazlası gerekir mi?']},
    's1-boss': {c: ['Bir heykeli ayağa kaldırmak kaç dersini aldı, hatırla. Burada üç tane var.']},
    's1-zindan': {c: ['Tek oda, tek iş, tek ödül. Planı yarım sayfa tutmaz. Bir daha düşün.']},
    's1-yirmi': {c: ['Bir görevi yazıp denemek bir saat sürse, yirmisi kaç akşam eder?']},
    's1-kosu': {c: ['Bir bitiş çizgisi, bir tablo, bir hakem. Say bakalım, çok mu?']},
    's1-ev': {c: ['Bu tek bir fikir gibi duruyor, ama içinde üç ayrı sistem saklı. Her biri ayrı bir proje.']},
    's1-kedi': {c: ['Bütün hikâye tek bir soruya bağlı. Kedi bulundu mu? Defterde bir satır yeter.']},
    // ---- 2. Plan ----
    's2-dogru': {c: ['İki eksik, tek satır kod yazılmadan yakalandı! Kâğıtta düzeltmek bir dakika sürer.']},
    's2-ipucu': {c: ['Her satıra şunu sor. Kötüye kullanan olursa ya da bir şey biterse ne olacağı yazıyor mu?']},
    's2-boy': {c: ['Bir kişi, bir görev, bir pencere. Az evvel böylesine iki akşam yeter demiştin.']},
    's2-usta': {c: ['Konuşan biri var, konuşması da bir göreve varıyor. Kopuk bir bağ görüyor musun?']},
    's2-sifir': {c: ['Bütün köyün ununu silen bir düğme bu. Kimin basabileceği planda yazıyor mu?']},
    's2-girince': {c: ['Yer oyuncuyu fark ediyor, köyün ununu da gösteriyor. Eksik kalan bir şey var mı?']},
    's2-defter': {c: ['Un bütün köyün ortak malı. Böyle bir sayı için sunucunun defteri uygun mu, bir düşün.']},
    's2-ekmek': {c: ['Köyde hiç un kalmadığını düşün. Düğmeye basılınca ne olacağı planda yazıyor mu?']},
    's2-bitince': {c: ['Görev bitince oyuncu da kazanıyor, köy de. Burada ters gidecek bir yer var mı?']},
    // ---- 3. Yedi parça ----
    's3-dogru': {c: ['Başkasının projesini baştan sona okudun! Eksik olan yetki. Şimdi onu ekleyeceğiz.'], i: [KUT]},
    'k3-npc': {c: ['NPC bölümüne geç. Listedeki kaydın adını, npc yazan satırın tırnaklarına yaz.'], i: [...IS('@0:bölümüne', 'bolum/npcs'), ['@0:adını', 'fare', 'panel:kayit/degirmen_usta']]},
    'k3-diyalog': {c: ['Aynı kayıtta davranış sekmesini aç. Etkileşim tetikleyicisi bir diyalog açıyor, onun adını al.'], i: [...IS('@0:davranış', 'sekme/5'), ['@0:etkileşim', 'fare', 'panel:alan/etkilesim']]},
    'k3-gorev': {c: ['Diyaloglar bölümünde o konuşmayı aç. Sarı görev kutusunun içindeki adı al.'], i: [...IS('@0:diyaloglar', 'bolum/dialogues'), ['@0:sarı', 'fare', 'panel:dugum/4']]},
    'k3-bolge': {c: ['Bölgeler bölümünde giriş tetikleyicisine bak. Oradaki fonksiyonun adı lazım.'], i: [...IS('@0:bölgeler', 'bolum/regions'), ['@0:giriş', 'fare', 'panel:alan/giris']]},
    'k3-kalici': {c: ['Kalanı degirmen scriptinde. getStates ile okunan satırın adını bul.'], i: [...IS('@0:scriptinde', 'bolum/scripts'), ['@0:satırın', 'fare', 'panel:kayit/degirmen']]},
    'k3-arayuz': {c: ['Aynı scriptte pencereyi kuran fonksiyonu ara. İçinde hem createUI hem openUI geçiyor.'], i: IS('@0:scriptte', 'kayit/degirmen')},
    'k3-yetki': {c: ['Son boşluk yetki. Scriptte oyuncunun adına bakan bir satır ara. Bulamazsan yok yaz.'], i: IS('@0:scriptte', 'kayit/degirmen')},
    's3-scriptyok': {c: ['Künye scripti gitmiş. Baştan kur düğmesine bas, bu kez yalnız boşlukları doldur.'], i: IS('@0:baştan', 'bastan')},
    's3-okunmuyor': {c: ['Künye okunamadı. Her ad çift tırnağın içinde durmalı, arkasındaki virgül de yerinde kalmalı.'], i: ED('@0:tırnağın')},
    's3-npc': {c: ['İlk boşluk npc. NPC listesindeki kaydın adını yaz.'], i: IS('@0:listesindeki', 'bolum/npcs')},
    's3-npcyanlis': {c: ['Panelde bu adda bir kişi yok. Oyunda görünen adı değil, NPC listesindeki kayıt adını yaz.'], i: IS('@0:listesindeki', 'bolum/npcs')},
    's3-diyalog': {c: ['Kişi tamam! Şimdi onun etkileşimine bak. Hangi diyaloğu açıyor?'], i: IS('@0:etkileşimine', 'bolum/npcs')},
    's3-diyalogyanlis': {c: ['Bu bir diyaloğun adı değil. NPC etkileşim tetikleyicisinde yazan adı al.'], i: IS('@0:tetikleyicisinde', 'bolum/npcs')},
    's3-gorev': {c: ['İki parça bulundu. O diyaloğun içindeki sarı kutu hangi görevi veriyor?'], i: IS('@0:diyaloğun', 'bolum/dialogues')},
    's3-gorevyanlis': {c: ['Oyuncunun gördüğü başlık değil, kaydın adı gerekiyor. Diyalogdaki görev kutusuna bak.'], i: IS('@0:diyalogdaki', 'bolum/dialogues')},
    's3-bolge': {c: ['Kişi, konuşma, görev tamam! Sıra bölgede. Girince hangi fonksiyon çalışıyor?'], i: IS('@0:bölgede', 'bolum/regions')},
    's3-bolgeyanlis': {c: ['Bölgenin kendi adını değil, giriş tetikleyicisinde çalışan fonksiyonu yaz.'], i: IS('@0:giriş', 'bolum/regions')},
    's3-kalici': {c: ['Bölge de bulundu. Un sayısı degirmen scriptinde hangi satırda saklanıyor?'], i: IS('@0:scriptinde', 'bolum/scripts')},
    's3-kaliciyanlis': {c: ['Penceredeki parçanın adı başka, defterdeki satırın adı başka. getNumber arkasındaki tırnağa bak.'.replace('getNumber', 'getStates')], i: IS('@0:tırnağa', 'bolum/scripts')},
    's3-arayuz': {c: ['Satır tamam. Şimdi pencereyi açan fonksiyonu bul. İçinde openUI geçiyor.'], i: IS('@0:fonksiyonu', 'bolum/scripts')},
    's3-arayuzyanlis': {c: ['O fonksiyon pencereyi kurmuyor. İçinde hem createUI hem openUI geçeni ara.'], i: IS('@0:ara', 'bolum/scripts')},
    's3-yetki': {c: ['Altı parça bulundu! Sonuncusu yetki. Scriptte bu kişi yapabilir mi diye soran bir satır var mı?'], i: IS('@0:scriptte', 'bolum/scripts')},
    's3-yetkiyanlis': {c: ['O ad, kime izin olduğunu sormuyor. Scriptte böyle bir satır yoksa karşısına yok yaz.'], i: ED('@0:karşısına')},
    's3-goster': {gosteri: true, kurulum: K3, panel: 'npcs/degirmen_usta', ortam: O3, duzen: 'esit', c: [
      ['Kişinin etkileşimi, degirmen dert diyaloğunu açıyor.', null, 0.2], ['Diyalogdaki kutu degirmen zombi görevini veriyor.', null, 0.2], ['Bölgeye girince karsila fonksiyonu çalışıyor.'.replace('karsila', 'karşıla'), null, 0.2], ['Üçünü künyeye yazıyorum. Kalanı değirmen scriptinden.', null, 0.6], ['Satır degirmen un, pencere pano aç. Yetki soran satır yok, karşısına yok yazıyorum.', null, 0.8],
    ], i: [...BAS('@0:etkileşimi', 'sekme/5', 'alan/etkilesim'), ['@0:diyaloğunu', 'fare', 'panel:alan/ad'], ...BAS('@1-10', 'bitti', 'bolum/dialogues', 'kayit/degirmen_dert', 'dugum/4'), ...BAS('@2-10', 'bolum/regions', 'alan/giris'), ['@2:fonksiyonu', 'fare', 'panel:alan/fonksiyon'], ...BAS('@3-14', 'bitti', 'bolum/scripts', 'kayit/degirmen_plan'),
      ...[0, 1, 2, 3].map((i) => ['@3:yazıyorum', 'degistir', i + 2, `${ALANLAR[i][0]}: ""`, `${ALANLAR[i][0]}: "${DOLU[i]}"`]), ...[4, 5].map((i) => ['@4:un', 'degistir', i + 2, `${ALANLAR[i][0]}: ""`, `${ALANLAR[i][0]}: "${DOLU[i]}"`]), ['@4:yetki', 'degistir', 8, 'yetki: ""', 'yetki: "yok"'], ...BAS('@4!', 'kaydet')]},
    // ---- 4. Yetki ----
    's4-dogru': {c: ['Yedi parça tamam! Düğme gizli, paket de geçmiyor. Perde de var, kilit de.'], i: [KUT]},
    'k4-fonk': {c: ['Scriptin en üstüne listeyi yaz, içinde yalnız oyuncu olsun. Altına yetkiliMi fonksiyonunu ekle, adı listede arasın.'], i: [['@0:üstüne', 'fare', '1:function'], ['@0:fonksiyonunu', 'fare', 'metin']]},
    'k4-pencere': {c: ['Soru hazır. Şimdi perde. Unu sıfırla düğmesini çizen satırın başına, yetkili mi koşulunu koy.'], i: ED('@0:satırın')},
    'k4-kilit': {c: ['Perde asıldı. Asıl kilit düğmenin işinde. Sıfırla koşulunu büyüt, basan yetkili mi diye de sorsun.'], i: ED('@0:koşulunu')},
    'k4-dene': {c: ['Sohbete ünlem değirmen yaz, iki düğmeyi de dene.'], i: KUTI('@0:sohbete')},
    's4-yazilmadi': {c: ['Soruyu sordun ama cevaplayacak fonksiyon yok. Scriptin en üstüne yetkiliMi fonksiyonunu yaz.'], i: IS('@0:üstüne', 'panelAc')},
    's4-listeyok': {c: ['Fonksiyon bir listeye bakıyor, o liste daha yazılmamış. En üste ekle, içinde oyuncu olsun.'], i: IS('@0:üste', 'panelAc')},
    's4-hata': {c: ['Script bir yerde takıldı. Parantezlere bak, oyuncu her iki fonksiyonda da en üstte alınıyor.'], i: IS('@0:parantezlere', 'panelAc')},
    's4-pencereyok': {c: ['Komut yazıldı, pencere hiç açılmadı. Koşul yalnız sıfırlama düğmesinin önünde dursun, pencerenin değil.'], i: IS('@0:koşul', 'panelAc')},
    's4-silindi': {c: ['Düğmeyi büsbütün silmişsin, yetkili de basamıyor. Geri koy, başına yetki koşulunu ekle.'], i: IS('@0:geri', 'panelAc')},
    's4-harf': {c: ['Listedeki adla oyuncunun adı tutmuyor. Listede küçük harfle dursun, oyuncunun adı da küçültülsün.'], i: IS('@0:listede#2', 'panelAc')},
    's4-gormuyor': {c: ['Yetkili olan sen bile düğmeyi görmüyorsun. Fonksiyon oyuncu adı için evet demeli.'], i: IS('@0:fonksiyon', 'panelAc')},
    's4-calismiyor': {c: ['Düğme görünüyor, basınca un sıfırlanmıyor. Düğmenin işindeki koşul, yetkili olana evet diyor mu?'], i: IS('@0:koşul', 'panelAc')},
    's4-yok': {c: ['Şu an herkes köyün ununu silebiliyor. Scriptin en üstüne yetkiliMi fonksiyonunu yazarak başla.'], i: IS('@0:üstüne', 'panelAc')},
    's4-parantez': {c: ['Fonksiyonun adını yazdın ama çağırmadın. Arkasına parantez aç, içine oyuncuyu koy.'], i: IS('@0:parantez', 'panelAc')},
    's4-cagir': {c: ['Soru yazıldı, güzel! Ama daha kimse sormuyor. Düğmeyi çizen satırda çağır.'], i: IS('@0:satırda', 'panelAc')},
    's4-herkes': {c: ['Soru soruluyor ama Ece de geçiyor. Listede yalnız oyuncu olsun, fonksiyon ötekilere hayır desin.'], i: IS('@0:listede', 'panelAc')},
    's4-perde': {c: ['Kilit sağlam, paket geçmedi! Şimdi perde. Düğmeyi yalnız yetkiliye çiz.'], i: IS('@0:düğmeyi', 'panelAc')},
    's4-ekmekgizli': {c: ['Ekmek düğmesi de perdenin arkasında kalmış. Koşul yalnız sıfırlama düğmesini sarsın.'], i: IS('@0:koşul', 'panelAc')},
    's4-paket': {c: ['Perde tamam, kilit yok! Ece görmediği düğmenin paketini yolladı. Düğmenin işinde de yetkiyi sor.'], i: IS('@0:işinde', 'panelAc')},
    's4-ekmek': {c: ['Sıfırlama kilitli, ama Ece ekmek de alamıyor. Yetkiyi yalnız sıfırlamanın koşulunda sor.'], i: IS('@0:yalnız', 'panelAc')},
    's4-goster': {gosteri: true, kurulum: K4, panel: 'scripts/degirmen', ortam: O4, duzen: 'esit', c: [
      ['En üste listeyi ve soruyu yazıyorum.', null, 0.6], ['Pencerede perde. Düğmeyi yalnız yetkiliye çiziyorum.', null, 0.6], ['Düğmenin işinde de kilit, aynı soru.', null, 0.6], ['Kapatıp deniyorum. Ben yetkiliyim, un sıfırlandı.', null, 1.4],
    ], i: [['@0:listeyi', 'degistir', 1, 'function karsila(c)', [...YETKI, '', 'function karsila(c)'].join('\n')], ['@1:düğmeyi', 'degistir', DEG0.indexOf('    ' + SIFIR) + 1 + YETKI.length + 1, '    kutu.button("§cUnu', '\n    if (yetkiliMi(p)) kutu.button("§cUnu'], ['@2:kilit', 'degistir', DEG1.indexOf('    ' + KILIT1) + 1, KILIT0, KILIT1], ['@3', 'panelkapat'], ['@3:deniyorum', 'sohbetyaz', '!degirmen'], ...BAS('@3:yetkiliyim', 'ui/sifirla'), ['@3:un', 'fare', 'defter']]},
    // ---- 5. Kendi projen ----
    's5-dogru': {c: ['Bu senin projen! Konusu, adları, sözleri sana ait. Yedi parçası da birlikte çalışıyor!'], i: [KUT, ['@0:yedi', 'kutla', 'oyun']]},
    'k5-npc': {c: ['İskeletle başla. NPC bölümünde artıya bas, kişine kısa bir kimlik ver. Türkçe harf ve boşluk olmasın.'], i: [...IS('@0:bölümünde', 'bolum/npcs'), ['@0:artıya', 'fare', 'panel:+']]},
    'k5-gorunus': {c: ['Kişin var ama görünmez. Genel sekmesindeki listeden ona bir görünüş seç.'], i: [...IS('@0:genel', 'sekme/0'), ['@0:görünüş', 'fare', 'panel:alan/morph']]},
    'k5-diyalog': {c: ['Kişin hazır. Diyaloglar bölümüne geç, artıyla yeni bir konuşma aç.'], i: [...IS('@0:diyaloglar', 'bolum/dialogues'), ['@0:artıyla', 'fare', 'panel:+']]},
    'k5-tepki': {c: ['Düğüm ekle, türü tepki olsun. Kişinin derdini oraya yaz.'], i: IS('@0:düğüm', 'dugum+')},
    'k5-girisd': {c: ['Kişinin sözünü seç, giriş düğümü yap. Konuşma oradan başlar.'], i: [['@0:seç', 'fare', 'panel:dugum/1'], ...IS('@0:giriş', 'giris-yap')]},
    'k5-yanit': {c: ['Şimdi oyuncunun cevabı. Sözü seç, altına bir yanıt düğümü ekle.'], i: [['@0:sözü', 'fare', 'panel:dugum/1'], ...IS('@0:yanıt', 'dugum+')]},
    'k5-ok': {c: ['İki kutu bağsız duruyor. Sözün altındaki yuvarlağa, sonra yanıta bas.'], i: [...IS('@0:yuvarlağa', 'cikis/1'), ['@0:yanıta', 'fare', 'panel:dugum/2']]},
    'k5-etki': {c: ['Konuşma hazır. Kişine dön, davranış sekmesinde etkileşim tetikleyicisine bu diyaloğu ekle.'], i: [...IS('@0:kişine', 'bolum/npcs'), ['@0:davranış', 'fare', 'panel:sekme/5'], ['@0:etkileşim', 'fare', 'panel:alan/etkilesim']]},
    'k5-gorev': {c: ['Sıra görevde. Görevler bölümünde artıya bas, kimlik ver, bir başlık yaz.'], i: [...IS('@0:görevler', 'bolum/quests'), ['@0:artıya', 'fare', 'panel:+'], ['@0:başlık', 'fare', 'panel:alan/baslik']]},
    'k5-hedef': {c: ['Göreve bir hedef ekle. Öldürme için zombi ve üç yaz, ya da bir eşya toplat.'], i: IS('@0:hedef', 'hedef+/oldur')},
    'k5-odul': {c: ['Hedef tamam. Aşağıda ödül eşyası ekle, emeğin karşılığı olsun.'], i: IS('@0:ödül', 'oduller+')},
    'k5-kutu': {c: ['Görevi sunan biri lazım. Diyalogda yanıtı seç, altına görev düğümü ekle, listeden görevini seç.'], i: [...IS('@0:diyalogda', 'bolum/dialogues'), ['@0:yanıtı', 'fare', 'panel:dugum/2'], ['@0:düğümü', 'fare', 'panel:dugum+']]},
    'k5-gbag': {c: ['Görev kutusu boşta duruyor. Yanıtın yuvarlağına, sonra görev kutusuna bas.'], i: IS('@0:yuvarlağına', 'cikis/2')},
    'k5-cagir': {c: ['İskelet hazır! Sohbete eğik çizgi mp npc summon, boşluk, kişinin kimliğini yaz.'], i: KUTI('@0:sohbete')},
    'k5-al': {c: ['Kişine sağ tıkla, yanıtını seç ve görevi kabul et.'], i: [['@0:kişine', 'fare', 'oyun']]},
    'k5-bitir': {c: ['Görev sende. Zombi istediysen canavar çağır düğmesi iki tane getirir. Bitince kişine dön, teslim et.'], i: [...IS('@0:canavar', 'canavar'), ['@0:düğmesi', 'fare', 'panel:vur']]},
    'k5-giris': {c: ['İkinci durak bölge. Alan bölgesinin giriş tetikleyicisine scriptini ekle, fonksiyonuna giris yaz.'], i: [...IS('@0:bölge', 'bolum/regions'), ['@0:giriş', 'fare', 'panel:alan/giris']]},
    'k5-satir': {c: ['Üçüncü durak kalıcı satır. giris fonksiyonunda bir başlık göster, getStates ile de deftere bir satır yaz.'], i: IS('@0:fonksiyonunda', 'bolum/scripts')},
    'k5-pencere': {c: ['Dördüncü durak pencere. Pencere fonksiyonunda createUI ile kur, bir düğme koy, openUI ile aç.'], i: IS('@0:fonksiyonunda', 'bolum/scripts')},
    'k5-dugme': {c: ['Düğmene bir id ver. Adsız düğme, basıldığını sunucuya söyleyemez.'], i: IS('@0:düğmene', 'bolum/scripts')},
    'k5-sohbet': {c: ['Pencereyi açacak komut lazım. Sunucu ayarlarında oyuncu sohbet mesajına scriptini ekle, fonksiyonu sohbet.'], i: [...IS('@0:sunucu', 'bolum/settings'), ['@0:sohbet', 'fare', 'panel:kayit/player_chat']]},
    'k5-yetki': {c: ['Son durak yetki. Yalnız senin yapabileceğin bir iş seç, işin başında yetkiliMi diye sor.'], i: IS('@0:sor', 'bolum/scripts')},
    'k5-gir': {c: ['Alana gir düğmesiyle bölgene yürü.'], i: IS('@0:düğmesiyle', 'yer/0')},
    'k5-son': {c: ['Parçaların hepsi yerinde görünüyor. Sayfadaki denetim listesine bak, ilk kırmızı satır sıradaki işin.'], i: [['@0:listesine', 'fare', 'denetim']]},
    's5-fonk': {c: ['Tetikleyici, scriptte olmayan bir işi arıyor. Fonksiyon kutusuna, scriptteki fonksiyonun adını harfi harfine yaz.'], i: IS('@0:kutusuna', 'panelAc')},
    's5-hata': {c: ['Scriptin bir satırda takıldı. Hata yazısı sana satırı söylüyor. Oradaki adlara ve parantezlere bak.'], i: IS('@0:satırda', 'bolum/scripts')},
    's5-tirnak': {c: ['Bir yazının tırnağı kapanmamış. Hata yazısındaki satıra git, yazının sonuna çift tırnak koy.'], i: IS('@0:satıra', 'bolum/scripts')},
    's5-parantez': {c: ['Bir parantez eksik ya da fazla kalmış. Hata yazısındaki satıra, bir de onun üstündekine bak.'], i: IS('@0:satıra', 'bolum/scripts')},
    's5-npcyok': {c: ['Projende konuşacak biri yok daha. İskeletle başla, NPC bölümünde artıya bas.'], i: IS('@0:bölümünde', 'bolum/npcs')},
    's5-etkilesim': {c: ['Kişin doğdu! Ama susuyor. Bir diyalog kur, sonra kişinin etkileşimine ekle.'], i: IS('@0:diyalog', 'bolum/dialogues')},
    's5-diyalogyok': {c: ['Etkileşim bir diyalog arıyor, panelde hiç diyalog yok. Diyaloglar bölümünde bir tane kur.'], i: IS('@0:diyaloglar', 'bolum/dialogues')},
    's5-diyalogsec': {c: ['Diyaloğun var, kişin onu tanımıyor. Etkileşim tetikleyicisinde listeden kendi diyaloğunu seç.'], i: IS('@0:etkileşim', 'bolum/npcs')},
    's5-tepkiyok': {c: ['Kişin konuşmaya hazır, sözü yok. Diyaloğuna bir tepki düğümü ekle.'], i: IS('@0:diyaloğuna', 'bolum/dialogues')},
    's5-girisdugum': {c: ['Konuşma nereden başlayacağını bilmiyor. Diyalogda ilk sözü seç, giriş düğümü yap.'], i: IS('@0:giriş', 'bolum/dialogues')},
    's5-konusma': {c: ['Sağ tıklayınca konuşma açılmıyor. Giriş düğümü bir tepkiye varıyor mu, etkileşimde doğru diyalog mu seçili?'], i: IS('@0:giriş', 'bolum/dialogues')},
    's5-gorevyok': {c: ['Kişin konuşuyor! Şimdi ona bir iş lazım. Görevler bölümünde bir görev kur.'], i: IS('@0:görevler', 'bolum/quests')},
    's5-gorevkutu': {c: ['Görevin var, onu veren yok. Diyalogda bir yanıtın altına görev düğümü ekle.'], i: IS('@0:diyalogda', 'bolum/dialogues')},
    's5-gorevsec': {c: ['Görev kutusu eklenmiş, içi boş. Listeden kendi görevini seç.'], i: IS('@0:listeden', 'bolum/dialogues')},
    's5-bag': {c: ['Görev kutusu hiçbir yanıta bağlı değil. Yanıtın yuvarlağına bas, sonra görev kutusuna.'], i: IS('@0:yuvarlağına', 'bolum/dialogues')},
    's5-gorunus': {c: ['Kişin orada, ama kimse onu göremez. NPC kaydının genel sekmesinden bir görünüş seç.'], i: IS('@0:genel', 'bolum/npcs')},
    's5-baslik': {c: ['Görev veriliyor! Ama adı yok, oyuncu günlükte boş satır görür. Bir başlık yaz.'], i: IS('@0:başlık', 'bolum/quests')},
    's5-hedef': {c: ['Görevin adı var, yapılacak işi yok. Bir öldürme ya da toplama hedefi ekle.'], i: IS('@0:hedefi', 'bolum/quests')},
    's5-varlik': {c: ['Hedef eklendi, kimi sayacağı boş. Varlık listesinden seç, mesela zombi.'], i: IS('@0:varlık', 'bolum/quests')},
    's5-sayi': {c: ['Hedefin sayısı sıfır duruyor. Kaç tane olacağını yaz, üç iyi bir başlangıç.'], i: IS('@0:kaç', 'bolum/quests')},
    's5-kimlik': {c: ['Görev panelde olmayan bir kişiyi arıyor. Eşleşen NBT kutusundaki kimlik, NPC kaydının adıyla aynı olmalı.'.replace('NBT', 'en-be-te')].map((x) => [x.replace('en-be-te', 'NBT'), x.replace('en-be-te', 'en be te')]), i: IS('@0:eşleşen', 'bolum/quests')},
    's5-esya': {c: ['Toplama hedefi var, ne toplanacağı boş. Hedefte bir eşya seç.'], i: IS('@0:eşya', 'bolum/quests')},
    's5-saymadi': {c: ['Hedef yapıldı ama görev saymadı. Eşleşen NBT kutusunu boşalt ya da kimliğini düzelt.'].map((x) => [x, x.replace('NBT', 'en be te')]), i: IS('@0:kutusunu', 'bolum/quests')},
    's5-teslim': {c: ['Görev bitti, teslim alan yok. Görevi, yanıtın altındaki görev düğümü versin. O düğüm teslim de alır.'], i: IS('@0:görevi', 'bolum/dialogues')},
    's5-odul': {c: ['Görev alınıyor ve bitiyor! Ama oyuncu hiçbir şey kazanmıyor. Göreve bir ödül ekle.'], i: IS('@0:ödül', 'bolum/quests')},
    's5-bolgeyok': {c: ['Meydandaki bölge kaybolmuş. Baştan kur onu geri getirir, ama kurduklarını da siler. Yeni bir bölge koyabiliyorsan onu dene.'], i: IS('@0:baştan', 'bolum/regions')},
    's5-girisbos': {c: ['İskelet ayakta, ilk ışık yandı! Bölge ise uyuyor. Giriş tetikleyicisine scriptini bağla, fonksiyonu giris.'], i: IS('@0:giriş', 'bolum/regions')},
    's5-bolgesec': {c: ['Girişe script eklenmiş ama hangisi olduğu boş. Listeden kendi scriptini seç.'], i: IS('@0:listeden', 'bolum/regions')},
    's5-sessiz': {c: ['Bölgeye girildi, hiçbir şey olmadı. giris fonksiyonunun içine bir başlık ya da mesaj yaz.'], i: IS('@0:fonksiyonunun', 'bolum/scripts')},
    's5-satir': {c: ['Bölge seni fark etti! Şimdi hatırlasın. getStates ile deftere kendi önekinle başlayan bir satır yaz.'], i: IS('@0:deftere', 'bolum/scripts')},
    's5-pencereyok': {c: ['Projen artık hatırlıyor! Dördüncü durak pencere. createUI ile kur, düğme koy, openUI ile aç.'], i: IS('@0:pencere', 'bolum/scripts')},
    's5-openui': {c: ['Pencere kuruldu, oyuncuya gösterilmedi. Fonksiyonun sonuna openUI satırını ekle.'], i: IS('@0:sonuna', 'bolum/scripts')},
    's5-sohbetbag': {c: ['Pencere hazır, onu açan yok. Sunucu ayarlarında oyuncu sohbet mesajını sohbet fonksiyonuna bağla.'], i: IS('@0:sunucu', 'bolum/settings')},
    's5-komut': {c: ['Komut yazıldı, pencere gelmedi. Sohbet fonksiyonunda komutunu tanıyan bir koşul, içinde de pencereyi çağıran satır olsun.'], i: IS('@0:fonksiyonunda', 'bolum/scripts')},
    's5-id': {c: ['Pencere açılıyor! Ama düğmenin kimliği yok, basınca sunucuya haber gitmez. Düğmeye bir id ver.'], i: IS('@0:düğmeye', 'bolum/scripts')},
    's5-dugme': {c: ['Düğmeye basılıyor, hiçbir şey olmuyor. Koşuldaki yazı, düğmenin id yazısıyla aynı mı?'], i: IS('@0:koşuldaki', 'bolum/scripts')},
    's5-isyok': {c: ['Pencere çalışıyor! Sıra yetkide. Bir komut ya da düğme, deftere yazsın ya da eşya versin. Yalnız sen yapabil.'], i: IS('@0:komut', 'bolum/scripts')},
    's5-herkes': {c: ['Işıkların dördü yandı! Ama Misafir de her işi yapabiliyor. Bir işi yöneticiye ayır, başında yetkiliMi diye sor.'], i: IS('@0:başında', 'bolum/scripts')},
    's5-paket': {c: ['Perde var, kilit yok. Misafir görmediği düğmenin paketini yolladı. Düğmenin işinde de yetkiliMi diye sor.'], i: IS('@0:işinde', 'bolum/scripts')},
    's5-gir': {c: ['Yedi parça da çalışıyor! Şimdi kendin oyna. Paneli kapat ve bölgene gir.'], i: [['@0:oyna', 'fare', 'panel:kapat'], ...IS('@0:bölgene', 'yer/0')]},
    's5-al': {c: ['Bölgen seni karşıladı. Sohbete eğik çizgi mp npc summon ve kimliğini yaz, kişinle konuş, görevi al.'], i: KUTI('@0:sohbete')},
    's5-bitir': {c: ['Kendi görevin günlüğünde duruyor! Şimdi onu bitir, kişine dön ve teslim et.'], i: [['@0:bitir', 'fare', 'oyun']]},
    's5-goster': {gosteri: true, kurulum: K5, panel: 'scripts/proje', ortam: O5, duzen: 'esit', c: [
      ['Aklıma bir gece bekçisi geldi. Scriptin adı bekçi olsun, içi de bu.', null, 1.2],
      ['Görev, gece nöbeti. Üç zombi, ödülü iki zümrüt.', null, 1.8],
      ['Bekçinin sözü, iki yanıt, birinin altında görev kutusu. Hepsini oklarla bağlıyorum.', null, 3],
      ['Kişi, bekçinin kendisi. Görünüşü muhafız, etkileşimi bu konuşma.', null, 2.4],
      ['Bölgenin girişini ve sohbet olayını scripte bağlıyorum.', null, 2.4],
      ['Kapatıp oynuyorum. Yer adını söyledi, bekçi görevi verdi, komutla pencere de açıldı. Sen kendi fikrini kur!', null, 2.2],
    ], i: [...BAS('@0:adı', 'adlandir'), YZ('@0:adı', 'ad', 'bekci', 5), ...BAS('@0:olsun', 'tamam'), ['@0:içi', 'kod', BEKCI], ...BAS('@1:gece', 'bolum/quests', '+'), YZ('@1:gece', 'ad', 'bekci_nobet'), ...BAS('@1:gece', 'tamam'), YZ('@1:gece', 'alan/baslik', '§6Gece Nöbeti'), ...BAS('@1:üç', 'hedef+/oldur'), SEC('@1:üç', 'hedef/0/alan/varlik', 'minecraft:zombie'), YZ('@1:üç', 'hedef/0/alan/n', '3', 1), ...BAS('@1:ödülü', 'oduller+'), SEC('@1:ödülü', 'oduller/0/id', 'emerald'), YZ('@1:ödülü', 'oduller/0/n', '2', 1),
      ...BAS('@2:sözü', 'bolum/dialogues', '+'), YZ('@2:sözü', 'ad', 'bekci_dert'), ...BAS('@2:sözü', 'tamam', 'dugum+', 'dugumtur/tepki'), YZ('@2:sözü', 'alan/metin', BSOZ[0]), ...BAS('@2:sözü', 'giris-yap'), ...BSOZ.slice(1).flatMap((m) => [...BAS('@2:iki', 'dugum/1', 'dugum+', 'dugumtur/yanit'), YZ('@2:iki', 'alan/metin', m)]), ...BAS('@2:görev', 'dugum/2', 'dugum+', 'dugumtur/gorev'), SEC('@2:görev', 'alan/gorev', 'bekci_nobet'), ...BAS('@2:oklarla', 'cikis/1', 'dugum/2', 'cikis/1', 'dugum/3', 'cikis/2', 'dugum/4'),
      ...BAS('@3:kendisi', 'bolum/npcs', '+'), YZ('@3:kendisi', 'ad', 'bekci_usta'), ...BAS('@3:kendisi', 'tamam'), SEC('@3:görünüşü', 'alan/morph', FRED('muhafiz')), ...BAS('@3:etkileşimi', 'sekme/5', 'alan/etkilesim', 'blok+', 'tur/dialogue'), SEC('@3:etkileşimi', 'alan/ad', 'bekci_dert'), ...BAS('@3:etkileşimi', 'bitti'),
      ...BAS('@4:girişini', 'bolum/regions', 'alan/giris', 'blok+', 'tur/script'), SEC('@4:girişini', 'alan/ad', 'bekci'), YZ('@4:girişini', 'alan/fonksiyon', 'giris'), ...BAS('@4:sohbet', 'bitti', 'bolum/settings', 'kayit/player_chat', 'tetik/player_chat', 'blok+', 'tur/script'), SEC('@4:olayını', 'alan/ad', 'bekci'), YZ('@4:olayını', 'alan/fonksiyon', 'sohbet'), ...BAS('@4:bağlıyorum', 'bitti'),
      ['@5', 'panelkapat'], ...BAS('@5:oynuyorum', 'yer/0'), ['@5:söyledi', 'sohbetyaz', SUM + 'bekci_usta'], ...BAS('@5:bekçi', 'npc/bekci_usta'), ...BAS('@5:görevi', 'yanit/0', 'gorev/bekci_nobet', 'konusma/kapat'), ['@5:pencere', 'sohbetyaz', '!bekci']]},
    // ---- 6. Bozma ----
    's6-dogru': {c: ['Dört sorunun hepsi cevaplandı! Artık projene kötü niyetli bir oyuncunun gözüyle de bakıyorsun.'], i: [KUT]},
    'k6-boz': {c: ['Koddan evvel boz. Sohbete ünlem un, boşluk, eksi elli yaz. Sonra defterine bak.'], i: [...KUTI('@0:sohbete'), ['@0:defterine', 'fare', 'defter']]},
    'k6-bekci': {c: ['Adet satırının altına bekçiyi koy. Birden küçükse, tam sayı değilse ya da paradan çoksa yakalasın.'], i: ED('@0:adet')},
    'k6-don': {c: ['Bekçi yakalıyor, sırada ne yapacağı var. Doğru kullanımı yaz, sonra return ile dön.'], i: ED('@0:doğru')},
    'k6-cok': {c: ['Bekçi parayı da sorsun. Adet, defterdeki altından büyük olmasın.'], i: ED('@0:parayı')},
    'k6-ekmek': {c: ['Un tamam. Sıra ekmekte. giris fonksiyonunda, daha evvel aldıysa dön.'], i: ED('@0:fonksiyonunda')},
    'k6-isaret': {c: ['Soruyorsun ama kimse yazmıyor. Ekmeği vermeden hemen evvel deftere işareti yaz.'], i: ED('@0:deftere')},
    'k6-dene': {c: ['Aynı saldırıları bir daha dene. Sonra değirmene birkaç kez gir çık.'], i: [['@0:saldırıları', 'fare', 'sohbetKutusu'], ...IS('@0:değirmene', 'yer/0')]},
    's6-eksi': {c: ['Eksi elli un aldın, altının arttı! Dükkân soyuluyor. Adet satırının altına bir bekçi koy.'], i: [['@0:altının', 'fare', 'defter'], ...IS('@0:bekçi', 'panelAc')]},
    's6-nan': {c: ['Eksi geçmiyor! Ama sayı yerine yazı gelince defter bozuluyor. Sıfırdan küçük mü yerine, bir ve üstü değilse diye sor.'], i: IS('@0:sor', 'panelAc')},
    's6-kesir': {c: ['Eksi de yazı da geçmiyor. Bir buçuk un ise alınabiliyor. Sayıyı, aşağı yuvarlanmış hâliyle karşılaştır.'], i: IS('@0:karşılaştır', 'panelAc')},
    's6-cok': {c: ['Yirmi altını olan, beş bin un aldı. Bekçin, adet paradan büyük mü diye de sorsun.'], i: IS('@0:bekçin', 'panelAc')},
    's6-cevapsiz': {c: ['Bekçi durduruyor ama susuyor, oyuncu bozuldu sanır. Dönmeden evvel doğru kullanımı yaz.'], i: IS('@0:dönmeden', 'panelAc')},
    's6-durdu': {c: ['Bekçi beş un isteyeni de çevirdi. Koşul ters dönmüş olabilir, yalnız yanlış sayılar yakalansın.'], i: IS('@0:koşul', 'panelAc')},
    's6-bes': {c: ['Beş un alınca hesap tutmuyor. Altın beş azalacak, un beş artacak. O iki satır yerinde mi?'], i: IS('@0:satır', 'panelAc')},
    's6-hepsi': {c: ['Parasının tamamını harcayamıyor. Büyük ya da eşit değil, yalnız büyükse çevir.'], i: IS('@0:büyükse', 'panelAc')},
    's6-ekmek': {c: ['Un dükkânı sağlam! Ekmek ise her girişte yeniden geliyor. giris fonksiyonunda sor, işaretle, sonra ver.'], i: IS('@0:sor', 'panelAc')},
    's6-isaretsiz': {c: ['Aldı mı diye soruyorsun, aldığını yazan yok. Sorduğun satırı, ekmekten evvel deftere yaz.'], i: IS('@0:deftere', 'panelAc')},
    's6-ekmeksiz': {c: ['Bu kez hiç ekmek gelmedi. İlk gelen alabilsin, yalnız ikinci gelişte dönsün.'], i: IS('@0:ilk', 'panelAc')},
    's6-boz': {c: ['Kod sağlam görünüyor. İnanma, dene! Sohbete ünlem un, boşluk, eksi elli yaz.'], i: KUTI('@0:sohbete')},
    's6-hata': {c: ['Script bir satırda takıldı. Hata yazısı sana satırı söylüyor, oradaki ada bak. Paranın adı degirmen_altin.'], i: IS('@0:satırı', 'panelAc')},
    's6-goster': {gosteri: true, kurulum: K6, panel: 'scripts/degirmen_bagis', ortam: O6, duzen: 'esit', c: [
      ['Adedin altına bekçiyi koyuyorum. Yanlış sayıda doğrusunu söyleyip dönüyor.', null, 1.2], ['Ekmekte sor, işaretle, sonra ver.', null, 1], ['Kapatıp saldırıyorum. Eksi elli geçmedi!', null, 0.6],
    ], i: [['@0:altına', 'ekle', BAGIS().indexOf('    ' + ADET) + 1, YAN(KULLAN())], ['@1:işaretle', 'degistir', BAGIS(KULLAN()).lastIndexOf('    ' + EKMEK) + 1, '    ' + EKMEK, YAN([...BIRKEZ, EKMEK])], ['@2', 'panelkapat'], ['@2:saldırıyorum', 'sohbetyaz', '!un -50'], ['@2:geçmedi', 'fare', 'defter']]},
    // ---- 7. Soru ----
    's7-dogru': {c: ['Evet! Liste çalıştığını gösterir, yardımsız oynayan arkadaşın da anlaşıldığını.']},
    's7-fikir': {c: ['O gün hiç gelmez. Yeni fikirleri kâğıda yaz, ikinci sürüme kalsın. Peki bugün neye bakarsın?']},
    's7-ben': {c: ['Güzel bir başlangıç, ama sen cevapları biliyorsun. Bilmeyen biri ne yapardı?']},
    's7-kisa': {c: ['Kısa kod hoştur, ama oyuncu kodu hiç görmez. Onun gördüğü bir ölçü ara.']},
    's7-ipucu': {c: ['Bitmek bir his değildir. Başka birinin de görebileceği bir işaret düşün.']},
    // ---- 8. Arkadaşının sunucusu ----
    's8-dogru': {c: ['Projen başka bir sunucuda, sen yokken de çalışıyor! Senin defterin de sende kaldı.'], i: [KUT]},
    'k8-ac': {c: ['Oyunun altındaki sunucu bilgisayarı düğmesine bas. Klasörler ve konsol orada.'], i: IS('@0:düğmesine', 'sunucu')},
    'k8-paket': {c: ['Seninki sekmesine geç. Konsola paketleme komutunu yaz, adı degirmen, arkasına dört tür.'], i: [['@0:sekmesine', 'isaret', 'panel:snc/seninki'], ...KOMUT('@0:konsola', EX + 'degirmen ...')]},
    'k8-kopya': {c: ['Paket hazır. world içindeki paketler klasöründe zip dosyasını seç, kopyala.'], i: [['@0:world', 'isaret', 'panel:' + PK[0]], ['@0:klasöründe', 'isaret', 'panel:' + PK[1]], ['@0:zip', 'isaret', 'panel:' + ZIP], ['@0:kopyala', 'fare', 'panel:snc/kopyala']]},
    'k8-yapistir': {c: ['Kopyaladın. arkadas sekmesine geç, aynı klasöre gir ve yapıştır.'], i: [['@0:sekmesine', 'isaret', 'panel:snc/arkadas'], ['@0:klasöre', 'isaret', 'panel:' + PK[1]], ['@0:yapıştır', 'fare', 'panel:snc/yapistir']]},
    'k8-ses': {c: ['Sıra seste. Seninki sekmesinde world, mappet, audio içine gir, ses dosyasını kopyala.'], i: [['@0:sekmesinde', 'isaret', 'panel:snc/seninki'], ...SESK.map((x) => ['@0:world', 'isaret', 'panel:' + x]), ['@0:kopyala', 'fare', 'panel:snc/kopyala']]},
    'k8-sesyap': {c: ['Ses elinde. arkadas sekmesinde aynı klasöre gir ve yapıştır.'], i: [['@0:sekmesinde', 'isaret', 'panel:snc/arkadas'], ['@0:yapıştır', 'fare', 'panel:snc/yapistir']]},
    'k8-al': {c: ['Paket yerinde. arkadas konsoluna paketi içeri alma komutunu yaz.'], i: [['@0:arkadas', 'isaret', 'panel:snc/arkadas'], ...KOMUT('@0:konsoluna', IM + 'degirmen')]},
    'k8-onay': {c: ['İçerik geldi, script onay bekliyor. Aynı konsola onay komutunu yaz.'], i: KOMUT('@0:konsola', AP + 'degirmen')},
    'k8-panel': {c: ['Sunucu bilgisayarını kapat, paneli aç, sunucu ayarlarına geç.'], i: [['@0:kapat', 'fare', 'panel:kapat'], ...IS('@0:paneli', 'panelAc')]},
    'k8-olay': {c: ['Oyuncu sohbet mesajını seç, script ekle. Adı degirmen, fonksiyonu sohbet.'], i: [...IS('@0:sohbet', 'kayit/player_chat'), ['@0:ekle', 'fare', 'panel:tetik/player_chat'], ['@0:adı', 'fare', 'panel:alan/ad'], ['@0:fonksiyonu', 'fare', 'panel:alan/fonksiyon']]},
    'k8-dene': {c: ['Paneli kapat, sohbete ünlem değirmen yaz.'], i: [['@0:kapat', 'fare', 'panel:kapat'], ...KUTI('@0:sohbete')]},
    's8-paket': {c: ['arkadas daha boş. Seninki konsolunda paketi yap. Adı degirmen, arkasına dört tür.'], i: KOMUT('@0:konsolunda', EX + 'degirmen ...')},
    's8-burada': {c: ['Bu sunucu boş, paketleyecek bir şeyi yok. Seninki sekmesine geç, komutu orada yaz.'], i: IS('@0:seninki', 'snc/seninki')},
    's8-virgul': {c: ['Türlerin arasına virgül koymuşsun, konsol onu adın parçası sanıyor. Yalnız birer boşluk bırak.'], i: [['@0:yalnız', 'fare', 'panel:snc/komut']]},
    's8-turadi': {c: ['Konsol türlerden birini tanımadı. Tür adı, klasörün adıdır, sonunda çoğul harfi var.'], i: [['@0:klasörün', 'fare', 'panel:dosya/world']]},
    's8-ad': {c: ['Bir paket yaptın, adı degirmen değil. Arkadaşın onu o adla arayacak. Komutu doğru adla yeniden yaz.'], i: KOMUT('@0:komutu', EX + 'degirmen ...')},
    's8-kopyala': {c: ['Paket hazır, senin sunucunda! Zip dosyasını seç, kopyala, arkadas sunucusunda aynı klasöre yapıştır.'], i: [['@0:zip', 'isaret', 'panel:' + ZIP], ...IS('@0:arkadas', 'snc/arkadas')]},
    's8-ziyer': {c: ['Zip karşıya geçti, yanlış klasörde duruyor. Sil, world içindeki paketler klasörüne yapıştır.'], i: IS('@0:sil', 'snc/sil')},
    's8-evde': {c: ['Paketi kendi sunucuna geri aldın. Zip dosyasını arkadas sunucusuna kopyala, içeri almayı orada yap.'], i: IS('@0:arkadas', 'snc/arkadas')},
    's8-al': {c: ['Zip yerinde, kapağı kapalı. arkadas konsoluna içeri alma komutunu yaz.'], i: KOMUT('@0:konsoluna', IM + 'degirmen')},
    's8-erken': {c: ['Onaylanacak script daha gelmedi. Paketi içeri al, onay ondan sonra.'], i: KOMUT('@0:içeri', IM + 'degirmen')},
    's8-eksik': {c: ['Paket kuruldu, içinde bazı türler yok. Seninki sunucusunda dört türle yeniden yap, bir daha taşı.'], i: IS('@0:seninki', 'snc/seninki')},
    's8-onay': {c: ['Değirmen karşı köyde! Script onay bekliyor. Aynı konsolda onayla.'], i: KOMUT('@0:konsolda', AP + 'degirmen')},
    's8-onayad': {c: ['Konsol o adda bir script bulamadı. Onay komutunun sonunda yalnız degirmen yazsın.'], i: KOMUT('@0:sonunda', AP + 'degirmen')},
    's8-ses': {c: ['İçerik ve onay tamam. Ses pakete girmez. Seninki sunucusunda audio klasöründen kopyala, aynı yere yapıştır.'], i: IS('@0:seninki', 'snc/seninki')},
    's8-olay': {c: ['Dosyalar tamam! Ama komutu dinleyen yok. Panelde sunucu ayarlarından sohbet mesajını degirmen scriptine bağla.'], i: IS('@0:panelde', 'panelAc')},
    's8-sec': {c: ['Sohbet olayına script eklenmiş, hangisi olduğu boş. Listeden degirmen seç.'], i: IS('@0:listeden', 'panelAc')},
    's8-fonk': {c: ['Script doğru, iş bulunamadı. Fonksiyon kutusuna sohbet yaz.'], i: IS('@0:kutusuna', 'panelAc')},
    's8-defter': {c: ['Kendi köyünün defteri de gitmiş, arkadaşın kırk bir çuvalla başlıyor. arkadas sunucusunda states.json dosyasını sil.'], i: IS('@0:arkadas', 'snc/arkadas')},
    's8-dene': {c: ['Kurulum tamam! Kendin görmeden inanma. Sohbete ünlem değirmen yaz.'], i: KUTI('@0:sohbete')},
    's8-goster': {gosteri: true, kurulum: K8, ortam: O8, panel: 'sunucu', duzen: 'oyun', c: [
      ['Seninki sunucusunda dört türle paketliyorum.', null, 1.4], ['Zip dosyasını karşıya kopyalıyorum.', null, 2], ['Sesi de aynı yoldan.', null, 2.6], ['Orada içeri alıp onaylıyorum.', null, 1.8], ['Panelden sohbet olayını bağlıyorum.', null, 2], ['Komutu yazıyorum. Değirmenin penceresi, başka bir sunucuda!', null, 0.6],
    ], i: [...BAS('@0', 'snc/seninki'), ...KN('@0:dört', EX + 'degirmen ' + TURLER), ...BAS('@1:karşıya', ...PK, ZIP, 'snc/kopyala', 'snc/arkadas', ...PK, 'snc/yapistir'), ...BAS('@2:yoldan', 'snc/seninki', ...SESK, OGG, 'snc/kopyala', 'snc/arkadas', ...SESK, 'snc/yapistir'), ...KN('@3:alıp', IM + 'degirmen'), ...KN('@3:onaylıyorum', AP + 'degirmen'),
      ['@4', 'panelkapat'], ...BAS('@4+16', 'panelAc', 'bolum/settings', 'kayit/player_chat', 'tetik/player_chat', 'blok+', 'tur/script'), SEC('@4:olayını', 'alan/ad', 'degirmen'), YZ('@4:olayını', 'alan/fonksiyon', 'sohbet'), ...BAS('@4:bağlıyorum', 'bitti'), ['@5', 'panelkapat'], ['@5:yazıyorum', 'sohbetyaz', '!degirmen']]},
    // ---- 9. Liste ----
    's9-dogru': {c: ['On üç madde de işaretli. Projen gerçek dünyada, bir başkasının elinde. Kursu bitirdin!'], i: [['@0', 'kutla', 'metin']]},
  },
  dene: {
    1: [['s1-ipucu', [IPU]], ...['degirmen', 'boss', 'zindan', 'yirmi', 'kosu', 'ev', 'kedi'].map((a, i) => ['s1-' + a, [['tasi', i + 1, [2, 1, 2, 1, 2, 1, 2][i]]]]), ['s1-dogru', [1, 2, 1, 2, 1, 2, 1].map((k, i) => ['tasi', i + 1, k])]],
    2: [['s2-ipucu', [IPU]], ...['boy', 'usta', 'sifir', 'girince', 'defter', 'ekmek', 'bitince'].map((a, i) => ['s2-' + a, [['tasi', i + 1, [2, 2, 1, 2, 2, 1, 2][i]]]]), ['s2-dogru', [1, 1, 2, 1, 1, 2, 1].map((k, i) => ['tasi', i + 1, k])]],
    3: [
      ['s3-npc', [KAPAT, ['sohbet', 'selam']]], ['k-panel', [IPU]], ['k3-npc', [AC, IPU]], ['s3-okunmuyor', [kod(PLAN('~degirmen_usta')), KAYDET]],
      ...['Değirmenci', 'degirmen_usta', 'Çuvalların Bekçisi', 'Değirmen', 'un', 'dugme', 'sohbet'].flatMap((x, i) => { const [ad] = ALANLAR[i], d = DOLU.slice(0, i), g = ALANLAR[i + 1]?.[0]; return [[`s3-${ad}yanlis`, [kod(PLAN(...d, x)), KAYDET]], ...(g ? [['s3-' + g, [kod(PLAN(...d, DOLU[i])), KAYDET]], ['k3-' + g, [IPU]]] : [])]; }),
      ['s3-scriptyok', b('sil')], ['k-kaydet', [BSN, kod(PLAN(...DOLU)), IPU]], ['s3-dogru', [KAYDET]],
    ],
    4: [
      ['s4-yok', [KAPAT, ['sohbet', 'selam']]], ['k-panel', [IPU]], ['k4-fonk', [AC, IPU]], ['s4-yazilmadi', D4([], ['', KOSULLU], KILIT1)], ['s4-listeyok', [AC, ...D4(UST.slice(2), ['', KOSULLU], KILIT1)]], ['s4-hata', [AC, ...D4(UST, ['', KOSULLU.replace('(p)', '(oyuncu)')], KILIT1)]], ['s4-cagir', [AC, ...D4(UST, [SIFIR], KILIT0)]], ['k4-pencere', [AC, IPU]], ['s4-parantez', D4(UST, ['', KOSULLU.replace('(p)', '')], KILIT0)],
      ['s4-herkes', [AC, ...D4(UST, ['', KOSULLU], KILIT1, (l) => l.replace('["oyuncu"]', '["oyuncu", "ece"]'))]], ['s4-perde', [AC, ...D4(UST, [SIFIR], KILIT1)]], ['s4-paket', [AC, ...D4(UST, ['', KOSULLU], KILIT0)]], ['k4-kilit', [AC, IPU]], ['s4-silindi', D4(UST, [], KILIT1)], ['s4-harf', [AC, ...D4(UST, ['', KOSULLU], KILIT1, (l) => l.replace('["oyuncu"]', '["Oyuncu"]'))]], ['s4-gormuyor', [AC, ...D4(UST, ['', KOSULLU], KILIT1, (l) => l.replace('["oyuncu"]', '["barış"]'))]],
      ['k4-dene', [IPU]], ['s4-pencereyok', [AC, ...D4(UST, ['', 'if (!yetkiliMi(p)) return;', SIFIR], KILIT1)]], ['s4-calismiyor', [AC, ...D4(UST, ['', KOSULLU], KILIT1.replace('yetkiliMi', '!yetkiliMi'))]], ['s4-ekmekgizli', [AC, ...D4(UST, ['', KOSULLU], KILIT1, (l) => l.replace(/^( *)(kutu\.button\("1 una)/, '$1if (yetkiliMi(p)) $2'))]], ['s4-ekmek', [AC, ...D4(UST, ['', KOSULLU], KILIT1, (l) => l.replace('"ekmek" &&', '"ekmek" && yetkiliMi(p) &&'))]],
      ['k-kapat', [AC, kod(DEG1), IPU]], ['s4-dogru', [KAPAT]],
    ],
    5: [
      ['s5-npcyok', [KAPAT, ['sohbet', 'selam']]], ['k-panel', [IPU]], ['k5-npc', [AC, IPU]], ['s5-etkilesim', [...YENI('npcs', 'kule_usta'), KAPAT]], ['k5-gorunus', [AC, IPU]], ['k5-diyalog', [sec('alan/morph', FRED('koylu')), IPU]], ['s5-diyalogyok', [...b('sekme/5', 'alan/etkilesim', 'blok+', 'tur/dialogue'), BIT, KAPAT]], ['s5-diyalogsec', [AC, ...YENI('dialogues', 'kule_dert'), KAPAT]], ['k5-tepki', [AC, IPU]],
      ['s5-tepkiyok', [...b('bolum/npcs', 'sekme/5', 'alan/etkilesim', 'blok/0'), sec('alan/ad', 'kule_dert'), BIT, KAPAT]], ['s5-girisdugum', [AC, ...b('bolum/dialogues'), ...DUGUM(0, 'tepki', 'Kule karanlık kaldı.'), KAPAT]], ['k5-girisd', [AC, IPU]], ['s5-gorevyok', [...b('dugum/1', 'giris-yap'), KAPAT]], ['k5-yanit', [AC, IPU]], ['k5-ok', [...DUGUM(1, 'yanit', 'Yardım edeyim.'), IPU]], ['s5-konusma', [...b('giris-yap'), KAPAT]], ['k5-gorev', [AC, ...b('dugum/1', 'giris-yap'), ...OK5(1, 2), IPU]],
      ['s5-gorevkutu', [...YENI('quests', 'kule_isik'), yaz('alan/baslik', 'Kulenin Işığı'), KAPAT]], ['k5-hedef', [AC, IPU]], ['k5-odul', [...ZOM5, IPU]], ['k5-kutu', [...ODUL5, IPU]], ['s5-gorevsec', [...b('bolum/dialogues'), ...DUGUM(2, 'gorev'), KAPAT]], ['s5-bag', [AC, ...b('dugum/3'), sec('alan/gorev', 'kule_isik'), KAPAT]], ['k5-gbag', [AC, IPU]], ['k-kapat', [...OK5(2, 3), IPU]], ['s5-girisbos', [KAPAT]], ['k5-cagir', [IPU]], ['k5-al', [['sohbet', SUM + 'kule_usta'], IPU]],
      ['k5-bitir', [AC, ...b('bolum/quests', 'hedef/0/sil', 'hedef+/durum', 'hedef/0/alan/kosul', 'blok+', 'tur/state'), yaz('alan/id', 'kule_deneme'), sec('alan/kiyas', '>='), yaz('alan/deger', '1'), sec('alan/hedef', 'subject'), BIT, KAPAT, ...ALDIR, IPU]], ['k5-giris', [['sohbet', '/mp state set @p kule_deneme 1'], ...ALDIR.slice(0, -1), AC, IPU]],
      ['s5-gorunus', [...b('bolum/npcs', 'sekme/0'), sec('alan/morph', ''), KAPAT]], ['s5-baslik', [AC, sec('alan/morph', FRED('koylu')), ...b('bolum/quests'), yaz('alan/baslik', ''), KAPAT]], ['s5-hedef', [AC, yaz('alan/baslik', 'Kulenin Işığı'), ...b('hedef/0/sil'), KAPAT]], ['s5-varlik', [AC, ...b('hedef+/oldur'), yaz('hedef/0/alan/n', '3'), KAPAT]], ['s5-sayi', [AC, sec('hedef/0/alan/varlik', 'minecraft:zombie'), yaz('hedef/0/alan/n', '0'), KAPAT]], ['s5-saymadi', [AC, yaz('hedef/0/alan/n', '3'), sec('hedef/0/alan/varlik', 'mappet:npc'), yaz('hedef/0/alan/nbt', '{State:{Id:"kule_usta"},Renk:5}'), KAPAT]],
      ['s5-kimlik', [AC, yaz('hedef/0/alan/nbt', '{State:{Id:"yok"}}'), KAPAT]], ['s5-esya', [AC, ...b('hedef/0/sil', 'hedef+/topla'), KAPAT]], ['s5-odul', [AC, ...b('hedef/0/sil'), ...ZOM5, ...b('oduller/0/sil'), KAPAT]],
      ['s5-teslim', [AC, ...ODUL5, ...b('bolum/dialogues', 'dugum/3', 'dugum-sil'), ...DUGUM(2, 'tetik'), ...b('alan/tetik', 'blok+', 'tur/command'), yaz('alan/komut', 'mp quest accept @p kule_isik'), BIT, ...OK5(2, 3), KAPAT]],
      ['s5-bolgesec', [AC, ...b('dugum/3', 'dugum-sil'), ...KUTU5.slice(1), ...b('bolum/regions', 'alan/giris', 'blok+', 'tur/script'), BIT, KAPAT]], ['s5-fonk', [AC, ...b('alan/giris', 'blok/0'), sec('alan/ad', 'proje'), yaz('alan/fonksiyon', 'karsila'), BIT, KAPAT]], ['s5-sessiz', [AC, ...b('alan/giris', 'blok/0'), yaz('alan/fonksiyon', 'giris'), BIT, KAPAT]], ['k5-satir', [AC, IPU]], ['s5-satir', KOD5(PR(G5.slice(0, 1))).slice(1)], ['s5-pencereyok', KOD5(PR(G5))], ['k5-pencere', [AC, IPU]],
      ['s5-openui', KOD5(PR(G5, S5, W5(''))).slice(1)], ['s5-sohbetbag', KOD5(PR(G5, S5, W5('', ACU)))], ['k5-dugme', [AC, IPU]], ['k5-sohbet', [kod(PR(G5, [], W5(KID, ACU))), IPU]], ['s5-komut', [...b('bolum/settings', 'kayit/player_chat'), ...BAGLA5(['tetik/player_chat'], 'sohbet'), KAPAT]], ['k5-yetki', [AC, IPU]], ['s5-id', KOD5(PR(G5, S5, W5('', ACU))).slice(1)], ['s5-isyok', KOD5(PR([...G5, 'pencere(c);'], [], W5(KID, ACU), D5))],
      ['s5-herkes', KOD5(PR(G5, S5, W5(KID, ISIK5, ACU), [...D5, YAK5()]))], ['s5-paket', KOD5(PR(G5, S5, W5(KID, 'if (yetkiliMi(p)) ' + ISIK5, ACU), [...D5, YAK5()]))], ['s5-tirnak', KOD5(KULE.map((l) => l.replace('Kule");', 'Kule);')))], ['s5-parantez', KOD5(KULE.map((l) => l.replace('Kule");', 'Kule";'))).slice(0, -1).concat([KAYDET])], ['k5-gir', [kod(PR(G5, S5, W5(KID, 'if (yetkiliMi(p)) ' + ISIK5, ACU), [...D5, YAK5()])), KAPAT, IPU, ...b('yer/0')]], ['s5-dugme', KOD5(PR(G5, S5, W5(KID, 'if (yetkiliMi(p)) ' + ISIK5, ACU)))], ['k5-son', [IPU]], ['s5-hata', [AC, kod(KULE.map((l) => l.replace('p.sendTitle', 'oyuncu.sendTitle'))), KAPAT]],
      ['k5-etki', [BSN, ...KISI5, ...DIY5, IPU]], ['s5-gir', [...b('bolum/npcs'), ...ETKI5, ...GOR5, ...KUTU5, ...b('bolum/regions'), ...BAGLA5(['alan/giris'], 'giris'), ...b('bolum/settings', 'kayit/player_chat'), ...BAGLA5(['tetik/player_chat'], 'sohbet'), ...b('bolum/scripts'), kod(KULE), KAPAT]], ['s5-al', b('yer/0')], ['s5-bitir', [['sohbet', SUM + 'kule_usta'], ...ALDIR]], ['s5-dogru', [['cozum']]],
    ],
    6: [
      ['s6-eksi', [KAPAT, ['sohbet', 'selam']]], ['k6-boz', [IPU]], ['k-panel', [['sohbet', '!un -50'], IPU]], ['k6-bekci', [AC, IPU]], ['k6-don', [kod(BAGIS(B6('adet < 1', DOG6))), IPU]], ['s6-nan', D6(B6('adet < 1', DOG6, 'return;')).slice(1)], ['s6-kesir', D6(B6('!(adet >= 1)', DOG6, 'return;'))], ['k6-cok', [AC, IPU]], ['s6-cok', D6(B6('!(adet >= 1) || adet !== Math.floor(adet)', DOG6, 'return;')).slice(1)], ['s6-cevapsiz', D6(['', BEKLE + ' return;'])], ['s6-durdu', D6(B6('adet >= 1', DOG6, 'return;'))],
      ['s6-hepsi', D6(KULLAN().map((l) => l.replace('adet > defter', 'adet >= defter')))], ['s6-bes', [AC, kod(BAGIS1.map((l) => l.replace('-adet', '0'))), KAPAT]], ['k6-dene', [IPU]], ['s6-ekmek', D6(KULLAN())], ['k6-ekmek', [AC, IPU]], ['s6-isaretsiz', D6(KULLAN(), BIRKEZ.slice(0, 1)).slice(1)], ['k6-isaret', [AC, IPU]], ['s6-ekmeksiz', D6(KULLAN(), [BIRKEZ[0].replace('(p', '(!p'), ...BIRKEZ.slice(1)]).slice(1)], ['s6-hata', [AC, kod(BAGIS1.map((l) => l.replace('defter.getNumber("degirmen_altin"))', 'altin)'))), KAPAT, ['sohbet', '!un 5']]], ['parantez', [AC, kod(BAGIS1.map((l) => l.replace('Number(parca[1])', 'Number(parca[1]'))), KAYDET]], ['k-kapat', [kod(BAGIS1), IPU]], ['s6-boz', [BSN, kod(BAGIS1), KAPAT]], ['s6-dogru', [['sohbet', '!un -50']]],
    ],
    7: [['s7-ipucu', [IPU]], ['s7-fikir', 0], ['s7-ben', 1], ['s7-kisa', 3], ['s7-dogru', 2]],
    8: [
      ['k8-ac', [KAPAT, IPU]], ['k8-paket', [...b('sunucu'), IPU]], ['s8-paket', KNS('list')], ['s-komut', KNS('pack export degirmen')], ['s8-burada', [...b('snc/arkadas'), ...KNS(EX + 'degirmen ' + TURLER)]], ['s8-virgul', [...b(...PK, ZIP, 'snc/sil', 'snc/seninki'), ...KNS(EX + 'degirmen ' + TURLER.split(' ').join(', '))]], ['s8-turadi', KNS(EX + 'degirmen npc dialogues quests scripts')], ['s8-ad', KNS(EX + 'koy ' + TURLER)], ['s8-kopyala', KNS(EX + 'degirmen ' + TURLER)], ['k8-kopya', [IPU]], ['s8-evde', KNS(IM + 'degirmen')], ['k8-yapistir', [...b(...PK, ZIP, 'snc/kopyala'), IPU]],
      ['s8-ziyer', b('snc/arkadas', 'dosya/world', 'snc/yapistir')], ['s8-al', b('snc/sil', 'snc/seninki', ...PK, ZIP, 'snc/kopyala', 'snc/arkadas', ...PK, 'snc/yapistir')], ['k8-ses', [IPU]], ['s8-erken', KNS(AP + 'degirmen')], ['k8-sesyap', [...b('snc/seninki', ...SESK, OGG, 'snc/kopyala'), IPU]], ['k8-al', [...b('snc/arkadas', ...SESK, 'snc/yapistir'), IPU]], ['s8-onay', KNS(IM + 'degirmen')], ['k8-onay', [IPU]], ['s8-onayad', KNS(AP + 'degirmenci')], ['s8-olay', KNS(AP + 'degirmen')], ['k8-panel', [IPU]],
      ['k8-olay', [KAPAT, AC, ...b('bolum/settings'), IPU]], ['s8-sec', [...b('kayit/player_chat', 'tetik/player_chat', 'blok+', 'tur/script'), BIT, KAPAT]], ['s8-fonk', [AC, ...b('tetik/player_chat', 'blok/0'), sec('alan/ad', 'degirmen'), yaz('alan/fonksiyon', 'karsila'), BIT, KAPAT]], ['s8-dene', [AC, ...b('tetik/player_chat', 'blok/0'), yaz('alan/fonksiyon', 'sohbet'), BIT, KAPAT]], ['k8-dene', [IPU]],
      ['s8-defter', [...b('sunucu', 'snc/seninki', 'dosya/world', 'dosya/world/mappet', 'dosya/world/mappet/states.json', 'snc/kopyala', 'snc/arkadas', 'dosya/world', 'dosya/world/mappet', 'snc/yapistir'), KAPAT]],
      ['s8-eksik', [BSN, ...b('snc/seninki'), ...KNS(EX + 'degirmen npcs dialogues quests'), ...b(...PK, ZIP, 'snc/kopyala', 'snc/arkadas', ...PK, 'snc/yapistir'), ...KNS(IM + 'degirmen')]], ['s8-ses', [BSN, ...b('snc/seninki'), ...KNS(EX + 'degirmen ' + TURLER), ...b(...PK, ZIP, 'snc/kopyala', 'snc/arkadas', ...PK, 'snc/yapistir'), ...KNS(IM + 'degirmen', AP + 'degirmen')]],
      ['s8-dogru', [...b('snc/seninki', ...SESK, OGG, 'snc/kopyala', 'snc/arkadas', ...SESK, 'snc/yapistir'), KAPAT, AC, ...b('bolum/settings', 'kayit/player_chat'), ...b('tetik/player_chat', 'blok+', 'tur/script'), sec('alan/ad', 'degirmen'), yaz('alan/fonksiyon', 'sohbet'), BIT, KAPAT, ['sohbet', '!degirmen']]],
    ],
  },
}));
