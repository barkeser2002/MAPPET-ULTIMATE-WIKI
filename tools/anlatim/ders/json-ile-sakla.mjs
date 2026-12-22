// 69. ders: nesneyi yazıya çevirip tek defter sayfasında saklamak. Sökülen dolap, koliye girmeyen kedi, buzdolabı listesinin fotoğrafı. Biçim: ../OKU.md
import {GIRIS, OZET, ders} from './sahne/arac.mjs';
const ic = (s, n = 1) => s.map((x) => (x ? '    '.repeat(n) + x : x)), F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'];
const DEG = (l, a, b) => l.map((x) => x.replace(a, () => b));
/** Okunuşu yazılan cümle: JSON "ceyson" */
const J = (m, ...ek) => [m, m.replace(/JSON/g, 'ceyson').replace(/stringify/g, 'stringifay').replace(/parse/g, 'pars').replace(/undefined/g, 'andifaynd').replace('object Object', 'obcekt obcekt'), ...ek];
// ---- 1. adım: nesneyi deftere koy ----
const SEV = 'p.send("Seviye: " + geri.seviye + ", görev: " + geri.gorevler.length);', SEV0 = 'p.send("Seviye: " + geri.seviye);', PROFIL = 'var profil = { seviye: 3, gorevler: ["kurt", "maden"] };';
const DEFTER = (nesne, yaz, oku, ...s) => F('main(c)', 'var p = c.getSubject(),', '    s = p.getStates();', '', ...[nesne].flat(), '', yaz, '', oku, '', ...s);
const YAZ1 = 's.setString("profil", JSON.stringify(profil));', OKU1 = 'var geri = JSON.parse(s.getString("profil"));';
const K1 = (yaz, oku, son = SEV) => DEFTER(PROFIL, yaz, oku, son), B1 = K1('s.setString("profil", profil);', 'var geri = s.getString("profil");', SEV0), C1 = K1(YAZ1, OKU1);
// ---- 3. adım: evler ----
const SON3 = ['var ev = evler[parca[1]];', '', 'if (!ev)', '{', '    p.send("§cBöyle bir evin yok.");', '    return;', '}', '', 'p.setPosition(ev.x, ev.y, ev.z);', 'p.send("§aEve döndün: " + parca[1]);'];
const KOY3 = 'evler[parca[2]] = { x: pos.x, y: pos.y, z: pos.z };', YAZ3 = 'evleriYaz(p, evler);', SOY3 = 'p.send("§aEv kaydedildi: " + parca[2]);';
const K3 = (kaydet = [KOY3, YAZ3, SOY3], son = SON3) => [...F('evleriOku(p)', 'var yazi = p.getStates().getString("evler");', '', 'return yazi ? JSON.parse(yazi) : {};'), '', ...F('evleriYaz(p, evler)', 'p.getStates().setString("evler", JSON.stringify(evler));'), '',
  ...F('main(c)', 'var p = c.getSubject(),', '    parca = String(c.getValue("message")).split(" ");', '', 'if (parca[0] !== "!ev") return;', '', 'c.cancel();', '', 'var evler = evleriOku(p),', '    pos = p.getPosition();', '', 'if (parca[1] === "kaydet")', '{', ...ic([...kaydet, 'return;']), '}', '', ...son)];
const N1 = '// parca[2] adıyla kaydet', N2 = '// parca[1] adlı eve ışınla', B3 = K3([N1], [N2]), C3 = K3();
/** Yazılışı baştan sona doğru kod (boşluklar serbest): eski bir deneme defteri bozduysa "kodun doğru" demeden buna bakılır */
const TAM3 = `^\\s*${C3.map((x) => x.trim().replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')).filter(Boolean).join('\\s*')}\\s*$`;
// ---- Örnekler: köpek ve market ----
const KOPEK = ['var kopek = {', '    ad: "Karabaş",', '    yas: 4,', '    oyuncak: ["top", "kemik"]', '};'], HAV = 'p.send("Köpeğin: " + geri.ad);';
const KOP = DEFTER(KOPEK, 's.setString("kopek", kopek);', 'var geri = s.getString("kopek");', HAV);
const FIYAT = (oku, ...yaz) => F('main(c)', 'var s = c.getSubject().getStates(),', '    parca = String(c.getValue("message")).split(" ");', '', 'var yazi = s.getString("raf"),', `    raf = ${oku};`, '', 'raf[parca[1]] = Number(parca[2]);', ...yaz, '', 'c.send("§aYazıldı: " + parca[1]);');
const VARSA = 'yazi ? JSON.parse(yazi) : {}', FYAZ = 's.setString("raf", JSON.stringify(raf));';
// ---- Dünya: kamp çadırı ve maden ----
const KUTU = (blok, [x1, x2], [y1, y2], [z1, z2]) => { const l = []; for (let x = x1; x <= x2; x++) for (let y = y1; y <= y2; y++) for (let z = z1; z <= z2; z++) l.push([...[blok].flat().slice(0, 1), x, y, z, ...[blok].flat().slice(1)]); return l; };
const YUN = ['wool', 14], CADIR = [...KUTU(YUN, [1, 1], [64, 64], [5, 7]), ...KUTU(YUN, [5, 5], [64, 64], [5, 7]), ...KUTU(YUN, [2, 2], [65, 65], [5, 7]), ...KUTU(YUN, [4, 4], [65, 65], [5, 7]), ...KUTU(YUN, [3, 3], [66, 66], [5, 7]), ['chest', 3, 64, 7, 2], ['netherrack', -1, 63, 5], ['fire', -1, 64, 5]];
const MADEN = [...KUTU('stone', [-9, -3], [64, 67], [11, 13]), ...[['diamond_ore', -6, 65], ['gold_ore', -7, 66], ['iron_ore', -5, 66], ['coal_ore', -4, 65], ['redstone_ore', -7, 64], ['diamond_ore', -8, 65], ['coal_ore', -5, 64]].map(([b, x, y]) => [b, x, y, 11])];
const DEFT = {defterGoster: true}, KOPEKLI = {...DEFT, varliklar: [['wolf', 1.6, 4.2]]}, KAMP = {...DEFT, tetik: 'sohbet', mesaj: '!ev kaydet kamp', varliklar: [], bloklar: [...CADIR, ...MADEN], yerler: [['Madene yürü', -5.5, 8.5, 0]], kontrol: ['yuru']}, MARKET = {...DEFT, tetik: 'sohbet', mesaj: '!fiyat elma 5'};
// ---- Tahta: camlı duvar, dolap, koli ----
const DOLAP = (x, z) => [0, 1, 2].flatMap((y) => [0, 1, 2].map((i) => ['bookshelf', x + i, 64 + y, z]));
const EV = [...KUTU('air', [-9, 9], [64, 73], [1, 14]), ...KUTU('planks', [-9, 9], [63, 63], [7, 13]), ...KUTU('quartz_block', [-9, 9], [64, 69], [11, 11]), ...KUTU('stonebrick', [-9, 9], [64, 64], [7, 7]), ...KUTU('log', [-1, 1], [64, 66], [7, 7]), ...KUTU('air', [0, 0], [64, 65], [7, 7])];
const BOS = (l) => l.map(([, ...y]) => ['air', ...y]), D1 = DOLAP(2, 5), D2 = DOLAP(-4, 8), TOZ = (an, x, z) => [an, 'cloud', x, 65, z, 14, 0.7, 0.04];

