// 71. ders: biçimi değişen kayıt. Depoya taşınan odun, konser damgası, daire gişeleri, tırtıldan kelebeğe. Biçim: ../OKU.md
import {GIRIS, K, OZET, ders} from './sahne/arac.mjs';
const ic = (s, n = 1) => s.map((x) => (x ? '    '.repeat(n) + x : x)), F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'], BLOK = (bas, ...s) => [bas, '{', ...ic(s), '}'];
const DEG = (l, a, b) => l.map((x) => x.replace(a, () => b));
/** Okunuşu yazılan cümle */
const J = (m, ...ek) => [m, m.replace(/undefined/g, 'andifaynd').replace(/delete/g, 'dilit').replace(/null/g, 'nal'), ...ek];
// ---- 1. adım: tek adımlık taşıma ----
const PARA1 = 'kayit.para = { altin: kayit.altin || 0, elmas: 0 };', SIL1 = 'delete kayit.altin;', NO1 = 'kayit.surum = 2;', EGER1 = 'if (surum === 1)';
const OKUYAZ = (son) => F('main(c)', 'var p = c.getSubject(),', '    s = p.getStates(),', '    kayit = tasi(JSON.parse(s.getString("profil")));', '', 's.setString("profil", JSON.stringify(kayit));', son);
const K1 = (...govde) => [...F('tasi(kayit)', 'var surum = kayit.surum || 1;', '', ...govde), '', ...OKUYAZ('p.send("Altın: " + kayit.para.altin + ", elmas: " + kayit.para.elmas);')];
const G1 = (...s) => K1(...BLOK(EGER1, ...s), '', 'return kayit;'), B1 = K1('return kayit;'), C1 = G1(PARA1, SIL1, NO1);
// ---- 3. adım: zincir ----
const NOT = '// k.ev "5 64 5" ise k.evler [[5, 64, 5]] olacak', PUSH = 'k.evler.push([Number(b[0]), Number(b[1]), Number(b[2])]);';
const EV2 = ['k.evler = [];', '', ...BLOK('if (k.ev)', 'var b = k.ev.split(" ");', '', PUSH), '', 'delete k.ev;'], DON = BLOK('while (kayit.surum < SURUM)', 'ADIMLAR[kayit.surum](kayit);', 'kayit.surum++;');
const K3 = (adim, dongu) => ['var SURUM = 3;', '', 'var ADIMLAR = {', ...ic(['1: function (k)', '{', '    k.para = { altin: k.altin || 0, elmas: 0 };', '    delete k.altin;', '},', '2: function (k)', '{', ...ic(adim), '}']), '};', '', ...F('tasi(kayit)', 'if (!kayit.surum) kayit.surum = 1;', '', ...dongu, ...(dongu.length ? [''] : []), 'return kayit;'), '', ...OKUYAZ('p.send("Sürüm " + kayit.surum + ", altın " + kayit.para.altin + ", ev sayısı " + kayit.evler.length);')];
const B3 = K3([NOT], []), C3 = K3(EV2, DON);
/** Yazılışı baştan sona doğru kod (boşluklar serbest). Yazım hatasında denetim hiç konuşmaz, "kodun doğru" demeden buna bakılır. */
const DESEN = (l) => l.map((x) => x.trim().replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')).filter(Boolean).join('\\s*');
const TAM1 = `^\\s*${DESEN(C1.slice(0, 5))}\\s*\\{(\\s*(${[PARA1, PARA1.replace(' || 0', ''), SIL1, NO1].map((x) => DESEN([x])).join('|')})){3}\\s*\\}\\s*${DESEN(C1.slice(11))}\\s*$`, TAM3 = `^\\s*${DESEN(C3)}\\s*$`;
// ---- Örnekler: depoya taşınan odun, tırtıl ----
const ODUN = [...F('tasi(k)', 'k.depo = { odun: k.odun || 0 };', 'delete k.odun;'), '', ...F('main(c)', 'var s = c.getSubject().getStates(),', '    k = JSON.parse(s.getString("ev"));', '', 'tasi(k);', '', 's.setString("ev", JSON.stringify(k));', 'c.send("Depoda odun: " + k.depo.odun);')];
const TEK = 'EVRE[h.no](h);', TUR = BLOK('while (h.no < 3)', TEK, 'h.no++;'), EVRE = (...s) => ['var EVRE = {', '    1: function (h) { h.ad = "koza"; },', '    2: function (h) { h.ad = "kelebek"; }', '};', '', ...F('main(c)', 'var h = { no: 1, ad: "tırtıl" };', '', ...s, '', 'c.send("Artık bir " + h.ad);')];
const ESKI1 = {defterGoster: true, defter: {profil: '{"altin":50}'}}, ESKI3 = {defterGoster: true, defter: {profil: '{"altin":50,"ev":"5 64 5"}'}}, ODUNLU = {defterGoster: true, defter: {ev: '{"odun":12}'}}, ERTESI = {...ODUNLU, varliklar: [['villager', 1.4, 7], ['cow', -3.4, 7.4], ['chicken', 4.6, 6.6]]};
// ---- Tahta: konser kapısı ve daire. Ekranın solu büyük x ----
const KUTU = (blok, [x1, x2], [y1, y2], [z1, z2]) => { const l = [], [ad, ...ek] = [blok].flat(); for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([ad, x, y, z, ...ek]); return l; };
const BOS = KUTU('air', [-11, 11], [64, 73], [2, 14]);
const KONSER = [...BOS, ...KUTU('fence', [-9, 9], [64, 64], [7, 7]), ...KUTU('air', [0, 1], [64, 64], [7, 7]), ...[-1, 2].flatMap((x) => KUTU('log', [x, x], [64, 67], [7, 7])), ...KUTU(['wool', 14], [-1, 2], [68, 68], [7, 7]), ...KUTU('planks', [-4, 5], [64, 64], [11, 13]), ...KUTU(['wool', 10], [-4, 5], [65, 68], [13, 13]), ...[-4, 5].flatMap((x) => KUTU('glowstone', [x, x], [65, 66], [12, 12]))];
const GX = [6, 2, -2, -6], RENK = [14, 4, 5, 3], GISE = (i) => [...KUTU(['wool', RENK[i]], [GX[i] - 1, GX[i] + 1], [64, 64], [7, 7]), ...KUTU(['wool', RENK[i]], [GX[i] - 1, GX[i] + 1], [67, 67], [9, 9])], DAIRE = [...BOS, ...KUTU('quartz_block', [-9, 9], [64, 66], [9, 9]), ...KUTU('stonebrick', [-9, 9], [67, 67], [9, 9]), ...KUTU('stonebrick', [-9, 9], [63, 63], [4, 8]), ...[0, 1, 2].flatMap(GISE)];
const PENCERE = (ad, ek, canlilar, o) => ({t: 'oyun', x: 90, y: 40, w: 1740, h: 760, ad, bak: [[0, 0.5, -0.4, 0, 4, 2.2]], ek, canlilar, ...o}), ALT = (l) => l.map(([yazi, an, son, r]) => ({t: 'buyuk', x: 90, w: 1740, y: 850, yazi, punto: 112, r, an, son}));

export default ders({
  slug: 'veri-surumu', no: 71, seviye: 'zor', baslik: 'Veri sürümü',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: B3, ortam: ESKI3, duzen: 'esit', on: 0.9, art: 0.8, c: [
      'Bu oyuncu bir yıldır girmemiş. Kaydı eski biçimde. Çalıştırıyorum, kırmızı hata!',
      ['Şimdi bu dersin kodunu koyuyorum. Aynı eski kayıt. Altını, evi, hepsi yeni biçime taşındı!', null, 0.4],
    ], i: [['@0:kaydı', 'fare', 'defter'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:kırmızı', 'fare', 'hata'], ['@1:kodunu', 'kod', C3], ['@1:aynı', 'tikla', 'calistir'], ['@1:altını', 'fare', 'sohbet'], ['@1:hepsi', 'fare', 'defter'], ['@1:taşındı', 'kutla', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: ESKI1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste eksik alanı ekleyip geçtin. Bu kez hiçbir şey eksik değil, ama her şey yanlış yerde.',
      'Eski biçimi yeniye taşıyacağız. Sonra sürümleri bir zincire dizeceğiz, bir yıllık kayıt bile yolunu bulacak.',
    ], perde: {gorsel: GIRIS(71, 'Zor', 'Veri sürümü', [['Eski biçimi yeniye taşı', '@1:eski'], ['Kayda sürüm numarası ver', '@1:sonra'], ['Sürümleri zincire diz', '@1:zincire']])}},
    {ad: 'bicim', kisim: 'anlat', bolum: 'Biçim değişti', gosteri: true, adim: 1, kod: B1, ortam: ESKI1, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Evde odunları yerde tutuyordun. Sonra bir depo yaptın, odun da taş da artık orada duracak.',
      'Eski oyuncunun odunu kaybolmadı, hâlâ yerde. Yeni kod ise yalnız depoya bakıyor, bomboş sanıyor.',
      'Yapılacak iş belli. Yerdekini depoya taşı, yeri de temizle.',
    ], perde: {gorsel: [
      {t: 'kod', x: 607, y: 90, w: 706, punto: 76, r: 'turuncu', an: 6, goster: 6, satirlar: ['{ odun: 12 }']}, {t: 'kod', x: 380, y: 400, w: 1160, punto: 76, r: 'yesil', an: '@0:depo', goster: '@0:depo', satirlar: ['{ depo: { odun: 12 } }']},
      ...ALT([['Eskiden: yerde', '@0:yerde', '@0:depo-4', 'turuncu'], ['Artık: depoda', '@0:depo', '@1-4', 'yesil'], ['Eksik değil, yanlış yerde', '@1:hâlâ', '@2-4', 'pembe'], ['Taşı, sonra temizle', '@2:yerdekini', undefined, 'mavi']]).map((x) => ({...x, y: 720})),
    ]}},
    {ad: 'odun', kisim: 'anlat', bolum: 'İki kez taşıyınca', gosteri: true, adim: 1, kod: ODUN, ortam: ODUNLU, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Taşımayı yazdım. Odunu depoya koyuyor, yerdekini siliyor. Çalıştırıyorum, depoda on iki odun var.', null, 0.2],
      ['Oyuncu ertesi gün yine giriyor. Sıfır odun! Hepsi uçtu.', null, 0.2],
      'Çünkü yer artık boştu. Kod yine yere baktı, bulduğu sıfırı deponun üstüne yazdı.',
    ], i: [
      ['@0:depoya', 'fare', '3:k.depo'], ['@0:yerdekini', 'fare', '4:delete'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:depoda', 'fare', 'sohbet'], ['@1:yine', 'tikla', 'calistir'], ['@1:sıfır', 'fare', 'sohbet'], ['@1:hepsi', 'fare', 'defter'],
      ['@2:kod', 'fare', '3:k.odun'], ['@2:bulduğu', 'isaret', '3:k.odun || 0'],
    ]},
    {ad: 'damga', kisim: 'anlat', bolum: 'Konser damgası', gosteri: true, adim: 1, kod: ODUN, ortam: ODUNLU, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Konser kapısını düşün. Görevli biletini keser, eline bir damga vurur.',
      'Dışarı çıkıp dönersen, damgana bakar ve geçirir. Aynı bileti ikinci kez kesmez.',
      'Kayda da damga vuracağız, adı sürüm. Damgası olmayan kayıt en eskisidir, ona bir diyeceğiz.',
    ], perde: {gorsel: [
      PENCERE('Konser', [[0, KONSER]], [
        {tur: 'villager', x: 2.4, z: 5.6, yon: 150, ad: 'Görevli'},
        {tur: 'zombie', x: -2.5, z: 3.6, yon: 20, ad: 'Can', yol: [['@0:konser', -3, 3.6], ['@0:görevli', 0.6, 5.2], ['@0:damga', 0.6, 5.2], ['@0:vurur', 0.8, 9.2], ['@1:dışarı', 0.8, 9.2], ['@1:çıkıp', -0.6, 4], ['@1:damgana', 0.4, 5.2], ['@1:bakar', 0.4, 5.4], ['@1:geçirir', 0.8, 9.4]]}], {gir: 2, gizle: '@2-4'}),
      ...ALT([['Bilet kesildi, damga vuruldu', '@0:keser', '@1-4', 'yesil'], ['Damgan var, geç!', '@1:damgana', '@2-4', 'sari']]),
      {t: 'kod', x: 607, y: 90, w: 706, punto: 76, r: 'turuncu', an: '@2', goster: '@2', satirlar: ['{ odun: 12 }']}, {t: 'kod', x: 380, y: 400, w: 1160, punto: 76, r: 'yesil', an: '@2:adı', goster: '@2:adı', satirlar: ['{ depo: ..., surum: 2 }']},
      {t: 'buyuk', x: 90, w: 1740, y: 720, yazi: 'Damgası var: ikinci sürüm', punto: 112, r: 'yesil', an: '@2:adı', son: '@2:damgası-4'}, {t: 'buyuk', x: 90, w: 1740, y: 720, yazi: 'Damgası yok: birinci sürüm', punto: 112, r: 'turuncu', an: '@2:damgası'},
    ]}},
    {ad: 'surum', kisim: 'anlat', bolum: 'Damgayı vur', gosteri: true, adim: 1, kod: ODUN, ortam: ERTESI, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Kayıttaki damgayı okuyorum, yoksa bir sayıyorum. Sıfır numaralı sürüm yok, bu yüzden kısa yol burada güvenli.', null, 0.3],
      ['Kapıya soruyu koyuyorum. Yalnız birinci sürümü taşı. İş bitince de iki damgasını vur.', null, 0.3],
      ['Çalıştırıyorum, on iki odun. Bir daha, bir daha. Hep on iki!', null, 0.3],
    ], i: [
      ['@0:okuyorum', 'degistir', 10, '"ev"));', '"ev")),\n        surum = k.surum || 1;'], ['@0:kısa', 'fare', '11:|| 1'], ['@0:kısa', 'isaret', '11:k.surum || 1', '@1'], ['@1:soruyu', 'degistir', 13, 'tasi(k);', 'if (surum === 1) tasi(k);'], ['@1:bitince', 'ekle', 4, '    k.surum = 2;'],
      ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:bir', 'tikla', 'calistir'], ['@2:bir#2', 'tikla', 'calistir'], ['@2:hep', 'fare', 'sohbet'], ['@2:iki#2', 'kutla', 'sohbet'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Altın artık para adlı bir cüzdanda duracak, yanında elmas için de yer var.',
      'Birinci sürümü taşı, eski altını sil, iki damgasını vur. Damgalı kayda hiç dokunma.',
    ], i: [['@0:altın', 'fare', 'defter'], ['@0:cüzdanda', 'fare', 'gorev'], ['@1:taşı', 'fare', '3:surum'], ['@1:taşı', 'isaret', '5:return kayit;']]},
    // ---- Zincir ----
    {ad: 'yil', kisim: 'anlat', bolum: 'Bir yıl sonra', gosteri: true, adim: 1, kod: C1, ortam: ESKI1, duzen: 'tahta', on: 0.4, art: 0.7, c: [
      'Aradan bir yıl geçti. Biçim birkaç kez daha değişti, bugün beşinci sürümdesin.',
      'Ali dün giriyordu, kaydı dört. Naz yazdan beri yok, kaydı üç. Can ise ilk haftadan kalma, kaydı bir.',
    ], perde: {gorsel: [
      {t: 'buyuk', y: 380, yazi: '1 yıl sonra', punto: 170, r: 'sari', an: 4, son: '@0:bugün-3'}, {t: 'buyuk', y: 90, yazi: 'Bugün: 5. sürüm', punto: 120, r: 'yesil', an: '@0:bugün', son: '@1:ilk-3'},
      ...[['Ali', '4', '@1:dört', 'mavi'], ['Naz', '3', '@1:üç', 'sari'], ['Can', '1', '@1:bir', 'pembe']].map(([ad, d, da, r], i) => ({t: 'kutu', x: 450 + i * 360, y: 300, boy: 300, ad, r, gir: `@0:beşinci+${i * 4}`, goster: `@0:beşinci+${i * 4}`, deger: [[da, d]]})),
      {t: 'buyuk', y: 90, yazi: 'Hepsi 5 olmalı', punto: 120, r: 'beyaz', an: '@1:ilk'},
    ]}},
    {ad: 'soru', soru: 2, duzen: 'soru', c: ['Hepsini bugüne getireceksin. Altıncı sürüm geldiğinde de az yorulmak istersin. Hangisini seçerdin?']},
    {ad: 'gise', kisim: 'anlat', bolum: 'Gişe gişe', gosteri: true, adim: 1, kod: C1, ortam: ESKI1, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Zinciri bir dairenin gişeleri gibi düşün. Can’ın numarası bir. Birinci gişeden giriyor, sırayla hepsinden geçiyor.',
      'Naz’ın numarası üç. O doğrudan üçüncü gişeye gidiyor, eski işlemleri yeniden yapmıyor.',
      'Yeni sürüm mü çıktı? Sona bir gişe daha açarsın, eskilere hiç dokunmazsın.',
    ], perde: {gorsel: [
      PENCERE('Daire', [[0, DAIRE], ['@2:gişe', GISE(3)]], [
        ...[0, 1, 2, 3].map((i) => ({tur: 'villager', x: GX[i] + 0.5, z: 8.5, yon: 180, ad: `Gişe ${i + 1}`, ...(i === 3 ? {bas: '@2:gişe'} : {})})),
        {tur: 'zombie', x: 9.5, z: 4.6, yon: 180, ad: 'Can', yol: [['@0:can’ın', 9.5, 4.6], ['@0:birinci', 6.5, 5.6], ['@0:giriyor', 6.5, 5.6], ['@0:sırayla', 2.5, 5.6], ['@0:hepsinden', 2.5, 5.6], ['@0:geçiyor', -1.5, 5.6], ['@1:naz’ın', -1.5, 5.6], ['@1:numarası', -9.5, 5.2]], bit: '@1:doğrudan'},
        {tur: 'player', x: 2.5, z: 3.4, yon: 180, ad: 'Naz', bas: '@1-4', yol: [['@1:doğrudan', 2.5, 3.4], ['@1:gişeye', -1.5, 5.6], ['@2', -1.5, 5.6], ['@2:gişe', -1.5, 5.6], ['@2:açarsın', -5.5, 5.6]]}], {gir: 2}),
      ...ALT([['Can: 1, 2, 3', '@0:numarası', '@1-4', 'pembe'], ['Naz: yalnız 3', '@1:doğrudan', '@2-4', 'sari'], ['Yeni sürüm: bir gişe daha', '@2:sona', undefined, 'yesil']]),
    ]}},
    {ad: 'tirtil', kisim: 'anlat', bolum: 'Numarası gelen iş', gosteri: true, adim: 1, kod: EVRE(TEK), ortam: {}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Kodda gişeler bir nesnenin içinde durur. Bir numarada koza olma işi, iki numarada kelebek olma işi var.',
      ['Bu satır, tırtılın numarasındaki işi alıp ona yaptırıyor. Çalıştırıyorum, koza oldu!', null, 0.2],
      ['Şimdi döngüye alıyorum. Üçe gelene kadar sıradaki işi yaptır, numarayı bir artır.', null, 0.3],
      ['Yeniden çalıştırıyorum. Tırtıl kelebek oldu!', null, 0.3],
    ], i: [
      ['@0:bir#2', 'fare', '2:koza'], ['@0:iki', 'fare', '3:kelebek'], ['@1:tırtılın', 'fare', '10:h.no'], ['@1:tırtılın', 'isaret', '10:' + TEK, '@1:çalıştırıyorum'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:koza', 'fare', 'sohbet'], ['@2:alıyorum', 'degistir', 10, TEK, TUR.join('\n    ')],
      ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:tırtıl', 'fare', 'sohbet'], ['@3:kelebek', 'kutla', 'sohbet'],
    ]},
    {ad: 'sonsuz', kisim: 'anlat', bolum: 'Bitmeyen döngü', gosteri: true, adim: 1, kod: EVRE(...TUR), ortam: {}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Bir de numarayı artırmayı unutalım. Tırtıl hep bir numarada, döngü hiç bitmiyor!', null, 0.3],
      'Taklit oyun kodu durdurdu. Gerçek sunucuda herkesin ekranı donardı.',
    ], i: [['@0:unutalım', 'degistir', 13, 'h.no++;', ''], ['@0:döngü', 'tikla', 'calistir'], ['@1:durdurdu', 'fare', 'hata'], ['@1:donardı', 'fare', '13:']]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 1, kod: EVRE(...TUR), ortam: {varliklar: ERTESI.varliklar}, duzen: 'kod', c: ['Küçük bir deneme. Satır geri geldi. Tırtılı sıradaki gişeye geçiren satır hangisi? Üstüne dokun.'],
      dokun: {dogru: ['13:h.no++;'], yakin: ['12:' + TEK, '10:while (h.no < 3)'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'evler', kisim: 'anlat', bolum: 'Yazıdan listeye', gosteri: true, adim: 3, kod: B3, ortam: ESKI3, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Son parça, evin biçimi. Eskiden ev tek bir yazıydı. Artık bir oyuncunun birçok evi olabiliyor.',
      'Yazıyı boşluklarından bölüyoruz. Parçaları sayıya çeviriyoruz. Sonra bu evi, evler listesine koyuyoruz.',
      'Yani listenin içinde liste var. Evi olmayanın listesi ise boş kalır, ama hep durur.',
    ], perde: {gorsel: [
      ...[['"3 70 8"', '@0:eskiden', 'turuncu'], ['["3", "70", "8"]', '@1:bölüyoruz', 'mavi'], ['[3, 70, 8]', '@1:sayıya', 'mor'], ['[[3, 70, 8]]', '@1:evler', 'yesil']].map(([k, an, r], i) => { const w = Math.round(k.length * 43.2 + 116); return {t: 'kod', x: (1920 - w) / 2, y: 50 + i * 168, w, punto: 72, r, an, goster: an, satirlar: [k]}; }),
      ...[['Tek bir yazı', '@0:tek', '@1-4', 'turuncu'], ['Boşluktan böl', '@1:boşluklarından', '@1:parçaları-3', 'mavi'], ['Sayıya çevir', '@1:parçaları', '@1:sonra-3', 'mor'], ['Listeye koy', '@1:sonra', '@2:evi-4', 'yesil'], ['Evi yoksa: []', '@2:evi', undefined, 'sari']].map(([yazi, an, son, r]) => ({t: 'buyuk', y: 760, yazi, punto: 112, r, an, son})),
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Taşıyan fonksiyona döngüyü kur. Sıradaki adımı çalıştır, numarayı bir artır.',
      'İkinci adımı da yaz. Ev yazısını sayılı bir listeye çevir, eski alanı sil. Evi olmayanda liste boş kalsın.',
    ], i: [['@0:taşıyan', 'fare', '15:tasi'], ['@0:döngüyü', 'isaret', '19:return kayit;', '@1'], ['@1:ikinci', 'fare', '11:k.ev'], ['@1:ikinci', 'isaret', '11:' + NOT], ['@1:evi', 'fare', 'gorev']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: ESKI3, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Her kayda bir sürüm numarası koy. Numarasız kayıt, birinci sürümdür.',
      'Her adım yalnız bir sürüm taşısın, kayıt sırayla geçsin.',
      'Numara sayesinde aynı kaydı iki kez taşımak zarar vermez.',
      'Yayınlamadan gerçek bir eski kaydı kopyalayıp dene. Hatırladığın biçim, çoğu zaman orada duran biçim değildir.',
    ], perde: {gorsel: OZET([['Her kayda sürüm numarası.', '@0:her'], ['Her adım bir sürüm taşır.', '@1'], ['İki kez taşımak zarar vermez.', '@2'], ['Gerçek bir eski kayıtla dene.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Bir yıl önceki oyuncu bile bugünün oyununa giriyor, eline sağlık! Sıradaki derste kayıt hiç okunamayacak kadar bozuk olacak. Onu silmeden kurtarmayı göreceğiz.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {hata: 's1-hata', degismedi: 's1-ayni', eksik: 's1-izle', hicsohbet: 's1-izle'},
      durum: [
        // Defter denemeler arasında silinmez: bozulan kayıt doğru kodu da durdurur
        {hata: true, neden: '^$', kod: TAM1, ad: 's1-bozuk', iyi: true}, {hata: null, yok: 'para\\s*=|\\bif\\b', ad: 's1-ayni'}, {hata: null, yok: 'return\\s+kayit', ad: 's1-don', yer: '~function tasi', yazi: 'En sonda: return kayit;'}, {hata: null, kod: 'if\\s*\\(\\s*kayit\\.surum\\s*={2,3}\\s*1', ad: 's1-numara', yer: '~if (kayit.surum', yazi: EGER1}, {hata: null, kod: 'if\\s*\\(\\s*surum\\s*=\\s*\\d', ad: 's1-esit', yer: '~if (', yazi: EGER1},
        {hata: null, kod: 'surum\\s*={2,3}\\s*["\']', ad: 's1-tirnak', yer: '~if (', yazi: EGER1}, {hata: null, kod: 'delete\\s+kayit\\.altin[\\s\\S]*kayit\\.altin', ad: 's1-sira', yer: '~delete'}, {hata: null, kod: 'kayit\\.para\\.(altin|elmas)\\s*=[^=]', yok: 'kayit\\.para\\s*=', ad: 's1-kutu', yer: '~kayit.para.', yazi: PARA1},
        {hata: null, kod: 'if\\s*\\(\\s*surum\\s*(={2,3}\\s*2|!==?\\s*1|>)', ad: 's1-ters', yer: '~if (', yazi: EGER1}, {hata: null, neden: 'elmas: undefined', ad: 's1-elmas', yer: '~kayit.para =', yazi: PARA1, iyi: true}, {hata: null, neden: 'surum undefined', kod: '\\n\\s*surum\\s*=\\s*2', ad: 's1-yerel', yer: '~surum = 2', yazi: NO1, iyi: true}, {hata: null, neden: 'surum undefined', ad: 's1-damga', yer: '~kayit.para =', yazi: NO1, iyi: true},
        {hata: null, neden: 'hâlâ duruyor', kod: 'altin\\s*=\\s*(null|0|"")', ad: 's1-bosalt', yer: '~kayit.altin =', yazi: SIL1, iyi: true}, {hata: null, neden: 'hâlâ duruyor', ad: 's1-silmedin', yer: '~kayit.para =', yazi: SIL1, iyi: true}, {hata: null, neden: 'Üç kez', yok: '\\bif\\b', ad: 's1-hep', yer: '~kayit.para =', yazi: EGER1, iyi: true}, {neden: 'satırda hata', ad: 's1-gizli'}, {hata: null, neden: 'yazdı|değişti|oldu', ad: 's1-izle'},
      ],
    },
    2: {dogru: ['s2-dogru'], soru: ['s2-ayri', 's2-dogru', 's2-sil'], ipucu: ['s2-ipucu']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {hata: 's3-hata', degismedi: 's3-ayni', eksik: 's3-izle', hicsohbet: 's3-izle', sonsuz: 's3-sonsuz', bostirnak: 's3-izle'},
      durum: [
        {hata: true, neden: '^$', kod: TAM3, ad: 's3-bozuk', iyi: true}, {hata: null, neden: 'yanıt vermiyor', ad: 's3-sonsuz', yer: '~while', yazi: DON[3].trim()}, {hata: null, yok: 'ADIMLAR[\\[.]|k\\.evler\\s*=', ad: 's3-ayni'}, {hata: null, kod: 'ADIMLAR\\[[^\\]]+\\]\\s*\\(\\s*\\)', ad: 's3-bospar', yer: '~]()', yazi: DON[2].trim()}, {hata: null, kod: 'ADIMLAR\\[[^\\]]+\\]\\s*;', ad: 's3-parantez', yer: '~];', yazi: DON[2].trim()}, {hata: null, kod: 'ADIMLAR\\.', ad: 's3-nokta', yer: '~ADIMLAR.', yazi: DON[2].trim()}, {hata: null, kod: '<=\\s*SURUM', ad: 's3-esit', yer: '~<= SURUM', yazi: DON[0]},
        {hata: null, kod: 'surum(\\+\\+|\\s*\\+=\\s*1)[\\s\\S]*ADIMLAR\\[', ad: 's3-erken', yer: '~surum++'}, {hata: null, kod: 'if\\s*\\(\\s*kayit\\.surum\\s*(<|!)', yok: 'while', ad: 's3-if', yer: '~if (kayit.surum <', yazi: DON[0], iyi: true}, {hata: null, kod: 'k\\.evler\\s*=', yok: 'ADIMLAR\\[', ad: 's3-dongu', yer: '~return kayit', yazi: DON[0], iyi: true}, {hata: null, kod: 'ADIMLAR\\[', yok: 'k\\.evler\\s*=', ad: 's3-adim', yer: '~2: function', yazi: 'k.evler = [];', iyi: true},
        {hata: null, kod: 'k\\.ev\\.split', yok: 'if\\s*\\(\\s*!?\\s*k\\.ev\\b|k\\.ev\\s*(\\?|&&|\\|\\|)', ad: 's3-evsiz', yer: '~k.ev.split', yazi: 'if (k.ev) ...', iyi: true}, {hata: null, neden: 'parası bozuldu', kod: 'ADIMLAR\\[1\\]', ad: 's3-hepsi', yer: '~ADIMLAR[1]', yazi: DON[0], iyi: true}, {hata: null, neden: 'evler alanı \\[\\["', ad: 's3-tirnakli', yer: '~push', yazi: 'Number(b[0])', iyi: true}, {hata: null, neden: 'ev sayısı 0', ad: 's3-koymadin', yer: '~k.evler =', yazi: 'k.evler.push([ ... ]);', iyi: true}, {hata: null, neden: 'ev sayısı 3', ad: 's3-duz', yer: '~k.evler', yazi: 'k.evler.push([ ... ]);', iyi: true},
        {hata: null, neden: 'evler alanı \\[\\[.*null', ad: 's3-bol', yer: '~split', yazi: 'k.ev.split(" ")'}, {hata: null, neden: 'evler boş dizi', kod: 'k\\.evler\\s*=', ad: 's3-ici', yer: '~k.evler =', yazi: 'k.evler = [];', iyi: true}, {hata: null, neden: 'ev alanı hâlâ', ad: 's3-silmedin', yer: '~2: function', yazi: 'delete k.ev;', iyi: true}, {neden: 'satırda hata', ad: 's3-gizli'}, {hata: null, neden: 'yazdı|değişti', ad: 's3-izle'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! İş bitince numara bir artıyor, tırtıl sıradaki gişeye geçiyor. Onsuz döngü hiç bitmez.'], i: [['@0:numara', 'fare', '13:no++']]},
    'dokun-yakin': {c: ['Bu satır numarayı okuyor, ama değiştirmiyor. Numarayı büyüten satırı ara.'], i: [['@0:büyüten', 'odak', [10, 11, 12, 13, 14]]]},
    'dokun-uzak': {c: ['Orada sıra ilerlemiyor. Döngünün içine bak, numarayı büyüten satır hangisi?'], i: [['@0:döngünün', 'odak', [10, 11, 12, 13, 14]]]},
    // 1: tek adımlık taşıma
    's1-dogru': {c: ['Elli altın yeni cüzdanda! Üç kez çalıştırsan da elli kalıyor, damga işini yapıyor.'], i: [['@0', 'kutla', 'sohbet'], ['@0:elli', 'fare', 'defter']]},
    's1-ayni': {c: ['Kod cüzdanı arıyor, ama daha kuran yok. Birinci sürümse cüzdanı kur, altını içine koy.'], i: [['@0:birinci', 'isaret', '5:']]},
    's1-don': {c: ['Kaydı geri vermiyorsun, dışarıdaki kod boş elle kalıyor. Fonksiyonun sonunda kaydı döndür.'], i: [['@0', 'isaret', '$yer']]},
    's1-numara': {c: ['Eski kayıtta numara hiç yok, bu soru tutmaz. Üst satırda hazırladığın sürüm kutusuna sor.'], i: [['@0', 'isaret', '$yer'], ['@0:üst', 'fare', '3:surum']]},
    's1-esit': {c: ['Tek eşittir sormaz, koyar. Sormak için üç eşittir yaz.'], i: [['@0', 'isaret', '$yer']]},
    's1-tirnak': {c: ['Tırnaklı bir, yazı olan birdir. Sürüm ise sayı. Tırnakları kaldır.'], i: [['@0', 'isaret', '$yer']]},
    's1-sira': {c: ['Altını sildikten sonra okuyorsun, elde bir şey kalmıyor. Silme satırını cüzdanın altına taşı.'], i: [['@0', 'isaret', '$yer']]},
    's1-kutu': {c: ['Ortada para diye bir cüzdan yok, içine bir şey konmaz. Cüzdanı süslü parantezle bir kerede kur.'], i: [['@0', 'isaret', '$yer']]},
    's1-ters': {c: ['Şart ters, eski kayıt içeri giremiyor. Taşınacak olan birinci sürüm.'], i: [['@0', 'isaret', '$yer']]},
    's1-elmas': {c: ['Altın yerine geçti! Elmasın yeri ise boş. Cüzdanı kurarken elmasa sıfır koy.'], i: [['@0:elmasın', 'fare', 'sohbet'], ['@0:cüzdanı', 'isaret', '$yer']]},
    's1-yerel': {c: ['İki sayısını kendi kutuna yazdın, kayda değil. Deftere giden kayıt, damgayı onun üstüne vur.'], i: [['@0', 'isaret', '$yer'], ['@0:deftere', 'fare', 'defter']]},
    's1-damga': {c: ['Altın taşındı! Ama damga yok, yarın bir daha taşınır ve sıfırlanır. İş bitince sürümü iki yap.'], i: [['@0:damga', 'fare', 'defter'], ['@0:iş', 'isaret', '$yer']]},
    's1-bosalt': {c: [J('Eski altının içini boşalttın, ama adı hâlâ kayıtta duruyor. Onu delete ile bütünüyle kaldır.')], i: [['@0:hâlâ', 'fare', 'defter'], ['@0:onu', 'isaret', '$yer']]},
    's1-silmedin': {c: ['Altın cüzdanda! Ama eskisi de yerinde duruyor. İki ayrı para olmasın, eski alanı sil.'], i: [['@0:eskisi', 'fare', 'defter'], ['@0:iki', 'isaret', '$yer']]},
    's1-hep': {c: ['İlk taşıma güzel! Ama her girişte yeniden taşıyorsun, altın sıfıra düşüyor. Taşımayı birinci sürüm şartının içine al.'], i: [['@0:sıfıra', 'fare', 'defter'], ['@0:taşımayı', 'isaret', '$yer']]},
    's1-bozuk': {c: ['Kodun şimdi doğru! Ama eski denemen defterdeki kaydı bozmuş. Dünyayı sıfırla ya da Ben göstereyim düğmesine bas, sonra yeniden çalıştır.'], i: [['@0:defterdeki', 'fare', 'defter']]},
    's1-hata': {c: ['Kod çalışırken durdu, nedeni kırmızı yazıda. Kodunda bir şey bulamazsan dünyayı sıfırla, eski denemen defteri bozmuş olabilir.'], i: [['@0:nedeni', 'fare', 'hata'], ['@0:eski', 'fare', 'defter']]},
    's1-gizli': {c: ['Defterindeki taşınmış kayıtta sorun çıkmadı, ama taze bir eski kayıtta kod duruyor. Denetimin yazdığı satıra bak.'], i: [['@0:defterindeki', 'fare', 'defter'], ['@0:denetimin', 'fare', 'denetim']]},
    's1-izle': {c: ['Elli altın, sıfır elmas görünmeli. Cüzdana koyduğun değerlere bir daha bak.'], i: [['@0:elli', 'fare', 'sohbet']]},
    's1-ipucu': {c: ['Odunu hatırla. Depoyu kurduk, yerdekini sildik, damgayı vurduk. Burada depo yerine para, odun yerine altın var.'], i: [['@0:depoyu', 'fare', 'gorev']]},
    's1-ipucu2': {c: ['Sürüm bir mi diye sor. Süslü parantezin içine üç satır gelecek. Cüzdanı kur, eskiyi sil, numarayı iki yap.'], i: [['@0:sürüm', 'fare', '3:surum'], ['@0:süslü', 'isaret', '5:']]},
    's1-goster': {gosteri: true, kod: B1, ortam: ESKI1, c: [
      ['Yalnız birinci sürümü taşıyorum. Cüzdanı kur, eskiyi sil, damgayı vur.', null, 0.2], ['Çalıştırıyorum. Bir daha. Altın hep elli!', null, 0.3],
    ], i: [['@0:taşıyorum', 'ekle', 4, [...ic(BLOK(EGER1, PARA1, SIL1, NO1)), ''].join('\n')], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:bir', 'tikla', 'calistir'], ['@1:altın', 'fare', 'sohbet'], ['@1:elli', 'kutla', 'sohbet']]},
    // 2: neden zincir
    's2-ayri': {c: ['Bugün dört fonksiyon eder. Altıncı sürüm gelince hepsini yeniden yazarsın. Daha az yoranı var.']},
    's2-dogru': {c: ['Evet! Her sürümde yalnız bir küçük adım eklersin. Kayıt ne kadar geride olsa da yolu bulur.']},
    's2-sil': {c: ['En sadık oyuncun döndüğünde her şeyini kaybetmiş olur. Onu da bugüne getiren bir yol seç.']},
    's2-ipucu': {c: ['Altıncı sürümü düşün. O gün kaç yeni fonksiyon yazman gerekir? En azını iste.']},
    // 3: zincir
    's3-dogru': {c: ['Kayıt iki adımı da sırayla geçti, bugüne geldi! Yarın dördüncü sürüm çıkarsa, tek bir adım eklemen yeter.'], i: [['@0', 'kutla', 'sohbet'], ['@0:bugüne', 'fare', 'defter']]},
    's3-ayni': {c: ['Adımlar rafta duruyor, ama çalıştıran yok. Kaydı bugünkü sürüme getiren döngüyü kur.'], i: [['@0:adımlar', 'fare', '3:ADIMLAR'], ['@0:kaydı', 'isaret', '19:']]},
    's3-bospar': {c: ['Adımı çağırdın, ama eline kaydı vermedin. Parantezin içine kaydı yaz.'], i: [['@0', 'isaret', '$yer']]},
    's3-parantez': {c: ['Adımı raftan aldın, ama çalıştırmadın. Yanına, içinde kayıt olan bir parantez koy.'], i: [['@0', 'isaret', '$yer']]},
    's3-nokta': {c: ['Noktadan sonra yazınca, o adda bir adım aranır. Numarayla almak için köşeli parantez kullan.'], i: [['@0', 'isaret', '$yer']]},
    's3-esit': {c: ['Bir tur fazla dönüyorsun, üçüncü adım rafta yok. Küçüktür yeter, eşittiri kaldır.'], i: [['@0', 'isaret', '$yer']]},
    's3-erken': {c: ['Numara adımdan evvel artıyor, birinci adım atlanıyor. İki satırın yerini değiştir.'], i: [['@0', 'isaret', '$yer']]},
    's3-if': {c: ['Eğer bir kez sorar, kayıt da bir adım gidip duruyor. Bugüne gelene kadar sürsün istiyorsan döngü kur.'], i: [['@0', 'isaret', '$yer']]},
    's3-dongu': {c: ['İkinci adım hazır! Ama onu çağıran yok. Taşıyan fonksiyonda, bugünkü sürüme kadar dönen döngüyü kur.'], i: [['@0:taşıyan', 'isaret', '$yer']]},
    's3-adim': {c: ['Döngü dönüyor! Ama ikinci adım evler listesini kurmuyor. İlk işi boş bir liste olsun.'], i: [['@0:ikinci', 'isaret', '$yer']]},
    's3-evsiz': {c: ['Evi olan oyuncu tamam! Evi olmayanda ise bölünecek yazı yok, kod duruyor. Bölmeden ev var mı diye sor.'], i: [['@0:bölmeden', 'isaret', '$yer']]},
    's3-hepsi': {c: ['Adımları elle sıraladın, ikinci sürümdeki de birinciden geçiyor ve parası siliniyor. Kaydın kendi numarasından başlayan bir döngü kur.'], i: [['@0', 'isaret', '$yer']]},
    's3-tirnakli': {c: ['Ev listeye girdi! Ama sayılar tırnaklı, hâlâ birer yazı. Her parçayı sayıya çevir.'], i: [['@0:sayılar', 'fare', 'defter'], ['@0:her', 'isaret', '$yer']]},
    's3-koymadin': {c: ['Boş liste hazır! Ama ev içine hiç girmedi. Yazıyı böl, üç sayıyı bir liste yap, içine ekle.'], i: [['@0:yazıyı', 'isaret', '$yer']]},
    's3-duz': {c: ['Sayılar evler listesine tek tek dağılmış. Bir ev, üç sayılık bir listedir. Üçünü kendi köşeli parantezine al.'], i: [['@0:sayılar', 'fare', 'defter'], ['@0:üçünü', 'isaret', '$yer']]},
    's3-bol': {c: ['Yazı boşluklarından bölünmemiş. Tırnakların arasında tek bir boşluk olmalı.'], i: [['@0', 'isaret', '$yer']]},
    's3-ici': {c: ['Evi olan tamam! Evi olmayanda evler listesi hiç doğmuyor. Boş listeyi şartın üstüne taşı.'], i: [['@0:boş', 'isaret', '$yer']]},
    's3-silmedin': {c: ['Ev listeye geçti! Eski ev alanı ise hâlâ kayıtta. Adımın sonunda onu sil.'], i: [['@0:eski', 'isaret', '$yer']]},
    's3-sonsuz': {c: ['Döngü hiç bitmedi, numara hep aynı kaldı. Adımdan sonra kaydın numarasını bir artır.'], i: [['@0', 'isaret', '$yer']]},
    's3-bozuk': {c: ['Kodun şimdi doğru! Eski denemen ise kaydı yarım taşıyıp üç damgası vurmuş, kod ona dokunmuyor. Dünyayı sıfırla ya da Ben göstereyim düğmesine bas, sonra yeniden çalıştır.'], i: [['@0:üç', 'fare', 'defter']]},
    's3-hata': {c: ['Kod çalışırken durdu, nedeni kırmızı yazıda. Kodunda bir şey bulamazsan dünyayı sıfırla, eski denemen defteri bozmuş olabilir.'], i: [['@0:nedeni', 'fare', 'hata'], ['@0:eski', 'fare', 'defter']]},
    's3-gizli': {c: ['Defterindeki taşınmış kayıtta sorun çıkmadı, ama taze bir eski kayıtta kod duruyor. Denetimin yazdığı satıra bak.'], i: [['@0:defterindeki', 'fare', 'defter'], ['@0:denetimin', 'fare', 'denetim']]},
    's3-izle': {c: ['Sürüm üç, altın elli, bir ev görünmeli. Defterdeki kayda bak, hangi alan yerinde değil?'], i: [['@0:sürüm', 'fare', 'sohbet'], ['@0:defterdeki', 'fare', 'defter']]},
    's3-ipucu': {c: ['Tırtılı hatırla. Numara üçe gelene kadar döngü dönüyor, numarasındaki işi yaptırıyor, sonra bir artırıyordu.'], i: [['@0:numara', 'isaret', '19:']]},
    's3-ipucu2': {c: ['İkinci adım boş bir listeyle başlasın. Ev varsa boşluklarından böl, üç sayıyı bir liste olarak ekle. Sonunda evi sil.'], i: [['@0:ikinci', 'isaret', '11:']]},
    's3-goster': {gosteri: true, kod: B3, ortam: ESKI3, c: [
      ['Döngüyü kuruyorum. Sıradaki adım çalışsın, numara artsın.', null, 0.2], ['İkinci adıma geçiyorum. Boş liste, ev varsa böl, sayıya çevir, ekle. Eskiyi sil.', null, 0.3], ['Çalıştırıyorum. Üçüncü sürüm, bir ev!', null, 0.3],
    ], i: [
      ['@0:kuruyorum', 'ekle', 18, [...ic(DON), ''].join('\n')], ['@1:geçiyorum', 'degistir', 11, NOT, ic(EV2, 2).join('\n').trim()], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:üçüncü', 'fare', 'sohbet'], ['@2:ev', 'kutla', 'sohbet'],
    ]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-hata', DEG(C1, 'kayit.altin || 0', 'kayit.para.elmas || 0')], ['s1-numara', DEG(C1, EGER1, 'if (kayit.surum === 1)')], ['s1-esit', DEG(C1, EGER1, 'if (surum = 1)')], ['s1-tirnak', DEG(C1, EGER1, 'if (surum === "1")')], ['s1-sira', G1(SIL1, PARA1, NO1)], ['s1-kutu', G1('kayit.para.altin = kayit.altin;', 'kayit.para.elmas = 0;', SIL1, NO1)],
      ['s1-ters', DEG(C1, EGER1, 'if (surum === 2)')], ['s1-elmas', G1('kayit.para = { altin: kayit.altin || 0 };', SIL1, NO1)], ['s1-yerel', G1(PARA1, SIL1, 'surum = 2;')], ['s1-damga', G1(PARA1, SIL1)], ['s1-bosalt', G1(PARA1, 'kayit.altin = null;', NO1)], ['s1-silmedin', G1(PARA1, NO1)], ['s1-hep', K1(PARA1, SIL1, NO1, '', 'return kayit;')],
      ['s1-gizli', DEG(C1, 'kayit.altin || 0', 'kayit.para.altin || 0')], ['s1-don', K1(...BLOK(EGER1, PARA1, SIL1, NO1))], ['s1-bozuk', C1], ['s1-izle', DEG(C1, 'JSON.parse(s.getString("profil"))', '{ altin: 5 }')], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [['s2-ayri', 0], ['s2-ipucu', [['ipucu']]], ['s2-sil', 2], ['s2-dogru', 1]],
    3: [
      ['s3-ayni', B3], ['s3-hata', DEG(C3, 'var b =', 'var d =')], ['s3-bospar', DEG(C3, '](kayit)', ']()')], ['s3-parantez', DEG(C3, '](kayit);', '];')], ['s3-nokta', DEG(C3, 'ADIMLAR[kayit.surum]', 'ADIMLAR.surum')], ['s3-esit', DEG(C3, '< SURUM', '<= SURUM')], ['s3-erken', K3(EV2, [DON[0], DON[1], DON[3], DON[2], DON[4]])], ['s3-if', DEG(C3, 'while (', 'if (')], ['s3-dongu', K3(EV2, [])], ['s3-adim', K3([NOT], DON)], ['s3-bozuk', C3],
      ['s3-hepsi', K3(EV2, ['ADIMLAR[1](kayit);', 'ADIMLAR[2](kayit);', 'kayit.surum = 3;'])], ['s3-evsiz', K3(['var b = k.ev.split(" ");', '', 'k.evler = [[Number(b[0]), Number(b[1]), Number(b[2])]];', 'delete k.ev;'], DON)], ['s3-tirnakli', DEG(C3, PUSH, 'k.evler.push(b);')], ['s3-koymadin', K3(['k.evler = [];', 'delete k.ev;'], DON)], ['s3-duz', DEG(C3, PUSH, 'k.evler.push(Number(b[0]), Number(b[1]), Number(b[2]));')], ['s3-bol', DEG(C3, 'split(" ")', 'split(",")')],
      ['s3-ici', K3([...BLOK('if (k.ev)', 'var b = k.ev.split(" ");', '', 'k.evler = [[Number(b[0]), Number(b[1]), Number(b[2])]];'), '', 'delete k.ev;'], DON)], ['s3-silmedin', K3(EV2.slice(0, -2), DON)], ['s3-sonsuz', K3(EV2, [DON[0], DON[1], DON[2], DON[4]])], ['s3-gizli', DEG(C3, 'var b =', 'var a =')], ['s3-izle', DEG(C3, 'k.altin || 0', '7')], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
