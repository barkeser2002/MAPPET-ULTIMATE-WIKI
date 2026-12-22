// 76. ders: erken çık. Ucuz soru önce, hayırda çık, bulunca dur, ihtiyacın kadar ara. Sahneler: konser kapısı, dokuz sandık, büyüyen küp. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
const ic = (l) => l.map((x) => (x ? '    ' + x : x)), DEG = (dizi, a, b) => dizi.map((x) => x.replace(a, b));
const F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'], BLOK = (bas, ...s) => [bas, '{', ...ic(s), '}'], M = (...s) => F('main(c)', ...s);
/** return "riturn", break "breyk", main "meyn" diye okunur */
const R = (x, ...ek) => [x, x.replace(/return/g, 'riturn').replace(/break/g, 'breyk').replace(/main/g, 'meyn'), ...ek];
// ---- 1. adım: sırayı düzelt ----
const BALTA = 'p.getMainItem().getItem().getId()', ESYA = `if (${BALTA} !== "minecraft:iron_axe") return;`, YETMEZ = 'p.send("§9Manan yetmiyor.");', TARA = 'yakin = c.getWorld().getEntities(pos.x, pos.y, pos.z, 8);';
const BAS1 = ['var p = c.getSubject(),', '    s = p.getStates();', ''], BAS1P = ['var p = c.getSubject(),', '    s = p.getStates(),', '    pos = p.getPosition();', ''], ESKI1 = ['var p = c.getSubject(),', '    s = p.getStates(),', '    pos = p.getPosition(),', '    ' + TARA, ''], ARA1 = ['var pos = p.getPosition(),', '    ' + TARA, ''];
const MANA = (...l) => [...BLOK('if (s.getNumber("mana") < 20)', ...(l.length ? l : [YETMEZ]), 'return;'), ''], ESKIMANA = MANA(`if (${BALTA} === "minecraft:iron_axe") ${YETMEZ}`), DUS = ['s.add("mana", -20);', ''], VUR = [...BLOK('for (var i = 0; i < yakin.length; i++)', 'if (!yakin[i].isPlayer()) yakin[i].damage(6);'), ''], SARS = 'p.send("§cYer sarsıldı!");';
const B1 = M(...ESKI1, ...ESKIMANA, ESYA, '', ...DUS, ...VUR, SARS), C1 = M(...BAS1, ESYA, '', ...MANA(), ...DUS, ...ARA1, ...VUR, SARS), O1 = {tetik: 'sagtik', elde: 'stick', varliklar: [['zombie', 3, 3], ['zombie', -2, 4]]};
// ---- 2. adım: bulunca dur ----
const SANDIK = (is, bas = ['var w = c.getWorld();'], son = ['return false;'], n = 4, yer = 'x + dx, y + dy, z + dz', sonra = {}) => [...F('sandikVar(c, x, y, z)', ...bas, '', ...BLOK(`for (var dx = -${n}; dx <= ${n}; dx++)`, ...BLOK('for (var dy = -1; dy <= 1; dy++)', ...BLOK(`for (var dz = -${n}; dz <= ${n}; dz++)`, ...[`if (w.getBlock(${yer}).getBlockId() === "minecraft:chest") ${is}`].concat(sonra.ic ?? [])), ...(sonra.dis ?? []))), '', ...son), '',
  ...M('var p = c.getSubject(),', '    pos = p.getPosition();', '', 'p.send(sandikVar(c, Math.floor(pos.x), Math.floor(pos.y), Math.floor(pos.z)) ? "§aYakında sandık var." : "§7Sandık yok.");')];
const KUTULU = ['var w = c.getWorld(),', '    bulundu = false;'], B2 = SANDIK('bulundu = true;', KUTULU, ['return bulundu;']), C2 = SANDIK('return true;'), O2 = {bloklar: [['chest', 2, 64, -3]]};
// ---- Örnekler: altın elma (aramayı deftere sayar), eğilince sayan kod, iç içe üç soru, meşaleli elmas tarlası ----
const ELMASA = 'if (!elmaVar(p)) return;', SAYAN = ['', ...F('ara(c)', 'c.getSubject().getStates().add("arama", 1);', '', 'return c.getWorld().getEntities(0, 64, 0, 8);'), '', ...F('elmaVar(p)', 'return p.getMainItem().getItem().getId() === "minecraft:golden_apple";')], SURU = {tetik: 'sagtik', elde: 'stick', defterGoster: true, varliklar: [['cow', 2.6, 5.5], ['sheep', -2.6, 5], ['pig', 0.4, 6.5]]};
const ELMA1 = [...M('var p = c.getSubject();', '', 'var yakin = ara(c);', '', ELMASA, '', 'p.send("§aSürü iyileşti!");'), ...SAYAN], ELMA2 = [...M('var p = c.getSubject();', '', ELMASA, '', 'var yakin = ara(c);', '', 'p.send("§aSürü iyileşti!");'), ...SAYAN];
const EGIL = M('var p = c.getSubject(),', '    yakin = c.getWorld().getEntities(0, 64, 0, 30);', '', 'if (!p.isSneaking()) return;', '', 'p.send("Çevrede " + yakin.length + " canlı var.");');
const ICICE = M('var p = c.getSubject();', '', ...BLOK('if (p.isSneaking())', ...BLOK('if (p.getHp() < 10)', ...BLOK('if (p.getMainItem().getItem().getId() === "minecraft:apple")', 'p.send("§aElma seni iyileştirdi.");')))), DUZ = M('var p = c.getSubject();', '', 'if (!p.isSneaking()) return;', 'if (p.getHp() >= 10) return;', 'if (p.getMainItem().getItem().getId() !== "minecraft:apple") return;', '', 'p.send("§aElma seni iyileştirdi.");');
const DUVAR = (is, kutu = false) => ['var bakilan = 0;', '', ...F('elmasVar(w)', ...(kutu ? ['var bulundu = false;', ''] : []), ...BLOK('for (var y = 67; y >= 65; y--)', ...BLOK('for (var x = 4; x >= -4; x--)', `if (bak(w, x, y)) ${is}`)), '', kutu ? 'return bulundu;' : 'return false;'), '',
  ...M('c.send(elmasVar(c.getWorld()) ? "§aElmas var!" : "§7Elmas yok.");', 'c.send("Bakılan taş: §e" + bakilan);'), '', ...F('bak(w, x, y)', 'bakilan++;', 'w.setBlock(mappet.createBlockState("minecraft:torch", 0), x, y, 5);', '', 'return w.getBlock(x, y, 6).getBlockId() === "minecraft:diamond_ore";')];
