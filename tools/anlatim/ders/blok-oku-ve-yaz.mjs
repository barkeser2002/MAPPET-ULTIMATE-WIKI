// 28. ders: blok adresi, okumak, koymak, iç içe döngü, desen. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
const ic = (l, n = 1) => l.map((x) => (x ? '    '.repeat(n) + x : x)), MAIN = (...s) => ['function main(c)', '{', ...ic(s), '}'];
/** Döngü ve içindekiler */
const D = (uc, ...l) => [`for (${uc})`, '{', ...ic(l), '}'], TUR = (a, n) => `var ${a} = -${n}; ${a} <= ${n}; ${a}++`;
// 1. adım: ayağın altındaki blok
const S1 = (x, y, z) => MAIN('var p = c.getSubject(),', '    w = c.getWorld(),', '    pos = p.getPosition();', '', `var blok = w.getBlock(${x}, ${y}, ${z});`, '', 'p.send("Altındaki blok: " + blok.getBlockId());');
const F = (a) => `Math.floor(pos.${a})`, B1 = S1('pos.x', 'pos.y', 'pos.z');
// 2. ve 3. adım: ayağın altındaki alan
const ALAN = (blok, ...s) => MAIN('var w = c.getWorld(),', '    pos = c.getSubject().getPosition(),', '    x = Math.floor(pos.x),', '    y = Math.floor(pos.y) - 1,', '    z = Math.floor(pos.z);', '', blok, '', ...s);
const ALTIN = 'var altin = mappet.createBlockState("minecraft:gold_block", 0);', S2 = (...s) => ALAN(ALTIN, ...s), DOSE = 'w.setBlock(altin, x + dx, y, z + dz);', B2 = S2(...D(TUR('dx', 1), 'w.setBlock(altin, x + dx, y, z);')), C2 = S2(...D(TUR('dx', 1), ...D(TUR('dz', 1), DOSE)));
const TUGLA = 'var tugla = mappet.createBlockState("minecraft:stonebrick", 0);', OR = 'w.setBlock(tugla, x + dx, y, z + dz);', S3 = (...s) => ALAN(TUGLA, ...D(TUR('dx', 2), ...D(TUR('dz', 2), ...s))), B3 = S3(OR), EGER = (s, ...l) => [`if (${s})`, '{', ...ic(l.length ? l : [OR]), '}'], KENAR = 'Math.abs(dx) === 2 || Math.abs(dz) === 2', C3 = S3(...EGER(KENAR));
// Gösterilerin kendi örnekleri
const OKU = MAIN('var p = c.getSubject();', '', 'var blok = c.getWorld().getBlock(2, 64, 5);', '', 'p.send("Orada: " + blok.getBlockId());'), ONDE = {bloklar: [['diamond_block', 2, 64, 5], ['bookshelf', -1, 64, 5]]};
const KOY = (...s) => MAIN('var w = c.getWorld(),', '    altin = mappet.createBlockState("minecraft:gold_block", 0);', '', ...s), TEK = KOY('w.setBlock(altin, 0, 64, 5);'), SIRA = KOY(...D('var x = -2; x <= 2; x++', 'w.setBlock(altin, x, 64, 5);'));
const ISIK = (...s) => ALAN('var isik = mappet.createBlockState("minecraft:glowstone", 0);', ...D(TUR('dx', 2), ...D(TUR('dz', 2), ...s))), PARLA = 'w.setBlock(isik, x + dx, y, z + dz);', ARTI = 'dx === 0 || dz === 0';
/** Oyuncuyu arkadan ve yukarıdan gösteren dünya; eğilen kamera */
const ARKA = {gorus: 1, pitch: 24}, BAK = (yon, egim, x = 0.5, z = 0.5) => ({x, z, yon, egim}), YERE = [BAK(0, 48), 1.4], UST = [BAK(0, 34, 0.5, -2.8), 1, BAK(0, 40)];
// Tahtadaki alan: yukarıdan bakılan n'e n kare, desen(i, j) doğruysa blok var
const TEPE = {bak: [[0, -5, 5.5, -90, 40, 5.6]], canlilar: [KOY3[2]]}, kare = (n, blok, desen) => { const l = []; for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) l.push([desen(i, j) ? blok : 'air', i, 64, 5 + j]); return l; };
const ADIM = ['@1:içteki', '@1:içteki+12', '@1:içteki+24', '@2:atar', '@2:atar+13', '@2:atar+26', '@2:baştan', '@2:baştan+13', '@2:baştan+26'], SAYI = ['-1', '0', '1'];

