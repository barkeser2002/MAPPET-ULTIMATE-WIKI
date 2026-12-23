// 115. ders: boyutlar. Ayrı dünya kurmak, false dönen kapı, ışınlandıktan sonra dünyayı sormak, tek kullanımlık dönüş yeri, yedek, kapıyı çalmak. Gösteriler: Ay yolculuğu. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
/** Altyazıdaki adların okunuşu */
const TEK = (h) => new RegExp(`(?<![\\p{L}\\p{N}_])${h}(?![\\p{L}\\p{N}_])`, 'gu');
const SOZ = [['true', 'tru'], ['false', 'fols'], ['null', 'nal'], ['return', 'ritörn'], ['c', 'ce'], ['p', 'pe'], ['Java', 'cava'], ['kapi', 'kapı'], ['gir', 'gir'], ['cik', 'çık'], ['giris', 'giriş'], ['bosZindan', 'boş zindan'], ['Script', 'Sıkript']].slice(0, -1).map(([a, b]) => [TEK(a), b]);
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// ---- Kod parçaları (ders dosyasıyla birebir) ----
const IC = (l) => l.map((x) => (x ? '    ' + x : x)), F = (bas, ...ic) => [`function ${bas}`, '{', ...IC(ic.join('\n').split('\n')), '}'], ARALI = (...l) => l.flatMap((x, i) => (i ? ['', ...x] : x)), M = (l) => l.join('\n') + '\n';
const P = 'var p = c.getSubject();', KAPALI = 'p.send("§cZindan şu an kapalı.");', HOS = 'p.send("§aZindana hoş geldin!");', ISIN = 'p.teleportToDimension("zindan")', SART = (sart, ...ic) => `if (${sart})\n{\n${IC(ic).join('\n')}\n}`;
// 1: panel
const KAPI = F('main(c)', P, '', SART('!' + ISIN, 'p.send("§cZindan açılmadı.");')), LOBI = {baslik: 'Bekleme salonu', kimlik: 7, uretec: 'flat'}, K1 = {dimensions: {lobi: LOBI}, scripts: {kapi: M(KAPI)}};
// 2: cevaba bak
const K2 = (...ic) => F('main(c)', P, '', ...ic), B2 = K2(ISIN + ';', HOS), SOR2 = SART('!' + ISIN, KAPALI, 'return;'), C2 = K2(SOR2, '', HOS);
// 3: hangi dünya
const GIT = `if (!${ISIN}) return;`, DUNYA = 'var dunya = p.getWorld();', DOGUR = 'for (var i = -1; i <= 1; i++)\n{\n    dunya.spawnEntity("minecraft:zombie", 0.5 + i * 2, 65, 3.5);\n}', UST3 = (d) => `var p = c.getSubject(),\n    dunya = ${d};`;
const B3 = F('main(c)', UST3('c.getWorld()'), '', GIT, '', DOGUR), K3 = (...ic) => F('main(c)', P, '', ...ic), C3 = K3(GIT, '', DUNYA, '', DOGUR);
// 4: fiş
const GERI = 'p.teleportBack();', EVE = 'p.teleportToOverworld();', BULAMADIM = 'p.send("§eKapını bulamadım, meydandasın.");', VAR4 = 'p.hasDimensionReturnPoint()', B4 = K2(GERI), C4 = K2(SART(VAR4, GERI, 'return;'), '', EVE, BULAMADIM);
// 6: yedek
const GITZ = 'p.teleportToDimension(ZINDAN)', CANI = 'p.setHp(p.getMaxHp());', YERI = 'var k = p.getPosition(),\n    st = p.getStates();', YAZ6 = ['x', 'y', 'z'].map((e) => `st.setNumber("kapi.${e}", k.${e});`).join('\n'), OKU6 = 'var st = p.getStates();', KOY6 = 'p.setPosition(st.getNumber("kapi.x"), st.getNumber("kapi.y"), st.getNumber("kapi.z"));', ONUNDE = 'p.send("§aKapının önündesin.");';
const KAPALI6 = SART('!' + GITZ, KAPALI, 'return;'), GIR6 = [YERI, '', YAZ6, '', KAPALI6, '', CANI], CIK6 = [OKU6, '', SART('!p.teleportBack()', EVE, KOY6), '', ONUNDE], GIRIS6 = [P, '', 'if (zindandaMi(p)) cik(p);'];
const K6 = (gir, cik, giris) => ['var ZINDAN = "zindan";', '', ...ARALI(F('zindandaMi(p)', 'return p.getWorld().getMappetDimensionId() === ZINDAN;'), F('gir(p)', ...gir), F('cik(p)', ...cik), F('main(c)', P, '', 'if (zindandaMi(p)) cik(p);\nelse gir(p);'), giris.length ? F('giris(c)', ...giris) : ['function giris(c)', '{', '}'])];
const B6 = K6([GITZ + ';'], [GERI], []), C6 = K6(GIR6, CIK6, GIRIS6);
// 7: kapıyı çal
const EKIP = F('ekip(c, p)', 'var k = p.getPosition(),\n    yakin = c.getWorld().getEntities(k.x, k.y, k.z, 5),\n    sonuc = [];', '', 'for (var i = 0; i < yakin.size(); i++)\n{\n    if (yakin.get(i).isPlayer()) sonuc.push(yakin.get(i));\n}', '', 'return sonuc;');
const DOLU = SART('!ad', 'p.send("§eBütün zindanlar dolu, biraz bekle.");', 'return;'), ANA7 = F('main(c)', 'var p = c.getSubject(),\n    kisiler = ekip(c, p),\n    ad = bosZindan(c);', '', DOLU, '', 'for (var i = 0; i < kisiler.length; i++)\n{\n    kisiler[i].teleportToDimension(ad);\n}');
const LISTE7 = 'var liste = c.getServer().getAllPlayers();', BAK7 = 'for (var i = 0; i < liste.size(); i++)\n{\n    if (liste.get(i).getWorld().getMappetDimensionId() === ad) return true;\n}', ICERDE = [LISTE7, '', BAK7, '', 'return false;'], GEZ7 = 'for (var i = 0; i < ZINDANLAR.length; i++)\n{\n    if (!icerde(c, ZINDANLAR[i])) return ZINDANLAR[i];\n}', BOS7 = [GEZ7, '', 'return null;'];
const K7 = (icerde, bos, ana = ANA7, ust = []) => ['var ZINDANLAR = ["zindan_1", "zindan_2"];', '', ...ust, ...ARALI(...(icerde ? [F('icerde(c, ad)', ...icerde)] : []), F('bosZindan(c)', ...bos), EKIP, ana)], B7 = K7(null, ['return ZINDANLAR[0];']), C7 = K7(ICERDE, BOS7);
export const KONTROL = {2: [B2, C2], 3: [B3, C3], 4: [B4, C4], 6: [B6, C6], 7: [B7, C7]};
// ---- Dünyalar ----
const ODA = (kimlik, o) => ({kimlik, uretec: 'void', x: 0, y: 65, z: 0, doldur: [['stonebrick', -5, 64, -5, 5, 64, 5], ['stonebrick', -5, 65, 5, 5, 68, 5], ['stonebrick', -5, 65, -5, -5, 68, 5], ['stonebrick', 5, 65, -5, 5, 68, 5], ['glowstone', -4, 65, 4, -4, 65, 4], ['glowstone', 4, 65, 4, 4, 65, 4]], ...o});
const KAPI_ = [['obsidian', -1, 64, 5, 1, 67, 5], ['air', 0, 64, 5, 0, 66, 5]], O1 = {kip: 0, konum: [0.5, 1.5], esyalar: ['iron_sword', ['bread', 5]], kontrol: ['sohbet']}, O2 = {doldur: KAPI_, boyutlar: {zindan: ODA(7)}}, O4 = {...O2, nerede: 'zindan', donus: [0.5, 64, 3.5]};
const O6 = {...O2, konum: [0.5, 2.5], can: 9, defterGoster: true, kontrol: ['fonk:giris:Oyundan çıkıp gir']}, O7 = {doldur: KAPI_, boyutlar: {zindan_1: ODA(7), zindan_2: ODA(8)}, konum: [0.5, 2.5], oyuncular: [{ad: 'Ada', x: 2.5, z: 2.5}]};
// ---- Gösteriler: roketle Ay'a. Roket iki dünyada da z 6 ile 8 arasında, kapısı bize bakar ----
const ROKET = [['iron_block', -1, 64, 6, 1, 68, 8], ['quartz_block', 0, 69, 7, 0, 70, 7], ['wool', -2, 64, 7, -2, 65, 7, 14], ['wool', 2, 64, 7, 2, 65, 7, 14], ['stained_glass', 0, 67, 6, 0, 67, 6, 3], ['air', 0, 64, 6, 0, 65, 6], ['glowstone', 0, 64, 7, 0, 65, 7]];
const AY = {baslik: 'Ay', kimlik: 7, uretec: 'void', platform: false, x: 0, y: 64, z: 0, doldur: [['end_stone', -16, 63, -8, 16, 63, 24], ['end_stone', 5, 64, 12, 10, 64, 17], ['end_stone', 6, 65, 13, 9, 65, 16], ['end_stone', -11, 64, 14, -7, 65, 19], ['cobblestone', -6, 63, 5, -4, 63, 7], ['cobblestone', 4, 63, 2, 5, 63, 3], ...ROKET, ['wool', 9, 76, 26, 13, 80, 30, 3], ['wool', 9, 77, 26, 10, 78, 26, 5], ['wool', 12, 79, 26, 13, 79, 26, 5]]};
const OAY = {doldur: ROKET, boyutlar: {ay: AY}, konum: [0.5, 1.5]}, FONK = (...l) => l.map(([ad, yazi]) => `fonk:${ad}:${yazi}`), UC = 'p.teleportToDimension("ay")';
const KROKET = {dimensions: {}, scripts: {roket: M(F('main(c)', P, '', SART('!' + UC, 'p.send("§cRoket kalkmadı.");')))}};
const D2 = F('main(c)', P, '', `p.send("Ay: " + ${UC});`), DON = F('don(c)', 'c.getSubject().teleportBack();');
const D3 = ARALI(F('main(c)', P, '', UC + ';', 'bayrakDik(c.getWorld());'), F('bayrakDik(dunya)', 'var cit = mappet.createBlockState("minecraft:fence", 0),\n    yun = mappet.createBlockState("minecraft:wool", 14);', '', 'dunya.fill(cit, 2, 64, 4, 2, 66, 4);\ndunya.fill(yun, 1, 66, 4, 1, 66, 4);'), DON);
const D4 = ARALI(F('main(c)', `c.getSubject().teleportToDimension("ay");`), F('don(c)', P, '', 'p.send("Dönüş: " + p.teleportBack());'), F('kurtar(c)', 'c.getSubject().teleportToOverworld();'), F('meteor(c)', 'c.getSubject().damage(100);')), OD4 = {...OAY, kontrol: FONK(['don', 'Dön'], ['meteor', 'Meteor düşsün'], ['kurtar', 'Ana dünyaya'])};
const D6 = ARALI(F('main(c)', P, '', 'var x = p.getPosition().x;', 'p.getStates().setNumber("roket.x", x);', UC + ';'), F('don(c)', 'var p = c.getSubject(),\n    x = p.getStates().getNumber("roket.x");', '', 'p.setPosition(x, 64, 3.5);'), F('meteor(c)', 'c.getSubject().damage(100);')), OD6 = {...OAY, konum: [3.5, 1.5], defterGoster: true, kontrol: FONK(['meteor', 'Meteor düşsün'], ['don', 'Dön'])};
const D7 = ARALI(F('main(c)', 'var liste = c.getServer().getAllPlayers();', '', 'for (var i = 0; i < liste.size(); i++)\n{\n    var o = liste.get(i),\n        yer = o.getWorld().getMappetDimensionId();\n\n    c.getSubject().send(o.getName() + ": " + yer);\n}'), F('yolla(c)', 'c.getServer().getPlayer("Ada").teleportToDimension("ay");')), OD7 = {...OAY, konum: [0.5, 1.5], oyuncular: [{ad: 'Ada', x: 2.2, z: 5}], kontrol: FONK(['yolla', 'Ada uçsun'])};
const SON6 = [...C6, '', ...F('boss(c)', 'c.getSubject().damage(100);')], OSON = {...O6, konum: [2.5, 1.5], kontrol: FONK(['boss', 'Boss vursun'])};
// ---- Tahta. x artı sol, x eksi sağ taraftır ----
const KUP = (ad, x1, y1, z1, x2, y2, z2, m) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([ad, x, y, z, ...(m === undefined ? [] : [m])]); return l; };
const TEMIZ = KUP('air', -11, 64, 1, 11, 71, 14), CERCEVE = [...KUP('obsidian', -1, 64, 8, 1, 67, 8), ...KUP('stained_glass', 0, 64, 8, 0, 66, 8, 10)], KALE = [...KUP('stonebrick', -5, 64, 8, 5, 66, 12), ...KUP('air', -4, 64, 9, 4, 66, 11), ...KUP('stonebrick', -5, 67, 8, 5, 67, 12), ...[64, 65].map((y) => ['iron_door', 0, y, 8, 0]), ['chest', -3, 64, 10], ['gold_block', -4, 64, 11], ['glowstone', -2, 65, 11], ['glowstone', 3, 65, 11]];
const EV = (x, cati) => [...KUP('planks', x - 2, 64, 9, x + 2, 66, 12), ...KUP('air', x, 64, 9, x, 65, 9), ['glass', x - 1, 65, 9], ['glass', x + 1, 65, 9], ...KUP('wool', x - 2, 67, 9, x + 2, 67, 12, cati), ...KUP('wool', x - 1, 68, 10, x + 1, 68, 11, cati)];
const VESTIYER = [...TEMIZ, ...KUP('planks', -6, 63, 4, 6, 63, 11), ...KUP('planks', -6, 64, 11, 6, 67, 11), ...KUP('log', -6, 64, 7, -6, 67, 11), ...KUP('log', 6, 64, 7, 6, 67, 11), ...KUP('planks', -4, 64, 7, 4, 64, 7), ...[[-4, 11], [-2, 4], [2, 5], [4, 1]].flatMap(([x, m]) => KUP('wool', x, 65, 10, x, 66, 10, m)), ['glowstone', -5, 67, 10], ['glowstone', 5, 67, 10]];
const KABIN = (x) => [...KUP('stonebrick', x - 2, 64, 8, x + 2, 67, 11), ...KUP('air', x - 1, 64, 9, x + 1, 66, 10), ...[64, 65].flatMap((y) => [['glass', x - 1, y, 8], ['glass', x + 1, y, 8], ['iron_door', x, y, 8, 0]]), ['glowstone', x, 66, 10], ...RENK(x, x > 0 ? 5 : 14)], KANAT = (x, acik) => [64, 65].map((y) => ['iron_door', x, y, 8, acik ? 4 : 0]);
const KIM = (ad, x, z, o) => ({tur: 'villager', ad, x, z, yon: 180, ...o}), TABELA = (ad, x, o) => ({tur: 'chicken', ad, x: x + 0.5, y: 66.05, z: 8.5, yon: 180, ...o}), RENK = (x, m) => KUP('wool', x - 1, 68, 8, x + 1, 68, 8, m);
const OYUN = (x, y, w, h, ad, o) => ({t: 'oyun', x, y, w, h, ad, gir: 4, bak: [[0, 0.5, 0.6, 0, 1]], ...o}), B = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), ALTI = (l) => l.map(([yazi, r, an, son]) => B(0, 1920, 890, yazi, 110, r, an, son));
const KUTU = (x, y, boy, ad, r, an, deger, son) => ({t: 'kutu', x, y, boy, ad, r, gir: an, goster: an, deger: deger.map(([z, v]) => [z, v.padStart(3 + v.length / 2).padEnd(6)]), ...(son ? {gizle: son} : {})}), KAGIT = (x, y, w, baslik, isler, an, o) => ({t: 'kagit', x, y, w, baslik, gir: an, goster: an, isler, ...o}), KOD = (x, y, w, punto, r, an, son, ...satirlar) => ({t: 'kod', x, y, w, punto, r, an, ...(son ? {son} : {}), satirlar});
// ---- Kısa yollar ----
const CAL = (z) => [z, 'tikla', 'calistir'], BAS = (z, ...l) => l.map((x) => [z, 'panelbas', x]), YAZ = (z, yol, m) => [z, 'panelyaz', yol, m], SEC = (z, yol, m) => [z, 'panelsec', yol, m], IS = (z, ...l) => [...l.map((y) => [z, 'fare', 'panel:' + y]), [z, 'isaret', 'panel:' + l[l.length - 1]]], KUT = ['@0', 'kutla', 'oyun'], BAK = (yon, egim) => ({x: 0.5, z: 0.5, yon, egim});
const Y = (z) => [z, 'isaret', '$yer'], GRV = (z) => [z, 'fare', 'gorev'], IPU = ['ipucu'];
// Kurulumun JSON yazısında zindan kaydı; seçili kayıt ve açık bölüm sayfada seçiciye çevrilir
const ZR = '"zindan":\\{[^{}]*', TAM = {kod: ZR + '"uretec":"void"[^{}]*"koruGecersiz":true,"koru":true'}, BASILI = (yol) => ({panel: `${yol}"][aria-pressed="true"][data-p="${yol}`}), BOLUM = (ad) => ({panel: `bolum/${ad}"][aria-current="true"][data-p="bolum/${ad}`}), SON = {kod: '^$'};
const b = (...l) => l.map((x) => ['bas', x]), yaz = (p, m) => ['yaz', p, m], sec = (p, m) => ['sec', p, m], AC = ['bas', 'panelAc'], KAP = ['bas', 'kapat'], ZALAN = (...l) => l.map((x) => 'alan/' + x);
/** Bir fonksiyonun içinde geçen kod */
const ICI = (ad, x) => `function ${ad}\\((?:(?!\\nfunction )[\\s\\S])*?(?:${x})`;