const KUTU3 = (blok, [x1, x2], [y1, y2], [z1, z2]) => { const l = [], [id, ...ek] = [blok].flat(); for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([id, x, y, z, ...ek]); return l; };
const TAS = (sira) => ({bloklar: [...KUTU3('stonebrick', [-5, 5], [64, 64], [6, 6]), ...KUTU3('stone', [-4, 4], [65, 67], [6, 6]), ['diamond_ore', 2, 67, 6]], varliklar: [], sira}), KIR = '{ bulundu = true; break; }';
// ---- Tahta: konser kapısı. Kuyruk soldan gelir, sıra x 0'da ----
const BOS3 = KUTU3('air', [-13, 14], [64, 73], [0, 20]), KONSER = [...BOS3, ...KUTU3('grass_path', [-2, 14], [63, 63], [6, 8]), ...KUTU3('stonebrick', [-8, 8], [64, 67], [10, 10]), ...KUTU3('air', [-4, -3], [64, 66], [10, 10]), ...KUTU3('sea_lantern', [-4, -3], [67, 67], [10, 10]), ...KUTU3(['wool', 10], [-8, 8], [68, 68], [10, 10])];
const ESYALAR = [['@0:valizini', [['chest', -1, 64, 5]]], ['@0:içindekileri', [['carpet', -2, 64, 5, 14], ['pumpkin', -3, 64, 5]]], ['@0:içindekileri+12', [['carpet', -4, 64, 5, 4], ['torch', -2, 64, 4]]], ['@0:tek', [['flower_pot', -3, 64, 4], ['carpet', -5, 64, 5, 11]]], ['@0:tek+12', [['melon_block', -5, 64, 4], ['carpet', -4, 64, 4, 5]]], ['@0:yere', [['cauldron', -6, 64, 5], ['carpet', -6, 64, 4, 1]]]];
const KISI = (bas, bit, yol, ek = {}) => ({tur: 'villager', x: yol[0][1], z: yol[0][2], yon: 180, bas, bit, yol, ...ek});
// ---- Tahta: dokuz sandık. Arayan sandıkların arkasında yürür ----
const SIRA9 = (n) => 4 - n, YERDE = (renk, [a, b]) => KUTU3(['carpet', renk], [SIRA9(b), SIRA9(a)], [64, 64], [6, 6]), SANDIKLAR = [...BOS3, ...KUTU3('grass_path', [-7, 6], [63, 63], [6, 9]), ...KUTU3('chest', [-4, 4], [64, 64], [7, 7]), ...KUTU3('planks', [-9, -6], [64, 67], [10, 10]), ...KUTU3('air', [-8, -7], [64, 66], [10, 10]), ...KUTU3('log', [-8, -7], [64, 66], [11, 11])];