export default ders({
  slug: 'blok-oku-ve-yaz', no: 28, seviye: 'orta', baslik: 'Blok oku ve yaz',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 2, kod: C2, ortam: ARKA, duzen: 'oyun', on: 0.9, art: 0.8, c: [
      'Bu dersin sonunda dünyanın kendisini değiştireceksin, blok blok. Hem de elle dizmeden.',
      ['Çalıştırıyorum. Ayağımın altı bir anda altın oldu!', null, 0.2],
    ], i: [['@0:dünyanın', 'kamera', BAK(18, 26), 3, BAK(-24, 14)], ['@0:blok', 'duzen', 'esit'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:altın', 'kutla', 'oyun']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 3, kod: C3, ortam: ARKA, duzen: 'esit', art: 0.9, c: [
      ['Bu da bir çerçeve. Koda tek bir şart girdi, bu kez yalnız kenarlar döşendi.', null, 0.2],
    ], i: [['@0:bu', 'kamera', BAK(-16, 30), 3, BAK(16, 24)], ['@0:tek', 'fare', '15:if'], ['@0:tek', 'odak', [15]], ['@0:kez', 'odak', null], ['@0:kez', 'tikla', 'calistir'], ['@0:döşendi', 'fare', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: OKU, ortam: ONDE, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Şimdiye kadar oyuncuyla ve eşyalarla uğraştık. Bugün sıra dünyanın kendisinde.',
      'Bir bloğun adresini bulacak, orada ne olduğunu okuyacak, oraya yenisini koyacaksın.',
      'Sonra iki döngüyü iç içe koyup koca bir alanı döşeyeceksin.',
    ], perde: {gorsel: GIRIS(28, 'Orta', 'Blok oku ve yaz', [['Bloğun adresini bulmak', '@1:adresini'], ['Orada ne var, okumak', '@1:orada'], ['Yeni blok koymak', '@1:oraya'], ['Bir alanı döşemek', '@2:koca']])}},
    {ad: 'izgara', bolum: 'Bloğun adresi', gosteri: true, adim: 1, kod: OKU, ortam: ONDE, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Minecraft dünyası dev bir ızgaradır. Her bloğun, kapı numarası gibi bir adresi vardır.',
      ['Adres üç sayıdır. x doğu ile batı, y yükseklik, z de güney ile kuzey.', 'Adres üç sayıdır. İks doğu ile batı, ye yükseklik, ze de güney ile kuzey.'],
      'Şu elmas bloğun adresi mesela. Bir, altmış dört, altı.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 80, y: 120, w: 980, h: 780, ad: 'Oyun', bak: [[0, 0.5, 1.2, 2, 14], [150, 0.5, 2.2, 0, 12]], canlilar: KOY3, ek: [[0, [['diamond_block', 1, 64, 6]]]], hedef: {id: 'diamond_block', x: 1, y: 64, z: 6, bas: '@0:adresi'}},
      ...[['x', 'doğu, batı', '@1:x', '@2:bir', '1', 'pembe'], ['y', 'yükseklik', '@1:y', '@2:altmış', '64', 'yesil'], ['z', 'güney, kuzey', '@1:z', '@2:altı', '6', 'mavi']].map(([ad, not, an, de, v, r], n) => ({t: 'kutu', x: 1120 + n * 262, y: 300, boy: 214, ad, not, r, gir: '@1:x', goster: '@1:x', deger: [[de, v]]})),
    ]}},
    {ad: 'emirler', gosteri: true, adim: 1, kod: OKU, ortam: ONDE, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Script bu ızgaraya iki emirle dokunur. İlki okur, bu adreste hangi blok var diye bakar.',
      'İkincisi yazar. Ona hem ne koyacağını hem de nereye koyacağını söylersin.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 130, y: 210, w: 1660, punto: 88, gir: 4, parcalar: [['w.'], ['getBlock', 'orada ne var?', '@0:okur', 'mavi'], ['('], ['x, y, z', 'adres', '@0:adreste', 'sari', 'ust'], [')']]},
      {t: 'parcali', x: 130, y: 640, w: 1660, punto: 88, gir: '@1', goster: '@1', parcalar: [['w.'], ['setBlock', 'oraya koy', '@1:yazar', 'yesil'], ['('], ['altin', 'ne', '@1:ne', 'turuncu', 'ust'], [', '], ['x, y, z', 'nereye', '@1:nereye', 'sari', 'ust'], [')']]},
    ]}},
    {ad: 'oku-yap', bolum: 'Bloğu oku', gosteri: true, adim: 1, kod: OKU, ortam: ONDE, duzen: 'esit', on: 0.5, art: 0.8, c: [
      ['Bakalım orada ne var? Blok kimliğini söyledi, elmas blok.', null, 0.1],
      ['Şimdi üç adım yana bakıyorum. Orada kitaplık var.', null, 0.2],
    ], i: [['@0:bakalım', 'fare', '5:2, 64, 5'], ['@0:orada', 'tikla', 'calistir'], ['@0:elmas', 'fare', 'sohbet'], ['@1:üç', 'degistir', 5, '2,', '-1,'], ['@1:orada', 'tikla', 'calistir'], ['@1:kitaplık', 'fare', 'sohbet']]},
    {ad: 'floor', bolum: 'Kesirli yer, tam adres', gosteri: true, adim: 1, kod: B1, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Blok adresleri tam sayıdır. Oyuncu ise kesirli bir yerde durur, mesela eksi iki buçukta.',
      'Mappet kesri atar, eksi iki kalır. Ama oyuncu o blokta durmuyor, yandakinde duruyor.',
      'Doğrusu hep aşağı inmek, yani eksi üç. Bu emir tam da bunu yapar, eksi tarafta bile şaşmaz.',
    ], perde: {gorsel: [
      {t: 'buyuk', y: 90, yazi: 'x: -2.5', punto: 130, kod: true, r: 'sari', an: '@0:kesirli', son: '@2:bu-4'}, {t: 'kod', x: 460, y: 110, w: 1000, punto: 76, an: '@2:bu', r: 'yesil', satirlar: ['Math.floor(-2.5)']},
      ...['-3', '-2', '-1', '0'].map((ad, n) => ({t: 'kutu', x: 250 + n * 380, y: 370, boy: 280, ad, r: n === 0 ? 'yesil' : n === 1 ? 'pembe' : 'turuncu', gir: 4 + n * 3, deger: n === 1 ? [['@1:eksi', 'oyuncu'], ['@2:doğrusu', ' ']] : n === 0 ? [['@2:eksi', 'oyuncu']] : []})),
      {t: 'etiket', x: 770, y: 765, yer: 'alt', uzak: 50, yazi: 'kesilince', r: 'pembe', punto: 50, an: '@1:kalır', son: '@2:doğrusu'}, {t: 'etiket', x: 390, y: 765, yer: 'alt', uzak: 50, yazi: 'aslında burada', r: 'yesil', punto: 50, an: '@1:yandakinde'},
    ]}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu kod oyuncunun ayağının olduğu yere bakıyor, orada hava var.',
      'Bir altındaki bloğun kimliğini yazsın. Üç sayıyı da aşağı yuvarlamayı unutma.',
    ], i: [['@0:kod', 'fare', '7:w.getBlock'], ['@0:ayağının', 'kamera', ...YERE], ['@1:altındaki', 'fare', '7:pos.y'], ['@1:altındaki', 'isaret', '7:pos.x, pos.y, pos.z'], ['@1:aşağı', 'fare', 'metin']]},
    {ad: 'koy', bolum: 'Blok koy', gosteri: true, adim: 2, kod: TEK, duzen: 'esit', on: 0.6, art: 0.9, c: [
      'Şimdi yazalım. Koyacağım bloğu bu satırda hazırlıyorum. Sondaki sıfır bloğun çeşidi, çoğu blokta sıfır kalır.',
      'Alttaki satır da onu adresine koyuyor. Blok, sonra üç sayı.',
      ['Çalıştırıyorum. Karşıma bir altın blok kondu.', null, 0.2],
      ['İlk sayıyı döngüye söyletirsem, yan yana beş tane olur.', null, 0.2],
    ], i: [
      ['@0:koyacağım', 'fare', '4:createBlockState'], ['@0:sondaki', 'fare', '4:0)'], ['@0:sondaki', 'etiket', '4:0', 'bloğun çeşidi', 'turuncu', '@1'], ['@1:alttaki', 'fare', '6:w.setBlock'], ['@1:blok', 'etiket', '6:altin', 'ne', 'turuncu', '@1:üç'], ['@1:üç', 'fare', '6:0, 64, 5'], ['@1:üç', 'etiket', '6:0, 64, 5', 'nereye', 'sari', '@2'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:altın', 'fare', 'oyun'],
      ['@3:ilk', 'ekle', 5, '    for (var x = -2; x <= 2; x++)\n    {'], ['@3:döngüye', 'arasina', 8, 'w.set', '    '], ['@3:söyletirsem', 'degistir', 8, '0,', 'x,'], ['@3:söyletirsem', 'ekle', 8, '    }'], ['@3:beş', 'tikla', 'calistir'], ['@3:olur', 'fare', 'oyun'],
    ]},
    {ad: 'icice', bolum: 'İç içe iki döngü', gosteri: true, adim: 2, kod: SIRA, duzen: 'tahta', on: 0.6, art: 1.3, c: [
      'Bir sıra için tek döngü yetti. Bir alan için, iç içe iki döngü gerekir.',
      'Tepsiye kurabiye dizmek gibi. Dıştaki döngü sırayı seçer, içteki o sırayı baştan sona doldurur.',
      'Sıra dolunca dıştaki bir adım atar. İçteki de her seferinde baştan başlar.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 80, y: 110, w: 1080, h: 800, ad: 'Yukarıdan', ...TEPE, ek: ADIM.map((z, n) => [z, [['gold_block', Math.floor(n / 3) - 1, 64, 4 + (n % 3)]]])},
      {t: 'kutu', x: 1220, y: 270, boy: 270, ad: 'dx', r: 'mavi', not: 'hangi sıra', gir: '@1:dıştaki', goster: '@1:dıştaki', deger: [0, 3, 6].map((n, j) => [n ? `${ADIM[n]}-6` : '@1:seçer', SAYI[j]])},
      {t: 'kutu', x: 1580, y: 270, boy: 270, ad: 'dz', r: 'yesil', not: 'sıranın neresi', gir: '@1:dıştaki+4', goster: '@1:dıştaki+4', deger: ADIM.map((z, n) => [z, SAYI[n % 3]])},
    ]}},
    {ad: 'duvar', gosteri: true, adim: 2, kod: SIRA, duzen: 'esit', on: 0.5, art: 1, c: [
      'Az önceki sıradan bir duvar yapalım. İçine ikinci bir döngü koyuyorum, bu da yükseklikte gezecek.',
      ['Yüksekliğin yerine onun sayacını yazıyorum.', null, 0.2],
      ['Çalıştırıyorum. On beş blok, ama onları koyan satır hâlâ tek!', null, 0.2],
    ], i: [
      ['@0:sıradan', 'fare', '8:w.setBlock'], ['@0:ikinci', 'ekle', 7, '        for (var y = 64; y <= 66; y++)\n        {'], ['@0:gezecek', 'arasina', 10, 'w.set', '    '], ['@1:yüksekliğin', 'degistir', 10, '64', 'y'], ['@1:sayacını', 'ekle', 10, '        }'],
      ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:blok', 'kutla', 'oyun'], ['@2:satır', 'fare', '10:w.setBlock'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Bu kod ayağının altına tek bir sıra döşüyor.',
      'Üçe üçlük bir platform olsun. İkinci döngüyü içine koy, sayacını son sayıya ekle.',
    ], i: [['@0:ayağının', 'kamera', ...YERE], ['@0:tek', 'fare', '13:w.setBlock'], ['@1:ikinci', 'fare', '12:{'], ['@1:içine', 'isaret', '13:w.setBlock(altin, x + dx, y, z);'], ['@1:son', 'fare', '13:z)']]},
    {ad: 'sart', bolum: 'Deseni şart çizer', gosteri: true, adim: 3, kod: ISIK(PARLA), duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Aynı iki döngü her deseni çizer. Dama tahtası, artı, çerçeve. Farkı, içerideki şart yapar.',
      'Kenarda olmak, sayaçlardan birinin en uçta olması demektir. Yani iki ya da eksi iki.',
      'Bir de eksiyi atan bir emir var. Eksi iki de iki çıkar, iki de. Böylece tek soru yeter.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 80, y: 110, w: 1080, h: 800, ad: 'Yukarıdan', ...TEPE, ek: [[0, kare(2, 'gold_block', () => true)], ['@0:dama', kare(2, 'gold_block', (i, j) => (i + j) % 2 === 0)], ['@0:artı', kare(2, 'gold_block', (i, j) => !i || !j)], ['@0:çerçeve', kare(2, 'gold_block', (i, j) => Math.abs(i) === 2 || Math.abs(j) === 2)]]},
      {t: 'buyuk', x: 1200, w: 660, y: 190, yazi: 'dx: 2 ya da -2', punto: 72, kod: true, r: 'mavi', an: '@1:iki'}, {t: 'buyuk', x: 1200, w: 660, y: 320, yazi: 'dz: 2 ya da -2', punto: 72, kod: true, r: 'yesil', an: '@1:iki+10'},
      {t: 'kod', x: 1200, y: 560, w: 660, punto: 52, an: '@2:eksiyi', satirlar: ['Math.abs(-2) // 2', 'Math.abs(2)  // 2']},
    ]}},
    {ad: 'arti', gosteri: true, adim: 3, kod: ISIK(PARLA), ortam: {...ARKA, pitch: 34, zaman: 12250}, duzen: 'esit', on: 0.5, art: 1, c: [
      'Bir örnek. Beşe beşlik alanda, yalnız ortadan geçen iki çizgiyi istiyorum.',
      ['Bloğu koymadan hemen önce soruyorum. Sayaçlardan biri sıfır mı?', null, 0.2],
      ['Evetse koy, değilse atla. Bak, ışıktan bir artı!', null, 0.2],
    ], i: [
      ['@0:beşe', 'fare', '13:dz <= 2'], ['@0:yalnız', 'fare', '15:w.setBlock'], ['@1:soruyorum', 'ekle', 14, `            if (${ARTI})\n            {`], ['@1:biri', 'arasina', 17, 'w.set', '    '], ['@1:sıfır', 'ekle', 17, '            }'],
      ['@2:evetse', 'tikla', 'calistir'], ['@2:ışıktan', 'kutla', 'oyun'],
    ]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 3, kod: ISIK(...EGER(ARTI, PARLA)), duzen: 'kod', c: ['Küçük bir deneme. Artının nereden geçeceğini hangi satır seçiyor? Üstüne dokun.'], i: [['@0', 'fare', '1:function']],
      dokun: {dogru: [`15:if (${ARTI})`], yakin: [`11:for (${TUR('dx', 2)})`, `13:for (${TUR('dz', 2)})`], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-dongu', baska: 'dokun-uzak'}}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Taş tuğla yalnız kenarlara konsun, içerisi çimen kalsın.',
      'Koyduğun blok dünyada kalır. Denerken ortalık karışırsa, oyunun altından dünyayı sıfırla.',
    ], i: [['@0:taş', 'fare', '15:w.setBlock'], ['@0:taş', 'kamera', ...YERE], ['@0:yalnız', 'isaret', '15:w.setBlock(tugla, x + dx, y, z + dz);'], ['@1:koyduğun', 'fare', 'oyun']]},
    {ad: 'yuk', bolum: 'Alanı küçük tut', gosteri: true, adim: 3, kod: C3, ortam: ARKA, duzen: 'tahta', on: 0.5, art: 0.9, c: [
      'Son bir uyarı. Koyduğun her blok, sunucuya küçük bir iştir.',
      'Üçe üçlük alan dokuz blok, hiç sorun değil. Ama yüze yüzlük alan on bin blok eder.',
      'Hepsini aynı anda koyarsan oyun herkes için takılır. O yüzden şimdilik alanı küçük tut.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 1060, y: 130, boy: 400, ad: 'iş', gir: 4, r: 'yesil', deger: [['@0:blok', '1'], ['@1:dokuz', '9'], ['@1:on', '10000']]},
      {t: 'buyuk', x: 300, w: 700, y: 300, yazi: '1 blok', punto: 130, an: '@0:her', son: '@1-4'}, {t: 'buyuk', x: 300, w: 700, y: 300, yazi: '3 x 3', punto: 130, an: '@1:üçe', son: '@1:ama', r: 'yesil'}, {t: 'buyuk', x: 300, w: 700, y: 300, yazi: '100 x 100', punto: 120, an: '@1:yüze', r: 'pembe'},
      {t: 'buyuk', y: 780, yazi: 'Oyun herkes için takılır', punto: 110, r: 'pembe', an: '@2:oyun'},
    ]}},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: ARKA, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Bloğun adresi tam sayıdır, oyuncunun yerini hep aşağı yuvarla.',
      'Biri okur, biri koyar. İkisi de adres ister.',
      'Bir alanı iç içe iki döngü gezer.',
      'Deseni ise döngü değil, içindeki şart çizer.',
    ], perde: {gorsel: OZET([['Adres tam sayı: Math.floor.', '@0:bloğun'], ['getBlock okur, setBlock koyar.', '@1'], ['Alan: iç içe iki döngü.', '@2'], ['Deseni içerideki şart çizer.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık dünyayı blok blok kurabiliyorsun, eline sağlık! Sıradaki derste bir duvarı açıp, hiç iz bırakmadan geri kapatacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', baska: false, tani: {degismedi: 's1-ayni', eksik: 's1-ayni'},
      durum: [
        {hata: true, kod: '[^.\\w]floor\\s*\\(', ad: 'math', yer: '~floor', yazi: 'Emrin tam adı: Math.floor(...)'}, {kod: 'Math\\.(round|ceil|trunc)', ad: 's1-baskayuvarla', yer: '~Math.'},
        {kod: 'pos\\.[xz]\\s*\\)?\\s*-\\s*1', ad: 's1-eksen', yer: '~w.getBlock'}, {kod: 'pos\\.y\\s*\\)?\\s*\\+\\s*1', ad: 's1-yukari', yer: '~w.getBlock'}, {kod: 'pos\\.y\\s*\\)?\\s*-\\s*[2-9]', ad: 's1-derin', yer: '~w.getBlock'},
        {sohbet: 'air', kod: 'Math\\.floor', ad: 's1-hava', yer: '~pos.y'}, {neden: '-2\\.5', sohbet: 'grass', yok: 'Math\\.floor', ad: 's1-yuvarla', yer: '~w.getBlock'}, {neden: '-2\\.5', kod: 'Math\\.floor', ad: 's1-biri', yer: '~w.getBlock'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-ayni'},
      durum: [
        {hata: true, kod: 'var\\s+dz[^;]*;\\s*dx|var\\s+dz[^;]*;[^;]*;\\s*dx', ad: 's2-sayac', yer: '~var dz'}, {hata: null, kod: 'var\\s+dx[\\s\\S]*var\\s+dx', ad: 's2-ayniad', yer: '~var dx'}, {hata: null, kod: 'var\\s+dx[\\s\\S]*\\}\\s*for\\s*\\(', ad: 's2-yanyana', yer: '~var dz'},
        {kod: 'y\\s*\\+\\s*dz', ad: 's2-yukseklik', yer: '~y + dz'}, {kod: 'var\\s+dz', yok: 'z\\s*\\+\\s*dz|dz\\s*\\+\\s*z', ad: 's2-kullanma', yer: '~w.setBlock'}, {kod: 'dz\\s*=\\s*0', ad: 's2-sifir', yer: '~var dz'}, {kod: 'dz\\s*<\\s*1', ad: 's2-kucuk', yer: '~dz <'},
        {neden: 'tam 9 olmalıydı', kod: 'var\\s+dz', ad: 's2-tasti', yer: '~var dz'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni'},
      durum: [
        {hata: true, kod: '[^.\\w]abs\\s*\\(', ad: 'math', yer: '~abs', yazi: 'Emrin tam adı: Math.abs(...)'}, {hata: true, kod: 'if\\s*\\([^\\n]*[^=!<>]=\\s*-?2', ad: 's3-esittir', yer: '~if', yazi: 'Karşılaştırma üç eşittirle: === 2'}, {kod: 'if\\s*\\([^\\n]*\\)\\s*;', ad: 's3-kopuk', yer: '~if'},
        {kod: '\\|\\|\\s*-?\\s*2', ad: 's3-yarim', yer: '~||'}, {kod: '&&', neden: '4 tuğla', ad: 's3-ve', yer: '~&&'}, {neden: ' 0 tuğla', kod: 'if\\s*\\(', ad: 's3-ters', yer: '~if'}, {kod: '\\|\\|', neden: '9 tuğla', yok: 'abs', ad: 's3-eksi', yer: '~if'},
        {kod: 'if\\s*\\(', neden: '10 tuğla', ad: 's3-tek', yer: '~if'}, {kod: 'if\\s*\\([^\\n]*[13]\\s*[|)&]', ad: 's3-sayi', yer: '~if'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Döngüler her yeri gezer, nereye konacağını bu satır seçer.'], i: [['@0:döngüler', 'fare', '11:for'], ['@0:bu', 'fare', '15:if']]},
    'dokun-dongu': {c: ['O satır bütün alanı gezdiriyor. Biz seçen satırı arıyoruz, biraz aşağı bak.'], i: [['@0:biraz', 'fare', '15:if']]},
    'dokun-uzak': {c: ['Orası değil. İçinde bir soru olan satırı ara.'], i: [['@0:içinde', 'fare', '15:if']]},
    'math': {c: [['Bu emir Math kutusunun içinde durur. Başına Math ve nokta koy.', 'Bu emir Met kutusunun içinde durur. Başına Met ve nokta koy.']], i: [['@0', 'isaret', '$yer']]},
    's1-dogru': {c: ['Çimen! Oyuncu nereye giderse gitsin, altındaki bloğu artık biliyorsun.'], i: [['@0', 'kutla', 'sohbet']]},
    's1-ayni': {c: ['Hâlâ hava diyor, çünkü ayağın havada duruyor. Yükseklikten bir eksilt, bir de sayıları yuvarla.'], i: [['@0:hava', 'fare', 'sohbet'], ['@0:yükseklikten', 'fare', '7:pos.y'], ['@0:yükseklikten', 'isaret', '7:pos.y']]},
    's1-hava': {c: ['Yuvarlama tamam, ama hâlâ ayağının olduğu yere bakıyor. Yükseklikten bir eksilt.'], i: [['@0:hâlâ', 'fare', 'sohbet'], ['@0:yükseklikten', 'isaret', '$yer']]},
    's1-yuvarla': {c: ['Çimeni buldun! Ama eksi tarafta yandaki bloğa bakıyor. Üç sayıyı da aşağı yuvarla.'], i: [['@0:çimeni', 'fare', 'sohbet'], ['@0:üç', 'isaret', '$yer']]},
    's1-biri': {c: ['Az kaldı. Yuvarlanmamış bir sayı kalmış, üçü de aynı emirden geçsin.'], i: [['@0:yuvarlanmamış', 'isaret', '$yer']]},
    's1-baskayuvarla': {c: ['Bu emir başka yöne yuvarlıyor. Bize hep aşağı ineni gerekiyor, adı görevde yazıyor.'], i: [['@0', 'isaret', '$yer'], ['@0:adı', 'fare', 'gorev']]},
    's1-eksen': {c: ['Yandaki bloğa bakmış oldun. Aşağı inmek için yüksekliği, yani ortadaki sayıyı eksilt.'], i: [['@0:ortadaki', 'isaret', '$yer']]},
    's1-yukari': {c: ['Bir artırınca başının hizasına baktın. Aşağı inmek için eksilt.'], i: [['@0', 'isaret', '$yer']]},
    's1-derin': {c: ['Fazla derine indin, çimenin altındaki toprağı buldun. Bir eksiltmek yeter.'], i: [['@0', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Üç sayının üçü de aşağı yuvarlayan emrin parantezine girecek.'], i: [['@0:üç', 'fare', '7:pos.x'], ['@0:üç', 'isaret', '7:pos.x, pos.y, pos.z'], ['@0:emrin', 'fare', 'metin']]},
    's1-ipucu2': {c: ['Yüksekliği yuvarladıktan sonra, parantezin dışına eksi bir yaz.'], i: [['@0:yüksekliği', 'fare', '7:pos.y']]},
    's1-goster': {gosteri: true, kod: B1, c: [['İlk sayıyı aşağı yuvarlıyorum.', null, 0.2], ['Yüksekliği de. Ondan bir eksiltiyorum, bir blok aşağı insin.', null, 0.2], ['Sonuncusunu da yuvarladım. Çalıştırınca, çimen.', null, 0.2]],
      i: [['@0:ilk', 'degistir', 7, 'pos.x', F('x')], ['@1:yüksekliği', 'degistir', 7, 'pos.y', `${F('y')} - 1`], ['@2:sonuncusunu', 'degistir', 7, 'pos.z', F('z')], ['@2:çalıştırınca', 'tikla', 'calistir'], ['@2:çimen', 'fare', 'sohbet']]},
    's2-dogru': {c: ['Dokuz blok, iki döngü! Dıştaki sıraları gezdi, içteki sıraları doldurdu.'], i: [['@0', 'kamera', ...UST], ['@0', 'kutla', 'oyun'], ['@0:dıştaki', 'fare', '11:for'], ['@0:içteki', 'fare', '13:for']]},
    's2-ayni': {c: ['Şu an üç blok var, tek bir sıra. Koyan satırı ikinci bir döngünün içine al.'], i: [['@0:üç', 'fare', 'oyun'], ['@0:koyan', 'fare', '13:w.setBlock'], ['@0:koyan', 'isaret', '13:w.setBlock(altin, x + dx, y, z);']]},
    's2-sayac': {c: ['İçteki döngü dıştakinin sayacına bakıyor, o yüzden hiç durmadı. Üç bölümünde de kendi sayacı olsun.'], i: [['@0', 'isaret', '$yer']]},
    's2-ayniad': {c: ['İki döngü aynı kutuyu paylaşıyor, birbirlerinin sayısını bozuyorlar. İçtekine başka bir ad ver.'], i: [['@0', 'isaret', '$yer']]},
    's2-yanyana': {c: ['İki döngü arka arkaya duruyor, bu bir artı çizer. İkincisini birincinin süslü parantezlerinin içine taşı.'], i: [['@0', 'isaret', '$yer']]},
    's2-yukseklik': {c: ['İçteki sayacı yüksekliğe eklemişsin, blok yukarı aşağı gitti. Onu son sayıya ekle.'], i: [['@0', 'isaret', '$yer']]},
    's2-kullanma': {c: ['İç döngü dönüyor, ama hep aynı yere koyuyor. Sayacını son sayıya ekle.'], i: [['@0', 'isaret', '$yer']]},
    's2-sifir': {c: ['Sıfırdan başlayınca platform tek yana kaydı. Oyuncu ortada kalsın diye eksi birden başla.'], i: [['@0', 'isaret', '$yer']]},
    's2-kucuk': {c: ['Altı blok oldu, son sütun eksik. Küçüktürün yanına eşittir koy ki bir de dahil olsun.'], i: [['@0', 'isaret', '$yer']]},
    's2-tasti': {c: ['Dokuz altın tamam, ama fazladan blok da değişti. Sayaçlar eksi birden bire kadar gitsin.'], i: [['@0', 'isaret', '$yer']]},
    's2-ipucu': {c: ['Üstteki döngünün aynısını içine bir daha yaz, yalnız sayacının adı başka olsun.'], i: [['@0:üstteki', 'fare', '11:for'], ['@0:üstteki', 'isaret', `11:for (${TUR('dx', 1)})`], ['@0:içine', 'fare', '12:{']]},
    's2-ipucu2': {c: ['Koyan satırda ilk sayıya bir sayaç ekli. Son sayıya da yeni sayacı ekle.'], i: [['@0:ilk', 'fare', '13:x + dx'], ['@0:son', 'fare', '13:z)']]},
    's2-goster': {gosteri: true, kod: B2, ortam: {...ARKA, pitch: 34}, c: [['Koyan satırın üstüne ikinci döngüyü açıyorum.', null, 0.2], ['Satırı içeri alıyorum, sayacı son sayıya ekliyorum, döngüyü kapatıyorum.', null, 0.2], ['Çalıştırıyorum. Dokuz altın blok.', null, 0.2]],
      i: [['@0:koyan', 'ekle', 12, `        for (${TUR('dz', 1)})\n        {`], ['@1:satırı', 'arasina', 15, 'w.set', '    '], ['@1:sayacı', 'degistir', 15, 'z)', 'z + dz)'], ['@1:kapatıyorum', 'ekle', 15, '        }'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:dokuz', 'fare', 'oyun']]},
    's3-dogru': {c: ['Tertemiz bir çerçeve! Artık şartı değiştirerek istediğin deseni çizebilirsin.'], i: [['@0', 'kamera', ...UST], ['@0', 'kutla', 'oyun'], ['@0:şartı', 'fare', '15:if']]},
    's3-ayni': {c: ['Bütün alan tuğla oldu. Koyan satırın üstüne bir şart yaz, sonra dünyayı sıfırla ve yeniden dene.'], i: [['@0:bütün', 'fare', 'oyun'], ['@0:koyan', 'fare', '15:w.setBlock'], ['@0:koyan', 'isaret', '15:w.setBlock(tugla, x + dx, y, z + dz);']]},
    's3-esittir': {c: ['Tek eşittir kutuya bir şey koyar. Soru sormak için üç eşittir yaz.'], i: [['@0', 'isaret', '$yer']]},
    's3-kopuk': {c: ['Şartın hemen sonunda noktalı virgül var, soru orada bitiyor. Onu sil.'], i: [['@0', 'isaret', '$yer']]},
    's3-yarim': {c: ['Ya danın sağında soru yarım kalmış, tek başına iki hep evet sayılır. Oraya da tam bir soru yaz.'], i: [['@0', 'isaret', '$yer']]},
    's3-ve': {c: ['Yalnız dört köşe kaldı, çünkü iki şartı birden istedin. Birinin tutması yeter.'], i: [['@0:yalnız', 'fare', 'oyun'], ['@0:birinin', 'isaret', '$yer']]},
    's3-ters': {c: ['Tam tersi oldu, kenarlar boş kaldı. Şartın tuttuğu yer kenar olmalı.'], i: [['@0:tam', 'fare', 'oyun'], ['@0:şartın', 'isaret', '$yer']]},
    's3-eksi': {c: ['İki kenar geldi, karşıları eksik. Orada sayaç eksi iki. Eksiyi atan emri kullan.'], i: [['@0:iki', 'fare', 'oyun'], ['@0:orada', 'isaret', '$yer'], ['@0:eksiyi', 'fare', 'metin']]},
    's3-tek': {c: ['Karşılıklı iki kenar oldu, öteki ikisi eksik. Aynı soruyu öbür sayaca da sor.'], i: [['@0:karşılıklı', 'fare', 'oyun'], ['@0:aynı', 'isaret', '$yer']]},
    's3-sayi': {c: ['Soru doğru, sayı tutmadı. Alan eksi ikiden ikiye gidiyor, kenar hangi sayıda?'], i: [['@0:soru', 'isaret', '$yer'], ['@0:alan', 'fare', '11:-2']]},
    's3-ipucu': {c: ['İki soru sor. Bu sayaç uçta mı, ya da öteki uçta mı? Biri evetse kenardasın.'], i: [['@0:bu', 'fare', '11:dx'], ['@0:öteki', 'fare', '13:dz']]},
    's3-ipucu2': {c: ['Eksiyi atan emrin sonucu ikiye eşitse, o sayaç uçtadır.'], i: [['@0:eksiyi', 'fare', 'metin'], ['@0:sayaç', 'fare', '15:w.setBlock']]},
    's3-goster': {gosteri: true, kod: B3, ortam: {...ARKA, pitch: 34}, c: [['Koyan satırın üstüne soruyu yazıyorum. Sayaçlardan biri uçta mı?', null, 0.2], ['Satırı içeri alıp bloğu kapatıyorum.', null, 0.2], ['Çalıştırıyorum. Kenarlar tuğla, içerisi çimen.', null, 0.2]],
      i: [['@0:koyan', 'ekle', 14, `            if (${KENAR})\n            {`], ['@1:satırı', 'arasina', 17, 'w.set', '    '], ['@1:kapatıyorum', 'ekle', 17, '            }'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:kenarlar', 'fare', 'oyun']]},
  },
  dene: {
    1: [
      ['s1-ayni', B1], ['math', S1('floor(pos.x)', 'floor(pos.y) - 1', 'floor(pos.z)')], ['s1-baskayuvarla', S1('Math.round(pos.x)', 'Math.round(pos.y) - 1', 'Math.round(pos.z)')], ['s1-eksen', S1(`${F('x')} - 1`, F('y'), F('z'))], ['s1-yukari', S1(F('x'), `${F('y')} + 1`, F('z'))],
      ['s1-derin', S1(F('x'), `${F('y')} - 2`, F('z'))], ['s1-hava', S1(F('x'), F('y'), F('z'))], ['s1-yuvarla', S1('pos.x', 'pos.y - 1', 'pos.z')], ['s1-biri', S1(F('x'), `${F('y')} - 1`, 'pos.z')], ['harf', S1('math.floor(pos.x)', `${F('y')} - 1`, F('z'))], ['s1-dogru', S1(F('x'), 'Math.floor(pos.y - 1)', F('z'))],
    ],
    2: [
      ['s2-ayni', B2], ['s2-sayac', S2(...D(TUR('dx', 1), ...D('var dz = -1; dx <= 1; dz++', DOSE)))], ['s2-ayniad', S2(...D(TUR('dx', 1), ...D(TUR('dx', 1), 'w.setBlock(altin, x + dx, y, z + dx);')))], ['s2-yanyana', S2(...D(TUR('dx', 1), 'w.setBlock(altin, x + dx, y, z);'), ...D(TUR('dz', 1), 'w.setBlock(altin, x, y, z + dz);'))],
      ['s2-yukseklik', S2(...D(TUR('dx', 1), ...D(TUR('dz', 1), 'w.setBlock(altin, x + dx, y + dz, z);')))], ['s2-kullanma', S2(...D(TUR('dx', 1), ...D(TUR('dz', 1), 'w.setBlock(altin, x + dx, y, z);')))], ['s2-sifir', S2(...D(TUR('dx', 1), ...D('var dz = 0; dz <= 2; dz++', DOSE)))], ['s2-kucuk', S2(...D(TUR('dx', 1), ...D('var dz = -1; dz < 1; dz++', DOSE)))],
      ['s2-tasti', S2(...D(TUR('dx', 1), ...D(TUR('dz', 2), DOSE)))], ['suslu', S2(...D(TUR('dx', 1), ...D(TUR('dz', 1), DOSE).slice(0, -1)))], ['s2-dogru', C2],
    ],
    3: [
      ['s3-ayni', B3], ['math', S3(...EGER('abs(dx) === 2 || abs(dz) === 2'))], ['s3-esittir', S3(...EGER('Math.abs(dx) = 2 || Math.abs(dz) = 2'))], ['s3-kopuk', S3(`if (${KENAR});`, OR)], ['s3-yarim', S3(...EGER('Math.abs(dx) === 2 || 2'))], ['s3-ve', S3(...EGER(KENAR.replace('||', '&&')))],
      ['s3-ters', S3(...EGER('Math.abs(dx) !== 2 && Math.abs(dz) !== 2'))], ['s3-eksi', S3(...EGER('dx === 2 || dz === 2'))], ['s3-tek', S3(...EGER('Math.abs(dx) === 2'))], ['s3-sayi', S3(...EGER('Math.abs(dx) === 1 || Math.abs(dz) === 1'))], ['s3-dogru', S3(...EGER('dx === -2 || dx === 2 || dz === -2 || dz === 2'))],
    ],
  },
});