export default ders(oku({
  slug: 'boyutlar', no: 115, seviye: 'zor', baslik: 'Boyutlar arası geçiş',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 6, kod: SON6, ortam: OSON, duzen: 'oyun', on: 0.9, art: 1.2, c: [
      'Kapıya basıyorum. Zindandayım, canım da doldu.',
      ['Boss beni öldürdü, zindanda yeniden doğdum. Dönüş biletim yandı.', null, 0.3],
      ['Yine de çıkıyorum. Kapımın önündeyim! Bu zindan kimseyi yutmuyor.', null, 0.3],
    ], i: [CAL('@0:basıyorum'), ['@0:canım', 'fare', 'oyun'], ...BAS('@1:boss', 'fonk/boss'), CAL('@2:çıkıyorum'), ['@2:kapımın', 'fare', 'sohbet'], ['@2:yutmuyor', 'kutla', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: KROKET, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Bugün oyuncuyu başka bir dünyaya götüreceksin. Gitmek tek satır. Asıl iş, geri getirmek.',
      'Kendi zindanını kuracak, kapalı kapıyı fark edecek, zombileri doğru dünyada doğuracak, öleni bile kapısına döndüreceksin.',
    ], perde: {gorsel: GIRIS(115, 'Zor', 'Boyutlar arası geçiş', [['Kendi dünyanı kurmak', '@1:kendi'], ['Kapalı kapıyı fark etmek', '@1:kapalı'], ['Doğru dünyada iş yapmak', '@1:zombileri'], ['Öleni de geri getirmek', '@1:öleni']])}},
    // ---- 1: boyut kur ----
    {ad: 'neden', kisim: 'anlat', bolum: 'Neden ayrı dünya?', gosteri: true, adim: 1, kurulum: KROKET, ortam: O1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Zindanını köyün yanına kurdun. Biri duvarını kazdı, biri üstünden uçtu.',
      'Boyut, bambaşka bir dünyadır. Zindanı oraya taşırsan burada yalnız bir kapı kalır.',
      'Artık ne kazmak işe yarar, ne uçmak. Tek yol o kapı.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 800, 'Köyün yanı', {bak: [[0, 0.5, -0.6, 0, -1]], ek: [[0, [...TEMIZ, ...KALE]], ['@0:kazdı', KUP('air', -3, 64, 8, -3, 65, 8)], ['@1:taşırsan', [...KUP('air', -5, 64, 8, 5, 67, 12), ['gold_block', -4, 64, 11], ['air', -4, 64, 11]]], ['@1:kapı', CERCEVE]],
        parcacik: [['@0:kazdı', 'crit', -2.5, 65, 7.9, 26, 0.5, 0.1], ['@1:taşırsan', 'explode', 0.5, 65.5, 9, 40, 3, 0.05], ['@1:kapı', 'portal', 0.5, 65, 7.8, 40, 0.8, 0.3], ['@2:kapı', 'portal', 0.5, 65, 7.6, 50, 0.7, 0.3]],
        canlilar: [KIM('Kazıcı', -2.5, 6.4, {el: 'iron_pickaxe', yol: [['@0:biri', -5.5, 5], ['@0:duvarını', -2.5, 6.6], ['@0:kazdı+16', -2.5, 6.6], ['@0:biri#2+20', -2.5, 9.6], ['@1', -2.5, 9.6], ['@1:kapı', -3.6, 6]], salla: ['@0:duvarını', '@0:duvarını+10', '@0:kazdı', '@2:kazmak', '@2:kazmak+10', '@2:kazmak+20']}),
          {tur: 'villager', ad: 'Uçan', x: 9, z: 9, y: 68.1, bas: '@0:üstünden-20', bit: '@1:taşırsan', yol: [['@0:üstünden-20', 9, 9], ['@0!+20', 1.6, 9.4]]}, {tur: 'villager', ad: 'Uçan', x: 3.4, z: 6.4, yon: 180, bas: '@1:taşırsan', unlem: '@2:uçmak'}, KIM('Yolcu', 6.6, 5, {bas: '@2', bit: '@2:kapı+12', yol: [['@2', 6.6, 5], ['@2:tek', 0.5, 5.4], ['@2:kapı+10', 0.5, 7.6]]})]}),
      ...ALTI([['Zindan köyün yanında', 'sari', 4, '@0:biri-4'], ['Duvarı kazıldı', 'pembe', '@0:kazdı', '@0:üstünden-4'], ['Üstünden uçuldu', 'pembe', '@0:üstünden', '@1-4'], ['Boyut: bambaşka bir dünya', 'mavi', '@1', '@1:kapı-4'], ['Burada yalnız kapı kalır', 'mor', '@1:kapı', '@2:tek-4'], ['Tek yol o kapı', 'yesil', '@2:tek']]),
    ]}},
    {ad: 'ay', kisim: 'anlat', gosteri: true, adim: 1, kurulum: KROKET, ortam: O1, panel: 'dimensions', duzen: 'oyun', on: 0.5, art: 1, c: [
      'Ben Ay’ı kuruyorum. Boyutlar bölümünde yeni kayıt, adı ay. Scriptte de bu adı yazacağım.',
      ['Üreteç Boşluk, uzay gibi. Platform kutusu işaretli kalıyor. Yoksa iner inmez düşerdim.', null, 0.2],
      ['Ölenin çantası yere saçılmasın. Bunun için iki kutu var. Üstteki, bu dünyada kuralı ben koyarım demek. Alttaki, kuralın kendisi.', null, 0.2],
    ], i: [...BAS('@0:yeni', '+'), YAZ('@0:adı', 'ad', 'ay'), ...BAS('@0:ay#2', 'tamam'), SEC('@1', 'alan/uretec', 'void'), ['@1:platform', 'fare', 'panel:alan/platform'], ['@1:platform', 'isaret', 'panel:alan/platform', '@1!'], ...BAS('@2:üstteki', 'alan/koruGecersiz'), ...BAS('@2:alttaki', 'alan/koru')]},
    {ad: 'roket', kisim: 'anlat', gosteri: true, adim: 1, kurulum: {...KROKET, dimensions: {ay: {uretec: 'void', koruGecersiz: true, koru: true}}}, ortam: O1, panel: 'dimensions/ay', duzen: 'oyun', on: 0.4, art: 1.2, c: [
      'Şu ışınlan düğmesine kanma. Bu sürümde komutu kayıtlı değil, yalnız hata yazar. Boyuta scriptle gidilir.',
      ['Roket scriptini çalıştırıyorum.', null, 0.2],
      ['Boşlukta küçük bir platform, dört yanım karanlık. Ay’dayım!', null, 0.5],
    ], i: [['@0:ışınlan', 'fare', 'panel:calistir'], ['@0:ışınlan', 'isaret', 'panel:calistir', '@0:boyuta'], ...BAS('@1', 'bolum/scripts', 'kayit/roket'), ...BAS('@1:çalıştırıyorum', 'calistir'), ['@1!', 'panelkapat'], ['@2', 'kamera', BAK(0, 48), 1, BAK(0, 6)], ['@2:karanlık', 'kamera', BAK(70, 14), 1.4, BAK(0, 48)], ['@2:ay', 'kutla', 'oyun']]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Adı zindan olan bir boyut kur, üreteci Boşluk olsun. Ölen oyuncunun envanteri de korunsun.',
      'Sonra kapi scriptini çalıştır ve etrafına bak.',
    ], i: [['@0:zindan', 'fare', 'panel:+'], ['@0:üreteci', 'fare', 'gorev'], ['@1:kapi', 'fare', 'panel:bolum/scripts']]},
    // ---- 2: kapı kapalıysa ----
    {ad: 'kapali', bolum: 'Kapı kapalıysa', gosteri: true, adim: 2, kod: B2, ortam: {doldur: KAPI_, boyutlar: {zindan: ODA(7, {etkin: false})}}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Zindan bugün bakımda, kutusunu kapattım. Bakalım kapı ne diyecek.',
      ['Hoş geldin, dedi! Ama hâlâ çimenlerin üstündeyim.', null, 0.3],
    ], i: [CAL('@0:bakalım'), ['@1:hoş', 'fare', 'sohbet'], ['@1:hoş', 'isaret', 'sohbet', '@1!'], ['@1:çimenlerin', 'fare', 'oyun']]},
    {ad: 'bekci', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Işınlama emri sessiz bir bekçi gibidir. Seni almazsa bağırmaz, yalnız başını sallar. Yüzüne bakmazsan anlamazsın.',
      'Almamasının dört nedeni var. O adda dünya yoktur, kutusu kapalıdır, numarası Minecraft’a ayrılmıştır, ya da oyuncu kara listededir.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 800, 'Boyut kapısı', {gizle: '@1-4', ek: [[0, [...TEMIZ, ...CERCEVE]]], parcacik: [['@0:sallar', 'angryVillager', 2.6, 66.2, 6.2, 8, 0.3, 0.1]],
        canlilar: [KIM('Bekçi', 2.6, 6.8, {el: 'iron_sword', yol: [['@0:almazsa', 2.6, 6.8], ['@0:bağırmaz', 1.2, 6.4]], salla: ['@0:sallar', '@0:sallar+12']}), KIM('Oyuncu', -5.5, 4.6, {yol: [['@0', -5.5, 4.6], ['@0:seni', 0, 5], ['@0:yalnız', 0, 5], ['@0:yüzüne', -1.6, 4.4]], unlem: '@0:anlamazsın'})]}),
      ...ALTI([['Alırsa: true gelir', 'yesil', '@0:bekçi', '@0:almazsa-4'], ['Almazsa: false, ses yok', 'pembe', '@0:almazsa', '@1-4']]),
      KAGIT(420, 130, 1080, 'false neden gelir?', [['O adda boyut yok', '@1:adda'], ['Etkin kutusu kapalı', '@1:kutusu'], ['Numarası -1, 0 ya da 1', '@1:numarası'], ['Oyuncu kara listede', '@1:oyuncu']], '@1', {okuma: [[1, '@1:adda'], [2, '@1:kutusu'], [3, '@1:numarası'], [4, '@1:oyuncu']]}), B(0, 1920, 850, 'Hata çıkmaz, yalnız false', 110, 'pembe', '@1:kara'),
    ]}},
    {ad: 'cevap', gosteri: true, adim: 2, kod: D2, ortam: OAY, duzen: 'esit', on: 0.5, art: 1, c: [
      'O cevabı sohbete yazdırıyorum. Roket kalkıyor!',
      ['true, yani gittim. Şimdi Mars’ı deniyorum. Öyle bir dünyam yok.', null, 0.3],
      ['false. Hata yok, yerimden de kıpırdamadım. Bu cevabı if ile sorarsan, script doğruyu söyler.', null, 0.3],
    ], i: [['@0:cevabı', 'fare', '5:p.teleportToDimension'], CAL('@0:roket'), ['@1', 'fare', 'sohbet'], ['@1:mars', 'degistir', 5, '"ay"', '"mars"'], CAL('@1!'), ['@2', 'fare', 'sohbet'], ['@2:if', 'isaret', '5:p.teleportToDimension("mars")', '@son']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Zindana geçebildiyse hoş geldin desin. Geçemediyse, Zindan şu an kapalı yazsın ve orada dursun.',
      'Denetim kapalı bir zindanı da, hiç olmayanı da deneyecek.',
    ], i: [['@0:geçebildiyse', 'fare', '5:p.teleportToDimension'], ['@0:kapalı', 'fare', 'gorev']]},
    // ---- 3: hangi dünya ----
    {ad: 'kargo', bolum: 'Zombiler nerede?', gosteri: true, adim: 3, kod: B3, ortam: O2, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Yeni evine taşındın, ama kargon eski evine gitti. Çünkü adres, sipariş verdiğin gün yazıldı.',
      'c’nin dünyası da öyledir. Olay nerede başladıysa orası yazılıdır. Işınlanınca değişmez, ertelenen işte bile.',
      'p’nin dünyası, şu an durduğun yerdir. Işınlandıktan sonra sor.',
      'Bir de sunucudan, adıyla isteyebilirsin. İçeride kimse yokken bile verir.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 800, 'Taşınma günü', {gizle: '@1-4', bak: [[0, 0.5, -0.4, 0, 0]], ek: [[0, [...TEMIZ, ...EV(5, 14), ...EV(-5, 11)]], ['@0:gitti', [['chest', 5, 64, 7]]]],
        canlilar: [KIM('Sen', 4.6, 6.6, {yol: [['@0', 5.4, 7.4], ['@0:taşındın', -4.5, 7], ['@0:gitti', -4.5, 7], ['@0:çünkü', -3.4, 6.2]], unlem: '@0:gitti'}), KIM('Kargo', 9.5, 4.6, {el: 'chest', bas: '@0:ama', bit: '@0:gitti', yol: [['@0:ama', 0.5, 4], ['@0:gitti', 5, 6]]}), KIM('Kargo', 5, 6, {bas: '@0:gitti', yol: [['@0:gitti+20', 5, 6], ['@0:sipariş', 9.5, 4.6]]}), {tur: 'chicken', ad: 'Eski ev', x: 5.5, y: 66.2, z: 9.5, yon: 180}, {tur: 'chicken', ad: 'Yeni ev', x: -4.5, y: 66.2, z: 9.5, yon: 180}]}),
      ...ALTI([['Kargo eski eve gitti', 'pembe', '@0:kargon', '@0:adres-4'], ['Adres o gün yazıldı', 'turuncu', '@0:adres', '@1-4']]),
      KOD(260, 50, 1400, 90, 'pembe', '@1', undefined, 'c.getWorld()'), B(0, 1920, 235, 'olayın başladığı dünya', 84, 'pembe', '@1:olay'), KOD(260, 390, 1400, 90, 'yesil', '@2', undefined, 'p.getWorld()'), B(0, 1920, 575, 'şu an durduğu dünya', 84, 'yesil', '@2:şu'), KOD(260, 730, 1400, 74, 'mavi', '@3', undefined, 'c.getServer().getWorld("ay")'), B(0, 1920, 895, 'adıyla istediğin dünya', 84, 'mavi', '@3:adıyla'),
    ]}},
    {ad: 'bayrak', gosteri: true, adim: 3, kod: D3, ortam: {...OAY, kontrol: FONK(['don', 'Dünyaya dön'])}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Ay’a bayrak dikiyorum. İndim, ama bayrak yok!',
      ['Dünyaya dönüyorum. Bayrak burada, bizim bahçede.', null, 0.4],
      ['Bayrağı c’nin değil, p’nin dünyasına dikiyorum. Satır, ışınlanmanın altında duruyor. Yeniden uçuyorum.', null, 0.3],
      ['İşte, bayrak Ay’da!', null, 0.5],
    ], i: [CAL('@0:dikiyorum'), ['@0:bayrak#2', 'fare', '6:c.getWorld()'], ['@0:bayrak#2', 'isaret', '6:c.getWorld()', '@0!'], ...BAS('@1:dönüyorum', 'fonk/don'), ['@1:bayrak', 'fare', 'oyun'], ['@2', 'degistir', 6, 'c.getWorld()', 'p.getWorld()'], ['@2:ışınlanmanın', 'fare', '5:p.teleportToDimension'], CAL('@2:yeniden'), ['@3', 'kutla', 'oyun']]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 3, kod: B3, ortam: O2, duzen: 'kod', c: ['Küçük bir deneme. Bu script üç zombiyi yanlış dünyada doğuruyor. Dünya hangi satırda seçiliyor? Üstüne dokun.'],
      dokun: {dogru: ['4:dunya = c.getWorld();'], yakin: ['10:dunya.spawnEntity', '6:if (!p.teleportToDimension'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: ['Sıra sende. Üç zombi zindanda doğsun, ana dünyada bir tane bile kalmasın.', 'Dünyayı kime sorduğun kadar, ne zaman sorduğun da önemli.'], i: [['@0:üç', 'fare', '10:dunya.spawnEntity'], ['@1:kime', 'fare', '4:dunya']]},
    // ---- 4: dönüş fişi ----
    {ad: 'vestiyer', bolum: 'Dönüş fişi', gosteri: true, adim: 4, kod: B4, ortam: O4, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Vestiyere montunu bırakırsın, sana bir fiş verirler. Mappet de ışınlanırken, geldiğin yeri bir fişe yazar.',
      'Dönüş emri o fişi kullanır, geldiğin yere bırakır. Fiş orada biter.',
      'Fişsiz kalmanın üç yolu var. Kullandın, öldün, ya da başka bir boyuta daha geçtin ve üstüne yenisi yazıldı.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 800, 'Vestiyer', {gizle: '@1-4', ek: [[0, VESTIYER], ['@0:bırakırsın', KUP('wool', 0, 65, 10, 0, 66, 10, 14)]],
        canlilar: [KIM('Görevli', 2, 8.8, {yol: [['@0', 2, 8.8], ['@0:bırakırsın', 1, 9], ['@0:sana', 1, 8.6]], salla: ['@0:bırakırsın', '@0:fiş']}), KIM('Sen', -5, 4.4, {el: 'leather_chestplate', bit: '@0:bırakırsın', yol: [['@0', -4.4, 4.6], ['@0:montunu', -0.9, 5.8]]}), KIM('Sen', -0.9, 5.8, {bas: '@0:bırakırsın', bit: '@0:verirler', yon: -30}), KIM('Sen', -0.9, 5.8, {bas: '@0:verirler', el: 'paper', yol: [['@0:mappet', -0.9, 5.8], ['@0:geldiğin', -3, 4.8]]})]}),
      ...ALTI([['Montu bırak, fişi al', 'sari', '@0:fiş', '@0:mappet-4'], ['Fişte yazan: geldiğin yer', 'yesil', '@0:geldiğin', '@1-4']]),
      KUTU(730, 60, 460, 'fiş', 'sari', '@1', [['@1+6', 'kapı'], ['@1:biter', 'yok'], ['@2:üstüne', 'ay']]), B(0, 1920, 760, 'Dönersin, fiş biter', 120, 'sari', '@1:bırakır', '@2-4'),
      ...[['Fişsiz kalmanın üç yolu', '@2', '@2:kullandın-4'], ['Kullandın', '@2:kullandın', '@2:öldün-4'], ['Öldün', '@2:öldün', '@2:ya-4'], ['Başka boyuta geçtin', '@2:başka', '@2:üstüne-4'], ['Üstüne yenisi yazıldı', '@2:üstüne', undefined]].map(([y, an, son]) => B(0, 1920, 760, y, 140, 'pembe', an, son)),
    ]}},
    {ad: 'meteor', gosteri: true, adim: 4, kod: D4, ortam: OD4, duzen: 'oyun', on: 0.5, art: 1, c: [
      'Ay’a gidip dönüyorum. true, roketimin önündeyim.',
      ['Bir daha gidiyorum. Bu kez tepeme meteor düştü!', null, 0.3],
      ['Ay’da yeniden doğdum. Dön düğmesine basıyorum. false. Fişim yok, burada mahsur kaldım.', null, 0.3],
      ['Beni ana dünyaya götüren emir kurtarır. O fiş sormaz, doğma noktasına bırakır. Evdeyim!', null, 0.3],
    ], i: [CAL('@0'), ...BAS('@0:dönüyorum', 'fonk/don'), ['@0:roketimin', 'fare', 'sohbet'], CAL('@1:gidiyorum'), ...BAS('@1:meteor', 'fonk/meteor'), ...BAS('@2:basıyorum', 'fonk/don'), ['@2:false', 'fare', 'sohbet'], ['@2:false', 'isaret', 'sohbet', '@2!'], ...BAS('@3:kurtarır', 'fonk/kurtar'), ['@3:evdeyim', 'kutla', 'oyun']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende, çıkış kapısını tamamla. Fişi olan kapısının önüne dönsün. Olmayan ana dünyaya gitsin.',
      'Ona görevdeki cümleyi de yaz ki neden meydanda olduğunu bilsin.',
    ], i: [['@0:fişi', 'fare', '5:p.teleportBack'], ['@1:görevdeki', 'fare', 'gorev']]},
    // ---- 5: soru ----
    {ad: 'soru', soru: 5, bolum: 'Kapıda ne olur?', duzen: 'soru', on: 0.4, c: ['Kısa bir soru. Boss oyuncuyu öldürdü, zindanda yeniden doğdu. Çıkış kapısında yalnız dönüş emri yazıyor. Ne olur?']},
    // ---- 6: yedek ----
    {ad: 'yedek', bolum: 'Kendi yedeğin', gosteri: true, adim: 6, kod: B6, ortam: O6, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Fiş kaybolabiliyorsa, numarasını bir de avucuna yazarsın.',
      'Oyuncunun defteri ölünce silinmez, oyundan çıkınca da silinmez. Kapının yerini oraya yaz.',
      'Yazmanın zamanı da önemli. Işınlandıktan sonra bakarsan, kapıyı değil zindanın içini yazarsın.',
    ], perde: {gorsel: [
      KUTU(470, 60, 460, 'fiş', 'pembe', 4, [[8, 'kapı'], ['@0:kaybolabiliyorsa', 'yok']]), KUTU(990, 60, 460, 'defter', 'yesil', '@0:numarasını', [['@0:avucuna', 'kapı'], ['@2:sonra', 'içerisi']]),
      ...[['Fiş kaybolur', 'pembe', '@0:kaybolabiliyorsa', '@1-4'], ['Defter hep durur', 'yesil', '@1', '@2-4'], ['Geç yazdın: yanlış yer', 'pembe', '@2:sonra', undefined]].map(([y, r, an, son]) => B(0, 1920, 790, y, 130, r, an, son)),
    ]}},
    {ad: 'ikiadim', gosteri: true, adim: 6, kod: D6, ortam: OD6, duzen: 'esit', on: 0.5, art: 1, c: [
      'Roketin yerini deftere yazıp uçuyorum. Yine meteor, yine fişsiz kaldım.',
      ['Defterdeki yere koy, diyorum. Üç adım yana kaydım, ama hâlâ Ay’dayım! Bu emir dünya değiştirmez.', null, 0.3],
      ['Üstüne, ana dünyaya götüren satırı ekliyorum. Dünya, sonra yer. Bir daha.', null, 0.3],
      ['Roketimin yanındayım!', null, 0.4],
    ], i: [CAL('@0:yazıp'), ...BAS('@0:meteor', 'fonk/meteor'), ...BAS('@1:koy', 'fonk/don'), ['@1:ay', 'fare', 'oyun'], ['@1:emir', 'fare', '15:p.setPosition'], ['@1:emir', 'isaret', '15:p.setPosition', '@1!'], ['@2', 'ekle', 14, '    p.teleportToOverworld();'], ...BAS('@2:bir', 'fonk/don'), ['@3', 'kutla', 'oyun']]},
    {ad: 'cikan', gosteri: true, adim: 6, kod: B6, ortam: O6, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Bir de zindandayken oyundan çıkan var. Ertesi gün giriyor. Savaş bitmiş, o hâlâ içeride.',
      'Oyuna girişe bağlı bir fonksiyon onu dışarı alır. Ama ilk iş sorar, çünkü köydeki oyuncu da oyuna giriyor.',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 800, 'Zindanın içi', {ek: [[0, [...TEMIZ, ...KUP('stonebrick', -6, 63, 1, 6, 63, 11), ...KUP('stonebrick', -6, 64, 11, 6, 69, 11), ...KUP('stonebrick', -6, 64, 2, -6, 69, 11), ...KUP('stonebrick', 6, 64, 2, 6, 69, 11), ...KUP('stonebrick', -6, 69, 2, 6, 69, 11), ['glowstone', -5, 64, 10], ['glowstone', 5, 64, 10], ['glowstone', 3, 68, 8], ['glowstone', -3, 68, 8]]], ['@1:dışarı', [...KUP('obsidian', -1, 64, 10, 1, 67, 10), ...KUP('stained_glass', 0, 64, 10, 0, 66, 10, 10)]]], sohbet: [['@0:çıkan', '§eOyuncu oyundan ayrıldı'], ['@0:giriyor', '§eOyuncu oyuna katıldı']],
        parcacik: [['@0:çıkan', 'cloud', 0.5, 65, 6.6, 24, 0.4, 0.05], ['@0:giriyor', 'cloud', 0.5, 65, 6.6, 24, 0.4, 0.05], ['@1:dışarı', 'portal', 0.5, 65, 9.6, 50, 0.8, 0.3]],
        canlilar: [KIM('Oyuncu', 0.5, 6.6, {el: 'iron_sword', bit: '@0:çıkan', salla: [10, 22, 34]}), KIM('Oyuncu', 0.5, 6.6, {bas: '@0:giriyor', bit: '@1:alır+16', unlem: '@0:içeride', yol: [['@1:dışarı', 0.5, 6.6], ['@1:alır+14', 0.5, 9.6]]}), {tur: 'zombie', x: -2.4, z: 7.4, yon: 90, bit: '@0:savaş', yol: [['@0:ertesi', -2.4, 7.4], ['@0:giriyor', -5, 9.5]]}, {tur: 'zombie', x: 3.2, z: 7.6, yon: -90, bit: '@0:savaş', yol: [['@0:ertesi', 3.2, 7.6], ['@0:giriyor', 5, 9.5]]}]}),
      ...ALTI([['Zindandayken çıktı', 'turuncu', '@0:zindandayken', '@0:savaş-4'], ['Savaş bitmiş, o içeride', 'pembe', '@0:savaş', '@1-4'], ['Girişte: zindandaysa çıkar', 'yesil', '@1:fonksiyon', '@1:ama-4'], ['Değilse dokunma', 'mavi', '@1:ama']]),
    ]}},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Sıra sende, kapının üç işi var. gir, kapının yerini deftere yazsın, zindana götürsün, canı doldursun.',
      'cik, fiş yoksa ana dünyaya, oradan da defterdeki yere götürsün. giris ise yalnız zindandakini çıkarsın.',
    ], i: [['@0:gir', 'fare', '8:function gir'], ['@0:deftere', 'fare', 'gorev'], ['@1:cik', 'fare', '13:function cik'], ['@1:giris', 'fare', '26:function giris']]},
    // ---- 7: her gruba ayrı zindan ----
    {ad: 'tabela', bolum: 'Zor hali: iki grup', gosteri: true, adim: 7, kod: B7, ortam: O7, duzen: 'tahta', on: 0.5, art: 1, c: [
      'İki grup, iki oda. Giren, kapıdaki tabelayı Dolu diye çeviriyor.',
      'Grup içeride öldü, tabelayı kimse geri çevirmedi. Oda bomboş, ama herkes dışarıda bekliyor.',
      'Tabelaya bakma, kapıyı çal. İçeride kimse var mı?',
    ], perde: {gorsel: [
      OYUN(210, 40, 1500, 800, 'İki oda', {bak: [[0, 0.5, 0.4, 0, 1]], ek: [[0, [...TEMIZ, ...KABIN(3), ...KABIN(-3)]], ['@0:giren', KANAT(3, 1)], ['@0:dolu', [...KANAT(3, 0), ...RENK(3, 14)]], ['@2:çal', KANAT(3, 1)], ['@2:içeride', RENK(3, 5)]], parcacik: [['@1:öldü', 'largesmoke', 3.5, 65, 10, 16, 0.5, 0.05]],
        canlilar: [TABELA('Boş', 3, {bit: '@0:dolu'}), TABELA('Dolu', 3, {bas: '@0:dolu', bit: '@2:içeride'}), TABELA('Boş', 3, {bas: '@2:içeride'}), TABELA('Dolu', -3), {tur: 'zombie', x: -2.5, z: 10, yon: 180}, KIM('Ada', 0.6, 5, {bit: '@1:öldü', yol: [['@0:iki#2', 0.6, 5], ['@0:giren', 3.4, 6.4], ['@0:dolu', 3.4, 10.2]]}),
          KIM('Ece', -4.6, 4.6, {bas: '@1:oda', unlem: '@1:bekliyor', yol: [['@1:oda', -4.6, 4.6], ['@1:herkes', 1.6, 5.4], ['@2:kapıyı', 1.6, 5.4], ['@2:çal', 3.4, 6.4], ['@2:içeride', 3.4, 6.4], ['@2!', 3.4, 10]], salla: ['@2:çal', '@2:çal+10']}), KIM('Can', -6, 4.4, {bas: '@1:oda', yol: [['@1:oda', -6, 4.4], ['@1:herkes+10', -0.6, 5]]})]}),
      ...ALTI([['Giren tabelayı çevirir', 'sari', '@0:giren', '@1-4'], ['Tabelayı çeviren olmadı', 'turuncu', '@1:tabelayı', '@1:oda-4'], ['Oda bomboş, tabela hâlâ Dolu', 'pembe', '@1:oda', '@2-4'], ['Not tutma, sor', 'yesil', '@2']]),
    ]}},
    {ad: 'kimnerede', gosteri: true, adim: 7, kod: D7, ortam: OD7, duzen: 'esit', on: 0.5, art: 1.1, c: [
      'Ada’yı Ay’a yolluyorum. Sonra sunucudaki herkesi tek tek geziyorum, hangi dünyadasın diye soruyorum.',
      ['Ada’nın yanında ay yazıyor. Benim yanım boş, çünkü ana dünyanın adı boş yazıdır.', null, 0.3],
    ], i: [...BAS('@0', 'fonk/yolla'), ['@0:herkesi', 'fare', '3:c.getServer'], ['@0:hangi', 'fare', '8:yer'], CAL('@0!'), ['@1', 'fare', 'sohbet'], ['@1:benim', 'isaret', '8:yer', '@son']]},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. bosZindan, içinde kimse olmayan ilk zindanın adını versin. Hepsi doluysa null versin.',
      'İşi ikiye böl. Bir fonksiyon tek bir zindana baksın, içeride biri varsa true desin. Öteki listeyi gezsin.',
    ], i: [['@0:boszindan', 'fare', '3:function bosZindan'], ['@1:bir', 'fare', 'gorev'], ['@1:listeyi', 'fare', '1:ZINDANLAR']]},
    // ---- 8: kendi oyunun ----
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.4, c: [
      'Şimdi kendi oyununda, beş kısa iş. Yaptıkça işaretle. İkinciye dikkat, doğma noktasına bir şey koyarsan ilk girişte silinir.',
    ], i: [['@0:kendi', 'fare', 'madde-0'], ['@0:işaretle', 'isaret', 'madde-0'], ['@0:ikinciye', 'fare', 'madde-1']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kod: C6, ortam: O6, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Toparlayalım. Işınlanamazsan hata çıkmaz, false gelir.',
      'Işınlandıktan sonra dünyayı p’ye yeniden sor.',
      'Dönüş fişi tek kullanımlıktır. Yedeğini oyuncunun defterine yaz.',
      'İçeride kim var, not tutma, sor.',
    ], perde: {gorsel: OZET([['Olmazsa false gelir, cevaba bak', '@0:ışınlanamazsan'], ['Işınlandıktan sonra p.getWorld()', '@1'], ['Fiş tek kullanımlık, yedeğini yaz', '@2'], ['İçeride kim var? Not tutma, sor', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Dünyalar arasında kimseyi kaybetmeden gidip geliyorsun, eline sağlık! Sıradaki derste, Mappet’in yetmediği yerde Java’ya ne zaman inilir, ona bakacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [
        {ad: 'k1-panel', bitti: {acik: true}}, {ad: 'k1-bolum', bitti: [TAM, BOLUM('dimensions')]}, {ad: 'k1-ekle', bitti: [{kod: '"zindan":\\{'}, {panel: 'ad'}]}, {ad: 'k1-ad', bitti: {kod: '"zindan":\\{'}}, {ad: 'k1-sec', bitti: [TAM, BASILI('kayit/zindan')]},
        {ad: 'k1-uretec', bitti: {kod: ZR + '"uretec":"void"'}}, {ad: 'k1-gecersiz', bitti: {kod: ZR + '"koruGecersiz":true'}}, {ad: 'k1-koru', bitti: {kod: ZR + '"koru":true'}}, {ad: 'k1-script', bitti: BOLUM('scripts')}, {ad: 'k1-calistir', bitti: SON},
      ],
      durum: [
        {neden: '^Boyutlar bölümünde', kod: '"lobi":\\{[^{}]*"uretec":"void"', ad: 's1-lobi'}, {neden: '^Boyutlar bölümünde', kod: '"lobi":\\{[^{}]*\\},"', ad: 's1-ad'}, {neden: '^Boyutlar bölümünde', ad: 's1-yok', iyi: true}, {neden: '^Üreteç alanında', ad: 's1-uretec', iyi: true},
        {neden: '^kapi scripti çalıştı', kod: ZR + '"kimlik":(?:-1|0|1),', ad: 's1-kimlik'}, {neden: '^kapi scripti çalıştı', kod: ZR + '"etkin":false', ad: 's1-etkin'}, {neden: '^kapi scripti çalıştı', ad: 's1-ayninumara'}, {neden: '^Oyuncunun ayağının', ad: 's1-platform'},
        {neden: '^Oyuncu zindanda ölünce', kod: ZR + '"koruGecersiz":false,"koru":true', ad: 's1-tekkoru'}, {neden: '^Oyuncu zindanda ölünce', kod: ZR + '"koruGecersiz":true', ad: 's1-tekgecersiz', iyi: true}, {neden: '^Oyuncu zindanda ölünce', ad: 's1-canta', iyi: true}, {neden: '^Scriptler bölümünde', ad: 's1-dene', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', hicsohbet: 's2-sus', eksik: 's2-cumle'},
      durum: [
        {hata: null, kod: 'teleportToDimension\\(\\s*zindan', ad: 's2-tirnak', yer: '~teleportToDimension(zindan', yazi: 'Boyutun adı bir yazı, tırnak ister: "zindan"'}, {kod: '\\btry\\b', ad: 's2-yakala', yer: '~try'}, {kod: 'if\\s*\\(\\s*!\\s*\\w+\\.getServer\\(\\)\\.hasMappetDimension', ad: 's2-varmi', yer: '~hasMappetDimension'}, {kod: 'if\\s*\\(\\s*p\\.teleport[^\\n]*\\)\\s*\\{?\\s*p\\.send\\("[^"]*kapal', ad: 's2-ters', yer: '~if (', yazi: 'Geçemediyse demek için başına ünlem: if (!p.teleport...)'},
        {neden: '^Oyuncu zindana', ad: 's2-gecmedi', yer: '~function main'}, {neden: 'kıpırdamadı', kod: 'hoş geldin[\\s\\S]*if\\s*\\(', ad: 's2-erken', yer: '~hoş geldin'}, {neden: 'kıpırdamadı', kod: 'if\\s*\\(', yok: 'return|else', ad: 's2-durmuyor', yer: '~if ('}, {neden: 'kıpırdamadı', yok: 'if\\s*\\(', ad: 's2-ayni', yer: '~p.teleportToDimension'},
        {neden: 'şu an kapalı', yok: 'send\\([^\\n]*kapal', ad: 's2-sus', yer: '~if (', iyi: true}, {neden: 'şu an kapalı', ad: 's2-cumle', yer: '~kapal'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-eski'},
      durum: [
        {hata: true, kod: 'getSubject\\(\\),\\s*(?:if|for|var|p\\.|\\/\\/)', ad: 's3-virgul', yer: '~getSubject(),', yazi: 'Altındaki satır gidince virgül havada kaldı: sonuna noktalı virgül koy.'}, {hata: true, neden: 'hata: null', kod: 'getServer\\(\\)\\.getWorld\\(', ad: 's3-adres', yer: '~getServer().getWorld'}, {hata: true, yok: '\\bdunya *=', ad: 's3-tanimsiz', yer: '~dunya.spawnEntity', yazi: 'dunya kutusu yok. Işınlanmanın altında oluştur.'}, {hata: null, kod: '\\bdunya *= *p\\.getWorld *;', ad: 's3-parantez', yer: '~p.getWorld', yazi: 'Sormak için parantez ister: p.getWorld()'},
        {kod: 'scheduleScript[\\s\\S]*c\\w*\\.getWorld', ad: 's3-ertele', yer: '~scheduleScript'}, {kod: 'p\\.getWorld\\(\\)[\\s\\S]*teleportToDimension', ad: 's3-erken', yer: '~p.getWorld()'}, {kod: 'teleportToDimension[\\s\\S]*c\\w*\\.getWorld\\(\\)', ad: 's3-c', yer: '~c.getWorld()'}, {neden: '^Zindanda 0', yok: 'spawnEntity', ad: 's3-silindi', yer: '~function main'}, {neden: '^Zindanda 0', kod: 'spawnEntity[\\s\\S]*teleportToDimension', ad: 's3-sira', yer: '~spawnEntity'}, {neden: '^Zindanda 0', kod: 'c\\.getWorld\\(\\)[\\s\\S]*teleportToDimension', ad: 's3-ayni', yer: '~c.getWorld()'}, {neden: '^Zindanda 0', ad: 's3-eski', yer: '~getWorld()'}, {neden: '^Zindanda', ad: 's3-sayi', yer: '~for ('},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-ayni', hicsohbet: 's4-ayni', eksik: 's4-kaldi'},
      durum: [
        {hata: null, kod: '(?:hasDimensionReturnPoint|teleportBack)(?!\\w|\\s*\\()', ad: 's4-parantez', yer: '~hasDimensionReturnPoint', yazi: 'Sormak için parantez ister: hasDimensionReturnPoint()'}, {hata: null, kod: 'teleportBack\\(\\)[\\s\\S]*teleportBack\\(\\)', ad: 's4-ikikez', yer: '~p.teleportBack();'}, {kod: 'setPosition', ad: 's4-yer', yer: '~setPosition'}, {neden: '^Dönüş yeri kayıtlıydı', yok: 'teleportBack', ad: 's4-hep', yer: '~teleportToOverworld'},
        {neden: '^Dönüş yeri kayıtlıydı', kod: 'if\\s*\\(\\s*p\\.teleportBack\\(\\)\\s*\\)\\s*\\{?\\s*p\\.teleportToOverworld|if\\s*\\(\\s*!\\s*p\\.hasDimensionReturnPoint\\(\\)\\s*\\)\\s*\\{?\\s*p\\.teleportBack', ad: 's4-ters', yer: '~if ('}, {neden: '^Dönüş yeri kayıtlıydı', ad: 's4-durmuyor', yer: '~teleportToOverworld'}, {neden: '^Dönüş yeri vardı', ad: 's4-hermesaj', yer: '~bulamad'},
        {neden: '^Dönüş yeri olmayan', yok: 'teleportToOverworld|\\bif\\b|send', ad: 's4-ayni', yer: '~teleportBack'}, {neden: '^Dönüş yeri olmayan', yok: 'teleportToOverworld', ad: 's4-kaldi', yer: '~teleportBack', iyi: true}, {neden: '^Dönüş yeri olmayan', ad: 's4-hic', yer: '~teleportToOverworld'}, {neden: 'meydandasın', yok: '\\.send\\(', ad: 's4-sus', yer: '~teleportToOverworld', iyi: true}, {neden: 'meydandasın', ad: 's4-cumle', yer: '~.send('},
      ],
    },
    5: {soru: ['s5-kapi', 's5-hata', 's5-dogru'], ipucu: ['s5-ipucu']},
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2', 's6-ipucu3'], goster: 's6-goster', tani: {degismedi: 's6-ayni', hicsohbet: 's6-can', eksik: 's6-kaldi'},
      durum: [
        {neden: 'hata: ReferenceError: p is', kod: 'function giris\\(c\\)', ad: 's6-pyok', yer: '~function giris', yazi: 'giris içinde p yok, c var: var p = c.getSubject();'}, {neden: 'hata: ReferenceError: k is', ad: 's6-kyok', yer: '~function cik', yazi: 'k yalnız gir içinde yaşar. cik, yeri durumlardan okur.'}, ...['cik', 'gir'].map((f) => ({neden: 'hata: ReferenceError: st is', kod: ICI(f, '\\bst\\.'), yok: ICI(f, '\\bst *='), ad: 's6-styok', yer: '~function ' + f, yazi: 'Her fonksiyon kendi kutusunu açar: var st = p.getStates();'})), {neden: 'satırda hata', ad: 's6-hata'},
        {neden: '^İlk basışta', ad: 's6-gitmedi', yer: '~function gir'}, {neden: '^İkinci basışta', ad: 's6-ikinci', yer: '~function cik'}, {neden: '^Zindana ', yok: 'setHp|setNumber|teleportToOverworld', ad: 's6-ayni', yer: '~function gir'}, {neden: '^Zindana ', yok: 'setHp', ad: 's6-can', yer: '~function gir', iyi: true}, {neden: '^Zindana ', ad: 's6-canyer', yer: '~setHp'},
        {neden: '^Ölünce dönüş yeri', kod: ICI('cik', 'setPosition'), ad: 's6-gezdi', yer: '~p.setPosition'}, {neden: '^Ölünce dönüş yeri', ad: 's6-kaldi', yer: '~teleportBack', iyi: true}, {neden: '^Oyuncu ana dünyaya', kod: ICI('gir', 'teleportToDimension(?:(?!\\nfunction )[\\s\\S])*?getPosition'), ad: 's6-gec', yer: '~p.getPosition()'}, {neden: '^Oyuncu ana dünyaya', yok: ICI('gir', 'setNumber'), ad: 's6-yazmadi', yer: '~function gir', iyi: true}, {neden: '^Oyuncu ana dünyaya', yok: ICI('cik', 'setPosition'), ad: 's6-koymadi', yer: '~teleportToOverworld', iyi: true},
        {neden: '^Oyuncu ana dünyaya', kod: ICI('cik', 'setPosition(?:(?!\\nfunction )[\\s\\S])*?teleportToOverworld'), ad: 's6-sira', yer: '~p.setPosition'}, {neden: '^Oyuncu ana dünyaya', ad: 's6-adlar', yer: '~getNumber('}, {neden: '^Oyuncu yeniden girdi', ad: 's6-giris', yer: '~function giris', iyi: true}, {neden: '^Ana dünyada giren', ad: 's6-herkes', yer: '~function giris'}, {neden: '^Kapı 80', ad: 's6-y', yer: '~p.setPosition'},
      ],
    },
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu', 's7-ipucu2'], goster: 's7-goster', tani: {degismedi: 's7-ayni', hicsohbet: 's7-ayni', eksik: 's7-ayni'},
      durum: [
        {hata: null, kod: '\\bicerde\\(', yok: 'function icerde|icerde *= *function', ad: 's7-tanimsiz', yer: '~icerde(', yazi: 'icerde adında bir fonksiyon daha yok, onu sen yazacaksın.'}, {neden: '^Yan yana', kod: 'if\\s*\\(\\s*icerde', ad: 's7-ters', yer: '~if (icerde'}, {neden: '^Yan yana', yok: 'kisiler\\[i\\]\\.teleportToDimension', ad: 's7-tekkisi', yer: '~function main'}, {neden: '^Yan yana', ad: 's7-hicbiri', yer: '~function bosZindan'},
        {neden: 'boyutuna düştü', kod: 'c\\w*\\.getWorld\\(\\)\\.getMappetDimensionId', ad: 's7-c', yer: '~c.getWorld().getMappet'}, {hata: null, kod: 'getMappetDimensionId(?!\\s*\\()', ad: 's7-parantez', yer: '~getMappetDimensionId', yazi: 'Sormak için parantez ister: getMappetDimensionId()'}, {neden: 'boyutuna düştü', ad: 's7-ayni', yer: '~function bosZindan'}, {neden: 'İkinci grup hiçbir', ad: 's7-hicbiri', yer: '~function bosZindan'}, {neden: 'üçüncü grup', kod: '\\+\\+[\\s\\S]*function ekip|%', yok: 'getMappetDimensionId', ad: 's7-sayac', yer: '~sira'}, {neden: 'üçüncü grup', kod: 'return true;?\\s*\\}?\\s*else', ad: 's7-ilk', yer: '~else'}, {neden: 'üçüncü grup', ad: 's7-dolu', yer: '~function bosZindan'}, {neden: '^Birinci grup', kod: '[sg]et(?:Number|String|States)|\\.has\\(|\\.add\\(', ad: 's7-tabela', yer: '~set'}, {neden: '^Birinci grup', ad: 's7-bosalan', yer: '~function bosZindan'},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Dünya daha ışınlanmadan seçildi, c de köyün adresini verdi.'], i: [['@0:ışınlanmadan', 'fare', '6:if']]},
    'dokun-yakin': {c: ['O satır, eline verilen dünyayı kullanıyor yalnızca. O dünya daha yukarıda seçildi.'], i: [['@0:yukarıda', 'odak', [3, 4]]]},
    'dokun-uzak': {c: ['Orada dünya seçilmiyor. Kutunun adı dunya. İçine ilk nerede bir şey konuyor?'].map((x) => [x, x.replace('dunya.', 'dünya.')]), i: [['@0:ilk', 'odak', [3, 4, 5, 6]]]},
    // ---- 1. Boyut kur ----
    'k1-panel': {c: ['Oyunun altındaki paneli aç düğmesine bas.'], i: IS('@0:düğmesine', 'panelAc')},
    'k1-bolum': {c: ['Soldaki listeden Boyutlar bölümünü aç.'], i: IS('@0:boyutlar', 'bolum/dimensions')},
    'k1-ekle': {c: ['Ekle düğmesine bas, yeni bir boyut açalım.'], i: IS('@0:düğmesine', '+')},
    'k1-ad': {c: ['Kutuya küçük harfle zindan yaz, sonra tamam de.'], i: IS('@0:kutuya', 'ad')},
    'k1-sec': {c: ['Listeden zindan kaydını seç, ayarları yanında açılır.'], i: IS('@0:zindan', 'kayit/zindan')},
    'k1-uretec': {c: ['Üreteç kutusundan Boşluk’u seç.'], i: IS('@0:kutusundan', 'alan/uretec')},
    'k1-gecersiz': {c: ['Aşağıda Boyut kuralları var. İlk kutuyu işaretle, bu dünyada kuralı sen koy.'], i: IS('@0:ilk', 'alan/koruGecersiz')},
    'k1-koru': {c: ['Hemen altındaki Envanteri koru kutusunu da işaretle.'], i: IS('@0:envanteri', 'alan/koru')},
    'k1-script': {c: ['Zindan hazır! Şimdi Scriptler bölümüne geç.'], i: IS('@0:scriptler', 'bolum/scripts')},
    'k1-calistir': {c: ['Çalıştır’a bas. Sonra paneli kapat, etrafına bak.'], i: IS('@0:çalıştır', 'calistir')},
    's1-dogru': {c: ['Boşlukta bir platform, dört yan karanlık. Bu dünya artık senin!'], i: [KUT]},
    's1-yok': {c: ['Listede şimdilik yalnız bekleme salonu var. Ekle düğmesiyle zindan adında yeni bir boyut aç.'], i: IS('@0:düğmesiyle', '+')},
    's1-lobi': {c: ['Bu, bekleme salonu. Onu olduğu gibi bırak, ekle düğmesiyle zindan için yeni bir boyut aç.'], i: IS('@0:düğmesiyle', '+')},
    's1-ad': {c: ['Yeni boyutun adı tam tutmuyor. Script onu küçük harfle zindan diye arıyor. Yeniden adlandır.'], i: IS('@0:yeniden', 'adlandir')},
    's1-uretec': {c: ['Boyut açıldı! Şimdi üretecine Boşluk’u seç, yoksa toprak ve taş dolu gelir.'], i: IS('@0:üretecine', 'alan/uretec')},
    's1-kimlik': {c: ['Bu numara Minecraft’ın kendi dünyalarına ayrılmış, kapı açılmaz. Boş bir numara yaz, sekiz olabilir.'], i: IS('@0:numara', 'alan/kimlik')},
    's1-ayninumara': {c: ['Bekleme salonuyla aynı numarayı vermişsin, kapı oraya açılıyor. Başka bir numara yaz, sekiz olabilir.'], i: IS('@0:numarayı', 'alan/kimlik')},
    's1-etkin': {c: ['Etkin kutusunun işareti kalkmış, zindan kapalı. Onu yeniden işaretle.'], i: IS('@0:kutusunun', 'alan/etkin')},
    's1-platform': {c: ['Boşlukta basacak yer kalmadı, oyuncu düşer! Doğma platformu kutusunu yeniden işaretle.'], i: IS('@0:platformu', 'alan/platform')},
    's1-canta': {c: ['Boşluk hazır! Ama ölen oyuncunun elmasları yere saçıldı. Aşağıdaki Boyut kurallarında iki kutuyu birlikte işaretle.'], i: IS('@0:iki', 'alan/koruGecersiz')},
    's1-tekkoru': {c: ['Kural yazıldı ama geçmiyor, elmaslar yine saçıldı. Üstündeki kutuyu da işaretle, bu dünyada kuralı sen koy.'], i: IS('@0:üstündeki', 'alan/koruGecersiz')},
    's1-tekgecersiz': {c: ['Kuralı sen koyuyorsun, güzel! Ama kural şu an, koruma diyor. Altındaki Envanteri koru kutusunu da işaretle.'], i: IS('@0:envanteri', 'alan/koru')},
    's1-dene': {c: ['Zindan tamam, çantalar güvende! Şimdi Scriptler bölümünden kapi’yi seç ve çalıştır.'], i: IS('@0:scriptler', 'bolum/scripts')},
    's1-goster': {gosteri: true, kurulum: K1, ortam: O1, panel: 'dimensions', duzen: 'oyun', c: [
      ['zindan adında bir boyut açıyorum, üreteci Boşluk.', null, 0.2], ['Çanta için iki kutuyu birlikte işaretliyorum.', null, 0.2], ['kapi scriptini çalıştırıyorum. Zindandayım!', null, 0.3],
    ], i: [...BAS('@0', '+'), YAZ('@0:adında', 'ad', 'zindan'), ...BAS('@0:açıyorum', 'tamam'), YAZ('@0:açıyorum', 'alan/baslik', 'Karanlık zindan'), SEC('@0:boşluk', 'alan/uretec', 'void'), ...BAS('@1:iki', ...ZALAN('koruGecersiz', 'koru')), ...BAS('@2', 'bolum/scripts', 'kayit/kapi', 'calistir'), ['@2:zindandayım', 'panelkapat']]},
    // ---- 2. Kapı kapalıysa ----
    's2-dogru': {c: ['Oyuncu ya zindanda, ya da neden giremediğini biliyor. Arası yok!'], i: [KUT]},
    's2-ayni': {c: ['Zindan kapalıyken de hoş geldin diyor. Işınlama satırı bir cevap veriyor, onu if ile sor.'], i: [Y('@0:satırı')]},
    's2-tirnak': {c: ['Boyutun adı tırnaksız kalmış, Mappet onu bir kutu adı sanıyor. İki yanına tırnak koy.'], i: [Y('@0')]},
    's2-yakala': {c: ['Yakalayacak bir hata yok ki. Olmazsa sessizce false gelir. Yakalamayı bırak, cevabı if ile sor.'], i: [Y('@0')]},
    's2-varmi': {c: ['Zindan kayıtlı, ama kapalı olabilir. Var mı diye değil, geçebildi mi diye sor. Cevabı ışınlama veriyor.'], i: [Y('@0')]},
    's2-ters': {c: ['Şart ters duruyor. Geçebilene kapalı diyor. Başına bir ünlem koy, geçemediyse anlamına gelsin.'], i: [Y('@0:başına')]},
    's2-gecmedi': {c: ['Kapı açıktı ama oyuncu yerinde kaldı. Işınlama satırı duruyor mu, adı küçük harfle zindan mı, bir bak.'], i: [['@0:kapı', 'fare', 'oyun'], Y('@0:satırı')]},
    's2-erken': {c: ['Hoş geldin, soru sorulmadan söylenmiş. O satırı ışınlamanın altına indir.'], i: [Y('@0')]},
    's2-durmuyor': {c: ['Kapalı diyor, ardından yine hoş geldin diyor. Kapalı mesajından sonra scripti bitir.'], i: [['@0:hoş', 'fare', 'sohbet'], Y('@0:bitir')]},
    's2-sus': {c: ['Artık yalan söylemiyor, güzel! Ama kapıda kalan ne olduğunu bilmiyor. Durmadan hemen önce görevdeki cümleyi yaz.'], i: [Y('@0:durmadan'), GRV('@0:görevdeki')]},
    's2-cumle': {c: ['Doğru yerde duruyor, yalnız cümle farklı. Görevdeki yazıyı harfi harfine kullan.'], i: [Y('@0:cümle'), GRV('@0:görevdeki')]},
    's2-ipucu': {c: ['Işınlama satırını bir if’in parantezine al, başına da ünlem koy. Geçemediyse, demek olur.'], i: [['@0:satırını', 'isaret', '5:p.teleportToDimension']]},
    's2-ipucu2': {c: ['İçinde iki iş var. Zindan şu an kapalı mesajı, sonra bitir. Hoş geldin satırı altta kalsın.'], i: [GRV('@0:kapalı'), ['@0:hoş', 'fare', '6:p.send']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, c: [
      ['Işınlamayı bir soruya çeviriyorum. Geçemediyse söyle ve dur.', null, 0.2], ['Hoş geldin, en altta kalıyor. Çalıştırıyorum.', null, 0.2], ['Zindandayım!', null, 0.3],
    ], i: [['@0:soruya', 'degistir', 5, ISIN + ';', IC(SOR2.split('\n')).join('\n').trimStart() + '\n'], ['@1:hoş', 'fare', '11:p.send'], CAL('@1:çalıştırıyorum'), ['@2', 'fare', 'oyun']]},
    // ---- 3. Hangi dünya ----
    's3-dogru': {c: ['Üç zombi de zindanda, köy tertemiz! Dünyayı doğru anda sordun.'], i: [KUT]},
    's3-ayni': {c: ['Zindan bomboş, zombiler köyde geziyor. Dünya kutusu ışınlanmadan doldu. Onu ışınlanmanın altına taşı.'], i: [Y('@0:kutusu')]},
    's3-virgul': {c: ['Dünya satırı gidince üstündeki virgül havada kaldı. O virgülü noktalı virgül yap.'], i: [Y('@0:virgülü')]},
    's3-tanimsiz': {c: ['dunya kutusunu sildin, ama aşağıda hâlâ kullanılıyor. Işınlanmanın altında yeniden oluştur.'].map((x) => [x, x.replace('dunya', 'dünya')]), i: [Y('@0:aşağıda'), ['@0:altında', 'fare', 'editor']]},
    's3-parantez': {c: ['Soruyu yazdın ama sormadın. Sonuna aç kapa parantez koy.'], i: [Y('@0')]},
    's3-adres': {c: ['Sunucu bu adda bir dünya bulamadı. Tırnak içinde, küçük harfle zindan yaz.'], i: [Y('@0')]},
    's3-ertele': {c: ['İşi ertelemek adresi değiştirmez. Sonradan çalışan işin c’si de köyü gösterir. Dünyayı p’ye sor.'], i: [Y('@0')]},
    's3-erken': {c: ['Doğru kişiye sordun, ama erken. O sırada oyuncu hâlâ köydeydi. Bu satırı ışınlanmanın altına indir.'], i: [Y('@0:satırı')]},
    's3-c': {c: ['Satır doğru yerde! Ama c hâlâ olayın başladığı köyü gösterir. Onun yerine p’ye sor.'], i: [Y('@0:c')]},
    's3-silindi': {c: ['Zombi doğuran satır gitmiş. Başa al, sonra yalnız dünya satırını taşı.'], i: [['@0:başa', 'fare', 'basaal']]},
    's3-sira': {c: ['Zombiler, oyuncu daha köydeyken doğuyor. Işınlanmayı döngünün üstüne al.'], i: [Y('@0')]},
    's3-eski': {c: ['Zombiler yine eski dünyada. Işınlandıktan sonra, oyuncunun dünyasını sor ve döngüde onu kullan.'], i: [Y('@0:oyuncunun')]},
    's3-sayi': {c: ['Zindana ulaştılar! Ama sayı üç değil. Döngüyü baştaki haline getir.'], i: [Y('@0:döngüyü')]},
    's3-ipucu': {c: ['İki değişiklik var. Dünya satırı aşağı inecek, sorduğu kişi c değil p olacak.'], i: [['@0:dünya', 'isaret', '4:dunya = c.getWorld();']]},
    's3-ipucu2': {c: ['Işınlanma satırının altına, dünya kutusunu p’nin dünyasıyla doldur. Üstte kalan virgülü noktalı virgül yap.'], i: [['@0:ışınlanma', 'isaret', '6:if (!p.teleportToDimension'], ['@0:virgülü', 'fare', '3:c.getSubject(),']]},
    's3-goster': {gosteri: true, kod: B3, ortam: O2, c: [
      ['Yukarıdaki dünya satırını kaldırıyorum.', null, 0.2], ['Işınlanmanın altında, bu kez p’ye soruyorum.', null, 0.2], ['Çalıştırıyorum. Zombiler karşımda!', null, 0.3],
    ], i: [['@0', 'degistir', 3, 'c.getSubject(),', 'c.getSubject();'], ['@0:kaldırıyorum', 'degistir', 4, '        dunya = c.getWorld();', ''], ['@1', 'ekle', 6, '\n    ' + DUNYA], CAL('@2'), ['@2:zombiler', 'fare', 'oyun']]},
    // ---- 4. Dönüş fişi ----
    's4-dogru': {c: ['Fişi olan kapısına, olmayan meydana döndü. Zindanda kalan yok!'], i: [KUT]},
    's4-ayni': {c: ['Fişi olan döndü. Ama ölen oyuncu fişsiz, o hâlâ zindanda. Dönüş yeri var mı diye sor, yoksa ana dünyaya götür.'], i: [Y('@0:sor')]},
    's4-parantez': {c: ['Soruyu yazdın ama sormadın. Parantez olmayınca cevap hep var sayılır. Sonuna aç kapa parantez koy.'], i: [Y('@0')]},
    's4-ikikez': {c: ['Fiş tek kullanımlık! İlk satır onu harcadı, ikincisi boş döndü. Dönüş emrini bir kez, sorunun içinde kullan.'], i: [Y('@0:ilk')]},
    's4-yer': {c: ['Bu emir oyuncuyu yalnız bulunduğu dünyada taşır, yani zindanın içinde. Onun yerine ana dünyaya götüren emri kullan.'], i: [Y('@0')]},
    's4-hep': {c: ['Herkes meydana gidiyor, kapısı belli olan bile. İlk olarak fişi sor. Varsa onunla dönsün.'], i: [Y('@0')]},
    's4-ters': {c: ['Şart ters duruyor. Fişi olan meydana gidiyor. Olmayanı ayırmak için ünlemin yerine bak.'], i: [Y('@0:şart')]},
    's4-durmuyor': {c: ['Kapısına döndü, ardından meydana da götürüldü. Dönen oyuncu için script orada bitsin.'], i: [Y('@0:meydana')]},
    's4-hermesaj': {c: ['Kapısının önünde duran oyuncuya da bulamadım diyor. Mesaj yalnız fişsiz olana gitsin.'], i: [Y('@0:mesaj')]},
    's4-kaldi': {c: ['Fişsiz oyuncu hâlâ zindanda. Dönüş olmadıysa, onu ana dünyaya götüren satırı ekle.'], i: [Y('@0:dönüş')]},
    's4-hic': {c: ['Ana dünya satırı yazılı, ama fişsiz oyuncuya sıra gelmiyor. Üstündeki sorunun hangi cevapta bitirdiğine bak.'], i: [Y('@0')]},
    's4-sus': {c: ['Herkes evinde, güzel! Yalnız fişsiz oyuncu neden meydanda, bilmiyor. Görevdeki cümleyi ona yaz.'], i: [Y('@0:fişsiz'), GRV('@0:görevdeki')]},
    's4-cumle': {c: ['Yol doğru, yalnız cümle farklı. Görevdeki yazıyı harfi harfine kullan.'], i: [Y('@0:cümle'), GRV('@0:görevdeki')]},
    's4-ipucu': {c: ['Dönüş emri de bir cevap verir. Fiş yoksa false. O satırı if ile sor, başına ünlem koy.'], i: [['@0:satırı', 'isaret', '5:p.teleportBack();']]},
    's4-ipucu2': {c: ['Fiş yoksa iki iş var. Ana dünyaya götür, sonra görevdeki cümleyi yaz.'], i: [GRV('@0:görevdeki')]},
    's4-goster': {gosteri: true, kod: B4, ortam: O4, c: [
      ['Fişi var mı diye soruyorum. Varsa dönsün ve script bitsin.', null, 0.2], ['Yoksa ana dünyaya götür, nedenini de söyle.', null, 0.2], ['Çalıştırıyorum. Fişim vardı, kapımdayım!', null, 0.3],
    ], i: [['@0:var', 'degistir', 5, GERI, IC(SART(VAR4, GERI, 'return;').split('\n')).join('\n').trimStart()], ['@1', 'ekle', 9, '\n    ' + EVE + '\n    ' + BULAMADIM], CAL('@2'), ['@2:kapımdayım', 'fare', 'oyun']]},
    // ---- 5. Soru ----
    's5-kapi': {c: ['Kapıyı gösteren fişti. Oyuncu ölünce o fişe ne olmuştu?']},
    's5-hata': {c: ['Keşke çıksaydı, hemen görürdün. Fişsiz kalınca dönüş emri nasıl cevap veriyordu, onu hatırla.']},
    's5-dogru': {c: ['Evet! Sessizce false gelir, oyuncu içeride kalır. Günlükte de iz yoktur, o yüzden cevabı sen soracaksın.']},
    's5-ipucu': {c: ['Meteor düştükten sonra dön düğmesine basmıştım. Sohbette ne yazmıştı?']},
    // ---- 6. Yedek ----
    's6-dogru': {c: ['Öldü, çıktı, geri girdi, yine kapısının önünde! Yedek işe yaradı.'], i: [KUT]},
    's6-ayni': {c: ['Şimdilik yalnız gidip dönüyor. gir ile başla. Işınlanmadan önce kapının yerini üç duruma yaz, sonra canı doldur.'], i: [['@0:gir', 'isaret', '8:function gir']]},
    's6-pyok': {c: ['giris’in elinde p yok, yalnız c var. İlk satırda oyuncuyu c’den al.'], i: [Y('@0')]},
    's6-kyok': {c: ['Kapının yerini tutan kutu yalnız gir’in içinde yaşar. cik, yeri oyuncunun durumlarından okusun.'], i: [Y('@0:cik')]},
    's6-styok': {c: ['Defteri tutan kutu öteki fonksiyonda kaldı. Bu fonksiyonun başında da oyuncunun durumlarını iste.'], i: [Y('@0')]},
    's6-hata': {c: ['Bir satır çalışırken takıldı. Kırmızı maddede kaçıncı satır olduğu yazıyor, oraya bak.'], i: [['@0:kırmızı', 'fare', 'denetim']]},
    's6-gitmedi': {c: ['Kapıya basınca zindana geçmiyor. gir’in içindeki ışınlama satırına bak, onu geri koy.'], i: [Y('@0:gir')]},
    's6-ikinci': {c: ['Gidiş tamam, dönüş şaştı. Fişi olan oyuncu yalnız dönüş emriyle dönsün, başka yere taşınmasın.'], i: [Y('@0:dönüş')]},
    's6-can': {c: ['Zindana yarım canla giriyor. Işınlandıktan sonra canını, en çok olabileceği sayıya getir.'], i: [Y('@0')]},
    's6-canyer': {c: ['Can satırı var, ama dolmuyor. Sıra ona geliyor mu, sayı olarak en çok canı mı veriyorsun, bak.'], i: [Y('@0')]},
    's6-kaldi': {c: ['Giriş tamam! Şimdi cik. Ölen oyuncunun fişi yok, zindanda kaldı. Dönüş false ise onu ana dünyaya götür.'], i: [Y('@0:cik')]},
    's6-gezdi': {c: ['Oyuncu zindanın içinde yer değiştirdi. Bu emir dünya değiştirmez. Üstüne, ana dünyaya götüren satırı ekle.'], i: [Y('@0:bu')]},
    's6-gec': {c: ['Yeri ışınlandıktan sonra okumuşsun, deftere zindanın içi yazıldı. Okuyan ve yazan satırları ışınlamanın üstüne al.'], i: [Y('@0'), ['@0:deftere', 'fare', 'defter']]},
    's6-yazmadi': {c: ['Ana dünyaya döndü, ama kapısını bilmiyor. gir içinde, ışınlanmadan önce yerini üç duruma yaz.'], i: [Y('@0:gir')]},
    's6-koymadi': {c: ['Ana dünyada, ama meydanın ortasında. Defterdeki üç sayıyla onu kapısının önüne koy.'], i: [Y('@0'), ['@0:defterdeki', 'fare', 'defter']]},
    's6-sira': {c: ['İki satır yer değiştirmeli. Kapıya koymak, ana dünyaya geçtikten sonra gelir.'], i: [Y('@0')]},
    's6-adlar': {c: ['Bir yere konuyor, ama kapısı değil. Yazarken ve okurken aynı durum adlarını kullandın mı, defterle karşılaştır.'], i: [Y('@0'), ['@0:defterle', 'fare', 'defter']]},
    's6-giris': {c: ['Ölen de dönüyor, harika! Son iş, giris. Oyuncu zindandaysa cik fonksiyonunu çağır.'], i: [Y('@0:giris')]},
    's6-herkes': {c: ['Köyde oyuna giren de yerinden oynatılıyor. giris ilk olarak, zindanda mı diye sorsun.'], i: [Y('@0:giris')]},
    's6-y': {c: ['Yüksekteki bir kapıdan giren aşağıya kondu. Yüksekliği de deftere yaz ve oradan oku.'], i: [Y('@0:oku')]},
    's6-ipucu': {c: ['gir’de sıra şöyle. Yeri oku, üç duruma yaz, ışınla, olduysa canı doldur.'], i: [['@0:gir', 'fare', '8:function gir'], GRV('@0:üç')]},
    's6-ipucu2': {c: ['cik’te, dönüş false ise iki satır. Ana dünyaya götür, defterdeki yere koy. Bu sıra değişmez.'], i: [['@0:cik', 'fare', 'editor'], ['@0:defterdeki', 'fare', 'defter']]},
    's6-ipucu3': {c: ['giris’te oyuncuyu c’den al. Hazır duran zindanda mı sorusunu ona sor, evetse cik’i çağır.'], i: [['@0:hazır', 'fare', '3:function zindandaMi']]},
    's6-goster': {gosteri: true, kod: B6, ortam: O6, c: [
      ['gir. Yeri okuyup deftere yazıyorum.', null, 0.2], ['Sonra ışınla. Olmadıysa söyle ve dur, olduysa canı doldur.', null, 0.2], ['cik. Fiş yoksa ana dünyaya götür, sonra kapısına koy.', null, 0.2], ['giris. Zindandaysa çıkar.', null, 0.2], ['Giriyorum, can doldu. Çıkıyorum, kapımdayım!', null, 0.3],
    ], i: [['@0:yeri', 'ekle', 9, IC([...YERI.split('\n'), '', ...YAZ6.split('\n'), '']).join('\n')], ['@1', 'degistir', 17, GITZ + ';', IC([...KAPALI6.split('\n'), '', CANI]).join('\n').trimStart()], ['@2', 'degistir', 28, GERI, IC([OKU6, '', ...SART('!p.teleportBack()', EVE, KOY6).split('\n'), '', ONUNDE]).join('\n').trimStart()], ['@3', 'ekle', 48, IC(GIRIS6).join('\n')], CAL('@4'), ['@4:can', 'fare', 'oyun'], CAL('@4:çıkıyorum'), ['@4:kapımdayım', 'fare', 'sohbet']]},
    // ---- 7. Kapıyı çal ----
    's7-dogru': {c: ['İki grup, iki zindan, birbirini görmeden! Boşalan zindan da kendiliğinden açılıyor.'], i: [KUT]},
    's7-ayni': {c: ['İkinci grup da birinci zindana düştü. Adı vermeden önce kapıyı çal, içeride oyuncu var mı diye sor.'], i: [Y('@0:kapıyı')]},
    's7-tanimsiz': {c: ['icerde sorusunu kullanıyorsun, ama öyle bir fonksiyon yok. Üst tarafa onu yaz. Herkese baksın, biri oradaysa true desin.'].map((x) => [x, x.replace('icerde', 'içerde').replace('true', 'tru')]), i: [Y('@0')]},
    's7-parantez': {c: ['Boyutun adını sormayı yarıda bırakmışsın. Sonuna aç kapa parantez koy.'], i: [Y('@0')]},
    's7-ters': {c: ['Şart ters. Boş zindanı atlayıp dolu olanı arıyor. Başına ünlem koy.'], i: [Y('@0')]},
    's7-tekkisi': {c: ['Yalnız kapıya basan geçti, arkadaşı dışarıda kaldı. Ana fonksiyonu eski haline getir, bütün ekibi o götürüyor.'], i: [Y('@0:ana')]},
    's7-hicbiri': {c: ['Zindan boşken bile kimse geçemedi. Boş olanı bulduğun anda adını döndürüyor musun, bak.'], i: [Y('@0:boş')]},
    's7-c': {c: ['Burada c’ye soruyorsun, o hep kapının dünyasını söyler. Listedeki oyuncuya sor.'], i: [Y('@0'), ['@0:listedeki', 'fare', 'editor']]},
    's7-sayac': {c: ['Sırayla dağıtmak ilk iki grubu ayırıyor, üçüncüyü dolu zindana sokuyor. Saymak yerine, içeride biri var mı diye sor.'], i: [Y('@0')]},
    's7-ilk': {c: ['İlk oyuncuya bakıp cevap veriyor, ötekilere hiç bakmıyor. Yok cevabı, döngü bittikten sonra verilir.'], i: [Y('@0:yok')]},
    's7-dolu': {c: ['İkisi de doluyken biri yine içeri girdi. Döngü boş zindan bulamadan biterse null döndür.'], i: [Y('@0:döngü')]},
    's7-tabela': {c: ['Bu, dolu yazan tabela. Grup gitti, tabela dolu kaldı. Not tutma, her seferinde oyuncuların dünyasına bak.'], i: [Y('@0')]},
    's7-bosalan': {c: ['Zindan boşaldı, ama yeni gruba açılmadı. Cevabı saklama, her basışta yeniden sor.'], i: [Y('@0')]},
    's7-ipucu': {c: ['Küçük bir soru fonksiyonu yaz, icerde. Sunucudaki bütün oyuncuları gezsin. Birinin dünyası o adsa true, döngü bitince false.'].map((x) => [x, x.replace('icerde', 'içerde').replace('true', 'tru').replace('false', 'fols')]), i: [['@0:küçük', 'fare', '2:'], GRV('@0:bütün')]},
    's7-ipucu2': {c: ['bosZindan da listeyi gezsin. İçinde kimse yoksa o adı döndür. Döngü bitince null.'], i: [['@0:listeyi', 'fare', '1:ZINDANLAR']]},
    's7-goster': {gosteri: true, kod: B7, ortam: O7, c: [
      ['İlk olarak soruyu yazıyorum. Herkese bak, biri oradaysa true, yoksa false.', null, 0.2], ['bosZindan kapıları sırayla çalıyor. Boş olanın adını veriyor, hiçbiri değilse null.', null, 0.2], ['Çalıştırıyorum. Ada ile ben, aynı zindandayız!', null, 0.3],
    ], i: [['@0:soruyu', 'ekle', 2, [...F('icerde(c, ad)', ...ICERDE), ''].join('\n')], ['@1', 'degistir', 17, 'return ZINDANLAR[0];', IC(BOS7.join('\n').split('\n')).join('\n').trimStart()], CAL('@2'), ['@2:ada', 'fare', 'oyun']]},
    's8-dogru': {c: ['Artık kendi dünyan da var, oradan sağ salim dönen oyuncuların da. Harika iş!'], i: [['@0', 'kutla', 'metin']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['k1-bolum', [...b('bolum/scripts'), IPU]], ['k1-ekle', [...b('bolum/dimensions'), IPU]], ['s1-lobi', [...b('kayit/lobi'), sec('alan/uretec', 'void'), KAP]], ['k1-ad', [AC, sec('alan/uretec', 'flat'), ...b('+'), IPU]], ['s1-ad', [yaz('ad', 'Zindan'), ...b('tamam')]], ['s1-uretec', [...b('adlandir'), yaz('ad', 'zindan'), ...b('tamam')]], ['k1-uretec', [IPU]], ['s1-canta', [sec('alan/uretec', 'void'), KAP]], ['k1-gecersiz', [AC, IPU]],
      ['s1-tekkoru', [...b('alan/koru'), KAP]], ['s1-tekgecersiz', [AC, ...b('alan/koru', 'alan/koruGecersiz'), KAP]], ['s1-kimlik', [AC, yaz('alan/kimlik', '0'), KAP]], ['s1-ayninumara', [AC, yaz('alan/kimlik', '7'), KAP]], ['s1-etkin', [AC, yaz('alan/kimlik', '8'), ...b('alan/etkin'), KAP]], ['s1-platform', [AC, ...b('alan/etkin', 'alan/platform'), KAP]], ['k1-koru', [AC, ...b('alan/platform'), IPU]], ['k1-sec', [...b('kayit/lobi'), IPU]],
      ['s1-dene', [...b('kayit/zindan', 'alan/koru'), KAP]], ['k1-panel', [IPU]], ['k1-script', [AC, IPU]], ['k1-calistir', [...b('bolum/scripts'), IPU]], ['s1-dogru', b('calistir')],
    ],
    2: [
      ['s2-ayni', B2], ['s2-tirnak', K2(SOR2.replace('"zindan"', 'zindan'), '', HOS)], ['s2-yakala', K2('try\n{\n    ' + ISIN + ';\n    ' + HOS + '\n}\ncatch (e)\n{\n    ' + KAPALI + '\n}')], ['s2-varmi', K2(SART('!c.getServer().hasMappetDimension("zindan")', KAPALI, 'return;'), '', ISIN + ';', HOS)], ['s2-ters', K2(SOR2.replace('!p', 'p'), '', HOS)], ['s2-gecmedi', K2(SOR2.replace('"zindan"', '"Zindan"'), '', HOS)], ['s2-erken', K2(HOS, '', SART('!' + ISIN, KAPALI))], ['s2-durmuyor', K2(SART('!' + ISIN, KAPALI), '', HOS)],
      ['s2-sus', K2(GIT, '', HOS)], ['s2-cumle', K2(SOR2.replace('Zindan şu an kapalı.', 'Kapı kapalı.'), '', HOS)], ['s2-ipucu', [IPU]], ['s2-ipucu2', [IPU]], ['s2-dogru', K2(SART(ISIN, HOS) + '\nelse\n{\n    ' + KAPALI + '\n}')],
    ],
    3: [
      ['s3-ayni', B3], ['s3-virgul', F('main(c)', 'var p = c.getSubject(),', '', GIT, '', DUNYA, '', DOGUR)], ['s3-tanimsiz', K3(GIT, '', DOGUR)], ['s3-parantez', K3(GIT, '', DUNYA.replace('()', ''), '', DOGUR)], ['s3-adres', K3(GIT, '', 'var dunya = c.getServer().getWorld("Zindan");', '', DOGUR)], ['s3-ertele', K3(GIT, '', 'c.scheduleScript(5, function (c2)\n{\n' + IC(DOGUR.replace('dunya', 'c2.getWorld()').split('\n')).join('\n') + '\n});')], ['s3-erken', F('main(c)', UST3('p.getWorld()'), '', GIT, '', DOGUR)], ['s3-c', K3(GIT, '', 'var dunya = c.getWorld();', '', DOGUR)],
      ['s3-silindi', K3(GIT, '', DUNYA)], ['s3-sira', F('main(c)', UST3('c.getWorld()'), '', DOGUR, '', ISIN + ';')], ['s3-sayi', K3(GIT, '', DUNYA, '', DOGUR.replace('i <= 1', 'i <= 2'))], ['s3-ipucu', [IPU]], ['s3-ipucu2', [IPU]], ['s3-dogru', F('main(c)', UST3('c.getServer().getWorld("zindan")'), '', 'if (!dunya) return;', '', DOGUR, '', ISIN + ';')],
    ],
    4: [
      ['s4-ayni', B4], ['s4-parantez', K2(SART(VAR4.replace('()', ''), GERI, 'return;'), '', EVE, BULAMADIM)], ['s4-ikikez', K2(GERI, '', SART('!p.teleportBack()', EVE, BULAMADIM))], ['s4-yer', K2(SART(VAR4, GERI, 'return;'), '', 'p.setPosition(0.5, 65, 0.5);', BULAMADIM)], ['s4-hep', K2(EVE, BULAMADIM)], ['s4-ters', K2(SART('p.teleportBack()', EVE, BULAMADIM))], ['s4-durmuyor', K2(SART(VAR4, GERI), '', EVE, BULAMADIM)], ['s4-hermesaj', K2(SART('!p.teleportBack()', EVE), '', BULAMADIM)],
      ['s4-kaldi', K2(SART('!p.teleportBack()', BULAMADIM))], ['s4-hic', K2(SART('!p.teleportBack()', 'return;'), '', 'if (!p.hasDimensionReturnPoint()) return;', '', EVE, BULAMADIM)], ['s4-sus', K2(SART('!p.teleportBack()', EVE))], ['s4-cumle', K2(SART('!p.teleportBack()', EVE, 'p.send("Meydandasın.");'))], ['s4-ipucu', [IPU]], ['s4-ipucu2', [IPU]], ['s4-dogru', K2(SART('!p.teleportBack()', EVE, BULAMADIM))],
    ],
    5: [['s5-kapi', 0], ['s5-hata', 1], ['s5-ipucu', [IPU]], ['s5-dogru', 2]],
    6: [
      ['s6-ayni', B6], ['s6-pyok', K6(GIR6, CIK6, ['if (zindandaMi(p)) cik(p);'])], ['s6-kyok', K6(GIR6, [SART('!p.teleportBack()', EVE, 'p.setPosition(k.x, k.y, k.z);'), '', ONUNDE], GIRIS6)], ['s6-styok', K6(GIR6, CIK6.slice(2), GIRIS6)], ['s6-hata', K6(GIR6, [...CIK6.slice(0, 4), 'p.sendd("Kapıdasın");'], GIRIS6)], ['s6-gitmedi', K6(GIR6.slice(0, 3), CIK6, GIRIS6)], ['s6-ikinci', K6(GIR6, [OKU6, '', GERI, EVE, ONUNDE], GIRIS6)], ['s6-can', K6(GIR6.slice(0, 5), CIK6, GIRIS6)], ['s6-canyer', K6([...GIR6.slice(0, 5), '', 'p.setHp(p.getHp());'], CIK6, GIRIS6)],
      ['s6-kaldi', K6(GIR6, [GERI, ONUNDE], GIRIS6)], ['s6-gezdi', K6(GIR6, [OKU6, '', SART('!p.teleportBack()', KOY6), '', ONUNDE], GIRIS6)], ['s6-gec', K6([KAPALI6, '', YERI, '', YAZ6, CANI], CIK6, GIRIS6)], ['s6-yazmadi', K6([KAPALI6, '', CANI], CIK6, GIRIS6)], ['s6-koymadi', K6(GIR6, [SART('!p.teleportBack()', EVE), '', ONUNDE], GIRIS6)], ['s6-sira', K6(GIR6, [OKU6, '', SART('!p.teleportBack()', KOY6, EVE), '', ONUNDE], GIRIS6)], ['s6-adlar', K6(GIR6, [OKU6, '', SART('!p.teleportBack()', EVE, KOY6.replaceAll('kapi.', 'kapı.')), '', ONUNDE], GIRIS6)],
      ['s6-giris', K6(GIR6, CIK6, [])], ['s6-herkes', K6(GIR6, CIK6, ['cik(c.getSubject());'])], ['s6-y', K6(GIR6, [OKU6, '', SART('!p.teleportBack()', EVE, KOY6.replace('st.getNumber("kapi.y")', '64')), '', ONUNDE], GIRIS6)], ['s6-ipucu', [IPU]], ['s6-ipucu2', [IPU]], ['s6-ipucu3', [IPU]],
      ['s6-dogru', K6(['var d = p.getStates();', '', ...['x', 'y', 'z'].map((e) => `d.setNumber("kapi.${e}", p.getPosition().${e});`), '', `if (${GITZ}) ${CANI}`, 'else ' + KAPALI], ['var d = p.getStates();', '', 'if (p.hasDimensionReturnPoint()) p.teleportBack();\nelse\n{\n    p.teleportToOverworld();\n    p.setPosition(d.getNumber("kapi.x"), d.getNumber("kapi.y"), d.getNumber("kapi.z"));\n}', '', ONUNDE], ['if (zindandaMi(c.getSubject())) cik(c.getSubject());'])],
    ],
    7: [
      ['s7-ayni', B7], ['s7-tanimsiz', K7(null, BOS7)], ['s7-parantez', K7([LISTE7, '', BAK7.replace('DimensionId()', 'DimensionId'), '', 'return false;'], BOS7)], ['s7-ters', K7(ICERDE, [GEZ7.replace('!icerde', 'icerde'), '', 'return null;'])], ['s7-tekkisi', K7(ICERDE, BOS7, F('main(c)', 'var p = c.getSubject(),\n    ad = bosZindan(c);', '', DOLU, '', 'p.teleportToDimension(ad);'))], ['s7-hicbiri', K7(ICERDE, ['var ad = null;', '', GEZ7.replace('return ZINDANLAR[i]', 'ad == ZINDANLAR[i]'), '', 'return ad;'])],
      ['s7-c', K7([LISTE7, '', BAK7.replace('liste.get(i)', 'c'), '', 'return false;'], BOS7)], ['s7-sayac', K7(null, ['var ad = ZINDANLAR[sira % ZINDANLAR.length];', '', 'sira++;', '', 'return ad;'], ANA7, ['var sira = 0;', ''])], ['s7-ilk', K7([LISTE7, '', BAK7.replace('return true;', 'return true;\n    else return false;')], BOS7)], ['s7-dolu', K7(ICERDE, [GEZ7, '', 'return ZINDANLAR[1];'])], ['s7-tabela', K7(null, ['var st = c.getServer().getStates();', '', 'for (var i = 0; i < ZINDANLAR.length; i++)\n{\n    if (st.getNumber("dolu." + ZINDANLAR[i]) === 0)\n    {\n        st.setNumber("dolu." + ZINDANLAR[i], 1);\n        return ZINDANLAR[i];\n    }\n}', '', 'return null;'])],
      ['s7-bosalan', K7(null, ['for (var i = 0; i < ZINDANLAR.length; i++)\n{\n    if (!verilen[ZINDANLAR[i]])\n    {\n        verilen[ZINDANLAR[i]] = true;\n        return ZINDANLAR[i];\n    }\n}', '', 'return null;'], ANA7, ['var verilen = {};', ''])], ['s7-ipucu', [IPU]], ['s7-ipucu2', [IPU]],
      ['s7-dogru', K7(null, ['var liste = c.getServer().getAllPlayers();', '', 'return ZINDANLAR.filter(function (ad)\n{\n    for (var i = 0; i < liste.size(); i++)\n    {\n        if (liste.get(i).getWorld().getMappetDimensionId() === ad) return false;\n    }\n\n    return true;\n})[0] || null;'])],
    ],
  },
}));
