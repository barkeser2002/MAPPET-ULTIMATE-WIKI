// 103. ders: yürürken görünen gösterge. Pencere yürütmez, kısa haber hotbar üstüne, duran bilgi HUD'a; sahne bir kez takılır, yazı yalnız değişince yollanır, boss çubuğu her oyuncuya ayrı beslenir. Gösterilerin örnekleri: ok sayısı, gizlilik göstergesi, kamp ateşi. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/setupHUD/g, 'setap hud'], [/changeHUDMorph/g, 'çeync hud morf'], [/closeHUD/g, 'klouz hud'], [/getDisplayedHUDs/g, 'get displeyd hudz'], [/sendActionBar/g, 'send ekşın bar'], [/\bHUD['’]?/g, 'hud'], [/morph['’]?/g, 'morf'], [/\bhotbar\b/g, 'hatbar'], [/\bsonYazi\b/g, 'son yazı'], [/\bson\[ad\]/g, 'son ad'], [/\bdelete\b/g, 'dilit'], [/\breturn\b/g, 'ritörn'], [/\bcubuk\b/g, 'çubuk'], [/\byakin\b/g, 'yakın'], [/\byasiyor\b/g, 'yaşıyor'], [/\bgoster\b/g, 'göster'], [/\badim\b/g, 'adım'], [/\bF1\b/g, 'ef bir'], [/\bBoss\b/g, 'Bos'], [/\bboss/g, 'bos'], [/Math\.max/g, 'Met maks'], [/Math\.min/g, 'Met min'], [/\bmain\b/g, 'meyn'], [/\belse\b/g, 'els'], [/\bcontinue\b/g, 'kontinyu'], [/\bsendTitle\b/g, 'send taytıl']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic), '}'], BL = (bas, ...ic) => [bas, '{', ...IC(ic), '}'], ALT = (...l) => l.flatMap((f, i) => (i ? ['', ...f] : f));
const P = 'var p = c.getSubject();', ETIKET = (ax) => F('etiket(metin)', `var nbt = mappet.createCompound('{Name:"label",Shadow:1b,AnchorX:${ax}f}');`, '', 'nbt.setString("Label", metin);', '', 'return nbt;');
// 1: pencere yürütmez
const E80 = 'var enerji = 80;', UI1 = 'var ui = mappet.createUI().background();', YAZ1 = 'ui.label("§bEnerji: " + enerji).rxy(0.5, 0.4).wh(100, 12).anchor(0.5).labelAnchor(0.5);', DOL1 = 'ui.progress(enerji / 100).rxy(0.5, 0.48).wh(100, 8).anchor(0.5);', AC1 = 'p.openUI(ui);', BAR1 = 'p.sendActionBar("§bEnerji: " + enerji);';
const M1 = (...s) => F('main(c)', P, E80, ...s), B1 = M1(UI1, '', YAZ1, DOL1, '', AC1), C1 = M1('', BAR1);
// 2: camda duran yazı
const TAK = 'p.setupHUD("enerji");', KOY = 'p.changeHUDMorph("enerji", 0, etiket(metin));', VAR = 'p.getDisplayedHUDs().has("enerji")', TAK2 = BL(`if (!${VAR})`, TAK), BAR2 = 'p.sendActionBar(metin);';
const K2 = (...g) => ALT(ETIKET('1'), F('goster(p, metin)', ...g), F('main(c)', P, 'var d = p.getStates();', '', ...BL('if (!d.has("enerji"))', 'd.setNumber("enerji", 100);'), '', 'd.add("enerji", -10);', 'goster(p, "§bEnerji §f" + d.getNumber("enerji"));')), B2 = K2(BAR2), C2 = K2(...TAK2, '', KOY);
// 4: enerji göstergesi
const ADI = 'var ad = p.getName();', AYNI = 'if (sonYazi[ad] === metin)', KESER = BL(AYNI, 'return;'), SAKLA = 'sonYazi[ad] = metin;', G4 = [ADI, '', ...KESER, '', SAKLA, KOY], OKU4 = 'var enerji = d.getNumber("enerji")', ART4 = OKU4 + ' + (p.isSprinting() ? -2 : 1);', SINIR = 'enerji = Math.max(0, Math.min(100, enerji));', YAZ4 = 'd.setNumber("enerji", enerji);', SIL4 = 'delete sonYazi[ad];';
const K4 = (g, a, sil = [SIL4]) => ALT(['var sonYazi = {};'], ETIKET('1'), F('goster(p, metin)', ...g), F('adim(c, ad)', 'var p = c.getServer().getPlayer(ad);', '', ...BL('if (!p)', 'return;'), '', 'var d = p.getStates();', ...a, 'goster(p, "§bEnerji §f" + enerji);', '', 'c.scheduleScript(4, function (c2) { adim(c2, ad); });'),
  F('main(c)', P, ADI, '', ...BL('if (!p.getStates().has("enerji"))', 'p.getStates().setNumber("enerji", 100);'), '', TAK, ...sil, 'adim(c, ad);'));
const A4 = [ART4, '', SINIR, YAZ4], B4 = K4([KOY], [OKU4 + ';', '']), C4 = K4(G4, A4);
// 6: boss can çubuğu
const NOT6 = '// Çubuğu burada tak, değiştir ya da kapat', TAKB = 'p.setupHUD("boss");', KOYB = 'p.changeHUDMorph("boss", 0, etiket(metin));', SAKB = 'son[ad] = metin;', KAPB = 'p.closeHUD("boss");', SILB = 'delete son[ad];', UZAK = '!yasiyor || !yakin(p, boss)', ILKB = BL('if (!son[ad])', TAKB), KAPAT = BL('if (son[ad])', KAPB, SILB);
const K6 = (...g) => ALT(['var son = {};'], ETIKET('0.5'), F('cubuk(oran)', 'var dolu = Math.ceil(oran * 30);', '', 'return "§c" + new Array(dolu + 1).join("|") + "§8" + new Array(31 - dolu).join("|");'), F('yakin(p, boss)', 'var a = p.getPosition();', 'var b = boss.getPosition();', '', 'return Math.abs(a.x - b.x) < 24 && Math.abs(a.z - b.z) < 24;'),
  F('bossAdim(c, uuid)', 'var boss = c.getServer().getEntity(uuid);', 'var yasiyor = !!boss && boss.getHp() > 0;', 'var metin = yasiyor ? "§fGölge " + cubuk(boss.getHp() / boss.getMaxHp()) : "";', 'var liste = c.getServer().getAllPlayers();', '', ...BL('for (var i = 0; i < liste.size(); i++)', 'var p = liste.get(i);', ADI, '', ...g), '', ...BL('if (yasiyor)', 'c.scheduleScript(4, function (c2) { bossAdim(c2, uuid); });')),
  F('main(c)', 'var liste = c.getWorld().getEntities(0, 64, 7, 10);', '', ...BL('for (var i = 0; i < liste.size(); i++)', ...BL('if (liste.get(i).getName() === "Gölge")', 'bossAdim(c, liste.get(i).getUniqueId());'))));