export default ders({
  slug: 'erken-cik', no: 76, seviye: 'zor', baslik: 'Erken çık',
  akis: [
    // ---- Bana sonucu göster ----
    // Baltanın oyunda çizimi yok, bu yüzden kılıç
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 1, kod: DEG(C1, 'iron_axe', 'iron_sword'), ortam: {...O1, elde: 'iron_sword', defterGoster: true, defter: {mana: 100}, varliklar: [['zombie', 2, 4.5], ['zombie', -1.2, 5.5]]}, duzen: 'esit', on: 0.9, art: 1, c: [
      ['Elimde büyülü kılıç var. Sağ tıklıyorum. Yer sarsıldı, zombiler can kaybetti!', null, 0.2],
      ['Oyuncu günde binlerce kez sağ tıklar, çoğunda elinde kılıç yoktur. Onlarda bu kod tek soru sorup çıkıyor.', null, 0.2],
    ], i: [['@0:kılıç', 'fare', 'hotbar'], ['@0:tıklıyorum', 'tikla', 'calistir'], ['@0:zombiler', 'fare', 'oyun'], ['@0:kaybetti', 'kutla', 'oyun'], ['@1:tek', 'fare', '6:if'], ['@1:tek', 'etiket', '6:if', 'tek soru', 'yesil', '@son']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 2, kod: DUVAR('return true;'), ortam: TAS(1), duzen: 'esit', on: 0.3, art: 0.9, c: [
      ['Bu kod da yirmi yedi taşın içinde elmas arıyor, baktığı taşa meşale takıyor. Çalıştırıyorum. Üçüncüde buldu ve durdu!', null, 0.2],
    ], i: [['@0:elmas', 'fare', 'oyun'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:üçüncüde', 'fare', 'sohbet'], ['@0:durdu', 'kutla', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste pahalı işi seyrelttin. Bugün daha iyisi var. En hızlı iş, hiç yapılmayan iştir.',
      'Ucuz soruyu başa alacaksın, hayır cevabında çıkacaksın, aradığını bulunca duracaksın.',
    ], perde: {gorsel: GIRIS(76, 'Zor', 'Erken çık', [['Ucuz soru başta', '@1:ucuz'], ['Hayır cevabında çık', '@1:hayır'], ['Bulunca dur', '@1:aradığını']])}},
    {ad: 'konser', kisim: 'anlat', bolum: 'Konser kapısı', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.6, art: 1.1, c: [
      'Konser kapısında bir görevli düşün. Gelenin valizini açıyor, içindekileri tek tek yere diziyor.',
      'En sonda bilet soruyor. Bileti yokmuş! Onca iş boşuna yapıldı, kuyruk da sokağa taştı.',
      'Akıllı görevli ilk olarak bilete bakar. Bileti olmayan, valizi hiç açılmadan geri döner. Olan içeri girer.',
      'Ucuz soru başta, pahalı iş en sonda.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 40, w: 1740, h: 740, ad: 'Konser kapısı', gir: 2, bak: [[0, 0.2, 1.8, 0, 8, 2.6]], ek: [[0, KONSER], ...ESYALAR, ['@2', KUTU3('air', [-6, -1], [64, 64], [4, 5])]],
        canlilar: [
          {tur: 'villager_golem', x: -2.4, z: 7.4, yon: 235},
          KISI(0, '@1!', [[0, 0.4, 7], ['@1:onca', 0.4, 7], ['@1!', 12, 5.2]], {unlem: '@1:yokmuş'}),
          ...[2, 3.5, 5, 6.5].map((x, i) => KISI(0, '@2-2', [[0, x, 7 + (i % 2) * 0.5], ['@1!', x, 7 + (i % 2) * 0.5]])),
          ...[8, 9.4, 2.8, 4.2, 5.8].map((x, i) => KISI(`@1:kuyruk+${i * 5}`, '@2-2', [[`@1:kuyruk+${i * 5}`, 13, 8], ['@1!', x, i < 2 ? 7.2 : 8.4]], {unlem: `@1:sokağa+${i * 4}`})),
          KISI('@2-2', '@2!', [['@2-2', 2, 7], ['@2:ilk', 0.4, 7], ['@2:olmayan', 0.4, 7], ['@2:döner', 11, 5]], {unlem: '@2:olmayan'}),
          KISI('@2-2', '@son', [['@2-2', 3.5, 7.5], ['@2:valizi', 3.5, 7.5], ['@2:geri', 0.4, 7], ['@2:olan', 0.4, 7], ['@2!', -2.8, 9.4], ['@3:başta', -3, 13]], {el: 'paper'}),
          ...[5, 6.5].map((x, i) => KISI('@2-2', '@son+900', [['@2-2', x, 7 + (i % 2) * 0.5], ['@2:olan', x, 7 + (i % 2) * 0.5], ['@3', x - 3, 7]])),
        ],
        parcacik: [['@1:yokmuş', 'angryVillager', 0.4, 66.4, 6.6, 8, 0.4, 0.1], ['@2:olan', 'happyVillager', 0.4, 65.6, 6.4, 16, 0.5, 0.1]]},
      ...[['Konser kapısı', 6, '@0:gelenin', 'mavi'], ['Pahalı iş: valizi boşalt', '@0:gelenin', '@1', 'turuncu'], ['Biletin var mı?', '@1', '@1:bileti', 'sari'], ['Bileti yokmuş!', '@1:bileti', '@1:kuyruk', 'pembe'], ['Kuyruk sokağa taştı', '@1:kuyruk', '@2', 'pembe'], ['İlk soru: bilet', '@2', '@2:olmayan', 'yesil'], ['Bilet yok, valiz açılmadı', '@2:olmayan', '@2:olan', 'yesil'], ['Bilet var, içeri', '@2:olan', '@3', 'yesil'], ['Ucuz soru başta', '@3', '@3:pahalı', 'yesil'], ['Pahalı iş en sonda', '@3:pahalı', undefined, 'turuncu']].map(([yazi, an, son, r]) => ({t: 'buyuk', x: 90, w: 1740, y: 830, yazi, punto: 124, r, an, son})),
    ]}},
    {ad: 'elma', kisim: 'anlat', bolum: 'Ucuz soru başta', gosteri: true, adim: 1, kod: ELMA1, ortam: SURU, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bu kod altın elmayla tıklayınca sürüyü iyileştiriyor. Her aramayı da deftere yazıyor.',
      ['Elimde yalnız bir sopa var. Üç kez sağ tıklıyorum. Hiçbir şey olmadı, ama defterde arama üç!', null, 0.2],
      ['Aramayı elma sorusunun altına indiriyorum. Elma yoksa kod oraya hiç gelemeyecek.', null, 0.3],
      ['Yine üç kez tıklıyorum. Arama yerinde sayıyor, boşa iş yok.', null, 0.3],
    ], i: [
      ['@0:elmayla', 'fare', '7:elmaVar'], ['@0:deftere', 'fare', '14:add'], ['@1:elimde', 'fare', 'hotbar'], ['@1:tıklıyorum', 'tikla', 'calistir'], ['@1:tıklıyorum+14', 'olay', {tur: 'sagtik'}], ['@1:tıklıyorum+28', 'olay', {tur: 'sagtik'}], ['@1:defterde', 'fare', 'defter'], ['@1:defterde', 'isaret', 'defter', '@2'],
      ['@2', 'isaret', '5:var yakin = ara(c);', '@2:elma#2'], ['@2:indiriyorum', 'ekle', 8, '    var yakin = ara(c);\n'], ['@2:kod', 'kod', ELMA2], ['@2:hiç', 'fare', '5:return'], ['@3:tıklıyorum', 'tikla', 'calistir'], ['@3:tıklıyorum+14', 'olay', {tur: 'sagtik'}], ['@3:tıklıyorum+28', 'olay', {tur: 'sagtik'}], ['@3:arama', 'isaret', 'defter', '@son'], ['@3:boşa', 'kutla', 'defter'],
    ]},
    {ad: 'elek', kisim: 'anlat', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Birden çok soru varsa ucuzdan pahalıya diz. Yüz tıklamanın hepsine eşya sorusu sorulur.',
      'Beşinde balta varmış, mana sorusu yalnız onlara. İkisinin manası yetti.',
      'Pahalı arama da yüz yerine iki kez yapıldı!',
    ], perde: {gorsel: [
      ...[['eşya?', 'yesil', [['@0:yüz', '100']]], ['mana?', 'sari', [['@1:beşinde', '5']]], ['arama', 'pembe', [['@1:ikisinin', '2']]]].map(([ad, r, deger], i) => ({t: 'kutu', x: 210 + i * 570, y: 130, boy: 380, ad, r, gir: 4 + i * 8, deger})),
      ...[640, 1210].map((x) => ({t: 'buyuk', x, w: 90, y: 400, yazi: '→', punto: 120, an: 24})),
      ...[['Ucuzdan pahalıya', 6, '@0:yüz', undefined], ['Eline bakmak: bedava', '@0:yüz', '@1', 'yesil'], ['Deftere bakmak: ucuz', '@1', '@2', 'sari'], ['Arama: 100 yerine 2 kez', '@2', undefined, 'pembe']].map(([yazi, an, son, r]) => ({t: 'buyuk', y: 780, yazi, punto: 130, r, an, son})),
    ]}},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 1, kod: EGIL, ortam: {...O1, varliklar: []}, duzen: 'kod', c: ['Küçük bir deneme. Bu kod yalnız eğilen oyuncuya cevap veriyor, ama ayakta duran için de yoruluyor. Hangi satır daha aşağıda durmalı? Üstüne dokun.'],
      dokun: {dogru: ['4:yakin = c.getWorld().getEntities(0, 64, 0, 30);'], yakin: ['6:if (!p.isSneaking()) return;'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Büyülü balta kodu her sağ tıkta çevreyi tarıyor, balta sorusunu ise en sona bırakmış.',
      'Sırayı düzelt. Eşya sorusu en üstte, mana ikinci, arama en sonda.',
    ], i: [['@0:tarıyor', 'fare', '6:getEntities'], ['@0:sorusunu', 'fare', '14:!=='], ['@1:eşya', 'isaret', '14:' + ESYA]]},
    {ad: 'engel', kisim: 'anlat', bolum: 'Engeller yukarıda', gosteri: true, adim: 1, kod: ICICE, ortam: {...O1, varliklar: []}, duzen: 'kod', on: 0.5, art: 1, c: [
      'Bu düzenin bir iyiliği daha var. Şu kod üç soruyu iç içe sormuş, asıl iş en dibe gömülmüş.',
      ['Soruları ters çeviriyorum, hayırsa çık. Engeller yukarıda sıralandı, asıl iş aşağıda dümdüz duruyor.', null, 0.3],
    ], i: [['@0:üç', 'oku', [5, 7, 9], 1.2], ['@0:asıl', 'isaret', '11:p.send', '@1'], ['@1:çeviriyorum', 'kod', DUZ], ['@1:engeller', 'oku', [5, 6, 7], 1.2], ['@1:asıl', 'etiket', '9:p.send', 'asıl iş', 'yesil', '@son']]},
    // ---- Bulunca dur ----
    {ad: 'anahtar', kisim: 'anlat', bolum: 'Bulunca dur', gosteri: true, adim: 2, kod: B2, ortam: O2, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Şimdi arama işinin kendisine bakalım. Anahtarın dokuz sandıktan birinde. Üçüncüyü açtın, buldun!',
      'Anahtar elinde, ama sen aramayı sürdürüyorsun. Kalan altı sandığı da açtın, boşuna!',
      'Sen böyle yapmazsın, bulduğun an kapıya koşarsın. Kod ise söylemezsen durmaz.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 40, w: 1740, h: 740, ad: 'Dokuz sandık', gir: 2, bak: [[0, -0.8, 2.4, 0, 9, 2.7]], ek: [[0, SANDIKLAR], ['@0:üçüncüyü', YERDE(5, [0, 0])], ['@0:üçüncüyü+10', YERDE(5, [0, 1])], ['@0:buldun', YERDE(5, [0, 2])], ...[3, 4, 5, 6, 7, 8].map((n, i) => [`@1:kalan+${i * 9}`, YERDE(14, [3, n])]), ['@2', KUTU3('air', [-4, 4], [64, 64], [6, 6])], ['@2+6', YERDE(5, [0, 0])], ['@2+14', YERDE(5, [0, 1])], ['@2+22', YERDE(5, [0, 2])]],
        canlilar: [
          KISI(0, '@0:buldun', [[0, 5.4, 8.4], ['@0:üçüncüyü', SIRA9(0), 8.4], ['@0:buldun', SIRA9(2), 8.4]]),
          KISI('@0:buldun', '@2-2', [['@0:buldun', SIRA9(2), 8.4], ['@1:kalan', SIRA9(3), 8.4], ['@1:kalan+45', SIRA9(8), 8.4]], {el: 'tripwire_hook', unlem: '@0:buldun'}),
          KISI('@2-2', '@2+22', [['@2-2', 5.4, 8.4], ['@2+22', SIRA9(2), 8.4]]),
          KISI('@2+22', '@son+900', [['@2+22', SIRA9(2), 8.4], ['@2:bulduğun', SIRA9(2), 8.4], ['@2:koşarsın+14', -6.6, 8.8]], {el: 'tripwire_hook', unlem: '@2+22'}),
        ],
        parcacik: [['@0:buldun', 'happyVillager', SIRA9(2), 65.4, 6.8, 24, 0.5, 0.1], ...[3, 4, 5, 6, 7, 8].map((n, i) => [`@1:kalan+${i * 9}`, 'smoke', SIRA9(n), 65.2, 6.8, 14, 0.3, 0.05]), ['@2+22', 'happyVillager', SIRA9(2), 65.4, 6.8, 24, 0.5, 0.1]]},
      ...[['Anahtar hangisinde?', 6, '@0:buldun', 'mavi'], ['3. sandıkta buldu', '@0:buldun', '@1:kalan', 'yesil'], ['6 sandık boşuna açıldı', '@1:kalan', '@2', 'pembe'], ['Bulduğu an durdu', '@2', '@2:kod', 'yesil'], ['Koda "dur" demek gerek', '@2:kod', undefined, 'sari']].map(([yazi, an, son, r]) => ({t: 'buyuk', x: 90, w: 1740, y: 830, yazi, punto: 124, r, an, son})),
    ]}},
    {ad: 'elmas', kisim: 'anlat', gosteri: true, adim: 2, kod: DUVAR('bulundu = true;', true), ortam: TAS(2), duzen: 'esit', on: 0.4, art: 0.8, c: [
      ['İşte öyle bir kod. Elmas ilk sıranın üçüncü taşında. Çalıştırıyorum, baktığı her taşta bir meşale yanıyor.', null, 0.2],
      ['Yirmi yedi meşale! Elması üçüncüde buldu, kutuya yazdı, sonra yirmi dört taşa daha baktı.', null, 0.3],
    ], i: [['@0:üçüncü', 'fare', 'oyun'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@1:yirmi', 'fare', 'sohbet'], ['@1:kutuya', 'fare', '11:bulundu'], ['@1:kutuya', 'etiket', '11:bulundu = true;', 'yazdı, durmadı', 'pembe', '@son']]},
    {ad: 'kir', kisim: 'anlat', gosteri: true, adim: 2, kod: DUVAR('bulundu = true;', true), ortam: TAS(3), duzen: 'esit', on: 0.3, art: 0.8, c: [
      R('Döngüden çıkmak için break yazmayı biliyorsun. Onu deneyelim.', 0.2),
      R('Yirmi bir. İlk sıra üçüncü taşta kesildi, öteki iki sıra sonuna kadar gitti. Çünkü break yalnız en içteki döngüden çıkar.', 0.3),
    ], i: [['@0:break', 'degistir', 11, 'bulundu = true;', KIR], ['@0:deneyelim', 'tikla', 'calistir'], ['@1:yirmi', 'fare', 'sohbet'], ['@1:ilk', 'fare', 'oyun'], ['@1:çünkü', 'etiket', '9:for', 'yalnız bundan çıkar', 'turuncu', '@son']]},
    {ad: 'don', kisim: 'anlat', gosteri: true, adim: 2, kod: DUVAR(KIR, true), ortam: TAS(4), duzen: 'esit', on: 0.3, art: 1, c: [
      R('Bir de return deneyelim. return fonksiyonun kapısıdır, kaç döngünün içinde olursan ol, hepsinden birden çıkarır.', 0.2),
      R('Bulunca evet diye dönüyorum. Döngüler bitti, hâlâ buradaysak yok demektir. En sonda da hayır diye dönüyorum.', 0.3),
      ['Çalıştırıyorum. Üç meşale, üç bakış!', null, 0.3],
    ], i: [['@0:return', 'fare', '11:break'], ['@0:kaç', 'oku', [9, 7, 3], 1.6], ['@1:evet', 'degistir', 11, KIR, 'return true;'], ['@1:sonda', 'degistir', 15, 'return bulundu;', 'return false;'], ['@2', 'kod', DUVAR('return true;')], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:üç', 'fare', 'oyun'], ['@2:bakış', 'kutla', 'sohbet']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Bu fonksiyon yakında sandık var mı diye tam iki yüz kırk üç bloğa bakıyor.',
      'İlk sandığı bulduğu an evet desin. Hiçbirinde yoksa, en sonda hayır desin.',
    ], i: [['@0:sandık', 'fare', '12:chest'], ['@0:iki', 'oku', [6, 8, 10], 1], ['@1:evet', 'isaret', '12:bulundu = true;'], ['@1:sonda', 'fare', '17:return']]},
    // ---- İhtiyacın kadar ----
    {ad: 'soru', soru: 3, duzen: 'soru', bolum: 'Ne kadar geniş?', c: ['Son bir karar kaldı. Büyün en çok altı bloktaki düşmana yetişiyor. Aramanın yarıçapına kaç yazarsın?']},
    {ad: 'kup', kisim: 'anlat', gosteri: true, adim: 1, kod: C1, ortam: O1, duzen: 'tahta', on: 0.4, art: 1.1, c: [
      'Yarıçap küçük görünür, ama alan hızla büyür. Kenarı bir olan kutuya tek blok sığar.',
      'Kenarı iki yap, sekiz blok oldu. Üç yap, yirmi yedi!',
      'Altı yerine elli yazarsan, taranan yer yaklaşık beş yüz seksen kat büyür.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 40, w: 1740, h: 740, ad: 'Büyüyen küp', gir: 2, bak: [[0, 1, 0.6, 0, 2, 2.6], ['@2:altı', 1, 0.6, 0, 2, 2.6], ['@2:yaklaşık', 1, -3.4, 0, -4, 3.4]], ek: [[0, BOS3], ['@0:kenarı', KUTU3(['wool', 5], [0, 0], [64, 64], [7, 7])], ['@1:sekiz', KUTU3(['wool', 4], [0, 1], [64, 65], [7, 8])], ['@1:yirmi', KUTU3(['wool', 1], [-1, 1], [64, 66], [7, 9])], ...[0, 1, 2, 3].map((i) => [`@2:taranan+${i * 10}`, KUTU3(['wool', 14], [-2 - i * 2, 2 + i * 2], [64, 67 + i * 2], [7, 7])])],
        canlilar: [{tur: 'villager', x: 4.4, z: 6.6, yon: 150, unlem: '@1:yirmi'}, {tur: 'chicken', x: -3.6, z: 5.6, yon: 200, bit: '@2:taranan'}],
        parcacik: [['@1:sekiz', 'cloud', 1, 65.4, 6.4, 24, 0.8, 0.05], ['@1:yirmi', 'cloud', 0.5, 66, 6.4, 36, 1.2, 0.05], ['@2:taranan', 'cloud', 0.5, 67, 6.2, 80, 3, 0.05]]},
      ...[['Yarıçap mı, alan mı?', 6, '@0:kenarı', undefined], ['Kenar 1 = 1 blok', '@0:kenarı', '@1:sekiz', 'yesil'], ['Kenar 2 = 8 blok', '@1:sekiz', '@1:yirmi', 'sari'], ['Kenar 3 = 27 blok', '@1:yirmi', '@2:taranan', 'turuncu'], ['6 yerine 50: 580 kat', '@2:taranan', undefined, 'pembe']].map(([yazi, an, son, r]) => ({t: 'buyuk', x: 90, w: 1740, y: 830, yazi, punto: 124, r, an, son})),
    ]}},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 1, kod: C1, ortam: O1, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Ucuz soru başta durur, pahalı arama en sonda.',
      'Cevap hayırsa hemen çık. Engeller yukarıda, asıl iş aşağıda.',
      R('Evet mi, hayır mı diye arıyorsan, bulduğun an return.'),
      'Bir de, ihtiyacın kadar geniş ara.',
    ], perde: {gorsel: OZET([['Ucuz soru başta.', '@0:ucuz'], ['Hayırsa hemen çık.', '@1'], ['Bulunca return.', '@2:bulduğun'], ['İhtiyacın kadar geniş ara.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Kapıdaki kuyruğu erittin, kod yalnız gerekince çalışıyor. Eline sağlık! Sıradaki derste bulduğun cevabı saklayacaksın, aynı soruyu iki kez sormamak için.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-ayni', hicsohbet: 's1-ayni'},
      durum: [
        {hata: true, kod: 'getStates\\(\\),\\s*(if|s\\.)', ad: 's1-virgul', yer: '~getStates(),', yazi: 'Son kutudan sonra ; konur.'}, {hata: true, kod: 'getPosition\\(\\),\\s*(if|s\\.|for)', ad: 's1-virgul', yer: '~getPosition(),', yazi: 'Son kutudan sonra ; konur.'},
        {hata: null, neden: 'yakin', yok: 'getEntities', ad: 's1-aramasiz', yer: '~yakin'}, {hata: null, neden: '\\bpos\\b', ad: 's1-pos', yer: '~getEntities', yazi: 'pos kutusu aramadan önce dolmalı.'}, {hata: null, neden: 'length|yakin', ad: 's1-asagi', yer: '~yakin.length', yazi: 'Arama, döngünün üstünde durmalı.'},
        {hata: null, kod: 'getId\\(\\) === "minecraft:iron_axe"\\)\\s*\\{?\\s*return', ad: 's1-ters', yer: '~=== "minecraft:iron_axe"'},
        {hata: null, yok: '!==?|iron_axe"\\)\\s*\\{', ad: 's1-esyasiz', yer: '~getStates'},
        {neden: 'sopa olan için', kod: 'getEntities[\\s\\S]*!== "minecraft:iron_axe"[\\s\\S]*getNumber', ad: 's1-tepede', yer: '~getEntities', iyi: true}, {neden: 'sopa olan için', ad: 's1-ayni', yer: '~getEntities'}, {neden: 'manasına bakmaya', ad: 's1-mana', yer: '~!== "minecraft:iron_axe"', iyi: true},
        {neden: 'Manası olmayan', yok: 'getNumber', ad: 's1-manasiz', yer: '~s.add'}, {neden: 'Manası olmayan', ad: 's1-ara', yer: '~getEntities', iyi: true}, {neden: 'yazmalı', ad: 's1-mesaj', yer: '~getNumber', yazi: 'Mana yetmezse haber ver.'},
        {neden: 'mana 80', ad: 's1-dus', yer: '~Yer sarsıldı'}, {neden: 'canı', ad: 's1-can', yer: '~yakin.length'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-gec', hicsohbet: 's2-gec'},
      durum: [
        {hata: null, neden: 'bulundu', ad: 's2-bulundu', yer: '~return bulundu', yazi: 'bulundu kutusu artık yok.'}, {hata: null, kod: 'return;', ad: 's2-bos', yer: '~return;', yazi: 'Neyle döndüğünü de yaz: true'}, {hata: null, kod: 'else return false', ad: 's2-else', yer: '~else return'},
        {hata: null, kod: '"minecraft:chest"\\)\\s*\\{?\\s*return false', ad: 's2-ters', yer: '~return false'}, {hata: null, kod: 'return false;\\s*\\}\\s*\\}', ad: 's2-erken', yer: '~return false'}, {hata: null, kod: 'bulundu = true;\\s*return', ad: 's2-suslu', yer: '~bulundu = true', yazi: 'İki iş varsa { } gerekir.'},
        {neden: 'baştaki köşedeyken', kod: 'break', ad: 's2-break', yer: '~break', iyi: true}, {hata: null, kod: 'd[xz] = -(?!4)|d[xz] <= (?!4)|dy = -(?!1)|dy <= (?!1)|d[xyz] < ', ad: 's2-alan', yer: '~for (var d', yazi: '9 × 3 × 9 alan aynı kalsın.'},
        {neden: 'oyuncunun yerine', ad: 's2-yer', yer: '~getBlock('}, {neden: 'baştaki köşedeyken', ad: 's2-ayni', yer: '~bulundu = true'}, {neden: 'hepsine bakılmalı', ad: 's2-hepsi', yer: '~return'},
      ],
    },
    3: {dogru: ['s3-dogru'], soru: ['s3-elli', 's3-dogru', 's3-fark']},
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Arama, eğilme sorusunun altına inmeli. Ayakta duran için kod oraya hiç gelmez.'], i: [['@0:sorusunun', 'fare', '6:isSneaking']]},
    'dokun-yakin': {c: ['Bu ucuz soru, yeri yukarıda. Ondan üstte duran pahalı işi ara.'], i: [['@0:pahalı', 'odak', [4]]]},
    'dokun-uzak': {c: ['Orası değil. İçlerinden biri bütün çevreyi tarıyor, onu ara.'], i: [['@0:çevreyi', 'odak', [3, 4, 6]]]},
    // 1: sırayı düzelt
    's1-dogru': {c: ['Sopayla tıklayan tek soruda döndü! Balta çalışıyor, arama yalnız gerekince yapılıyor.'], i: [['@0', 'kutla', 'oyun']]},
    's1-ayni': {c: ['Sopayla tıkladık, kod yine de bütün çevreyi taradı. Arama satırını aşağı indir, eşya sorusunu yukarı al.'], i: [['@0:arama', 'isaret', '$yer']]},
    's1-tepede': {c: ['Eşya sorusu öne geçti, güzel. Ama arama hâlâ en tepede yapılıyor. Onu döngünün hemen üstüne indir.'], i: [['@0:onu', 'isaret', '$yer']]},
    's1-mana': {c: ['Arama aşağı indi, çok iyi! Şimdi eşya sorusunu mananın da üstüne al. Eline bakmak daha ucuz.'], i: [['@0:eşya', 'isaret', '$yer']]},
    's1-ara': {c: ['Az kaldı! Manası yetmeyen için de çevre taranıyor. Arama, mana sorusunun altına insin.'], i: [['@0:arama', 'isaret', '$yer']]},
    's1-manasiz': {c: ['Mana sorusu gitmiş, artık manası olmayan da gücü kullanıyor. Onu eşya sorusunun altına geri koy.'], i: [['@0:onu', 'isaret', '$yer']]},
    's1-mesaj': {c: ['Sıra doğru! Yalnız manası yetmeyen sessizce geri dönüyor. Ona manan yetmiyor yazısını gönder.'], i: [['@0:ona', 'isaret', '$yer']]},
    's1-esyasiz': {c: ['Eşya sorusu ortada yok. Elinde balta olmayanı en üstte geri çeviren satırı koy.']},
    's1-ters': {c: ['Bu soru ters olmuş, baltası olanı geri çeviriyor. Çıkması gereken, baltası olmayan.'], i: [['@0:ters', 'isaret', '$yer']]},
    's1-pos': {c: ['Arama satırı oyuncunun yerini soruyor, ama o kutu orada yok. Yer satırını da aramanın yanına taşı.'], i: [['@0:yer', 'isaret', '$yer']]},
    's1-asagi': {c: ['Döngü listeye bakıyor, ama liste daha dolmamış. Arama, döngünün hemen üstünde dursun.'], i: [['@0:döngü', 'isaret', '$yer']]},
    's1-virgul': {c: ['Satırları taşıyınca sonda bir virgül kalmış. Son kutudan sonra noktalı virgül gelir.'], i: [['@0:virgül', 'isaret', '$yer']]},
    's1-dus': {c: ['Güç çalışıyor, ama mana doğru düşmüyor. Aramadan önce yirmi mana eksilten satır dursun.'], i: [['@0:yirmi', 'isaret', '$yer']]},
    's1-can': {c: ['Yer sarsıldı, ama zombinin canı doğru düşmedi. Döngü herkese altı hasar vermeli.'], i: [['@0:döngü', 'isaret', '$yer']]},
    's1-aramasiz': {c: ['Çevreyi arayan satır tamamen gitmiş, döngü kime vuracağını bilmiyor. Onu döngünün hemen üstüne koy.'], i: [['@0:onu', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Hangi soru bedava? Eline bakmak. O satır, mana sorusunun da üstüne çıksın.'], i: [['@0:satır', 'isaret', '14:' + ESYA]]},
    's1-ipucu2': {c: ['Yer ve arama satırlarını, döngünün hemen üstüne taşı. Eşya sorusu üstte olunca mananın içindeki soru da gereksizleşir.'], i: [['@0:arama', 'fare', '6:yakin'], ['@0:döngünün', 'fare', '18:for'], ['@0:mananın', 'fare', '10:if']]},
    's1-goster': {gosteri: true, kod: B1, ortam: O1, duzen: 'esit', c: [
      ['Bedava olan soru, eldeki eşya. Onu en üste alıyorum.', null, 0.3], ['Mana sorusu ikinci sırada. İçindeki eşya sorusuna artık gerek yok.', null, 0.3], ['Arama da döngünün hemen üstüne iniyor. Buraya yalnız gücü kullanacak kişi gelir.', null, 0.3], ['Çalıştırıyorum. Elimde sopa var, tek soru sordu ve çıktı.', null, 0.2],
    ], i: [
      ['@0:bedava', 'fare', '14:if'], ['@0:bedava', 'etiket', '14:if', 'bedava soru', 'yesil', '@0:onu'], ['@0:onu', 'ekle', 7, '    ' + ESYA + '\n'], ['@0:alıyorum', 'kod', M(...ESKI1, ESYA, '', ...ESKIMANA, ...DUS, ...VUR, SARS)], ['@1:mana', 'fare', '10:getNumber'], ['@1:içindeki', 'degistir', 12, `if (${BALTA} === "minecraft:iron_axe") ${YETMEZ}`, YETMEZ],
      ['@2:arama', 'ekle', 17, `    var pos = p.getPosition(),\n        ${TARA}\n`], ['@2:buraya', 'kod', C1], ['@2:yalnız', 'fare', '17:getEntities'], ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:elimde', 'fare', 'hotbar'], ['@3:tek', 'fare', '6:return'], ['@3:çıktı', 'kutla', '6:return'],
    ]},
    // 2: bulunca dur
    's2-dogru': {c: ['Sandığı gördüğü an evet dedi ve çıktı! Yoksa yine sonuna kadar bakıyor, cevap hep doğru.'], i: [['@0', 'kutla', 'sohbet'], ['@0:evet', 'fare', 'sohbet']]},
    's2-ayni': {c: [R('Cevap doğru, ama sandığı bulduktan sonra da bütün bloklara bakıyor. Kutuya yazmak yerine orada return ile dön.')].map((x) => x), i: [['@0:kutuya', 'isaret', '$yer']]},
    's2-break': {c: [R('Güzel deneme! Ama break yalnız en içteki döngüyü bitirdi, öteki ikisi dönüyor. return üçünden birden çıkar.')], i: [['@0:break', 'isaret', '$yer']]},
    's2-else': {c: ['Daha ilk blokta sandık yoksa hayır deyip çıkıyor. Hayır demek için bütün bloklara bakmış olmalı.'], i: [['@0:ilk', 'isaret', '$yer']]},
    's2-erken': {c: ['Hayır cevabı döngülerin içinde kalmış, arama yarıda kesiliyor. Onu bütün döngülerin altına indir.'], i: [['@0:hayır', 'isaret', '$yer']]},
    's2-ters': {c: ['Cevaplar yer değiştirmiş. Sandığı bulunca evet, hiç bulamayınca hayır dönmeli.'], i: [['@0:sandığı', 'isaret', '$yer']]},
    's2-bos': {c: [R('Doğru yerde çıkıyorsun, ama cevap vermeden. return yanına evet demek olan true yaz.')].map(([a, b]) => [a, b.replace('true', 'tru')]), i: [['@0:return', 'isaret', '$yer']]},
    's2-suslu': {c: ['Süslü parantez olmayınca, koşula yalnız ilk iş bağlanır. Dönüş her blokta çalışıyor. Tek iş bırak, bulunca dönsün.'], i: [['@0:koşula', 'isaret', '$yer']]},
    's2-bulundu': {c: ['Bulundu kutusunu kaldırmışsın, son satır ise hâlâ onu arıyor. Buraya gelindiyse sandık yok, hayır diye dönsün.'], i: [['@0:son', 'isaret', '$yer']]},
    's2-alan': {c: ['Bakılacak yeri küçültmek işi azaltır, ama sandığı kaçırır. Döngüler ilk haliyle kalsın, bulunca dönsün.'], i: [['@0:döngüler', 'isaret', '$yer']]},
    's2-yer': {c: ['Burada çalışıyor, ama oyuncu başka yere gidince yine buraya bakıyor. Aranan yer oyuncunun yerine göre olsun.'], i: [['@0:aranan', 'isaret', '$yer']]},
    's2-hepsi': {c: ['Hiç sandık yokken bütün bloklara bakmalı. Bir şey aramayı erken kesiyor, dönüş satırlarına bak.'], i: [['@0:dönüş', 'isaret', '$yer']]},
    's2-gec': {c: ['Az kaldı. Sandığı bulduğu satırda evet diye dönsün, en altta ise hayır diye.'], i: [['@0:bulduğu', 'fare', 'gorev']]},
    's2-ipucu': {c: ['Bulduğunu kutuya yazıyor, sonra dolaşmaya devam ediyor. Kutuya yazmak yerine orada cevabı ver.'], i: [['@0:kutuya', 'isaret', '12:bulundu = true;']]},
    's2-ipucu2': {c: [R('return fonksiyondan çıkar, yani üç döngüden birden. Bulunca true, en altta false.')].map(([a, b]) => [a, b.replace('true', 'tru').replace('false', 'fols')]), i: [['@0:bulunca', 'fare', '12:bulundu'], ['@0:altta', 'fare', '17:bulundu']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, duzen: 'esit', c: [
      ['Bulduğu satırda kutuya yazmak yerine evet diye dönüyorum. Üç döngü de orada biter.', null, 0.3], ['Döngüler bittiyse sandık yok demektir, en altta hayır diye dönüyorum. Kutuya da gerek kalmadı.', null, 0.3], ['Çalıştırıyorum. Yakında sandık var, gördüğü an da durdu.', null, 0.2],
    ], i: [
      ['@0:evet', 'degistir', 12, 'bulundu = true;', 'return true;'], ['@1:hayır', 'degistir', 17, 'return bulundu;', 'return false;'], ['@1:gerek', 'kod', C2], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:sandık', 'fare', 'sohbet'], ['@2:sandık', 'kamera', {x: 0.5, z: 0.5, yon: -157, egim: 12}, 1.1], ['@2:durdu', 'kutla', 'oyun'],
    ]},
    // 3: yarıçap
    's3-elli': {c: ['Garanti olur, ama bütün mahalleyi ararsın. Gelen kalabalığı da yine sen elersin. Büyün kaç bloğa yetişiyordu?']},
    's3-dogru': {c: ['Evet. Büyün nereye yetişiyorsa o kadar ara. Gelen liste de kısacık olur.']},
    's3-fark': {c: ['Bir kez çalışınca fark etmez. Ama kırk oyuncuda, saniyede yirmi kez çalışınca sunucu bunu hisseder.']},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-tepede', M(...ESKI1, ESYA, '', ...MANA(), ...DUS, ...VUR, SARS)], ['s1-mana', M(...BAS1, ...ESKIMANA, ESYA, '', ...DUS, ...ARA1, ...VUR, SARS)], ['s1-ara', M(...BAS1, ESYA, '', ...ARA1, ...MANA(), ...DUS, ...VUR, SARS)], ['s1-manasiz', M(...BAS1, ESYA, '', ...DUS, ...ARA1, ...VUR, SARS)], ['s1-mesaj', M(...BAS1, ESYA, '', 'if (s.getNumber("mana") < 20) return;', '', ...DUS, ...ARA1, ...VUR, SARS)],
      ['s1-esyasiz', M(...BAS1, ...MANA(), ...DUS, ...ARA1, ...VUR, SARS)], ['s1-ters', DEG(C1, '!==', '===')], ['s1-pos', M(...BAS1, ESYA, '', ...MANA(), ...DUS, 'var ' + TARA, '', ...VUR, SARS)], ['s1-asagi', M(...BAS1, ESYA, '', ...MANA(), ...DUS, ...VUR, ...ARA1, SARS)], ['s1-virgul', DEG(C1, 's = p.getStates();', 's = p.getStates(),')],
      ['s1-dus', M(...BAS1, ESYA, '', ...MANA(), ...ARA1, ...VUR, SARS)], ['s1-can', DEG(C1, 'damage(6)', 'damage(2)')], ['s1-aramasiz', M(...BAS1P, ESYA, '', ...MANA(), ...DUS, ...VUR, SARS)], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [
      ['s2-ayni', B2], ['s2-break', SANDIK(KIR, KUTULU, ['return bulundu;'])], ['s2-else', SANDIK('return true;', undefined, undefined, 4, undefined, {ic: ['else return false;']})], ['s2-erken', SANDIK('return true;', undefined, [], 4, undefined, {dis: ['', 'return false;']})], ['s2-ters', SANDIK('return false;', undefined, ['return true;'])], ['s2-bos', SANDIK('return;')],
      ['s2-suslu', SANDIK('bulundu = true;', KUTULU, ['return bulundu;'], 4, undefined, {ic: ['return true;']})], ['s2-bulundu', SANDIK('return true;', undefined, ['return bulundu;'])], ['s2-alan', SANDIK('return true;', undefined, undefined, 2)], ['s2-yer', SANDIK('return true;', undefined, undefined, 4, 'dx, 64 + dy, dz')], ['s2-hepsi', SANDIK('return true;', undefined, undefined, 4, undefined, {dis: ['', 'if (dx > 2) return bitti(dy);']}).concat('', ...F('bitti(n)', 'return n > 5;'))],
      ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', C2],
    ],
    3: [['s3-elli', 0], ['s3-fark', 2], ['s3-dogru', 1]],
  },
});