export default ders({
  slug: 'json-ile-sakla', no: 69, seviye: 'zor', baslik: 'JSON ile sakla',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: C3, ortam: KAMP, duzen: 'oyun', on: 0.9, art: 1, c: [
      'Burası kampım. Adını yazıp ev olarak kaydediyorum.',
      ['Madene yürüyorum. Burayı da kaydediyorum.', null, 0.3],
      ['Tek komutla kampa döndüm! İki ev de defterin aynı satırında duruyor.', null, 0.3],
    ], i: [['@0:adını', 'sohbetyaz', '!ev kaydet kamp'], ['@1', 'panelbas', 'yer/0'], ['@1:kaydediyorum', 'sohbetyaz', '!ev kaydet maden'], ['@2:tek', 'sohbetyaz', '!ev kamp'], ['@2:iki', 'fare', 'defter'], ['@2:duruyor', 'kutla', 'defter']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: DEFT, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Bugüne kadar defterin her sayfasına tek bir şey koydun. Bu derste koca bir nesne koyacaksın.',
      'Nesneyi yazıya çevirip geri açacağız. Sonra bir oyuncunun bütün evlerini tek sayfada tutacağız.',
    ], perde: {gorsel: GIRIS(69, 'Zor', 'JSON ile sakla', [['Nesneyi yazıya çevir', '@1:nesneyi'], ['Yazıdan geri aç', '@1:geri'], ['Bütün evler tek sayfada', '@1:bütün']])}},
    {ad: 'sayfa', kisim: 'anlat', bolum: 'On beş sayfa', gosteri: true, adim: 1, kod: B1, ortam: DEFT, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Defter yalnız iki şey bilir, sayı ve yazı. Bir evin yeri üç sayı, yani üç sayfa.',
      'Beş evin olsa on beş sayfa eder. Adlarını uydurmak da, karıştırmamak da sana kalır.',
      'Oysa hepsi tek bir nesneye sığıyor. Keşke onu olduğu gibi deftere koyabilsek!',
    ], perde: {gorsel: [
      ...[0, 1, 2, 3, 4].flatMap((e) => ['x', 'y', 'z'].map((k, i) => ({t: 'buyuk', x: 250 + i * 480, w: 460, y: 60 + e * 150, yazi: `ev${e + 1}_${k}`, punto: 96, kod: true, r: ['mavi', 'yesil', 'turuncu', 'mor', 'sari'][e], an: e ? `@1:beş+${(e - 1) * 9 + i * 3}` : `@0:üç+${i * 8}`, son: '@2-6'}))),
      {t: 'buyuk', y: 860, yazi: '3 sayfa', punto: 130, r: 'mavi', an: '@0:sayfa', son: '@1:on-4'}, {t: 'buyuk', y: 860, yazi: '15 sayfa!', punto: 130, r: 'pembe', an: '@1:on', son: '@2-6'}, {t: 'buyuk', y: 300, yazi: 'Defter: sayı ve yazı', punto: 130, r: 'sari', an: 6, son: '@0:üç-6'},
      {t: 'kod', x: 260, y: 130, w: 1400, punto: 66, r: 'yesil', goster: '@2', an: '@2', satirlar: ['var evler = {', '    kamp:  { x: 5, y: 64, z: 5 },', '    maden: { x: 4, y: 64, z: 9 },', '    liman: { x: 90, y: 62, z: 7 }', '};']}, {t: 'buyuk', y: 860, yazi: 'Tek nesne', punto: 130, r: 'yesil', an: '@2:tek'},
    ]}},
    {ad: 'kopek', kisim: 'anlat', bolum: 'Kaybolan köpek', gosteri: true, adim: 1, kod: KOP, ortam: KOPEKLI, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Deneyelim. Köpeğim Karabaş, adı, yaşı, oyuncakları tek nesnede. Olduğu gibi deftere koyuyorum.',
      J('Çalıştırıyorum. Köpeğin adı undefined oldu, defterde de object Object yazıyor!', 0.2),
      'Kırmızı hata da çıkmadı. Defter nesneyi yazı sandı ve içindeki her şey kayboldu.',
    ], i: [
      ['@0:karabaş', 'fare', '7:Karabaş'], ['@0:yaşı', 'fare', '8:yas'], ['@0:oyuncakları', 'fare', '9:oyuncak'], ['@0:deftere', 'fare', '12:kopek);'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:adı', 'fare', 'sohbet'], ['@1:defterde', 'fare', 'defter'], ['@1:defterde', 'isaret', 'defter', '@2:defter'],
      ['@2:nesneyi', 'fare', '12:setString'], ['@2:nesneyi', 'odak', [12]],
    ]},
    {ad: 'dolap', kisim: 'anlat', bolum: 'Sök ve kur', gosteri: true, adim: 1, kod: KOP, ortam: KOPEKLI, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Yeni dolabın bu kapıdan geçmez. Sökersin, parçaları bir koliye dizersin.',
      'Koli kapıdan geçer. İçeride kurma kâğıdına bakar, dolabı yeniden kurarsın.',
      J('Nesne de böyle. Sökülünce düz bir yazı olur, deftere sığar. Bu yazı biçiminin adı JSON.'),
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 40, w: 1740, h: 760, ad: 'Taşınma', gir: 2, bak: [[0, 0.5, 0.6, 0, 5, 2.2]], canlilar: [{tur: 'villager', x: 0.4, z: 4.8, yon: -100, yol: [['@1', 0.5, 5.2], ['@1:geçer', 0.5, 8.4], ['@1:içeride', -0.6, 8.8]]}],
        ek: [[0, [...EV, ...D1]], ...D1.map((b, i) => [`@0:sökersin+${(8 - i) * 3}`, BOS([b])]).reverse(), ['@0:koliye', [['chest', 3, 64, 5, 2]]], ['@1', [['air', 3, 64, 5], ['chest', 0, 64, 6, 2]]], ['@1:geçer', [['air', 0, 64, 6], ['chest', 0, 64, 7, 2]]], ['@1:içeride', [['air', 0, 64, 7], ['chest', -3, 64, 8, 2]]], ['@1:dolabı', [['air', -3, 64, 8]]], ...D2.map((b, i) => [`@1:dolabı+${2 + i * 4}`, [b]])],
        parcacik: [TOZ('@0:sökersin', 3.5, 4.6), TOZ('@0:sökersin+14', 3.5, 4.6), TOZ('@0:koliye', 3.5, 4.8), TOZ('@1:dolabı', -2.5, 7.6), TOZ('@1:kurarsın', -2.5, 7.6)]},
      ...[['Dolap kapıdan geçmez', 6, '@0:sökersin', 'pembe'], ['Sök, koliye diz', '@0:sökersin', '@1', 'turuncu'], ['Koli geçer', '@1', '@1:içeride', 'sari'], ['Kâğıda bak, yeniden kur', '@1:içeride', '@2', 'yesil'], ['nesne → JSON yazısı', '@2', undefined, 'mavi']].map(([yazi, an, son, r]) => ({t: 'buyuk', x: 90, w: 1740, y: 850, yazi, punto: 124, r, an, son})),
    ]}},
    {ad: 'emirler', kisim: 'anlat', gosteri: true, adim: 1, kod: KOP, ortam: KOPEKLI, duzen: 'tahta', on: 0.4, art: 1, c: [
      J('Söken emir JSON stringify. Eline tırnaklı, süslü parantezli tek bir yazı verir. Hiçbir bilgi eksilmez.'),
      J('Kuran emir JSON parse. O yazıyı okur, sana yeniden nesne verir. Artık içinden adı isteyebilirsin.'),
    ], perde: {gorsel: [
      {t: 'kod', x: 435, y: 50, w: 1050, punto: 74, r: 'turuncu', an: 6, satirlar: ['JSON.stringify(kopek)']}, {t: 'buyuk', x: 260, w: 1400, y: 255, yazi: '\'{"ad":"Karabaş","yas":4}\'', punto: 82, kod: true, r: 'sari', an: '@0:eline', alt: 'sökülmüş: düz bir yazı', altAn: '@0:tek'},
      {t: 'kod', x: 546, y: 560, w: 828, punto: 74, r: 'yesil', an: '@1', goster: '@1', satirlar: ['JSON.parse(yazi)']}, {t: 'buyuk', x: 260, w: 1400, y: 765, yazi: '{ ad: "Karabaş", yas: 4 }', punto: 82, kod: true, r: 'mavi', an: '@1:yeniden', alt: 'kurulmuş: yine nesne', altAn: '@1:artık'},
    ]}},
    {ad: 'canli1', kisim: 'anlat', gosteri: true, adim: 1, kod: KOP, ortam: KOPEKLI, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Karabaş’a dönelim. Deftere yazarken söküyorum.', null, 0.2],
      ['Defterden okurken kuruyorum.', null, 0.2],
      ['Çalıştırıyorum. Karabaş geri geldi! Defterde de bütün bilgisi okunuyor.', null, 0.2],
      ['Listesi de sağlam. Oyuncaklarını sayıyorum, iki.', null, 0.2],
    ], i: [
      ['@0:söküyorum', 'degistir', 12, 'kopek);', 'JSON.stringify(kopek));'], ['@1:kuruyorum', 'degistir', 14, 's.getString("kopek")', 'JSON.parse(s.getString("kopek"))'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:geri', 'fare', 'sohbet'], ['@2:defterde', 'fare', 'defter'], ['@2:okunuyor', 'kutla', 'defter'],
      ['@3:sağlam', 'degistir', 16, '"Köpeğin: " + geri.ad', '"Oyuncak: " + geri.oyuncak.length'], ['@3:sayıyorum', 'tikla', 'calistir'], ['@3:iki', 'fare', 'sohbet'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu oyuncunun profili de deftere girerken kayboluyor. Yazarken sök, okurken kur.',
      'Sonra sohbete seviyeyi ve görev sayısını yaz. O sayı, görev listesinin uzunluğu.',
    ], i: [['@0:profili', 'fare', '6:profil'], ['@0:yazarken', 'fare', '8:profil);'], ['@0:yazarken', 'isaret', '8:s.setString("profil", profil);'], ['@0:okurken', 'fare', '10:s.getString'], ['@0:okurken', 'isaret', '10:s.getString("profil")'], ['@1:seviyeyi', 'fare', '12:geri.seviye'], ['@1:görev', 'fare', 'gorev']]},
    // ---- Ne kaybolur ----
    {ad: 'soru', bolum: 'Ne kaybolur', soru: 2, duzen: 'soru', c: ['Kısa bir soru. Bu kılıç sökülüp yeniden kuruluyor. Hangi parçası geri gelmez?']},
    {ad: 'kedi', kisim: 'anlat', gosteri: true, adim: 1, kod: C1, ortam: DEFT, duzen: 'tahta', on: 0.5, art: 1, c: [
      'Taşınırken kedini koliye koymazsın. Adını bir kenara yazar, eve varınca çağırırsın.',
      'Oyuncu da böyledir. Oyunda canlı duran biridir, yazıya dönüşmez. Nesnene kendisini değil, adını koy.',
      'Eşyanın da kimliğini koy. Okurken o kimlikle yenisini yaparsın.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 40, w: 1740, h: 760, ad: 'Taşınma', gir: 2, gizle: '@1-4', bak: [[0, 0.5, 1, 0, 5, 2]], ek: [[0, [...EV, ['chest', 2, 64, 5, 2], ['chest', 3, 64, 5, 2], ...D2]]], canlilar: [{tur: 'ocelot', x: 1, z: 4.6, yon: 160, ad: 'Pamuk', yol: [['@0:çağırırsın', 0.5, 5.6], ['@0:çağırırsın+24', 0.5, 8.4]]}, {tur: 'villager', x: -1.6, z: 5, yon: 150, bit: '@0:eve'}, {tur: 'villager', x: -1.6, z: 8.8, yon: 150, bas: '@0:eve'}]},
      {t: 'buyuk', x: 90, w: 1740, y: 850, yazi: 'Kedi koliye girmez', punto: 124, r: 'pembe', an: '@0:koliye', son: '@0:adını'}, {t: 'buyuk', x: 90, w: 1740, y: 850, yazi: 'Adını yaz: "Pamuk"', punto: 124, r: 'yesil', an: '@0:adını', son: '@1-4'},
      {t: 'duzelt', x: 370, y: 130, w: 1180, punto: 60, baslik: 'Oyuncu', yanlis: '{ sahip: p }', dogru: '{ sahip: p.getName() }', an: '@1', goster: '@1', duzelt: '@1:adını'},
      {t: 'buyuk', y: 640, yazi: 'Oyunda canlı duruyor', punto: 120, r: 'sari', an: '@1:canlı', son: '@1:nesnene-2'}, {t: 'buyuk', y: 640, yazi: 'Adını sakla', punto: 120, r: 'yesil', an: '@1:adını', son: '@2-4'},
      {t: 'duzelt', x: 370, y: 560, w: 1180, punto: 60, baslik: 'Eşya', yanlis: '{ odul: esya }', dogru: '{ odul: "minecraft:apple" }', an: '@2', goster: '@2', duzelt: '@2:kimliğini'},
    ]}},
    // ---- Oku, değiştir, yaz ----
    {ad: 'foto', kisim: 'anlat', bolum: 'Oku, değiştir, yaz', gosteri: true, adim: 1, kod: C1, ortam: DEFT, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Buzdolabında alışveriş listesi asılı. Fotoğrafını çektin, süt lazım diye fotoğrafın üstüne yazdın.',
      'Dolaptaki kâğıtta süt var mı? Yok. Alışverişe giden kişi sütsüz döner.',
      'Defterden okuduğun nesne de bir fotoğraftır. Oku, değiştir, sonra geri yaz. Üçü hep birlikte.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 150, y: 90, w: 760, baslik: 'Buzdolabında', gir: 4, isler: [['Ekmek', 8], ['Yumurta', 14], ['Süt', '@2:geri']]}, {t: 'kagit', x: 1010, y: 90, w: 760, baslik: 'Fotoğrafta', gir: '@0:fotoğrafını', isler: [['Ekmek', '@0:fotoğrafını'], ['Yumurta', '@0:fotoğrafını+4'], ['Süt', '@0:yazdın']]},
      {t: 'buyuk', x: 150, w: 760, y: 580, yazi: 'Süt yok', punto: 110, r: 'pembe', an: '@1:yok', son: '@2:geri'}, {t: 'buyuk', x: 1010, w: 760, y: 590, yazi: 'Süt burada kaldı', punto: 80, r: 'sari', an: '@1:süt', son: '@2-4'},
      {t: 'buyuk', y: 790, yazi: 'Oku', punto: 140, r: 'mavi', an: '@2:oku#2', son: '@2:değiştir-2'}, {t: 'buyuk', y: 790, yazi: 'Oku, değiştir', punto: 140, r: 'sari', an: '@2:değiştir', son: '@2:geri-2'}, {t: 'buyuk', y: 790, yazi: 'Oku, değiştir, yaz', punto: 140, r: 'yesil', an: '@2:geri'},
    ]}},
    {ad: 'ilk', kisim: 'anlat', bolum: 'Boş sayfa', gosteri: true, adim: 3, kod: FIYAT('JSON.parse(yazi)'), ortam: MARKET, duzen: 'esit', on: 0.5, art: 1.6, c: [
      ['Köyün marketi, raftaki fiyatları tek sayfada tutsun. Elma beş altın diye yazıyorum. Kırmızı hata!', null, 0.2],
      ['Defter ilk gün bomboş. Boş koliden dolap kurulmaz. Yazı varsa kur, yoksa boş bir nesne ver.', null, 0.2],
    ], i: [['@0:elma', 'sohbetyaz', '!fiyat elma 5'], ['@0:hata', 'fare', 'hata'], ['@1:ilk', 'fare', 'defter'], ['@1:boş', 'fare', '7:JSON.parse'], ['@1:yazı', 'degistir', 7, 'JSON.parse(yazi)', VARSA], ['@1:nesne', 'etiket', '7:{}', 'boş nesne', 'yesil', '@son']]},
    {ad: 'unut', kisim: 'anlat', gosteri: true, adim: 3, kod: FIYAT(VARSA), ortam: MARKET, duzen: 'esit', on: 0.4, art: 1, c: [
      ['Yeniden yazıyorum. Yazıldı diyor, ama defter hâlâ boş! Yalnız fotoğrafa yazmışız.', null, 0.2],
      ['Geri yazan satırı ekliyorum. Elma deftere geçti. Ok da iki altın olsun, o da aynı sayfaya girdi!', null, 0.3],
    ], i: [
      ['@0:yeniden', 'tikla', 'calistir'], ['@0:yazıldı', 'fare', 'sohbet'], ['@0:defter', 'fare', 'defter'], ['@0:yalnız', 'fare', '9:raf'], ['@1:geri', 'ekle', 9, '    ' + FYAZ], ['@1:ekliyorum', 'tikla', 'calistir'], ['@1:elma', 'fare', 'defter'], ['@1:ok', 'sohbetyaz', '!fiyat ok 2'], ['@1:aynı', 'fare', 'defter'], ['@1:girdi', 'kutla', 'defter'],
    ]},
    {ad: 'goz', kisim: 'anlat', gosteri: true, adim: 3, kod: FIYAT(VARSA, FYAZ), ortam: MARKET, duzen: 'tahta', on: 0.4, art: 1, c: [
      'İki ürünün yeri nasıl ayrıldı? Noktadan sonra yazdığın söz, olduğu gibi yerin adı olur.',
      'Köşeli parantez ise kutunun içine bakar. Kutuda elma varsa elma yeri açılır, ok varsa ok yeri.',
    ], perde: {gorsel: [
      {t: 'kod', x: 630, y: 60, w: 660, punto: 80, r: 'pembe', an: 6, satirlar: ['raf.ad = 5;']}, {t: 'buyuk', x: 260, w: 1400, y: 265, yazi: '{ ad: 5 }', punto: 100, kod: true, r: 'pembe', an: '@0:olduğu', alt: 'yerin adı hep "ad"', altAn: '@0:adı'},
      {t: 'kod', x: 608, y: 570, w: 704, punto: 80, r: 'yesil', an: '@1', goster: '@1', satirlar: ['raf[ad] = 5;']}, {t: 'buyuk', x: 260, w: 1400, y: 775, yazi: '{ elma: 5 }', punto: 100, kod: true, r: 'yesil', an: '@1:elma#2', son: '@1:ok-2'}, {t: 'buyuk', x: 260, w: 1400, y: 775, yazi: '{ elma: 5, ok: 2 }', punto: 100, kod: true, r: 'yesil', an: '@1:ok', alt: 'yerin adı kutudan', altAn: '@1:ok#2'},
    ]}},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 3, kod: B3, ortam: KAMP, duzen: 'kod', c: ['Küçük bir deneme. Bu, ev sisteminin başlangıcı. Evleri deftere gerçekten geçiren satır hangisi? Üstüne dokun.'],
      dokun: {dogru: ['10:p.getStates().setString("evler", JSON.stringify(evler));'], yakin: ['3:var yazi = p.getStates().getString("evler");', '5:return yazi ? JSON.parse(yazi) : {};'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Okuyan ve yazan fonksiyonlar hazır. Kaydet denince oyuncunun yerini, verdiği adla nesneye koy ve geri yaz.',
      'Yalnız ad gelince oyuncuyu o eve ışınla. Öyle bir ev yoksa söyle ve dur.',
    ], i: [['@0:okuyan', 'fare', '1:evleriOku'], ['@0:yazan', 'fare', '8:evleriYaz'], ['@0:kaydet', 'fare', '27:// parca[2]'], ['@0:kaydet', 'isaret', '27:' + N1], ['@1:ışınla', 'fare', '31:// parca[1]'], ['@1:ışınla', 'isaret', '31:' + N2], ['@1:söyle', 'fare', 'gorev']]},
    {ad: 'buyume', kisim: 'anlat', bolum: 'Koliyi şişirme', gosteri: true, adim: 3, kod: C3, ortam: KAMP, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Bir de uyarı. Koli büyüdükçe, her açışta bütün parçalar yeniden sökülüp kurulur.',
      'Onun için herkesin bilgisi kendi defterinde dursun. Ortak olanlar da sunucunun defterinde.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 760, y: 130, boy: 400, ad: 'evler', r: 'turuncu', gir: 4, gizle: '@1-4', deger: [[8, '3 ev'], ['@0:büyüdükçe', '40 ev'], ['@0:bütün', '900 ev!']]}, {t: 'buyuk', y: 790, yazi: 'Her seferinde hepsi', punto: 120, r: 'pembe', an: '@0:her', son: '@1-4'},
      {t: 'kagit', x: 150, y: 170, w: 760, baslik: 'Oyuncunun defteri', gir: '@1', goster: '@1', isler: [['Evleri', '@1:bilgisi'], ['Seviyesi', '@1:bilgisi+8'], ['Görevleri', '@1:bilgisi+16']]}, {t: 'kagit', x: 1010, y: 170, w: 760, baslik: 'Sunucunun defteri', gir: '@1:ortak', goster: '@1:ortak', isler: [['Sıralama', '@1:ortak+6'], ['Klanlar', '@1:ortak+14'], ['Açılan kapılar', '@1:ortak+22']]},
      {t: 'buyuk', y: 790, yazi: 'Herkes kendi defterinde', punto: 120, r: 'yesil', an: '@1:sunucunun'},
    ]}},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: KAMP, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      J('Toparlayalım. stringify nesneyi söker, parse yeniden kurar.'),
      'Boş sayfadan nesne kurulmaz. Varsa kur, yoksa boş nesne ver.',
      'Oku, değiştir, geri yaz. Üçü hep birlikte.',
      'Oyuncunun kendisini değil adını, eşyanın kendisini değil kimliğini sakla.',
    ], perde: {gorsel: OZET([['stringify söker, parse kurar.', '@0:stringify'], ['Sayfa boşsa {} ver.', '@1'], ['Oku, değiştir, geri yaz.', '@2'], ['Oyuncunun adı, eşyanın kimliği.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık koca bir nesne tek satıra sığıyor, eline sağlık! Sıradaki derste, o nesneye yeni bir alan ekleyince eski oyunculara ne olduğuna bakacağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-yazi', hicsohbet: 's1-yazi'},
      durum: [
        {hata: null, kod: '["\']\\s*JSON\\s*\\.', ad: 's1-tirnak', yer: '~JSON.'}, {hata: null, kod: 'JSON\\.(stringify|parse)\\s*(;|\\)|,|\\.(?!\\w*\\())', ad: 's1-parantez', yer: '~JSON.', yazi: 'Sökeceğin nesneyi paranteze koy: JSON.stringify(profil)'}, {hata: null, kod: 'setString\\([^;]*JSON\\.parse', ad: 's1-ters', yer: '~setString'},
        {hata: null, kod: '(^|\\n)\\s*JSON\\.stringify\\(', ad: 's1-bosa', yer: '~JSON.stringify'}, {hata: true, yok: 'stringify', kod: 'parse', ad: 's1-sok', yer: '~setString', iyi: true}, {neden: 'object Object', ad: 's1-ayni', yer: '~setString'},
        {kod: '(^|\\n)\\s*JSON\\.parse\\(', ad: 's1-tutmadi', yer: '~JSON.parse'}, {yok: 'JSON\\.parse', kod: 'stringify', ad: 's1-kur', yer: '~getString', iyi: true}, {neden: 'seviye: \\S+ yazdı|yazdı', yok: 'gorevler\\s*(\\.|\\[)', kod: 'gorevler\\s*\\)|\\+\\s*\\w+\\.gorevler', ad: 's1-uzunluk', yer: '~geri.gorevler', iyi: true},
        {neden: 'yazdı', yok: 'geri\\.gorevler', ad: 's1-gorev', yer: '~p.send', iyi: true},
      ],
    },
    2: {dogru: ['s2-dogru'], soru: ['s2-ad', 's2-dizi', 's2-dogru'], ipucu: ['s2-ipucu']},
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-izle', hicsohbet: 's3-ayni'},
      durum: [
        {hata: true, neden: '^$', kod: TAM3, ad: 's3-bozuk', iyi: true}, {yok: 'evler\\s*[.\\[]', ad: 's3-ayni'}, {hata: true, kod: '=\\s*\\{\\s*(pos\\.)?x\\s*,', ad: 's3-kisa', yer: '~= {', yazi: '{ x: pos.x, y: pos.y, z: pos.z }'}, {hata: null, kod: 'evler\\s*\\.\\s*(parca|ad\\b|kamp|ev\\b)', ad: 's3-nokta', yer: '~evler.', yazi: 'evler[parca[2]]'}, {hata: null, kod: 'evleriYaz\\(\\s*(p|evler)?\\s*\\)', ad: 's3-ikisi', yer: '~evleriYaz(', yazi: 'evleriYaz(p, evler);'},
        {hata: null, kod: 'return;\\s*evler\\s*\\[', ad: 's3-sonra', yer: '~return;'}, {hata: null, kod: 'evler\\[parca\\[1\\]\\]\\s*=[^=]', ad: 's3-anahtar', yer: '~evler[parca[1]]', yazi: '"kaydet" birinci parça, evin adı ikinci: parca[2]'}, {hata: null, kod: '(^|\\n)\\s*(var\\s+)?evler\\s*=\\s*\\{', ad: 's3-siliyor', yer: '~evler = {'},
        {neden: 'Kamp 5|İki ev', yok: 'evleriYaz\\([^)]*\\)\\s*;|setString\\("evler"[\\s\\S]*setString', kod: 'evler\\[[^=]*\\]\\s*=', ad: 's3-yazmadin', yer: '~evler[parca[2]]'}, {neden: 'Kamp 5', kod: 'setPosition\\(\\s*pos', ad: 's3-pos', yer: '~setPosition', yazi: 'ev.x, ev.y, ev.z'}, {neden: 'Kamp 5', yok: 'setPosition', ad: 's3-isinla', yer: '~    // parca[1]', iyi: true},
        {hata: null, kod: 'evler\\[parca\\[2\\]\\](?!\\s*=[^=])', ad: 's3-ikinci', yer: '~evler[parca[2]];', yazi: 'Bu komutta ev adı: parca[1]'}, {kod: 'if\\s*\\(\\s*ev\\s*\\)\\s*\\{?\\s*p\\.send\\("[^"]*yok', ad: 's3-ters', yer: '~if (ev'}, {neden: '!ev ada', ad: 's3-mesaj', yer: '~yok', yazi: 'Mesaj: Böyle bir evin yok.'},
        {neden: 'satırda|undefined|null', kod: 'if\\s*\\(\\s*(!\\s*ev\\b|ev\\s*={2,3}|!\\s*evler\\[)', ad: 's3-cik', yer: '~setPosition'}, {neden: 'satırda|undefined|null', ad: 's3-yoksa', yer: '~setPosition', iyi: true},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Nesneyi söküp deftere geçiren satır bu. Ona uğramayan değişiklik fotoğrafta kalır.'], i: [['@0:söküp', 'fare', '10:JSON']]},
    'dokun-yakin': {c: ['Burası defterden okuyor, yani fotoğrafı çekiyor. Ters yöne giden satırı ara.'], i: [['@0:ters', 'odak', [8, 9, 10, 11]]]},
    'dokun-uzak': {c: ['Bu satır deftere bir şey yazmıyor. Nesneyi söküp sayfaya koyan satır hangisi?'], i: [['@0:nesneyi', 'odak', [8, 9, 10, 11]]]},
    // 1: sök ve kur
    's1-dogru': {c: ['Bütün profil tek satırda duruyor, geri kurulunca listesi bile sağlam!'], i: [['@0', 'kutla', 'defter'], ['@0:satırda', 'fare', 'defter']]},
    's1-ayni': {c: [J('Defterde yine object Object yazıyor. Deftere koyarken nesneyi söken emrin içine al.')], i: [['@0:defterde', 'fare', 'defter'], ['@0:koyarken', 'isaret', '$yer']]},
    's1-sok': {c: ['Kurmayı yazdın, ama defterde sökülmüş bir yazı yok. Yazan satırda da nesneyi sök.'], i: [['@0:yazan', 'isaret', '$yer']]},
    's1-kur': {c: ['Defterdeki yazı tamam, profil içinde duruyor! Şimdi okuyan satırda onu yeniden nesne yap.'], i: [['@0:defterdeki', 'fare', 'defter'], ['@0:okuyan', 'isaret', '$yer']]},
    's1-ters': {c: ['İki emir yer değiştirmiş. Deftere yazarken söken, defterden okurken kuran emir gelir.'], i: [['@0', 'isaret', '$yer']]},
    's1-tirnak': {c: ['Emri tırnak içine almışsın, o zaman defter emri düz yazı sanır. Tırnakları kaldır.'], i: [['@0', 'isaret', '$yer']]},
    's1-parantez': {c: ['Emrin adını yazdın, ama neyi çevireceğini söylemedin. Yanına parantez aç, içine nesneyi ya da yazıyı koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-bosa': {c: ['Söktün, ama çıkan yazıyı kimse almadı. Emri, deftere yazan satırın içine taşı.'], i: [['@0', 'isaret', '$yer']]},
    's1-tutmadi': {c: ['Nesneyi kurdun, ama bir kutuya koymadın. Kurulan nesne geri kutusuna girsin.'], i: [['@0', 'isaret', '$yer']]},
    's1-uzunluk': {c: ['Liste sağlam geldi! Yalnız görevlerin adı değil, sayısı yazacak. Listenin uzunluğunu iste.'], i: [['@0:listenin', 'isaret', '$yer']]},
    's1-gorev': {c: ['Seviye geri geldi, güzel! Mesaja bir de görev sayısını ekle, geri gelen listenin uzunluğu.'], i: [['@0:mesaja', 'isaret', '$yer']]},
    's1-yazi': {c: ['Çevirme işi tamam. Şimdi mesajı görevdeki gibi yaz, seviye, virgül, sonra görev sayısı.'], i: [['@0:görevdeki', 'fare', 'gorev']]},
    's1-ipucu': {c: ['Karabaş’ı hatırla. Deftere yazarken söktük, defterden okurken kurduk. İki satır değişecek.'], i: [['@0:yazarken', 'isaret', '8:s.setString'], ['@0:okurken', 'isaret', '10:s.getString']]},
    's1-ipucu2': {c: [J('Yazan satırda profili JSON stringify içine al. Okuyan satırda da okuduğunu JSON parse içine al.')], i: [['@0:yazan', 'isaret', '8:s.setString'], ['@0:okuyan', 'isaret', '10:s.getString']]},
    's1-goster': {gosteri: true, kod: B1, ortam: DEFT, c: [
      ['Yazarken söküyorum, okurken kuruyorum.', null, 0.2], ['Mesaja görev sayısını ekliyorum. Listenin uzunluğu.', null, 0.2], ['Çalıştırıyorum. Üçüncü seviye, iki görev!', null, 0.3],
    ], i: [['@0:söküyorum', 'degistir', 8, 'profil);', 'JSON.stringify(profil));'], ['@0:kuruyorum', 'degistir', 10, 's.getString("profil")', 'JSON.parse(s.getString("profil"))'], ['@1:sayısını', 'degistir', 12, 'geri.seviye', 'geri.seviye + ", görev: " + geri.gorevler.length'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:iki', 'fare', 'sohbet'], ['@2:görev', 'kutla', 'defter']]},
    // 2: ne kaybolur
    's2-ad': {c: ['Karabaş’ın adındaki ş de sorunsuz gidip geldi. Türkçe harf kaybolmaz, başka parçaya bak.']},
    's2-dizi': {c: ['Oyuncak listesi sapasağlam dönmüştü. Diziler de sökülüp kurulur, başka parçaya bak.']},
    's2-dogru': {c: ['Evet! Fonksiyon bir bilgi değil, bir iştir. Yazıya çevrilmez ve sessizce düşer.']},
    's2-ipucu': {c: ['Sayı, yazı ve liste kâğıda yazılabilir. Hangi parça bilgi değil de yapılacak bir iş?']},
    // 3: evler
    's3-dogru': {c: ['Kaydettin, uzaklaştın, geri döndün! İkinci ev de birinciyi silmiyor, hepsi tek sayfada.'], i: [['@0', 'kutla', 'defter'], ['@0:tek', 'fare', 'defter']]},
    's3-ayni': {c: ['Komut geliyor, ama henüz bir şey yapan yok. Kaydet bloğunda yeri nesneye koy, sonra geri yaz.'], i: [['@0:kaydet', 'isaret', '27:']]},
    's3-kisa': {c: ['Bu kısa yazımı Mappet’in motoru bilmez. Her sayının önüne adını, sonra iki nokta ve değerini yaz.'], i: [['@0', 'isaret', '$yer']]},
    's3-nokta': {c: ['Noktadan sonra yazılan söz evin adı sanılır. Ad bir kutudaysa köşeli parantez kullan.'], i: [['@0', 'isaret', '$yer']]},
    's3-ikisi': {c: ['Yazan fonksiyon iki şey ister. Kimin defteri ve hangi nesne. İkisini de ver.'], i: [['@0', 'isaret', '$yer'], ['@0:iki', 'fare', '8:p, evler']]},
    's3-sonra': {c: ['Kaydeden satırlar çıkıştan sonra kalmış, onlara sıra gelmiyor. Çıkışın üstüne taşı.'], i: [['@0', 'isaret', '$yer']]},
    's3-anahtar': {c: ['Ev, kaydet adıyla saklanmış. Birinci kelime komutun işi, evin adı ondan sonra geliyor.'], i: [['@0', 'isaret', '$yer']]},
    's3-siliyor': {c: ['Bu satır bütün nesneyi yenisiyle değiştiriyor, eski evler gidiyor. Yalnız bu adın yerine yaz, köşeli parantezle.'], i: [['@0', 'isaret', '$yer']]},
    's3-yazmadin': {c: ['Ev nesneye girdi, ama deftere geçmedi. Fotoğrafa yazdın! Altına geri yazan fonksiyonu çağır.'], i: [['@0:altına', 'isaret', '$yer'], ['@0:geri', 'fare', '8:evleriYaz']]},
    's3-isinla': {c: ['Kaydetme tamam, ev defterde! Şimdi alt kısım. Birinci kelimeyle evi bul, oyuncuyu oraya koy.'], i: [['@0:defterde', 'fare', 'defter'], ['@0:alt', 'isaret', '$yer']]},
    's3-pos': {c: ['Oyuncuyu zaten durduğu yere ışınladın. Sayıları bulduğun evden al.'], i: [['@0', 'isaret', '$yer']]},
    's3-ikinci': {c: ['Ünlem ev kamp yazınca evin adı birinci kelimedir. İkinci kelime yalnız kaydederken var.'], i: [['@0', 'isaret', '$yer']]},
    's3-ters': {c: ['Şart ters kurulmuş, evi bulunca yok diyor. Başına ünlem koy, ev yoksa desin.'], i: [['@0', 'isaret', '$yer']]},
    's3-yoksa': {c: ['Kaydedip dönme çalışıyor! Yalnız olmayan bir ev istenince kod patlıyor. Işınlamadan önce, ev yoksa söyle ve çık.'], i: [['@0:ışınlamadan', 'isaret', '$yer']]},
    's3-cik': {c: ['Evin yok diyorsun, sonra yine de ışınlamaya kalkıyor. Mesajın altında fonksiyondan çık.'], i: [['@0:mesajın', 'isaret', '$yer']]},
    's3-mesaj': {c: ['Olmayan ev için oyuncu görevdeki cümleyi görmeli. Harfi harfine yaz.'], i: [['@0:görevdeki', 'fare', 'gorev']]},
    's3-bozuk': {c: ['Kodun şimdi doğru! Ama eski denemen defterdeki kaydı bozmuş. Dünyayı sıfırla ya da Ben göstereyim düğmesine bas, sonra yeniden çalıştır.'], i: [['@0:defterdeki', 'fare', 'defter']]},
    's3-izle': {c: ['Bir şey eksik kaldı. İki iş var, kaydedince geri yaz, ad gelince o evin sayılarına ışınla.'], i: [['@0:kaydedince', 'fare', 'gorev']]},
    's3-ipucu': {c: ['Kaydederken üç satır. Yeri köşeli parantezli ada koy, geri yazan fonksiyonu çağır, mesajı gönder.'], i: [['@0:kaydederken', 'isaret', '27:'], ['@0:geri', 'fare', '8:evleriYaz']]},
    's3-ipucu2': {c: ['Işınlarken evi bir kutuya al. Kutu boşsa söyle ve çık, doluysa içindeki üç sayıya ışınla.'], i: [['@0:ışınlarken', 'isaret', '31:']]},
    's3-goster': {gosteri: true, kod: B3, ortam: KAMP, duzen: 'kod', c: [
      ['Yeri verilen adla nesneye koyuyorum, hemen geri yazıyorum.', null, 0.2], ['Altta evi bulup kutuya alıyorum. Yoksa söyle ve çık, varsa ışınla.', null, 0.2], ['Kaydediyorum, uzaklaşıyorum, dönüyorum. Çalışıyor!', null, 0.3],
    ], i: [
      ['@0:yeri', 'degistir', 27, N1, [KOY3, ...ic([YAZ3, SOY3], 2)].join('\n')], ['@1:kutuya', 'degistir', 33, N2, [SON3[0], ...ic(SON3.slice(1))].join('\n')],
      ['@2', 'duzen', 'esit'], ['@2:kaydediyorum', 'sohbetyaz', '!ev kaydet kamp'], ['@2:uzaklaşıyorum', 'panelbas', 'yer/0'], ['@2:dönüyorum', 'sohbetyaz', '!ev kamp'], ['@2:çalışıyor', 'kutla', 'defter'],
    ]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-sok', K1('s.setString("profil", profil);', OKU1)], ['s1-ters', K1('s.setString("profil", JSON.parse(profil));', 'var geri = JSON.stringify(s.getString("profil"));')], ['s1-tirnak', K1('s.setString("profil", "JSON.stringify(profil)");', 'var geri = s.getString("profil");')], ['s1-parantez', K1('s.setString("profil", JSON.stringify);', OKU1)],
      ['s1-bosa', DEFTER(PROFIL, 'JSON.stringify(profil);', 's.setString("profil", profil);', 'var geri = s.getString("profil");', SEV0)], ['s1-kur', K1(YAZ1, 'var geri = s.getString("profil");', SEV0)], ['s1-tutmadi', DEFTER(PROFIL, YAZ1, 'var geri = s.getString("profil");', 'JSON.parse(geri);', SEV0)], ['s1-uzunluk', K1(YAZ1, OKU1, 'p.send("Seviye: " + geri.seviye + ", görev: " + geri.gorevler);')], ['s1-gorev', K1(YAZ1, OKU1, SEV0)], ['s1-yazi', K1(YAZ1, OKU1, 'p.send("Seviye " + geri.seviye + " görev " + geri.gorevler.length);')],
      ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [['s2-ad', 0], ['s2-ipucu', [['ipucu']]], ['s2-dizi', 1], ['s2-dogru', 2]],
    3: [
      ['s3-ayni', B3], ['s3-kisa', K3(['evler[parca[2]] = { x, y, z };', YAZ3, SOY3])], ['s3-nokta', K3([DEG([KOY3], '[parca[2]]', '.parca[2]')[0], YAZ3, SOY3])], ['s3-ikisi', K3([KOY3, 'evleriYaz(evler);', SOY3])], ['s3-sonra', K3(['p.send("Kaydedildi");', 'return;', KOY3, YAZ3])], ['s3-anahtar', K3([DEG([KOY3], 'parca[2]', 'parca[1]')[0], YAZ3, SOY3])], ['s3-siliyor', K3(['evler = {};', KOY3, YAZ3, SOY3])],
      ['s3-yazmadin', K3([KOY3, SOY3])], ['s3-isinla', K3(undefined, [N2])], ['s3-pos', K3(undefined, DEG(SON3, 'ev.x, ev.y, ev.z', 'pos.x, pos.y, pos.z'))], ['s3-ikinci', K3(undefined, DEG(SON3, 'evler[parca[1]]', 'evler[parca[2]]'))], ['s3-ters', K3(undefined, DEG(SON3, '!ev', 'ev'))], ['s3-yoksa', K3(undefined, [SON3[0], '', ...SON3.slice(8)])], ['s3-cik', K3(undefined, SON3.filter((x) => !/return/.test(x)))], ['s3-mesaj', K3(undefined, DEG(SON3, 'Böyle bir evin yok.', 'Ev yok.'))],
      ['s3-izle', K3(undefined, DEG(SON3, 'ev.x, ev.y, ev.z', 'ev.x + 1, ev.y, ev.z'))], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