const B6 = K6(NOT6), C6 = K6(...BL(`if (${UZAK})`, ...KAPAT), ...BL('else if (son[ad] !== metin)', ...ILKB, '', KOYB, SAKB));
// ---- Gösterilerin örnekleri ----
const D1S = F('main(c)', P, 'var ok = 12;', ''), D1 = F('main(c)', P, 'var ok = 12;', 'var ui = mappet.createUI();', '', 'ui.label("§eOk: " + ok).rxy(0.5, 0.4).wh(100, 12).anchor(0.5).labelAnchor(0.5);', '', AC1), D1Y = '    p.sendActionBar("§eOk: " + ok);';
const D2A = 'p.sendActionBar(yazi);', D2B = 'p.changeHUDMorph("oklar", 0, etiket(yazi));', D2C = '    if (!p.getDisplayedHUDs().has("oklar"))\n        p.setupHUD("oklar");\n', D2 = ALT(ETIKET('1'), F('av(c)', 'c.getSubject().sendActionBar("§a+1 et");'), F('main(c)', P, 'var d = p.getStates();', '', 'd.add("ok", -1);', 'var yazi = "§eOk: " + d.getNumber("ok");', '', D2A));
const TUR4 = F('adim(c, ad)', 'var p = c.getServer().getPlayer(ad);', '', 'if (!p) return;', '', 'var d = p.getStates();', 'var gizli = d.getNumber("gizli") + (p.isSneaking() ? 10 : -10);', '', 'd.setNumber("gizli", gizli);', 'goster(p, "§bGizlilik §f" + gizli);', '', 'c.scheduleScript(4, function (c2) { adim(c2, ad); });');
const MEK = 'p.send("§7Mektup: " + metin);', KOYG = 'p.changeHUDMorph("gizli", 0, etiket(metin));', SING = '    gizli = Math.max(0, Math.min(100, gizli));', KOPG = '    if (son[p.getName()] === metin) return;\n\n    son[p.getName()] = metin;', D4 = ALT(['var son = {};'], ETIKET('0.5'), F('goster(p, metin)', MEK, KOYG), TUR4, F('main(c)', P, '', 'p.setupHUD("gizli");', 'delete son[p.getName()];', 'adim(c, p.getName());'));
/** Kopyayı deftere yazan yanlış örnek */
const DK4 = ALT(F('goster(p, metin)', 'var d = p.getStates();', '', 'if (d.getString("son") === metin) return;', '', 'd.setString("son", metin);', KOYG), TUR4, F('main(c)', P, '', 'p.setupHUD("gizli");', 'adim(c, p.getName());'), ETIKET('0.5'));
const D6 = ALT(['var son = {};'], F('ates(c)', 'var liste = c.getServer().getAllPlayers();', '', ...BL('for (var i = 0; i < liste.size(); i++)', 'var p = liste.get(i);', ADI, 'var yakin = p.getPosition().z > -2;', '', ...BL('if (yakin && !son[ad])', 'p.setupHUD("ates");', 'son[ad] = 1;'), '', ...BL('if (!yakin && son[ad])', 'p.closeHUD("ates");')), '', 'c.scheduleScript(4, function (c2) { ates(c2); });'), F('main(c)', 'ates(c);'));
/** Dönen kodu durdurur, ekrandaki kod yerinde kalır */
const DURDUR = (an, kod) => [[an, 'kod', F('main(c)', '')], [an, 'sohbet'], [an, 'kod', kod]];
// ---- Dünyalar: adımların ortam satırlarıyla aynı ----
const YAZIM = (yazi, ax, ox, oy, boy = 48) => ({morphlar: [{morph: `{Name:"label",Label:"${yazi}",Shadow:1b,AnchorX:${ax}f}`, orto: true, ox, oy, olcek: [boy, boy, boy]}]});
const ENERJI = {enerji: YAZIM('Enerji', 1, 0.97, 0.3)}, BOSS = {boss: YAZIM('', 0.5, 0.5, 0.76)}, O2 = {huds: ENERJI}, O4 = {huds: ENERJI, kontrol: ['kos']}, O6 = {huds: BOSS, varliklar: [['zombie', 0.5, 7, {can: 60, ad: 'Gölge'}]], oyuncular: ['Ece', 'Kaan']};
const HAYVAN = [['villager', 4.6, 9.5], ['pig', -4.6, 8.4], ['sheep', 6.6, 11.6], ['chicken', -2.4, 11]], OD1 = {varliklar: [['zombie', -0.9, 3.7], ...HAYVAN], kontrol: [['saldir', 'zombie', 3, 'Zombi vursun'], ['git', 0.5, -7.5, 'Kaç']]}, OD2 = {varliklar: [['chicken', 1.2, 5], ...HAYVAN.slice(0, 3)], huds: {oklar: YAZIM('§eOk: ?', 1, 0.97, 0.72, 96)}, defter: {ok: 12}, tetik: 'sagtik', elde: 'bow', kontrol: [['fonk', 'av', 'Avı vur']]};
const OD4 = {huds: {gizli: YAZIM('Gizlilik', 0.5, 0.5, 0.72, 96)}, defter: {gizli: 40}, kontrol: ['egil']}, OD6 = {huds: {ates: YAZIM('§6Isınıyorsun', 0.5, 0.5, 0.72, 96)}, oyuncular: [{ad: 'Ece', x: 2.9, z: 7.4, yaw: 130}, {ad: 'Kaan', x: -1.9, z: 7.6, yaw: -130}], bloklar: [['netherrack', 0, 63, 6], ['fire', 0, 64, 6], ['log', 1, 64, 7], ['log', -1, 64, 7]], varliklar: [], kontrol: [['git', 0.5, -4.5, 'Uzaklaş'], ['git', 0.5, 1.5, 'Ateşe dön']]};
const KOSU = {...O4, huds: {enerji: YAZIM('Enerji', 1, 0.97, 0.3, 80)}, kontrol: ['kos', ['git', 0.5, 14.5, 'İleri']]}, DOVUS = {...O6, huds: {boss: YAZIM('', 0.5, 0.5, 0.76, 72)}, elde: 'diamond_sword', varliklar: [['zombie', 0.5, 7, {can: 42, ad: 'Gölge'}]], oyuncular: [{ad: 'Ece', x: 3.6, z: 8, yaw: 110}, {ad: 'Kaan', x: -2.8, z: 8.2, yaw: -110}], kontrol: [['git', 0.5, 3.6, 'Bossa yaklaş'], ['vurAd', 'Gölge', 'Bossa vur'], ['git', 0.5, -19.5, 'Uzaklaş']]};
// ---- Denenecek yanlışlar ----
const DEG = (l, ...cift) => l.map((x) => cift.reduce((y, [a, b]) => y.replace(a, () => b), x)), CIK = (l, ...at) => l.filter((x) => !at.includes(x.trim()));
const Y1 = {
  's1-bos': B1, 's1-arkasiz': DEG(B1, ['.background()', '']), 's1-ikisi': M1(UI1, '', YAZ1, DOL1, '', AC1, BAR1), 's1-acilmaz': M1(UI1, '', YAZ1, DOL1), 's1-uiyok': M1('', YAZ1, DOL1, '', AC1), 's1-send': M1('', 'p.send("§bEnerji: " + enerji);'), 's1-baslik': M1('', 'p.sendTitle("§bEnerji: " + enerji);'),
  's1-kim': M1('', 'c.sendActionBar("§bEnerji: " + enerji);'), 's1-tirnakli': M1('', 'p.sendActionBar("§bEnerji: + enerji");'), 's1-dogru': C1,
};
const Y2 = {
  's2-bos': B2, 's2-takmadi': K2(KOY), 's2-ters': K2(...DEG(TAK2, ['!p', 'p']), '', KOY), 's2-ad': DEG(C2, ['setupHUD("enerji")', 'setupHUD("Enerji")']), 's2-ilkyazi': K2(...TAK2), 's2-her': K2(TAK, KOY), 's2-numara': K2(...TAK2, '', KOY.replace('0', '1')), 's2-metin': K2(...TAK2, '', KOY.replace('etiket(metin)', 'metin')),
  's2-tirnakli': K2(...TAK2, '', KOY.replace('(metin)', '("metin")')), 's2-tirnaksiz': K2(...DEG(TAK2, ['HUD("enerji")', 'HUD(enerji)']), '', KOY), 's2-ayrac': K2(...DEG(TAK2, ['HUDs()', 'HUDs']), '', KOY), 's2-sahne': K2(...TAK2, '', KOY.replace('"enerji"', '"Enerji"')), 's2-icinde': K2(...BL(`if (!${VAR})`, TAK, KOY)), 's2-dogru': C2,
};
const Y4 = {
  's4-bos': B4, 's4-adim': K4(G4, [OKU4 + ';', '']), 's4-ayrac': DEG(C4, ['isSprinting()', 'isSprinting']), 's4-kayit': K4(G4, [ART4, '', SINIR]), 's4-ters': DEG(C4, ['? -2 : 1', '? 1 : -2']), 's4-ust': K4(G4, [ART4, '', YAZ4]), 's4-alt': K4(G4, [ART4, '', 'enerji = Math.min(100, enerji);', YAZ4]), 's4-minmax': DEG(C4, [SINIR, 'enerji = Math.max(100, Math.min(0, enerji));']),
  's4-mektup': K4([KOY], A4), 's4-kopya': K4([ADI, '', ...KESER, '', KOY], A4), 's4-cikti': DEG(C4, ['=== metin', '!== metin']), 's4-adyok': K4(CIK(G4, ADI), A4), 's4-kur': K4([ADI, '', TAK, KOY], A4), 's4-sil': K4(G4, A4, []), 's4-defter': K4(['var d = p.getStates();', '', ...BL('if (d.getString("sonYazi") === metin)', 'return;'), '', 'd.setString("sonYazi", metin);', KOY], A4),
  's4-tek': K4([...BL('if (sonYazi === metin)', 'return;'), '', 'sonYazi = metin;', KOY], A4), 's4-dolmuyor': DEG(C4, ['? -2 : 1', '? -2 : 0']), 's4-miktar': DEG(C4, ['? -2 : 1', '? -10 : 1']), 's4-kisa': K4([ADI, '', 'if (sonYazi[ad] === metin) return;', KOY, SAKLA], [OKU4 + ';', '', 'if (p.isSprinting()) enerji -= 2;', 'else enerji++;', '', 'if (enerji > 100) enerji = 100;', 'if (enerji < 0) enerji = 0;', YAZ4]), 's4-dogru': C4,
};
const IFK = BL(`if (${UZAK})`, ...KAPAT), ELSE = (...g) => BL('else if (son[ad] !== metin)', ...g);
const Y6 = {
  's6-bos': B6, 's6-takmadi': K6(...IFK, ...ELSE(KOYB, SAKB)), 's6-yakin': K6(...DEG(IFK, ['yakin(p, boss)', 'yakin(p)']), ...ELSE(...ILKB, '', KOYB, SAKB)), 's6-sira': K6(...DEG(IFK, [UZAK, '!yakin(p, boss) || !yasiyor']), ...ELSE(...ILKB, '', KOYB, SAKB)), 's6-cizgi': K6(...IFK, ...ELSE(...ILKB, SAKB)), 's6-degismez': K6(...IFK, ...BL('else if (!son[ad])', TAKB, KOYB, SAKB)),
  's6-kapanmaz': K6(...BL('if (yasiyor && yakin(p, boss) && son[ad] !== metin)', ...ILKB, '', KOYB, SAKB)), 's6-uzak': K6(...DEG(IFK, [UZAK, '!yasiyor']), ...ELSE(...ILKB, '', KOYB, SAKB)), 's6-silmedi': K6(...BL(`if (${UZAK})`, ...BL('if (son[ad])', KAPB)), ...ELSE(...ILKB, '', KOYB, SAKB)), 's6-herkur': K6(...BL('if (yasiyor && yakin(p, boss))', TAKB, KOYB), ...BL('else', KAPB)), 's6-hepyolla': K6(...IFK, ...BL('else', ...ILKB, '', KOYB, SAKB)),
  's6-yazmadi': K6(...IFK, ...ELSE(...ILKB, '', KOYB)), 's6-olum': K6(...BL('if (yasiyor && !yakin(p, boss))', ...KAPAT), ...BL('else if (yasiyor && son[ad] !== metin)', ...ILKB, '', KOYB, SAKB)), 's6-etiket': K6(...IFK, ...ELSE(...ILKB, '', KOYB.replace('etiket(metin)', 'metin'), SAKB)), 's6-ad': K6(...IFK, ...ELSE(...DEG(ILKB, ['"boss"', '"Boss"']), '', KOYB, SAKB)),
  's6-return': K6(...BL(`if (${UZAK})`, ...KAPAT, 'return;'), '', ...BL('if (son[ad] !== metin)', ...ILKB, '', KOYB, SAKB)), 's6-ters': K6(...DEG(IFK, [UZAK, 'yasiyor && yakin(p, boss)']), ...ELSE(...ILKB, '', KOYB, SAKB)), 's6-tirnak': K6(...IFK.map((x) => x.replaceAll('son[ad]', 'son["ad"]')), ...ELSE(...ILKB, '', KOYB, SAKB).map((x) => x.replaceAll('son[ad]', 'son["ad"]'))), 's6-elsiz': K6(...IFK, ...BL('if (son[ad] !== metin)', ...ILKB, '', KOYB, SAKB)), 's6-dogru': C6,
};
const DE = (Y, ...l) => l.map((ad) => [ad, Y[ad]]);
// ---- Tahta ----
const D3 = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push(m === undefined ? [ad, x, y, z] : [ad, x, y, z, m]); return l; };
const B = (y, yazi, r, an, son, punto = 140) => ({t: 'buyuk', x: 0, w: 1920, y, yazi, punto, r, an, ...(son ? {son} : {})}), ALTA = (y, l, punto) => l.map(([yazi, r, an, son], i) => B(y, yazi, r, an, son ?? l[i + 1]?.[2], punto)), KUTU = (x, y, boy, ad, r, an, deger) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger});
const OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 2, ...o}), TOP = (an, x, y, z, n = 14, d = 0.4, ad = 'cloud') => [an, ad, x, y, z, n, d, 0], KISI = (x, z, ad, o) => ({tur: 'player', x, z, yon: 180, ad, ...o}), KOYLU = (x, z, ad, o) => ({tur: 'villager', x, z, yon: 180, ad, ...o});
/** Oyun penceresinin sol köşesinde duran yazı: [yazı, renk, başı]; x pencereninkiyle aynı olsun ki telefonda kamera ona atlamasın */
const CAM = (x, y, w, l, punto = 60) => l.map(([yazi, r, an, son], i) => ({t: 'buyuk', x, y, w, yazi: yazi || ' ', punto, r, an, zemin: true, ...(son ?? l[i + 1]?.[2] ? {son: son ?? l[i + 1][2]} : {})})).filter((x) => x.yazi !== ' ');
const YERI = [...D3('air', -14, 64, -4, 14, 74, 24), ...D3('grass', -9, 63, -3, 9, 63, 16)], EV = (x, renk) => [...D3('planks', x, 64, 10, x + 3, 66, 10), ...D3('planks', x, 64, 8, x, 66, 10), ...D3('planks', x + 3, 64, 8, x + 3, 66, 10), ...D3('wool', x, 67, 8, x + 3, 67, 10, renk), ['glowstone', x + 1, 66, 9]], EVLER = [...YERI, ...EV(3, 11), ...EV(-6, 14), ...D3('gravel', -5, 63, 6, 5, 63, 6)];
const KAPUT = (ad) => D3(ad, -2, 64, 14, 3, 66, 14, ad === 'wool' ? 14 : undefined), SOFRA = [...D3('air', -9, 64, -4, 9, 74, 20), ...D3('planks', -7, 63, -3, 8, 63, 10), ...D3('brick_block', -7, 64, 10, 8, 67, 10), ...D3('planks', -7, 68, 10, 8, 68, 10), ...D3('log', 4, 64, 10, 4, 67, 10), ...D3('log', -4, 64, 10, -4, 67, 10), ['glowstone', 2, 67, 9], ['glowstone', -2, 67, 9], ['bookshelf', -6, 64, 9], ['bookshelf', -6, 65, 9], ['lit_furnace', 6, 64, 9], ...D3('planks', 2, 64, 5, 3, 64, 5), ...D3('planks', -3, 64, 5, -2, 64, 5)];
const SEFER = (an, n) => [[0, -2.4, 6.2], [an, -2.4, 6.2], ...Array.from({length: n}, (_, i) => [[`${an}+${i * 34 + 14}`, 2.4, 6.2], [`${an}+${i * 34 + 31}`, -2.4, 6.2]]).flat()];
// ---- Kısa yollar ----
const KUT = ['@0', 'kutla', 'oyun'], YER = (z) => [[z, 'isaret', '$yer']], OY_ = (z) => [z, 'fare', 'oyun'], SOH = (z) => [z, 'fare', 'sohbet'], GOR = (z) => [z, 'fare', 'gorev'], CAL = (z) => [z, 'tikla', 'calistir'], CALD = (z) => [[z, 'fare', 'calistir'], [typeof z === 'number' ? z + 16 : z + '+16', 'sohbet']], BAS = (z, p) => [z, 'panelbas', p], KAP = (z) => [z, 'panelbas', 'ui-kapat'], YAPI = (l, n = 1) => (n > 1 ? YAPI(IC(l), n - 1) : IC(l).join('\n')), IPU = [['ipucu']];
const KOS = 'ayar/kos', EGIL = 'ayar/egil', AT = 'tetik/sagtik', AV = 'fonk/av', VUR = 'vurAd/Gölge';

export default ders(oku({
  slug: 'hud-verisi', no: 103, seviye: 'zor', baslik: 'Yürürken görünen gösterge',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 4, kod: C4, ortam: KOSU, duzen: 'oyun', on: 1.2, art: 0.9, c: [
      'Köşede enerjim yazıyor. Koşuyorum, sayı iniyor!',
      ['Durdum, doluyor. Bir kez bile pencere açmadım.', null, 1.2],
    ], i: [...CALD(2), BAS('@0:koşuyorum', KOS), BAS('@0:koşuyorum+10', 'git/0.5/14.5'), BAS('@1', KOS), ['@1:pencere', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 6, kod: C6, ortam: DOVUS, duzen: 'oyun', on: 1, art: 1.2, c: [
      'Bu da Gölge. Canı tepede duruyor. Vuruyorum, çizgiler azalıyor!',
      ['Kaçıyorum. Çubuk hâlâ burada, çünkü yakınım.', null, 0.6],
      ['Uzaklaştım, kendiliğinden kapandı. İkisini de bugün sen yazacaksın.', null, 1.8],
    ], i: [...CALD(2), BAS(34, 'git/0.5/3.6'), BAS('@0:vuruyorum', VUR), BAS('@0:çizgiler', VUR), BAS('@0:azalıyor', VUR), BAS('@1', 'git/0.5/-19.5')]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Birkaç derstir pencere yapıyorsun. Hepsinin ortak bir derdi var. Pencere açıkken oyuncu yürüyemez.',
      'Bugün koşarken de okunan göstergeler kuracaksın. Kısa haber, köşede duran sayı, boş yere yollanmayan yazı, herkesin gördüğü boss çubuğu.',
    ], perde: {gorsel: GIRIS(103, 'Zor', 'Yürürken görünen gösterge', [['Kısa haber: hotbar üstü', '@1:kısa'], ['Köşede duran sayı', '@1:köşede'], ['Yalnız değişince yolla', '@1:boş'], ['Herkese boss çubuğu', '@1:herkesin']])}},
    // ---- 1: pencere yürütmez ----
    {ad: 'araba', kisim: 'anlat', bolum: 'Kaput mu, gösterge mi', gosteri: true, adim: 1, kod: B1, ortam: {}, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Araba sürerken hızını nereden bilirsin? Göstergeden. Gözünün ucuyla bakar, yola devam edersin.',
      'Bir de hızını görmek için durup kaputu açtığını düşün. Yol kapandı, arkadan kornalar!',
      'Pencere kaputtur, oyuncuyu durdurur. HUD ise camdaki göstergedir, sen koşarken de orada durur.',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 690, 'Yolda', {canlilar: [], bak: [[0, 0.5, -7, 0, 6, 2], ['@1', 0.5, 9, 0, 6, 2], ['@1:durup', 0.5, 11.4, 0, 6, 2], ['@2:hud', 0.5, 11.4, 0, 6, 2], ['@2!+10', 0.5, 30, 0, 6, 2]], ek: [['@1:kaputu', KAPUT('wool')], ['@2:hud', KAPUT('air')]], parcacik: [TOP('@1:kaputu', 0.5, 65.6, 13.4, 40, 1, 'largesmoke'), TOP('@1:arkadan', 0.5, 65.6, 13.4, 30, 1, 'largesmoke')]}),
      ...CAM(410, 420, 310, [['76 km', 'sari', 8], ['80 km', 'sari', '@0:göstergeden'], ['82 km', 'yesil', '@0:gözünün'], ['81 km', 'yesil', '@0:yola'], ['0 km', 'pembe', '@1:durup', '@1:kaputu'], ['80 km', 'yesil', '@2:göstergedir'], ['84 km', 'yesil', '@2:koşarken']], 64),
      ...ALTA(800, [['Hızın kaç?', 'mavi', 8], ['Bir göz atarsın, yeter', 'mavi', '@0:gözünün'], ['Dur, in, kaputu aç', 'pembe', '@1:durup'], ['Düt! Düt düüüt!', 'sari', '@1:arkadan'], ['Pencere = kaput', 'pembe', '@2'], ['HUD = camdaki gösterge', 'yesil', '@2:hud']], 150),
    ]}},
    {ad: 'ok', gosteri: true, adim: 1, kod: D1, ortam: OD1, duzen: 'esit', on: 0.5, art: 1.6, c: [
      'Kaç okum kaldığını bir pencereye yazdım. Çalıştırıyorum.',
      ['Eyvah, tam karşımda zombi! Kaçmak istiyorum, ama tuşlar artık pencerenin. Vurdu!', null, 0.2],
      ['Pencereyi siliyorum. Yerine tek satır, sendActionBar. Hızlı çubuğun hemen üstüne yazar.', null, 0.2],
      ['Çalıştırıp kaçıyorum. Yazı önümde, ben yoldayım!', null, 0.2],
      ['Üç saniye durdu, kendiliğinden silindi.', null, 1.2],
    ], i: [CAL('@0:çalıştırıyorum'), OY_('@1:zombi'), BAS('@1:vurdu', 'saldir/zombie/3'), KAP('@2'), ['@2:siliyorum', 'sec', 5, 9], ['@2:siliyorum+20', 'kod', D1S], ['@2:tek', 'ekle', 5, D1Y], CAL('@3'), BAS('@3:kaçıyorum', 'git/0.5/-7.5'), OY_('@3:yazı'), OY_('@4:silindi')]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Enerji penceresini kaldır, aynı bilgiyi hızlı çubuğun üstüne yaz.',
      'Sonra çalıştır ve yazı dururken yürü.',
    ], i: [['@0:penceresini', 'isaret', '5:var ui', '@1'], ['@0:hızlı', 'fare', '10:p.openUI'], ['@1:çalıştır', 'fare', 'calistir']]},
    // ---- 2: camda duran yazı ----
    {ad: 'cam', bolum: 'Bir kez tak', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Kendi HUD sahneni kurmuştun, cama yapışan çıkartma. Onu takan emir ayrı, yazısını değiştiren emir ayrı.',
      'Bir usta düşün. Sayı her değişince göstergeyi söküyor, yenisini takıyor. Ekran titreyip duruyor!',
      'setupHUD her seferinde bunu yapar, yazı ilk haline döner. Bir kez tak. Sonra yalnız yazıyı değiştir.',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 690, 'Oyun', {bak: [[0, 0.5, 1, 0, 4]], canlilar: [KOYLU(1.5, 3.8, 'Usta', {bas: '@1', bit: '@2:bir', yon: 160, el: 'iron_pickaxe', salla: ['@1:usta', '@1:söküyor', '@1:yenisini', '@1:titreyip', '@2']}), {tur: 'sheep', x: 5, z: 10, yon: 140}, {tur: 'pig', x: -4, z: 8, yon: 200}]}),
      ...CAM(410, 110, 330, [['Ok: ?', 'pembe', '@0:cama'], ['Ok: 12', 'yesil', '@0:yazısını', '@1:söküyor'], ['Ok: ?', 'pembe', '@1:yenisini'], ['Ok: 11', 'sari', '@1:yenisini+14', '@1:ekran'], ['Ok: ?', 'pembe', '@1:ekran+8'], ['Ok: 10', 'sari', '@1:ekran+20', '@1:titreyip+8'], ['Ok: ?', 'pembe', '@1:titreyip+16'], ['Ok: 9', 'sari', '@1:titreyip+28', '@2:yapar'], ['Ok: ?', 'pembe', '@2:yazı'], ['Ok: 9', 'yesil', '@2:bir'], ['Ok: 8', 'yesil', '@2:yalnız'], ['Ok: 7', 'yesil', '@2:değiştir'], ['Ok: 6', 'yesil', '@2:değiştir+16']], 72),
      ...ALTA(800, [['Camdaki çıkartma', 'mavi', 8], ['setupHUD: takar', 'sari', '@0:takan'], ['changeHUDMorph: yazar', 'yesil', '@0:yazısını'], ['Sök, tak, sök, tak...', 'pembe', '@1:söküyor'], ['Yazı başa döndü', 'pembe', '@2'], ['Bir kez tak, sonra yaz', 'yesil', '@2:bir']], 146),
    ]}},
    {ad: 'oklar', gosteri: true, adim: 2, kod: D2, ortam: OD2, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Ok atıyorum. On bir okum kaldı, altta yazıyor. Avı da vurdum.',
      ['Ok sayım gitti! O satır ortaktır, son gelen haber öncekini siler.', null, 0.2],
      ['Sayıyı sahneye taşıyorum. Sahnenin adı oklar, içindeki yazının numarası sıfır.', null, 0.2],
      ['Atıyorum. Köşe boş, hata da yok! Çünkü sahneyi takmadım.', null, 0.2],
      ['getDisplayedHUDs, şu an camda ne var, onu söyler. oklar yoksa takıyorum.', null, 0.2],
      ['Atıyorum, köşede! Avı vurdum. Haber altta, sayı yerinde.', null, 0.3],
    ], i: [BAS('@0:atıyorum', AT), OY_('@0:altta'), BAS('@0:vurdum', AV), OY_('@1:satır'), ['@2:taşıyorum', 'degistir', 23, D2A, D2B], ['@2:adı', 'fare', '23:"oklar"'], ['@2:numarası', 'fare', '23:0, '], CAL('@3'), OY_('@3:köşe'), ['@4:camda', 'ekle', 22, D2C], ['@4:yoksa', 'fare', '24:p.setupHUD'], CAL('@5'), OY_('@5:köşede'), BAS('@5:vurdum', AV), ['@5:yerinde', 'kutla', 'oyun']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. goster fonksiyonu, enerji sahnesi camda yoksa taksın. Varsa bir daha takmasın.',
      'Sonra sıfır numaradaki yazıyı değiştirsin. Yeni yazıyı hazır etiket fonksiyonu kurar.',
    ], i: [['@0:enerji', 'isaret', '12:p.sendActionBar(metin);', '@1:hazır'], GOR('@0:varsa'), ['@1:etiket', 'fare', '1:etiket(metin)']]},
    // ---- 3: hangi bilgi nereye ----
    {ad: 'yer', bolum: 'Üç yer, üç iş', gosteri: true, adim: 2, kod: C2, ortam: O2, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Artık üç yerin var. Hangisini seçeceğini iki soru söyler.',
      'Oyuncu seçecek mi, yazacak mı? Evetse pencere aç. Yalnız bakacaksa açma.',
      'O zaman ikinci soru. Bilgi hep mi dursun? Hep duracaksa HUD. Bir an yeterse hotbar üstü.',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 690, 'Oyun', {bak: [[0, 0.5, -3, 0, 4], ['@1', 0.5, 0, 0, 4], ['@2', 0.5, 0, 0, 4], ['@2!', 0.5, 8, 0, 4]], canlilar: [KOYLU(2.4, 13, 'Kaan'), {tur: 'pig', x: -4, z: 12, yon: 200}], aksiyon: [['@2:yeterse', '§eAnahtarın yok']]}),
      {t: 'kagit', x: 740, y: 130, w: 440, baslik: 'Market', isler: [['Elma', '@1:seçecek'], ['Ekmek', '@1:seçecek+8'], ['Elmas', '@1:seçecek+16']], okuma: [[1, '@1:yazacak'], [3, '@1:evetse']], goster: '@1:seçecek', gir: '@1:seçecek', gizle: '@1:yalnız'},
      ...CAM(410, 110, 370, [['Mermi: 24', 'yesil', '@2:hud'], ['Mermi: 23', 'yesil', '@2:bir'], ['Mermi: 22', 'yesil', '@2:hotbar']], 62),
      ...ALTA(800, [['İki soru sor', 'mavi', 8], ['1. Seçecek mi?', 'sari', '@1'], ['Evet: pencere', 'pembe', '@1:evetse'], ['2. Hep mi duracak?', 'sari', '@2'], ['Hep: HUD', 'yesil', '@2:hud'], ['Bir an: hotbar üstü', 'turuncu', '@2:bir']], 150),
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'soru', c: ['Yedi bilgi, üç yer. Her birini en uygun yere taşı.'], i: [['@0:yedi', 'fare', 'parca-0'], ['@0:üç', 'fare', 'kutu-0'], ['@0:taşı', 'fare', 'kutu-1']]},
    // ---- 4: enerji göstergesi ----
    {ad: 'posta', bolum: 'Aynı mektubu yollama', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Canlı gösterge döngüyle çalışır, saniyede dört tur. Enerji yüzde duruyor, ama postacı her turda yine yüz yazan bir mektup götürüyor.',
      'Yirmi oyuncu varsa, saniyede seksen mektup eder. Hepsi aynı şeyi söylüyor!',
      'Yolladığın son mektubun kopyasını sakla. Yenisi aynıysa, postacı otursun.',
      'Oyuncu çıkıp girerse camı boşalır. O zaman kopyayı da at. Yoksa yolladım sanır, bir daha yollamazsın.',
    ], perde: {gorsel: [
      OYUN(410, 40, 1100, 690, 'Sunucudan oyuncuya', {bak: [[0, 0.5, 0.8, 0, 8, 1.9]], ek: [[0, EVLER]], canlilar: [KOYLU(-4, 7, 'Sunucu', {salla: ['@0:yine', '@1', '@2:sakla', '@3:kopyayı']}), KISI(4.6, 7, 'Oyuncu', {bit: '@3'}), KISI(4.6, 7, 'Oyuncu', {bas: '@3', yol: [['@3', 4.6, 7], ['@3:girerse-10', 8.6, 3], ['@3:girerse', 8.6, 3], ['@3:boşalır+6', 4.6, 7]]}), KOYLU(-2.4, 6.2, 'Postacı', {el: 'paper', bit: '@2', yol: SEFER('@0:postacı', 9)}), KOYLU(-1.6, 5.4, 'Postacı', {bas: '@2'})], parcacik: [TOP('@0:mektup', 3.4, 66, 6.2), TOP('@1:seksen', 3.4, 66, 6.2, 24), TOP('@1:aynı', 3.4, 66, 6.2, 24), TOP('@2:otursun', -1.6, 66.4, 5.2, 10, 0.4, 'happyVillager')]}),
      ...CAM(410, 104, 400, [['100', 'mavi', '@0:yüz'], ['100', 'mavi', '@0:yine'], ['100', 'pembe', '@0:mektup'], ['100', 'pembe', '@1', '@1:seksen'], ['80 mektup', 'pembe', '@1:seksen', '@2'], ['Kopya: 100', 'sari', '@2:kopyasını', '@3:at'], ['Kopya: yok', 'yesil', '@3:at']], 58),
      ...ALTA(800, [['Saniyede dört tur', 'mavi', 8], ['100, 100, 100, 100...', 'pembe', '@0:yine'], ['20 oyuncu, 80 mektup', 'pembe', '@1'], ['Son yolladığını sakla', 'yesil', '@2'], ['Aynıysa yollama', 'yesil', '@2:yenisi'], ['Çıkıp girdi: cam boş', 'sari', '@3'], ['Kopyayı da hemen at', 'yesil', '@3:zaman']], 146),
    ]}},
    {ad: 'gizli', gosteri: true, adim: 4, kod: D4, ortam: OD4, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Bu kod ne kadar gizlendiğimi ölçüyor. Eğilip çalıştırıyorum, sayı artıyor.',
      ['Yüz on, yüz yirmi, durmuyor! Sohbete de bak, her turda bir mektup.', null, 0.6],
      ['Doğruluyorum. Math.min yüzün üstüne çıkarmaz, Math.max sıfırın altına indirmez. İkisi iç içe yazılır.', null, 0.2],
      ['Şimdi mektuplar. Metin son yolladığımla aynıysa çık. Değilse kopyasını sakla, sonra yolla.', null, 0.2],
      ['Yeniden çalıştırıyorum. Yüze indi, orada durdu. Sohbet de sustu!', null, 0.2],
    ], i: [BAS('@0:eğilip', EGIL), ...CALD('@0:çalıştırıyorum'), OY_('@0:artıyor'), SOH('@1:sohbete'), ['@2:math', 'ekle', 25, SING], ['@2:altına', 'fare', '26:Math.max'], ['@3:metin', 'ekle', 13, KOPG], ['@3:kopyasını', 'fare', '16:son[p.getName()]'], ...CALD('@4'), OY_('@4:yüze'), SOH('@4:sustu'), ...DURDUR('@4!+20', ALT(['var son = {};'], ETIKET('0.5'), F('goster(p, metin)', ...KOPG.split('\n').map((x) => x.slice(4)), MEK, KOYG), DEG(TUR4, ['-10);', '-10);\n' + SING]), F('main(c)', P, '', 'p.setupHUD("gizli");', 'delete son[p.getName()];', 'adim(c, p.getName());')).join('\n').split('\n'))]},
    {ad: 'dokun', gosteri: true, adim: 4, kod: DK4, ortam: OD4, duzen: 'kod', c: ['Bir arkadaşın aynısını yazdı. Ama oyuncu çıkıp girince köşedeki sayı gelmiyor. Çünkü kopya, oyuncuyla birlikte silinmeyen bir yerde duruyor. Suçlu satır hangisi? Üstüne dokun.'], i: [['@0', 'fare', '1:goster']],
      dokun: {dogru: ['7:d.setString("son", metin);', '5:d.getString("son")', '3:var d = p.getStates();'], yakin: ['30:p.setupHUD("gizli");', '8:p.changeHUDMorph'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. adim fonksiyonunda koşan iki kaybetsin, duran bir kazansın. Sayı sıfırla yüz arasında kalsın, deftere yazılsın.',
      'goster de son yollananı sonYazi kutusunda saklasın, aynıysa yollamasın. Denerken koş kutusunu işaretle.',
    ], i: [['@0:koşan', 'isaret', '27:var enerji', '@1'], GOR('@0:sıfırla'), ['@1:sonyazi', 'fare', '1:sonYazi'], ['@1:aynıysa', 'fare', '14:p.changeHUDMorph'], ['@1:koş', 'fare', 'panel:' + KOS]]},
    // ---- 5: yetmiyor ----
    {ad: 'soru', bolum: 'Küçük bir soru', soru: 5, duzen: 'soru', c: ['Atılma otuz enerji istiyor, oyuncuda on iki var. Dövüşün tam ortasında, enerjin yetmiyor diyeceksin. Nereye yazarsın?']},
    // ---- 6: boss çubuğu ----
    {ad: 'sofra', bolum: 'Boss’un canı, herkesin camı', gosteri: true, adim: 6, kod: B6, ortam: O6, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Boss’un canı tek, bakan çok. Herkesin camı ayrı, sen de masa masa dolaşan bir garsonsun.',
      'Yeni oturana tabağını getir, adını kutuya yaz. Yemek değişirse, yalnız içindekini değiştir.',
      'Kalkanın tabağını topla, adını da sil. Silmezsen, geri gelince önünde tabak var sanırsın. Aç kalır!',
    ], perde: {gorsel: [
      OYUN(180, 40, 1060, 690, 'Lokanta', {bak: [[0, 0.5, -0.6, 0, 9, 2]], ek: [[0, SOFRA], ['@1:tabağını', [['cake', 2, 65, 5]]], ['@1:adını', [['cake', -2, 65, 5]]], ['@1:değişirse', [['melon_block', 2, 65, 5], ['melon_block', -2, 65, 5]]], ['@2:topla', [['air', -2, 65, 5]]]],
        canlilar: [KISI(2.6, 6.5, 'Ece', {salla: ['@0:herkesin', '@1:değiştir']}), KISI(-1.6, 6.5, 'Kaan', {bit: '@2', salla: ['@0:herkesin', '@1:değiştir']}), KISI(-1.6, 6.5, 'Kaan', {bas: '@2', yol: [['@2', -1.6, 6.5], ['@2:topla+10', -7, 6.5], ['@2:silmezsen', -7, 6.5], ['@2:gelince+6', -1.6, 6.5]], salla: ['@2:aç']}), KOYLU(0.5, 7.6, 'Sen', {yol: [[0, 0.5, 7.6], ['@0:dolaşan', 0.5, 7.6], ['@1:tabağını', 1.4, 5.6], ['@1:adını', -0.6, 5.6], ['@1:değişirse', 1.2, 5.6], ['@1:değiştir', -0.6, 5.6], ['@2:topla', -0.8, 5.6], ['@2:silmezsen', 0.5, 7.6]]})],
        parcacik: [TOP('@1:tabağını', 2.5, 65.8, 5), TOP('@1:adını', -1.5, 65.8, 5), TOP('@1:değişirse', 2.5, 66, 5), TOP('@1:değişirse', -1.5, 66, 5), TOP('@2:topla', -1.5, 65.8, 5), TOP('@2:aç', -1.6, 66.4, 6.2, 10, 0.4, 'angryVillager')]}),
      KUTU(1330, 40, 240, 'Ece', 'mavi', '@1', [['@1:adını', 'tabak']]), KUTU(1330, 400, 240, 'Kaan', 'turuncu', '@1', [['@1:adını+8', 'tabak'], ['@2:sil', 'yok'], ['@2:silmezsen', 'tabak']]),
      ...ALTA(800, [['Tek boss, çok cam', 'mavi', 8], ['Yeni geldi: tak', 'yesil', '@1'], ['Değişti: yalnız yaz', 'yesil', '@1:yemek'], ['Gitti: kapat ve sil', 'sari', '@2'], ['Silmedin, aç kaldı', 'pembe', '@2:silmezsen']], 150),
    ]}},
    {ad: 'ates', gosteri: true, adim: 6, kod: D6, ortam: OD6, duzen: 'esit', on: 0.5, art: 1.2, c: [
      'Ateşin yanındakiler ısınıyorsun yazısını görsün. Çalıştırıyorum, gördüm.',
      ['Uzaklaşıyorum. Yazı kapandı, güzel.', null, 0.2],
      ['Üşüdüm, dönüyorum. Ateşin yanındayım ama yazı yok!', null, 0.8],
      ['Kutuda adım duruyor. Kod da yazıyı görüyorum sanıyor. Kapatırken delete ile adımı da siliyorum.', null, 0.2],
      ['Çalıştırıyorum, sonra uzaklaşıyorum. Kapandı.', null, 0.2],
      ['Geri geliyorum. Bu kez yazı da geldi!', null, 0.5],
    ], i: [...CALD('@0:çalıştırıyorum'), OY_('@0:gördüm'), BAS('@1', 'git/0.5/-4.5'), OY_('@1:kapandı'), BAS('@2:üşüdüm', 'git/0.5/1.5'), OY_('@2:yok'), ['@3:kutuda', 'fare', '16:son[ad]'], ['@3:görüyorum', 'fare', '13:!son[ad]'], ['@3:kapatırken', 'ekle', 21, '            delete son[ad];'], ...CALD('@4'), BAS('@4:uzaklaşıyorum', 'git/0.5/-4.5'), OY_('@4:kapandı'), BAS('@5', 'git/0.5/1.5'), ['@5:geldi', 'kutla', 'oyun'], ...DURDUR('@5!+24', D6.flatMap((x, i) => (i === 20 ? [x, '            delete son[ad];'] : [x])))]},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende, dersin en zoru. Boss öldüyse ya da oyuncu uzaktaysa, açık çubuğu kapat, kaydını sil.',
      'Yakındaysa ve metin değiştiyse yolla. İlk kez görüyorsa, ondan önce sahneyi tak. Çizgileri cubuk fonksiyonu hazırlıyor.',
    ], i: [['@0:boss', 'isaret', '39:' + NOT6], ['@0:uzaktaysa', 'fare', '19:yakin'], ['@1:metin', 'fare', '31:metin'], ['@1:ilk', 'fare', '1:son'], ['@1:cubuk', 'fare', '31:cubuk(']]},
    // ---- Kendi oyununda ----
    {ad: 'sira7', bolum: 'Kendi oyununda yap', gorev: 7, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi dünyana geç. Enerji sahnesini panelde kur, scripti çalıştır, koş.',
      'Enerji iki kat hızlı iniyorsa, iki döngü birden dönüyordur. Canlı paneldeki numara burada da işe yarar. Yaptıkça işaretle.',
    ], i: [['@0:enerji', 'fare', 'madde-0'], ['@0:çalıştır', 'fare', 'madde-2'], ['@1:iki', 'fare', 'madde-2'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kod: C6, ortam: O6, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Toparlayalım. Seçim için pencere, hep duran bilgi için HUD, bir anlık haber için hotbar üstü.',
      'Sahneyi bir kez tak, yazıyı yalnız değişince yolla. Oyuncu gidince kapat, kaydını da sil.',
    ], perde: {gorsel: OZET([['Seçim: pencere', '@0:seçim'], ['Hep dursun: HUD', '@0:hep'], ['Bir anlık haber: hotbar üstü', '@0:bir'], ['Bir kez tak, değişince yolla', '@1:bir'], ['Giden oyuncu: kapat ve sil', '@1:oyuncu']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Artık koşarken de okunan göstergelerin var. Eline sağlık! Pencere, denetim, canlı yazı, çizim, gösterge. Sıradaki derste hepsini birleştirip, hileye dayanan gerçek bir market kuracaksın.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {hata: null, neden: '"ui" is not defined', ad: 's1-uiyok', yer: '~ui.'}, {hata: null, neden: '\\bc\\.sendActionBar is not', ad: 's1-kim', yer: '~c.sendActionBar'}, {neden: '^Hâlâ bir pencere', kod: 'sendActionBar', ad: 's1-ikisi', yer: '~openUI', iyi: true}, {neden: '^Hâlâ bir pencere', yok: 'background', ad: 's1-arkasiz', yer: '~openUI'}, {neden: '^Hâlâ bir pencere', ad: 's1-bos', yer: '~openUI'},
        {neden: 'yazı çıkmadı', kod: 'createUI', ad: 's1-acilmaz', yer: '~createUI', iyi: true}, {neden: 'yazı çıkmadı', kod: 'sendTitle', ad: 's1-baslik', yer: '~sendTitle', iyi: true}, {neden: 'yazı çıkmadı', kod: '\\.send\\(', ad: 's1-send', yer: '~.send(', iyi: true}, {neden: 'yazı çıkmadı', hata: null, yok: 'sendActionBar', ad: 's1-silindi', yer: '~var enerji', iyi: true}, {neden: '80 geçmeliydi', ad: 's1-tirnakli', yer: '~sendActionBar'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {hata: null, neden: 'satırda hata', kod: 'changeHUDMorph\\([^;]*, *metin *\\)', ad: 's2-metin', yer: '~0, metin'}, {hata: null, neden: '"enerji" is not defined', ad: 's2-tirnaksiz', yer: '~(enerji'}, {hata: null, neden: 'has is not a function', ad: 's2-ayrac', yer: '~getDisplayedHUDs.'},
        {neden: '^enerji sahnesi', yok: 'setupHUD|changeHUDMorph', ad: 's2-bos', yer: '~sendActionBar'}, {neden: '^enerji sahnesi', yok: 'setupHUD', ad: 's2-takmadi', yer: '~changeHUDMorph', iyi: true}, {neden: '^enerji sahnesi', kod: 'if *\\( *p\\.getDisplayedHUDs', ad: 's2-ters', yer: '~getDisplayedHUDs'}, {neden: '^enerji sahnesi', ad: 's2-ad', yer: '~setupHUD'},
        {neden: '^Köşede "Enerji" yazıyor', yok: 'changeHUDMorph', ad: 's2-ilkyazi', yer: '~setupHUD', iyi: true}, {neden: '^Köşede "Enerji" yazıyor', kod: 'changeHUDMorph\\([^,]*, *[1-9]', ad: 's2-numara', yer: '~changeHUDMorph'}, {neden: '^Köşede "Enerji" yazıyor', ad: 's2-sahne', yer: '~changeHUDMorph'}, {neden: '^Köşede', kod: 'etiket\\( *["\']', ad: 's2-tirnakli', yer: '~etiket("'},
        {neden: '^Sahne her seferinde', ad: 's2-her', yer: '~setupHUD', iyi: true}, {neden: '^Üç çalıştırmadan', ad: 's2-icinde', yer: '~changeHUDMorph', iyi: true},
      ],
    },
    3: {dogru: ['s3-dogru'], ipucu: ['s3-ipucu'], tasi: {0: 's3-market', 1: 's3-klan', 2: 's3-mermi', 3: 's3-boss', 4: 's3-sure', 5: 's3-anahtar', 6: 's3-altin'}},
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {hata: null, neden: '"?\\bad"? is not defined', ad: 's4-adyok', yer: '~sonYazi[ad]'}, {kod: 'max\\( *100', ad: 's4-minmax', yer: '~Math.max'}, {neden: '^Beş saniye koşunca', yok: 'isSprinting|===? *metin', ad: 's4-bos', yer: '~var enerji'}, {neden: '^Beş saniye koşunca', yok: 'isSprinting', ad: 's4-adim', yer: '~var enerji', iyi: true}, {neden: '^Beş saniye koşunca', yok: 'd\\.(?:setNumber|add)|"enerji", *enerji', ad: 's4-kayit', yer: '~goster(p, "', iyi: true}, {neden: '^Beş saniye koşunca', ad: 's4-miktar', yer: '~isSprinting'},
        {neden: '^Başta 100', kod: 'isSprinting(?! *\\()', ad: 's4-ayrac', yer: '~isSprinting'}, {neden: '^Başta 100 olmalıydı, 10[1-9]|^Dolu enerji', ad: 's4-ust', yer: '~isSprinting', iyi: true}, {neden: '^Başta 100', ad: 's4-ters', yer: '~isSprinting'}, {neden: '^Uzun koşudan', ad: 's4-alt', yer: '~isSprinting', iyi: true}, {neden: '^Oyuncu durdu', ad: 's4-dolmuyor', yer: '~isSprinting', iyi: true},
        {neden: '^Enerji on saniye|^Sahne koşarken', kod: 'setupHUD[\\s\\S]*setupHUD', ad: 's4-kur', yer: '~setupHUD'}, {neden: '^Enerji on saniye', kod: '===? *metin', yok: '\\] *= *metin', ad: 's4-kopya', yer: '~=== metin', iyi: true}, {neden: '^Enerji on saniye', ad: 's4-mektup', yer: '~changeHUDMorph', iyi: true}, {neden: '^Göstergede sayı', kod: '!==? *metin', ad: 's4-cikti', yer: '~!== metin'},
        {neden: '^Oyuncu çıkıp', kod: 'getString\\(', ad: 's4-defter', yer: '~getString('}, {neden: '^Oyuncu çıkıp', yok: 'delete +sonYazi', ad: 's4-sil', yer: '~setupHUD'}, {neden: '^Oyuncu çıkıp', ad: 's4-tek', yer: '~sonYazi ='},
      ],
    },
    5: {soru: ['s5-pencere', 's5-dogru', 's5-sahne', 's5-sohbet'], ipucu: ['s5-ipucu']},
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', tani: {degismedi: 's6-bos', bostirnak: 'eksik', hicsohbet: 'eksik'},
      durum: [
        {hata: null, kod: 'yakin\\( *p *\\)', ad: 's6-yakin', yer: '~yakin(p)'}, {hata: null, neden: 'satırda hata', kod: 'changeHUDMorph\\([^;]*, *metin *\\)', ad: 's6-etiket', yer: '~0, metin'}, {neden: '^Zamanlanmış işte', kod: '!yakin[^\\n]*\\|\\| *!yasiyor', ad: 's6-sira', yer: '~!yakin('},
        {neden: '^Çalıştır\'dan sonra', yok: 'setupHUD|changeHUDMorph', ad: 's6-bos', yer: '~var ad = p'}, {neden: '^Çalıştır\'dan sonra', yok: 'setupHUD', ad: 's6-takmadi', yer: '~changeHUDMorph', iyi: true}, {neden: '^Çalıştır\'dan sonra', kod: 'if *\\( *yasiyor *&& *yakin\\([^)]*\\) *\\)\\s*\\{\\s*if *\\( *son\\[ad\\]', ad: 's6-ters', yer: '~if (yasiyor && yakin'}, {neden: '^Çalıştır\'dan sonra', ad: 's6-ad', yer: '~setupHUD'},
        {neden: '^Boss dipdiri', ad: 's6-cizgi', yer: '~setupHUD', iyi: true}, {neden: 'yarıya indi', ad: 's6-degismez', yer: '~changeHUDMorph', iyi: true}, {neden: '^Ece de orada', ad: 's6-tirnak', yer: '~son["'}, {neden: '^Kaan 80 blok', yok: 'closeHUD', ad: 's6-kapanmaz', yer: '~&& yakin(', iyi: true}, {neden: '^Kaan 80 blok', yok: 'son\\[ad\\] *= *\\w', ad: 's6-yazmadi', yer: '~changeHUDMorph', iyi: true}, {neden: '^Kaan 80 blok', kod: '\\}\\s*if *\\( *son\\[ad\\] *!==', ad: 's6-elsiz', yer: '~if (son[ad] !== metin'}, {neden: '^Kaan 80 blok', ad: 's6-uzak', yer: '~if (!yasiyor', iyi: true},
        {neden: '^Kaan geri', kod: '\\breturn *;', ad: 's6-return', yer: '~return;'}, {neden: '^Kaan geri', ad: 's6-silmedi', yer: '~closeHUD', iyi: true}, {neden: '^Boss\'a kimse', ad: 's6-herkur', yer: '~setupHUD'}, {neden: '^Boss\'un canı değişmedi', ad: 's6-hepyolla', yer: '~changeHUDMorph', iyi: true}, {neden: '^Boss öldü, çubuk', ad: 's6-olum', yer: '~closeHUD', iyi: true}, {neden: '^Boss öldü ama döngü', ad: 's6-dongu', yer: '~scheduleScript'},
      ],
    },
    7: {dogru: ['s7-dogru']},
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Defter, oyuncu çıkınca silinmez. Kopya orada kalınca, kod zaten yolladım diyor. Kopya, sunucudaki kutuda dursun, sahne takılırken silinsin.'], i: [['@0:kopya', 'isaret', '7:d.setString']]},
    'dokun-yakin': {c: ['Bu satır işini yapıyor. Asıl soru, mektup neden yollanmıyor? Kopyanın yazıldığı yere bak.'], i: [['@0:kopyanın', 'odak', [1, 9]]]},
    'dokun-uzak': {c: ['Orası değil. Son yollanan metin nerede saklanıyor? En üstteki fonksiyona bak.'], i: [['@0:üstteki', 'odak', [1, 9]]]},
    // ---- 1. Pencere yürütmez ----
    's1-dogru': {c: ['Bilgi önünde, yol da açık! Oyuncu hiç durmadı. Üç saniye sonra yazı kendiliğinden gider.'], i: [KUT, OY_('@0:bilgi')]},
    's1-bos': {c: ['Pencere hâlâ açılıyor, oyuncu yerinde çakılı. Pencereyle ilgili satırları sil, yerine tek satırlık bir haber yaz.'], i: YER('@0:pencereyle')},
    's1-arkasiz': {c: ['Karartma gitti, yol görünüyor. Ama pencere hâlâ açık, tuşlar onda. Pencereyi tümden kaldır.'], i: YER('@0:pencereyi')},
    's1-ikisi': {c: ['Haber yerinde! Ama pencere de açılıyor, oyuncuyu yine durduruyor. Pencereyle ilgili satırları sil.'], i: YER('@0:pencereyle')},
    's1-acilmaz': {c: ['Pencere artık açılmıyor, güzel. Ama enerji de görünmüyor. Kalan pencere satırlarını sil, yerine sendActionBar yaz.'], i: YER('@0:kalan')},
    's1-uiyok': {c: ['Pencereyi kuran satır gitti, ama ona parça ekleyenler kalmış. Onları da sil.'], i: YER('@0:onları')},
    's1-silindi': {c: ['Oyuncu artık yürüyor! Ama enerjisini göremiyor. Tek satır ekle, oyuncuya sendActionBar ile yaz.'], i: YER('@0:tek')},
    's1-send': {c: ['Pencere gitti, güzel. Ama yazı sohbete düştü, koşarken oraya bakılmaz. Emrin adı sendActionBar olsun.'], i: YER('@0:emrin')},
    's1-baslik': {c: ['Bu, ekranın tam ortasına kocaman yazar, düşmanı kapatır. Alttaki ince satır için sendActionBar kullan.'], i: YER('@0:alttaki')},
    's1-kim': {c: ['Olaya yazı yollayamazsın, onun ekranı yok. Yazıyı oyuncuya yolla.'], i: YER('@0:yazıyı')},
    's1-tirnakli': {c: ['Artı işareti de tırnağın içinde kalmış, sayı yerine adı yazıldı. Tırnağı iki noktadan sonra kapat.'], i: YER('@0:tırnağı')},
    's1-ipucu': {c: ['Okları hatırla. Pencereye giden dört satır gitti, yerine tek satır geldi.'], i: [['@0:dört', 'fare', '5:var ui']]},
    's1-ipucu2': {c: ['Yazı zaten hazır, etiketin içinde duruyor. Onu sendActionBar emrine ver, oyuncuya yolla.'], i: [['@0:yazı', 'fare', '7:"§bEnerji']]},
    's1-goster': {gosteri: true, kod: B1, ortam: {}, duzen: 'esit', c: [
      ['Pencereyle ilgili her satırı siliyorum.', null, 0.2], ['Yerine tek satır, sendActionBar.', null, 0.2], ['Çalıştırıyorum. Yazı burada, pencere yok!', null, 0.6],
    ], i: [['@0', 'sec', 5, 10], ['@0:siliyorum', 'kod', M1('')], ['@1', 'ekle', 5, '    ' + BAR1], CAL('@2'), OY_('@2:yazı')]},
    // ---- 2. Camda duran yazı ----
    's2-dogru': {c: ['Köşede duruyor! Bir daha çalıştırıyorum. Sayı değişti, sahne hiç sökülmedi.'], i: [KUT, CAL('@0:çalıştırıyorum'), OY_('@0:sayı')]},
    's2-bos': {c: ['Yazı hâlâ hızlı çubuğun üstüne gidiyor, üç saniyede silinecek. Bu satırın yerine sahneyi tak, sonra yazıyı değiştir.'], i: YER('@0:bu')},
    's2-takmadi': {c: ['Yazıyı değiştiriyorsun, ama camda sahne yok. Hata da çıkmaz. Üstüne, yoksa takan satırı ekle.'], i: YER('@0:üstüne')},
    's2-ters': {c: ['Soru ters, camda varsa takıyorsun. Oysa yokken takmalısın. Başına ünlem koy.'], i: YER('@0:başına')},
    's2-ad': {c: ['Bu adda bir sahne yok. Adı küçük harfle, harfi harfine enerji yaz.'], i: YER('@0:adı')},
    's2-ilkyazi': {c: ['Sahne camda, süper! Ama hâlâ ilk yazısı duruyor. Altına, yazıyı değiştiren satırı ekle.'], i: YER('@0:altına')},
    's2-numara': {c: ['Sahne camda, ama o numarada bir yazı yok. Sahnedeki tek yazının numarası sıfır.'], i: YER('@0:numarası')},
    's2-sahne': {c: ['Değiştiren satır başka bir sahneye gidiyor. Oradaki ad, taktığın sahnenin adıyla aynı olsun.'], i: YER('@0:oradaki')},
    's2-metin': {c: ['Sahne düz yazı kabul etmiyor, içindeki parçanın tamamını ister. Metni etiket fonksiyonuna sar.'], i: YER('@0:metni')},
    's2-tirnakli': {c: ['Köşede metin yazıyor. Tırnağın içindeki şey aynen gider. Tırnakları kaldır.'], i: YER('@0:tırnakları')},
    's2-tirnaksiz': {c: ['Sahnenin adı bir yazı. Tırnaksız olunca, öyle bir kutu arıyor. Tırnak içine al.'], i: YER('@0:tırnak#2')},
    's2-ayrac': {c: ['Camdakileri sormak bir emir. Adından sonra boş parantez aç, sonra ara.'], i: YER('@0:boş')},
    's2-her': {c: ['Sayı doğru, ama sahne her seferinde sökülüp takılıyor. Titreyen usta geri geldi! Yalnız camda yoksa tak.'], i: YER('@0:yalnız')},
    's2-icinde': {c: ['İlk sayı geldi, sonra dondu. Değiştiren satır da sorunun içinde kalmış. Onu dışarı, altına al.'], i: YER('@0:onu')},
    's2-ipucu': {c: ['Okları hatırla. Üstteki satır sordu, yoksa taktı. Alttaki satır yazıyı değiştirdi.'], i: [['@0:üstteki', 'fare', '12:p.sendActionBar']]},
    's2-ipucu2': {c: ['Soru, getDisplayedHUDs içinde enerji var mı. Yoksa setupHUD. Sonra changeHUDMorph, sahnenin adı, sıfır ve etiketli metin.'], i: [['@0:soru', 'fare', '12:p.sendActionBar'], ['@0:etiketli', 'fare', '1:etiket(metin)']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, duzen: 'esit', c: [
      ['Camda enerji sahnesi yok mu, onu soruyorum.', null, 0.2], ['Yoksa takıyorum.', null, 0.2], ['Sonra yalnız yazıyı değiştiriyorum, sorunun dışında.', null, 0.2], ['Çalıştırıyorum. Doksan, köşede!', null, 0.6],
    ], i: [['@0', 'degistir', 12, BAR2, TAK2[0]], ['@1', 'ekle', 12, YAPI(TAK2.slice(1))], ['@2', 'ekle', 15, '\n    ' + KOY], CAL('@3'), OY_('@3:köşede')]},
    // ---- 3. Hangi bilgi nereye ----
    's3-dogru': {c: ['Yedisi de yerinde! Bundan sonra her bilgide bu iki soruyu sor.'], i: [['@0', 'kutla', 'kutu-1']]},
    's3-market': {c: ['Eşya seçmek için fare gerekir. Fare yalnız pencere açıkken serbesttir.']},
    's3-klan': {c: ['Ad yazmak için bir yazı kutusu lazım. O kutu yalnız pencerede var.']},
    's3-mermi': {c: ['Mermi sayısına ateş ederken bakılır. Durdurmasın, silinmesin de. Camda dursun.']},
    's3-boss': {c: ['Boss’un canı bütün dövüş boyunca görünmeli. Üç saniyede silinirse yetmez, camda dursun.']},
    's3-sure': {c: ['Süre, oynarken göz ucuyla okunur. Arena bitene kadar camda dursun.']},
    's3-anahtar': {c: ['Bu bir anlık uyarı. Bir an görünsün, kendiliğinden gitsin. Kapatmakla uğraşma.']},
    's3-altin': {c: ['Beş altın geldi, bitti. Kısa haber bu. Toplam altın olsaydı camda dururdu.']},
    's3-ipucu': {c: ['İki soru sor. Oyuncu seçecek ya da yazacak mı? Değilse, bu bilgi hep mi durmalı?'], i: [['@0:seçecek', 'fare', 'kutu-0'], ['@0:hep', 'fare', 'kutu-1']]},
    // ---- 4. Enerji göstergesi ----
    's4-dogru': {c: ['Çalışıyor! Koş kutusuna basıyorum, sayı hemen yön değiştirdi.', ['Yüzde beklerken tek mektup bile gitmiyor. Postacı oturuyor!', null, 0.2]], i: [KUT, BAS('@0:basıyorum', KOS), OY_('@0:sayı')]},
    's4-bos': {c: ['Enerji hiç değişmiyor, kod onu yalnız okuyup gösteriyor. İlk iş burada. Koşuyorsa iki azalt, değilse bir artır.'], i: YER('@0:burada')},
    's4-adim': {c: ['Postacı dinleniyor, güzel! Ama enerji hep aynı. Okuduğun sayıya, koşuyorsa eksi iki, değilse bir ekle.'], i: YER('@0:okuduğun')},
    's4-ayrac': {c: ['Koşuyor mu sorusunun parantezleri yok. O zaman cevap hep evet sayılır. Sonuna boş parantez koy.'], i: YER('@0:sonuna')},
    's4-kayit': {c: ['Hesap doğru, ama sonuç deftere yazılmıyor. Her tur yine yüzden başlıyor. Yeni sayıyı deftere yaz.'], i: YER('@0:yeni')},
    's4-ters': {c: ['Ters olmuş, duran yoruluyor, koşan dinleniyor! Eksi iki öne, bir arkaya gelsin.'], i: YER('@0:eksi')},
    's4-ust': {c: ['Duran oyuncunun enerjisi yüzü aştı. Yazmadan önce sınırla, yüzden çok olmasın.'], i: YER('@0:yazmadan')},
    's4-alt': {c: ['Uzun koşuda sayı sıfırın altına indi. Bir de Math.max ekle, sıfırdan az olmasın.'], i: YER('@0:math')},
    's4-minmax': {c: ['İki sınır yer değiştirmiş, sayı hep yüz oluyor. Math.max sıfırla, Math.min yüzle çalışsın.'], i: YER('@0:math')},
    's4-miktar': {c: ['Enerji iniyor, ama hızı farklı. Koşarken her turda tam iki azalsın.'], i: YER('@0:koşarken')},
    's4-dolmuyor': {c: ['Koşunca iniyor, güzel. Ama durunca dolmuyor. Koşmuyorsa bir ekle.'], i: YER('@0:koşmuyorsa')},
    's4-mektup': {c: ['Enerji tam istediğin gibi! Ama postacı boş durmuyor, aynı yazıyı yine yolluyor. Yollamadan önce, son yollananla aynı mı diye sor.'], i: YER('@0:yollamadan')},
    's4-kopya': {c: ['Soruyorsun, güzel. Ama kutu hep boş, kopyayı koyan yok. Yollarken metni sonYazi kutusuna da yaz.'], i: YER('@0:yollarken')},
    's4-cikti': {c: ['Soru ters, yeni yazı gelince çıkıyorsun. Aynıysa çık, farklıysa yolla.'], i: YER('@0:aynıysa')},
    's4-adyok': {c: ['Bu fonksiyon ad kutusunu tanımıyor, o başka fonksiyonda. İlk satırda oyuncunun adını al.'], i: YER('@0:bu')},
    's4-kur': {c: ['Yazı değişsin diye sahneyi baştan takıyorsun, titreyen usta bu! Takma işi başta bir kez yapıldı. Buradan kaldır.'], i: YER('@0:buradan')},
    's4-sil': {c: ['Oyuncu çıkıp girince köşe ilk yazıda kaldı. Kopya duruyor, kod da yolladım sanıyor. Sahneyi takarken kaydı da sil.'], i: YER('@0:sahneyi')},
    's4-defter': {c: ['Kopyayı deftere yazmışsın. Oyuncu çıkıp girince o silinmez, ama camı boşalır. Hazır duran sonYazi kutusunu kullan.'], i: YER('@0:kopyayı')},
    's4-tek': {c: ['Bütün oyuncular tek kopyayı paylaşıyor. Herkesinki ayrı dursun. Köşeli parantezle oyuncunun adını yaz.'], i: YER('@0:köşeli')},
    's4-ipucu': {c: ['Gizlilik sayısını hatırla. Orada eğiliyor mu diye sordum, sen koşuyor mu diye sor. Sonra sınırla, deftere yaz.'], i: [['@0:sen', 'fare', '27:var enerji']]},
    's4-ipucu2': {c: ['Postacıya gelince. Adı al, kutudaki metin yenisiyle aynıysa çık. Değilse yaz, sonra yolla.'], i: [['@0:adı', 'fare', '14:p.changeHUDMorph']]},
    's4-goster': {gosteri: true, kod: B4, ortam: O4, duzen: 'esit', c: [
      ['Postacıdan başlıyorum. Son yolladığımla aynıysa çık, değilse kopyasını sakla.', null, 0.2], ['Şimdi enerji. Koşuyorsa iki azalsın, değilse bir artsın.', null, 0.2], ['Sıfırla yüz arasında tut, deftere yaz.', null, 0.2], ['Çalıştırıp koşuyorum, iniyor. Durdum, doluyor!', null, 0.8],
    ], i: [['@0:son', 'ekle', 13, YAPI(G4.slice(0, -1))], ['@1:koşuyorsa', 'degistir', 35, OKU4 + ';', ART4], ['@2', 'ekle', 36, YAPI([SINIR, YAZ4])], ...CALD('@3'), BAS('@3:koşuyorum', KOS), OY_('@3:iniyor'), BAS('@3:durdum', KOS), ...DURDUR('@3!+20', C4)]},
    // ---- 5. Yetmiyor ----
    's5-dogru': {c: ['Tam yeri! Gözünün önünde çıkar, üç saniyede silinir. Dövüş hiç durmaz.']},
    's5-pencere': {c: ['Dövüşün ortasında kaputu açtın! Oyuncu pencereyi kapatana kadar vurulur. Durdurmayan bir yer ara.']},
    's5-sahne': {c: ['Bu yazı camda kalır, sen kapatana kadar. Bir anlık uyarı için fazladan iş. Kendiliğinden giden hangisi?']},
    's5-sohbet': {c: ['Çalışır, ama sohbete düşer. Üst üste basınca sohbet dolar. Göz önünde bir yer daha var.']},
    's5-ipucu': {c: ['İki soruyu sor. Oyuncu bir şey seçmeyecek. Yazı da hep durmayacak, bir an yeter.']},
    // ---- 6. Boss can çubuğu ----
    's6-dogru': {c: ['Çubuk tepede, otuz çizgi dolu! Dövüşen herkes aynı canı görüyor.', ['Uzaklaşanın çubuğu kapanıyor, geri gelene yeniden takılıyor. Zor bir işi bitirdin!', null, 0.2]], i: [KUT, ...CALD('@0'), OY_('@0:çizgi')]},
    's6-bos': {c: ['Döngü herkesi geziyor, ama kimseye bir şey takmıyor. Bu satırın altına iki durum yaz. Görmemeli mi, görmeli mi?'], i: YER('@0:bu')},
    's6-takmadi': {c: ['Çizgileri yolluyorsun, ama camda sahne yok. Kaydı yoksa ilk kez görüyor demektir. Yollamadan önce sahneyi tak.'], i: YER('@0:yollamadan')},
    's6-ad': {c: ['Bu adda bir sahne yok, takılmadı. Adı küçük harfle, harfi harfine boss yaz.'].map((x) => [x, x.replace('boss', 'bos')]), i: YER('@0:adı')},
    's6-ters': {c: ['Koşul ters, yakındakinin çubuğunu kapatıyorsun. Boss öldüyse ya da oyuncu uzaktaysa kapat.'], i: YER('@0:boss')},
    's6-yakin': {c: ['Yakın mı diye soruyorsun, ama kime yakın? Parantezin içine boss’u da ver.'], i: YER('@0:parantezin')},
    's6-sira': {c: ['Boss ölünce ortada boss kalmıyor, sen yine de uzaklığını ölçüyorsun. Yaşıyor mu sorusu başa gelsin.'], i: YER('@0:yaşıyor')},
    's6-etiket': {c: ['Sahne düz yazı kabul etmiyor. Metni etiket fonksiyonuna sar, öyle yolla.'], i: YER('@0:metni')},
    's6-cizgi': {c: ['Sahne takıldı, ama içi boş. Çizgileri yollayan satır yok. Taktıktan sonra yazıyı değiştir.'], i: YER('@0:taktıktan')},
    's6-degismez': {c: ['Çubuk geldi, ama can azalınca çizgiler aynı kaldı. Yalnız ilk seferde yolluyorsun. Yazı her değiştiğinde yolla.'], i: YER('@0:yazı')},
    's6-tirnak': {c: ['Tırnak içindeki ad, herkes için aynı kutu. Sana gidince, Ece almış sayıldı. Tırnakları kaldır.'], i: YER('@0:tırnakları')},
    's6-kapanmaz': {c: ['Yaklaşana geliyor, süper! Ama uzaklaşanın çubuğu ekranda kaldı. Görmemesi gerekene closeHUD de, kaydını da sil.'], i: YER('@0:görmemesi')},
    's6-uzak': {c: ['Boss ölünce kapatıyorsun, güzel. Ama Kaan seksen blok uzakta, çubuğu hâlâ duruyor. Koşula uzaklığı da ekle.'], i: YER('@0:koşula')},
    's6-yazmadi': {c: ['Yolluyorsun, ama kime ne yolladığını yazmıyorsun. Kapatırken kutu boş çıkıyor. Yolladıktan sonra metni son kutusuna yaz.'], i: YER('@0:yolladıktan')},
    's6-elsiz': {c: ['Uzaktakini kapatıyorsun, hemen altta yeniden takıyorsun. İkinci soru, ancak birincisi tutmazsa sorulsun. Başına else koy.'], i: YER('@0:başına')},
    's6-silmedi': {c: ['Kaan geri döndü, önünde tabak yok! Çubuğu kapattın, kaydı kaldı. Kapatınca kaydını da sil.'], i: YER('@0:kapatınca')},
    's6-return': {c: ['Bir oyuncu uzaktaysa bütün fonksiyon bitiyor, sıradakiler hiç görülmüyor. Oyuncuyu atlamak için continue kullan, ya da else ile ayır.'], i: YER('@0:oyuncuyu')},
    's6-herkur': {c: ['Çubuk her turda sökülüp takılıyor, saniyede dört kez titriyor. Yalnız kaydı yoksa tak, yalnız metin değişince yolla.'], i: YER('@0:yalnız')},
    's6-hepyolla': {c: ['Her şey yerinde! Bir tek postacı yoruluyor, can aynıyken de yolluyor. Metin son yollananla aynıysa geç.'], i: YER('@0:metin')},
    's6-olum': {c: ['Boss öldü, çubuğu camda kaldı. Kapatma işi, boss yaşamıyorsa da çalışsın.'], i: YER('@0:kapatma')},
    's6-dongu': {c: ['Boss öldü, ama döngü boşuna dönüyor. Yeniden kurma işi, yalnız boss yaşıyorsa yapılsın.'], i: YER('@0:yeniden')},
    's6-ipucu': {c: ['Garsonu hatırla. Kalkanın tabağını topla, adını sil. Kalan oyuncularda, yemek değiştiyse yolla. Yeni gelene önce tabak koy.'], i: [['@0:kalkanın', 'fare', '39:' + NOT6]]},
    's6-ipucu2': {c: ['İki soru, else ile bağlı. Birinci, boss yaşamıyor ya da oyuncu yakın değil. İkinci, son yollanan metinden farklı.'], i: [['@0:birinci', 'fare', '39:' + NOT6], ['@0:ikinci', 'fare', '31:metin']]},
    's6-goster': {gosteri: true, kod: B6, ortam: DOVUS, duzen: 'esit', c: [
      ['Boss yaşamıyorsa ya da oyuncu uzaktaysa, görmemeli.', null, 0.2], ['Kaydı varsa kapat, kaydını sil.', null, 0.2], ['Yakındaysa ve metin değiştiyse, sıra bende.', null, 0.2], ['Kaydı yoksa sahneyi tak.', null, 0.2], ['Çizgileri yolla, kopyasını sakla.', null, 0.2], ['Çalıştırıyorum, çubuk geldi. Vuruyorum, azaldı!', null, 0.8],
    ], i: [['@0', 'degistir', 39, NOT6, `if (${UZAK})`], ['@1', 'ekle', 39, YAPI(['{', ...IC(KAPAT), '}'], 2)], ['@2', 'ekle', 46, YAPI(['else if (son[ad] !== metin)', '{', '}'], 2)], ['@3', 'ekle', 48, YAPI(ILKB, 3)], ['@4', 'ekle', 52, '\n' + YAPI([KOYB, SAKB], 3)], ...CALD('@5'), OY_('@5:çubuk'), BAS('@5:vuruyorum', VUR), ...DURDUR('@5!+20', C6)]},
    's7-dogru': {c: ['Tamam! Artık kendi oyuncuların da koşarken enerjisini görüyor.']},
  },
  dene: {
    1: [['s1-arkasiz', Y1['s1-arkasiz']], ['s1-ipucu', IPU], ['s1-ikisi', Y1['s1-ikisi']], ['s1-acilmaz', Y1['s1-acilmaz']], ['s1-ipucu2', IPU], ...DE(Y1, 's1-uiyok', 's1-send', 's1-baslik', 's1-kim', 's1-tirnakli'), ['s1-silindi', M1()], ['s1-bos', DEG(B1, ['80;', '80; '])], ['s1-dogru', C1]],
    2: [['s2-bos', DEG(B2, ['(metin);', '("" + metin);'])], ...DE(Y2, 's2-takmadi'), ['s2-ipucu', IPU], ...DE(Y2, 's2-ters', 's2-ad', 's2-ilkyazi'), ['s2-ipucu2', IPU], ...DE(Y2, 's2-numara', 's2-sahne', 's2-metin', 's2-tirnakli', 's2-tirnaksiz', 's2-ayrac', 's2-her', 's2-icinde', 's2-dogru')],
    3: [['s3-ipucu', IPU], ...['market', 'klan', 'mermi', 'boss', 'sure', 'anahtar', 'altin'].map((k, i) => ['s3-' + k, [['tasi', i + 1, [2, 3, 1, 3, 1, 2, 2][i]]]]), ['s3-dogru', [1, 1, 2, 2, 2, 3, 3].map((k, i) => ['tasi', i + 1, k])]],
    4: [['s4-bos', DEG(B4, ['var enerji = d', 'var enerji = 0 + d'])], ...DE(Y4, 's4-adim'), ['s4-ipucu', IPU], ...DE(Y4, 's4-ayrac', 's4-kayit', 's4-ters'), ['s4-ipucu2', IPU], ...DE(Y4, 's4-ust', 's4-alt', 's4-minmax', 's4-miktar', 's4-dolmuyor', 's4-mektup', 's4-kopya', 's4-cikti', 's4-adyok', 's4-kur', 's4-sil', 's4-defter', 's4-tek', 's4-dogru')],
    5: [['s5-pencere', 0], ['s5-ipucu', IPU], ['s5-sahne', 2], ['s5-sohbet', 3], ['s5-dogru', 1]],
    6: [['s6-bos', K6('// sıra bende')], ...DE(Y6, 's6-takmadi'), ['s6-ipucu', IPU], ...DE(Y6, 's6-ad', 's6-ters', 's6-yakin'), ['s6-ipucu2', IPU], ...DE(Y6, 's6-sira', 's6-etiket', 's6-cizgi', 's6-degismez', 's6-tirnak', 's6-kapanmaz', 's6-uzak', 's6-yazmadi', 's6-elsiz', 's6-silmedi', 's6-return', 's6-herkur', 's6-hepyolla', 's6-olum'), ['s6-dongu', C6.join('\n').replace(/    if \(yasiyor\)\n    \{\n    (.*)\n    \}/, '$1').split('\n')], ['s6-dogru', C6]],
  },
}));
