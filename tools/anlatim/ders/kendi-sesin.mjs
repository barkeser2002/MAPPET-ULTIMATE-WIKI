// 49. ders: ses dosyası yüklemek, scriptten çalmak, tutamaçla kısmak, köyün girişine bağlamak. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, S, UCLU, ders} from './sahne/arac.mjs';
const F = (bas, ...ic) => [`function ${bas}`, '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'], P = 'var p = c.getSubject();', MAIN = (...s) => F('main(c)', P, ...s), BEKLE = (t, s) => [`c.scheduleScript(${t}, function (c2)`, '{', '    ' + s, '});'];
const CAL = (ek = ', true, 0.6, 1.0', ad = 'koy_muzigi') => `p.playStaticAudio("${ad}"${ek});`, TUT = (ad = 'tutamac', ek, ses) => `var ${ad} = ${CAL(ek, ses)}`;
// 2. ve 4. adım
const K2 = (ek, ad) => MAIN('', CAL(ek, ad)), B2 = K2(''), C2 = K2();
const NOT4 = '// Müziği burada kıs', KIS = 'c2.getWorld().fadeAudio(tutamac, 0, 40);', K4 = ({cal = TUT(), t = 100, is = KIS} = {}) => MAIN(cal, '', ...BEKLE(t, is)), B4 = MAIN('', CAL(), '', ...BEKLE(100, NOT4)), C4 = K4();
// 5. adım: iki fonksiyon
const YAZ5 = 'p.getStates().setString("muzik", tutamac || "");', OKU5 = 'var tutamac = p.getStates().getString("muzik");', NOT5 = '// Müziği burada kıs ve kaydı sil', KIS5 = 'c.getWorld().fadeAudio(tutamac, 0, 40);', SIL5 = 'p.getStates().reset("muzik");';
const K5 = ({bas = [], gir = [TUT(), '', YAZ5], cik = ['if (!tutamac) return;', '', KIS5, SIL5], oku = OKU5} = {}) => [...bas, ...F('giris(c)', P, ...gir), '', ...F('cikis(c)', P, oku, '', ...cik)], B5 = K5({gir: ['', CAL()], cik: [NOT5]}), C5 = K5();
// 7. adım: gündüz ve gece
const NOT7 = '// Çalan parça ad ile aynıysa dokunma. Değilse eskisini sustur, yenisini çal.', AD7 = 'p.getStates().setString("muzik_ad", ad);', AYNI = 'if (p.getStates().getString("muzik_ad") === ad) return;', SUS = 'sustur(c, p);', CAL7 = 'cal(c, p, ad);';
const K7 = ({ad = [AD7], ic = [NOT7, AYNI, '', SUS, CAL7], sil = ['s.reset("muzik_ad");']} = {}) => [
  ...F('parca(c)', 'var saat = c.getWorld().getTime() % 24000;', '', 'return saat >= 13000 && saat < 23000 ? "koy_gece" : "koy_gunduz";'), '',
  ...F('sustur(c, p)', 'var s = p.getStates();', '', 'if (s.getString("muzik")) c.getWorld().fadeAudio(s.getString("muzik"), 0, 40);', '', 's.reset("muzik");', ...sil), '',
  ...F('cal(c, p, ad)', 'var tutamac = p.playStaticAudio(ad, true, 0.6, 1.0);', '', YAZ5, ...ad), '', ...F('icinde(c)', P, 'var ad = parca(c);', '', ...ic), '', ...F('cikis(c)', 'sustur(c, c.getSubject());')];
const B7 = K7({ad: [], ic: [NOT7, CAL7]}), C7 = K7();
// Kurulumlar
const TET = (ad, fonksiyon) => [{tur: 'script', siklik: 1, ad, fonksiyon}], KUTU = [{tur: 'box', x: 0, y: 1, z: 0, bx: 4.5, by: 2, bz: 3.5}], BOLGE = (o) => ({blocks: [{id: 'region', x: 0, y: 64, z: 9, sekiller: KUTU, ...o}]});
const SES = (dosya, mb, sn) => ({dosya, mb, sn}), G5 = (l) => S({koy_sesi: l}, {sounds: {koy_muzigi: SES('Köy Müziği.mp3', 4.2, 96)}, ...BOLGE({giris: TET('koy_sesi', 'giris'), cikis: TET('koy_sesi', 'cikis')})});
const G7 = (l) => S({koy_sesi: l}, {sounds: {koy_gunduz: SES('gunduz.ogg', 3.1, 88), koy_gece: SES('gece.ogg', 2.8, 74)}, ...BOLGE({giris: [], tik: TET('koy_sesi', 'icinde'), siklik: 20, cikis: TET('koy_sesi', 'cikis')})});
const PC = (...l) => ({sounds: {}, bilgisayar: {sesler: l.map(([ad, mb, sn]) => ({ad, mb, sn}))}}), G1 = PC(['Köy Müziği.mp3', 4.2, 96], ['tatil videosu.mp4', 38, 210], ['konser kaydı.wav', 212, 1260]), KAPI = 'Kapı Gıcırtısı.wav', G1K = PC([KAPI, 1.1, 4], ['Ödev Sunumu.mp4', 24, 180]);
// Gösterilerin kendi örnekleri: kuş sesi, rüzgâr, hanın ezgisi
const KUS = MAIN('', CAL('', 'kus_sesi')), RUZGAR = MAIN('', CAL(', true, 1.0, 1.0', 'ruzgar'), '', ...BEKLE(40, 'c2.getWorld().stopAudio("ruzgar");'));
const HAN = [...F('gir(c)', P, '', CAL(', true, 0.5, 1.0', 'han_ezgisi')), '', ...F('cik(c)', P, 'var ses = p.getStates().getString("ezgi");', '', 'if (ses) c.getWorld().stopAudio(ses);')];
const GH = S({han_sesi: HAN}, {sounds: {han_ezgisi: SES('Han Ezgisi.ogg', 2.2, 64)}, ...BOLGE({giris: TET('han_sesi', 'gir'), cikis: TET('han_sesi', 'cik')})});
// Dünyalar
const YER = [['Köye gir', 0.5, 9.5], ['Köyden çık', 0.5, 0.5]], O5 = {kip: 0, konum: [0.5, 0.5], kontrol: ['yuru'], yerler: YER, defterGoster: true}, O7 = {...O5, zaman: 12000, kontrol: ['yuru', 'gun', 'gece']};
const B = (id, [x0, x1], [y0, y1], [z0, z1], al = () => true) => { const l = []; for (let x = x0; x <= x1; x++) for (let y = y0; y <= y1; y++) for (let z = z0; z <= z1; z++) if (al(x, y, z)) l.push([id, x, y, z]); return l; };
/** Bölgenin arkasında bir ev, önünde iki direk: gösterilerin köyü ve hanı */
const EV = (duvar, cati, x) => [...B(duvar, [x, x + 4], [64, 66], [14, 16], (a, y, z) => (a === x || a === x + 4 || z !== 15) && !(z === 14 && a === x + 2 && y < 66)), ...B(cati, [x, x + 4], [67, 67], [14, 16])], DIREK = [-5, 5].flatMap((x) => [['fence', x, 64, 5], ['fence', x, 65, 5], ['glowstone', x, 66, 5]]);
const OS = {...O7, bloklar: [...DIREK, ...EV('planks', 'brick_block', -8), ...EV('stonebrick', 'planks', 4), ['jukebox', 0, 64, 14]], varliklar: [['villager', 2.6, 12], ['chicken', -2.4, 12]]};
const OH = {...O5, yerler: [['Hana gir', 0.5, 9.5], ['Handan çık', 0.5, 0.5]], bloklar: [...DIREK, ...EV('planks', 'hay_block', -2), ['hay_block', -4, 64, 13], ['hay_block', 4, 64, 13], ['jukebox', 3, 64, 13]], varliklar: [['villager', -2.6, 12]]};
// ---- Tahta ----
const T = (an, k) => { if (typeof an === 'number') return an + k; const [, bas, n] = /^(.*?)(?:\+(\d+))?$/.exec(an); return `${bas}+${+(n ?? 0) + k}`; };
const KOY = KOY3.slice(1);
/** Aynı yerden peş peşe çıkan notalar */
const NOTA = (an, n, [x, y, z], ara = 20, adet = 5) => Array.from({length: n}, (_, i) => [T(an, i * ara), 'note', x, y, z, adet, 0.35, 0]);
/** Notalarıyla birlikte yürüyen biri: an'dan başlar, sure kare sürer */
const YURU = (tur, ad, an, sure, [x0, z0], [x1, z1], n, o) => ({canli: {tur, ad, x: x0, z: z0, yon: 180, yol: [[an, x0, z0], [T(an, sure), x1, z1]], ...o}, nota: Array.from({length: n}, (_, i) => { const t = Math.min(1, i / (n - 1)), q = t * t * (3 - 2 * t); return [T(an, Math.round(t * sure)), 'note', x0 + (x1 - x0) * q, 66.1, z0 + (z1 - z0) * q, 5, 0.3, 0]; })});
const YAZI = (x, w, y, yazi, punto, r, an, son, o) => ({t: 'buyuk', x, w, y, yazi, punto, r, an, ...(son ? {son} : {}), ...o}), PLAK = [[0, [['jukebox', 0, 64, 6]]]], KART = '0000-4a1f';
const ECE = YURU('player', 'Ece', '@0:nereye', 110, [2.6, 6], [-2, 7], 9), SATICI = YURU('villager', 'Satıcı', '@2:onunla', 80, [2.4, 6.4], [-1.6, 6.4], 8);
const YERI = [['@0', 'isaret', '$yer']], KY = (yol) => [['@0:şu', 'fare', 'panel:' + yol], ['@0:şu', 'isaret', 'panel:' + yol]], KUTLA = ['@0', 'kutla', 'oyun'], KISMA = 'fadeAudio(tutamac, düzey, tick)';
/** Altyazıdaki adların okunuşu */
const SOZ = [[/koy_muzigi/g, 'koy alt çizgi muzigi'], [/muzik_ad/g, 'muzik alt çizgi ad'], [/\btrue\b/g, 'tru'], [/\bAudio\b/g, 'Odyo'], [/\btick/g, 'tik'], [/NPC['’]?/g, 'en pi si'], [/\breturn\b/g, 'ritörn']];
const oku = (D) => { for (const s of [...D.akis, ...Object.values(D.tepki)]) s.c = s.c.map((x) => { const [t, o, ...k] = [x].flat(), y = SOZ.reduce((a, [r, v]) => a.replace(r, v), o ?? t); return y === t ? x : [t, y, ...k]; }); return D; };
// Panelde yazıp kaydetmek
const YAZK = (l) => [['kod', l], ['bas', 'kaydet']], IP = [['ipucu']];
const SILDI = ['s1-silindi', [['bas', 'sil']]], YUKLE = (ad, kimlik) => [['bas', 'dosyaSec'], ['bas', 'bilgisayar/' + ad], ...(kimlik ? [['yaz', 'kimlik', kimlik]] : []), ['bas', 'yukle']];

export default ders(oku({
  slug: 'kendi-sesin', no: 49, seviye: 'orta', baslik: 'Kendi sesin ve müziğin',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 7, kurulum: G7(C7), ortam: OS, duzen: 'oyun', on: 0.9, art: 1.6, c: [
      'Bu köyün kendi müziği var. İçeri yürüyorum.',
      ['Gündüz parçası başladı. Adı ve düzeyi sol üstte yazıyor.', null, 1.2],
      ['Hava kararsın. Parça da değişti!', null, 1.4],
      ['Çıkarken de birden kesilmiyor, usulca kısılıyor.', null, 0.4],
    ], i: [['@0:yürüyorum', 'panelbas', 'yer/0'], ['@1:gündüz', 'fare', 'oyun'], ['@2:hava', 'panelbas', 'ayar/gece'], ['@2:değişti', 'kutla', 'oyun'], ['@3:çıkarken', 'panelbas', 'yer/1'], ['@3:usulca', 'fare', 'oyun']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: G1, ortam: {}, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Şimdiye kadar oyunun kendi seslerini çaldın. Bugün senin dosyan çalacak.',
      'Bir müzik yükleyeceğiz, scriptten çalacağız, usulca kısacağız. Sonra onu köyün girişine bağlayacağız.',
    ], perde: {gorsel: GIRIS(49, 'Orta', 'Kendi sesin ve müziğin', [['Dosyayı sunucuya yüklemek', '@1:yükleyeceğiz'], ['Scriptten çalmak', '@1:scriptten'], ['Usulca kısmak', '@1:usulca'], ['Köyün girişine bağlamak', '@1:köyün']])}},
    {ad: 'radyo', kisim: 'anlat', bolum: 'Zil mi, radyo mu?', gosteri: true, adim: 1, kurulum: G1, ortam: {}, duzen: 'tahta', on: 0.5, art: 0.8, c: [
      'Oyunun sesini çalmak bir zile basmaktı. Bastın, çaldı, bitti.',
      'Bugün kuracağımız ise açık duran bir radyo. Kısarsın, susturursun, parçayı değiştirirsin.',
      'Bunun için kumandası sende olmalı. Dersin bütün sırrı bu.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 110, y: 110, w: 820, h: 640, ad: 'Zil', bak: [[0, 0.5, 1.6, 0, 8]], canlilar: KOY, ek: [[0, [['noteblock', 0, 64, 6]]]], vur: ['@0:bastın'], parcacik: [['@0:bastın', 'note', 0.5, 65.2, 6.5, 14, 0.3, 0]]},
      {t: 'oyun', x: 990, y: 110, w: 820, h: 640, ad: 'Radyo', goster: '@1', bak: [[0, 0.5, 1.6, 0, 8]], canlilar: KOY, ek: PLAK, parcacik: [...NOTA('@1', 4, [0.5, 65.3, 6.5], 16, 9), ...NOTA('@1:kısarsın', 2, [0.5, 65.2, 6.5], 16, 2), ...NOTA('@1:parçayı', 12, [0.5, 65.3, 6.5], 16, 9)]},
      YAZI(110, 790, 790, 'Çaldı, bitti', 90, 'sari', '@0:bitti'), YAZI(990, 790, 790, 'Hep açık', 90, 'mavi', '@1:açık', '@2:kumandası-4'), YAZI(990, 790, 790, 'Kumanda sende', 90, 'yesil', '@2:kumandası'),
    ]}},
    // ---- 1: yükleme ----
    {ad: 'yukle-yap', kisim: 'anlat', bolum: 'Dosyayı yükle', gosteri: true, adim: 1, kurulum: G1K, ortam: {}, panel: 'sounds', duzen: 'esit', on: 0.5, art: 1.4, c: [
      ['Panelin sesler bölümündeyiz. Dosya seçiyorum, bilgisayarımdaki kapı gıcırtısını alıyorum.', null, 0.2],
      ['Kimlik, scriptte yazacağım addır. Panel boşluğu ve Türkçe harfleri alt çizgi yapmış, okunmuyor.', null, 0.2],
      ['Onu elle düzeltip yüklüyorum. Sunucu dosyayı kendi biçimine çeviriyor.', null, 1.2],
      ['Dinliyorum. Bu sayfa dosyanın yerine küçük bir ezgi çalar, gerçek oyunda kendi sesini duyarsın.', null, 0.2],
    ], i: [
      ['@0:dosya', 'panelbas', 'dosyaSec'], ['@0:kapı', 'panelbas', 'bilgisayar/' + KAPI], ['@1:kimlik', 'fare', 'panel:kimlik'], ['@1:kimlik', 'isaret', 'panel:kimlik', '@1!'], ['@2:düzeltip', 'panelyaz', 'kimlik', 'kapi_gicirtisi', 14], ['@2:yüklüyorum', 'panelbas', 'yukle'],
      ['@3:dinliyorum', 'panelbas', 'dinle'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bilgisayarında Köy Müziği duruyor. Onu sunucuya yükle.',
      'Vereceğin kimlik görevde yazıyor. Yüklenince dinle düğmesine bas.',
    ], i: [['@0:bilgisayarında', 'fare', 'panel:dosyaSec'], ['@0:bilgisayarında', 'isaret', 'panel:dosyaSec'], ['@1:kimlik', 'fare', 'gorev']]},
    // ---- 2: scriptten çal ----
    {ad: 'emir', bolum: 'Scriptten çal', gosteri: true, adim: 2, kod: B2, ortam: {sesler: {koy_muzigi: {sn: 96}}}, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Yüklediğin sesi çalan emir dört bilgi alır. Başta kimlik var, panelde ne yazdıysan o. Uzantısı yazılmaz.',
      'Sonra döngü. true dersen parça bitince baştan başlar.',
      'Sonra düzey, sıfırla bir arasında. En sonda da çalma hızı, bir olağandır.',
      'Düzeyi yazarsan hızı da yaz. Üç bilgiyle çağırırsan oyun bu emri tanımaz.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 60, y: 200, w: 1800, punto: 58, gir: 4, parcalar: [['p.playStaticAudio('], ['"koy_muzigi"', 'kimlik', '@0:kimlik', 'sari'], [', '], ['true', 'döngü', '@1:döngü', 'yesil', 'ust'], [', '], ['0.6', 'düzey', '@2:düzey', 'mavi'], [', '], ['1.0', 'hız', '@2:hızı', 'mor', 'ust'], [');']]},
      YAZI(0, 1920, 620, 'koy_muzigi.mp3 değil', 100, 'pembe', '@0:uzantısı', '@1-6'), YAZI(760, 1100, 620, 'Bitince baştan', 110, 'yesil', '@1:baştan', '@2-6'), YAZI(700, 1200, 620, '0 sessiz, 1 en yüksek', 86, 'mavi', '@2:sıfırla', '@2:çalma-6'), YAZI(860, 1000, 620, '1.0 olağan hız', 100, 'mor', '@2:olağandır', '@3-6'),
      {t: 'duzelt', x: 110, y: 600, w: 1700, punto: 62, baslik: 'Üç bilgi olmaz', yanlis: 'p.playStaticAudio(ad, true, 0.6);', dogru: 'p.playStaticAudio(ad, true, 0.6, 1.0);', an: '@3:üç', duzelt: '@3:tanımaz'},
    ]}},
    {ad: 'cal-yap', gosteri: true, adim: 2, kod: KUS, ortam: {sesler: {kus_sesi: {sn: 3}}}, duzen: 'esit', on: 0.5, art: 1.2, c: [
      ['Üç saniyelik bir kuş sesi yükledim. Çalıştırıyorum, sol üstte adı çıktı.', null, 1.8],
      ['Bitti, yine sessizlik. Döngüyü açıyorum, düzeyi de onda üç yapıyorum.', null, 0.3],
      ['Bir daha. Hem kısık çalıyor, hem de bitince baştan başlıyor.', null, 1.2],
    ], i: [['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:sol', 'fare', 'oyun'], ['@1:döngüyü', 'arasina', 5, ');', ', true'], ['@1:düzeyi', 'arasina', 5, ');', ', 0.3, 1.0'], ['@2', 'tikla', 'calistir'], ['@2:kısık', 'fare', 'oyun']]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Köyün müziği şu an tam seste ve bir kez çalıyor.',
      'Döngüye al, düzeyini de sıfır nokta altı yap.',
    ], i: [['@0:müziği', 'fare', '5:p.playStaticAudio'], ['@1:döngüye', 'fare', '5:);'], ['@1:döngüye', 'isaret', '5:p.playStaticAudio("koy_muzigi");']]},
    // ---- 3: kulakta mı, dünyada mı ----
    {ad: 'nerede', bolum: 'Ses nereden gelir?', gosteri: true, adim: 2, kod: C2, ortam: {sesler: {koy_muzigi: {sn: 96}}}, duzen: 'tahta', on: 0.5, art: 1.2, c: [
      'Aynı dosyayı üç yerde çalabilirsin. Oyuncunun kulağında çalarsan, nereye yürürse yürüsün aynı duyar.',
      'Dünyada bir noktada çalarsan sesin yeri sabittir. Uzaklaştıkça azalır, yakındaki herkes duyar.',
      'Bir NPC’de çalarsan ses onunla birlikte dolaşır.',
    ], perde: {gorsel: [
      YAZI(0, 1920, 380, 'Bir dosya, üç yer', 140, 'sari', 4, '@0:oyuncunun-6'),
      ...UCLU([
        ['Kulakta', 'onunla gider', '@0:oyuncunun', {canlilar: [...KOY, ECE.canli], parcacik: ECE.nota}],
        ['Bir noktada', 'yeri sabit', '@1:noktada', {ek: [[0, [['cobblestone', 0, 64, 6], ['water', 0, 65, 6]]]], canlilar: [{tur: 'player', ad: 'Ece', x: 1.6, z: 5.6, yol: [['@1:uzaklaştıkça', 1.6, 5.6], ['@1:uzaklaştıkça+60', 4.6, 11], ['@1:yakındaki', 4.6, 11], ['@1:yakındaki+50', 1.8, 6]]}, {tur: 'player', ad: 'Can', x: -1.4, z: 6.4, yon: 200, bas: '@1:yakındaki'}], parcacik: [...NOTA('@1:noktada', 9, [0.5, 66.2, 6.5], 22), ...NOTA('@1:noktada+8', 9, [0.5, 65.9, 6.5], 22).map(([a, , ...k]) => [a, 'splash', ...k])]}],
        ['NPC’de', 'onunla dolaşır', '@2:npc', {canlilar: [...KOY, SATICI.canli], parcacik: SATICI.nota}],
      ].map(([ad, alt, an, o]) => [ad, alt, an, {bak: [[0, 0.5, 1.2, 0, 7]], ...o}])),
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'soru', c: ['Şimdi üç işi uygun çağrıya taşı. Her birinde kendine sor, bu ses nereden gelsin?'], i: [['@0:üç', 'fare', 'parca-0'], ['@0:çağrıya', 'fare', 'kutu-0'], ['@0:sor', 'isaret', 'parca-0']]},
    // ---- 4: kumanda ----
    {ad: 'kumanda', bolum: 'Kumandayı elinde tut', gosteri: true, adim: 4, kod: B4, ortam: {sesler: {koy_muzigi: {sn: 96}}}, duzen: 'tahta', on: 0.6, art: 1, c: [
      'Gelelim kumandaya. Çalan emir, başlattığı sesin kumandasını sana geri verir. Adı tutamaç.',
      'Uzun, karışık bir yazıdır. Okuman gerekmez, kutuya koyman yeter. Ses bulunamazsa kutu boş kalır.',
      'Kumandaya dünyadan basarsın. Hangi ses, hangi düzeye insin, kaç tickte?',
    ], perde: {gorsel: [
      {t: 'oyun', x: 110, y: 100, w: 880, h: 640, ad: 'Çalan ses', gizle: '@2-6', bak: [[0, 0.5, 1.6, 0, 8]], canlilar: KOY, ek: PLAK, parcacik: [...NOTA(6, 9, [0.5, 65.3, 6.5], 18, 8), ...NOTA('@1', 5, [0.5, 65.3, 6.5], 18, 8)]},
      {t: 'kutu', x: 1230, y: 160, boy: 420, ad: 'tutamac', r: 'mavi', gir: '@0:kumandasını', goster: '@0:kumandasını', gizle: '@2-6', deger: [['@0:geri', KART], ['@1:boş', 'boş']]},
      YAZI(110, 850, 790, 'Bu sesin kumandası', 76, 'sari', '@0:tutamaç', '@1:bulunamazsa-6'), YAZI(110, 850, 790, 'Ses yok, kumanda yok', 76, 'pembe', '@1:bulunamazsa', '@2-6'),
      {t: 'parcali', x: 60, y: 180, w: 1800, punto: 88, gir: '@2', goster: '@2', parcalar: [['dunya', 'dünya', '@2:dünyadan', 'mor', 'ust'], ['.fadeAudio('], ['tutamac', 'hangi ses', '@2:hangi', 'mavi'], [', '], ['0', 'hangi düzeye', '@2:düzeye', 'yesil', 'ust'], [', '], ['40', 'kaç tickte', '@2:kaç', 'sari'], [')']]},
      YAZI(0, 1920, 640, '40 tick, 2 saniyede sessizlik', 100, 'yesil', '@2:kaç'),
    ]}},
    {ad: 'kumanda-yap', gosteri: true, adim: 4, kod: RUZGAR, ortam: {sesler: {ruzgar: {sn: 60}}}, duzen: 'esit', on: 0.5, art: 2.4, c: [
      ['Bir rüzgâr sesi. İki saniye sonra susturmak istedim, ona adını verdim. Bak, susmuyor.', null, 1],
      ['Çünkü ad kumanda değildir. Dönen değeri kutuya alıyorum, emre o kutuyu veriyorum.', null, 0.3],
      ['Şimdi sustu, ama bıçak gibi kesildi. Usulca kısmak sana kaldı.', null, 0.2],
    ], i: [['@0:rüzgâr', 'tikla', 'calistir'], ['@0:adını', 'fare', '9:"ruzgar"'], ['@0:susmuyor', 'fare', 'oyun'], ['@1:dönen', 'degistir', 5, 'p.play', 'var ses = p.play'], ['@1:emre', 'degistir', 9, '"ruzgar"', 'ses'], ['@1!', 'tikla', 'calistir'], ['@2:sustu', 'fare', 'oyun'], ['@2:usulca', 'fare', '9:stopAudio']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Müzik başlasın, tutamacını bir kutuda sakla.',
      'Beş saniye sonra iki saniyede kısılıp sussun. Bekleyen iş hazır, içini sen doldur.',
    ], i: [['@0:müzik', 'fare', '5:p.playStaticAudio'], ['@0:tutamacını', 'isaret', '5:p.playStaticAudio("koy_muzigi", true, 0.6, 1.0);'], ['@1:bekleyen', 'fare', '7:scheduleScript'], ['@1:içini', 'isaret', `9:${NOT4}`], ['@1:kısılıp', 'etiket', 'gorev', KISMA, 'sari', '@1+1800']]},
    // ---- 5: köyün girişi ----
    {ad: 'iki', bolum: 'Köye girince başlasın', gosteri: true, adim: 5, kurulum: G5(B5), ortam: O5, duzen: 'tahta', on: 0.6, art: 0.9, c: [
      'Şimdi müziği bölgeye bağlayalım. Girerken bir fonksiyon çalışır, çıkarken başka biri.',
      'Bunlar ayrı çalıştırmalar. Giren kutuyu doldurur, iş bitince kutu gider. Çıkan onu göremez.',
      'O yüzden kumandayı deftere bırakırız. Tutamaç bir yazı olduğu için deftere sığar.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 100, y: 110, w: 920, h: 720, ad: 'Köy', bak: [[0, 0.5, 1, 0, 9, 2]], ek: [[0, [...B('wool', [-3, 3], [63, 63], [8, 13]).map((b) => [...b, 5]), ['jukebox', 3, 64, 13]]]], canlilar: [...KOY, {tur: 'player', ad: 'Ece', x: 0.6, z: 5, yol: [['@0:girerken', 0.6, 5], ['@0:çalışır', 0.4, 10.4], ['@0:çıkarken', 0.4, 10.4], ['@0:biri', 0.8, 5], ['@1:giren', 0.8, 5], ['@1:doldurur', 0.4, 10.4], ['@1:çıkan', 0.4, 10.4], ['@1:göremez', 0.8, 5], ['@2:deftere', 0.8, 5], ['@2:deftere+50', 0.4, 10.4]]}], parcacik: [...NOTA('@0:çalışır', 2, [3.5, 65.4, 13.5], 18, 9), ...NOTA('@1:doldurur', 6, [3.5, 65.4, 13.5], 18, 9), ...NOTA('@2:deftere+40', 6, [3.5, 65.4, 13.5], 18, 9)]},
      {t: 'maddeler', x: 1090, y: 220, w: 760, baslik: 'İki ayrı iş', punto: 78, an: '@0:girerken', son: '@1-6', maddeler: [['Giriş', '@0:girerken'], ['Çıkış', '@0:çıkarken']]},
      {t: 'kutu', x: 1260, y: 190, boy: 400, ad: 'tutamac', r: 'mavi', gir: '@1:giren', goster: '@1:giren', gizle: '@2-6', deger: [['@1:doldurur', KART], ['@1:gider', 'yok']]},
      {t: 'kagit', x: 1090, y: 220, w: 740, baslik: 'Oyuncunun defteri', gir: '@2', goster: '@2', isler: [['muzik: ' + KART, '@2:bırakırız']], okuma: [[1, '@2:tutamaç']]},
    ]}},
    {ad: 'ustuste', gosteri: true, adim: 5, kurulum: GH, ortam: OH, duzen: 'oyun', on: 0.5, art: 1.8, c: [
      ['Burası bir han. Girince ezgi başlıyor, ama kumandayı hiçbir yere yazmadım.', null, 0.6],
      ['Çıkıyorum, susmuyor. Yeniden giriyorum, iki ezgi oldu.', null, 0.9],
      ['Bir daha çıkıyorum, ikisi de sürüyor.', null, 0.3],
      ['Bir daha giriyorum. Üç ezgi üst üste çalıyor!', null, 0.4],
    ], i: [['@0:girince', 'panelbas', 'yer/0'], ['@0:kumandayı', 'fare', 'defter'], ['@1:çıkıyorum', 'panelbas', 'yer/1'], ['@1:yeniden', 'panelbas', 'yer/0'], ['@1:iki', 'fare', 'oyun'], ['@2:çıkıyorum', 'panelbas', 'yer/1'], ['@3', 'panelbas', 'yer/0'], ['@3:üst', 'fare', 'oyun']]},
    {ad: 'deftere', gosteri: true, adim: 5, kurulum: GH, ortam: {...OH, seviye: 1}, panel: 'scripts/han_sesi', duzen: 'esit', on: 0.5, art: 1.6, c: [
      ['Dönen değeri kutuya alıp deftere yazıyorum. Ses bulunamazsa boş yazı gitsin.', null, 0.3],
      ['Çıkış fonksiyonu onu okuyup sesi durduruyor. Kapatıp giriyorum, kumanda defterde.', null, 1.6],
      ['Çıkıyorum, sustu!', null, 0.4],
    ], i: [['@0:kutuya', 'degistir', 5, 'p.play', 'var ses = p.play'], ['@0:deftere', 'ekle', 5, '    p.getStates().setString("ezgi", ses || "");'], ['@1:okuyup', 'fare', '12:getString'], ['@1:kapatıp', 'panelkapat'], ['@1:giriyorum', 'panelbas', 'yer/0'], ['@1:defterde', 'fare', 'defter'], ['@2:çıkıyorum', 'panelbas', 'yer/1'], ['@2:sustu', 'fare', 'oyun']]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Girişte tutamacı muzik adıyla deftere yaz. Çıkışta müziği kırk tickte kıs, sonra kaydı sil.',
      'Paneli kapatınca kaydolur. Köye gir, çık, yeniden gir ve sol üstteki listeyi izle.',
    ], i: [['@0:girişte', 'fare', '5:p.playStaticAudio'], ['@0:girişte', 'isaret', '5:' + CAL()], ['@0:çıkışta', 'fare', `13:${NOT5.slice(0, 2)}`], ['@1:paneli', 'fare', 'panel:kapat'], ['@1:köye', 'fare', 'panel:yer/0']]},
    {ad: 'soru', bolum: 'Ses çıkmıyorsa', soru: 6, duzen: 'soru', on: 0.5, c: ['Kısa bir soru. Script çalıştı, hata yok, ama müzik de yok. Nedenini nereden öğrenirsin?']},
    // ---- 7: gündüz ve gece ----
    {ad: 'yigin', bolum: 'Zor hali: gündüz ve gece', gosteri: true, adim: 7, kurulum: G7(B7), ortam: O7, duzen: 'oyun', on: 0.6, art: 0.8, c: [
      ['Geldik zor hale. Bu köyün gündüzü ve gecesi ayrı. Bölge saniyede bir çalışıp hangi parça gerektiğine bakıyor.', null, 0.2],
      ['Giriyorum, gözün sol üstte olsun.', null, 0.1],
      ['Bir müzik, iki müzik, üç müzik, dört! Her saniye yenisini başlatıyor.', null, 0.6],
    ], i: [['@0:gündüzü', 'fare', 'oyun'], ['@1:giriyorum+10', 'panelbas', 'yer/0'], ['@2', 'fare', 'oyun']]},
    {ad: 'karar', gosteri: true, adim: 7, kurulum: G7(B7), ortam: O7, duzen: 'tahta', art: 1, c: [
      'Deftere bir satır daha yazarız. Çalan parçanın adı.',
      'Her saniye iki adı karşılaştırırız. Aynıysa dokunma, müzik sürsün.',
      'Gece oldu, adlar farklı. Eskisini sustur, yenisini çal.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 420, y: 120, boy: 380, ad: 'muzik_ad', r: 'yesil', gir: 4, deger: [['@0:adı', 'gündüz'], ['@2:yenisini', 'gece']], not: 'Defterde yazan'},
      {t: 'kutu', x: 1120, y: 120, boy: 380, ad: 'ad', r: 'sari', gir: '@1', goster: '@1', deger: [['@1:karşılaştırırız', 'gündüz'], ['@2:gece', 'gece']], not: 'Şimdi gereken'},
      ...[['=', 'Aynı, dokunma', 'yesil', '@1:aynıysa', '@2:gece-4'], ['≠', 'Farklı, eskisi sussun', 'pembe', '@2:farklı', '@2:yenisini-4'], ['=', 'Yenisi çalsın', 'yesil', '@2:yenisini']].flatMap(([k, y, r, an, son]) => [YAZI(800, 320, 220, k, 190, r, an, son), YAZI(160, 1600, 800, y, 120, r, an, son)]),
    ]}},
    {ad: 'sira7', gorev: 7, duzen: 'esit', c: [
      'Sıra sende. Müziği başlatan fonksiyonda parçanın adını da yaz, kaydın adı görevde.',
      'İçerideyken ad aynıysa çık. Değilse önce sustur, sonra çal. Bitince köye gir ve geceyi işaretle.',
    ], i: [['@0:başlatan', 'fare', '22:p.getStates'], ['@0:başlatan', 'isaret', '22:' + YAZ5], ['@0:görevde', 'fare', 'gorev'], ['@1:içerideyken', 'fare', '31:cal'], ['@1:içerideyken', 'isaret', '31:' + CAL7], ['@1:geceyi', 'fare', 'panel:ayar/gece']]},
    // ---- 8: kendi oyununda ----
    {ad: 'sira8', bolum: 'Kendi oyununda yap', gorev: 8, duzen: 'soru', on: 0.5, c: [
      'Şimdi kendi sunucunda. Radyoda çalan bir şarkıyı koyma, sahibinin izni gerekir. Kendi yaptığın ya da serbest bir ses seç.',
      'Beş madde var, bitirdikçe işaretle.',
    ], i: [['@0:radyoda', 'fare', 'madde-0'], ['@1:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 7, kurulum: G7(C7), ortam: O7, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Kimlik panelde ne ise scriptte de odur.',
      'Düzeyi yazdıysan hızı da yaz.',
      'Tutamaç sesin kumandasıdır, onu deftere bırak.',
      'Ses başlatan her kod, onu nasıl susturacağını da bilsin.',
    ], perde: {gorsel: OZET([['Kimlik panelde ne ise o.', '@0:kimlik'], ['Düzey varsa hız da var.', '@1'], ['Tutamaç deftere yazılır.', '@2'], ['Başlatan, susturmayı da bilir.', '@3']], 70)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Köyün artık bir sesi var, eline sağlık! Sıradaki derste ekrana kendi resmini koyacaksın.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false,
      kilavuz: [
        {ad: 'k1-sec', bitti: [{panel: 'bilgisayar/Köy Müziği.mp3'}, {panel: 'dosya/Köy Müziği.mp3'}, {kod: '"koy_muzigi":'}]}, {ad: 'k1-dosya', bitti: [{panel: 'dosya/Köy Müziği.mp3'}, {kod: '"koy_muzigi":'}]}, {ad: 'k1-kimlik', bitti: {kod: '"koy_muzigi":'}},
        {ad: 'k1-liste', bitti: [{panel: 'dinle'}, {yapti: '^ses:dinle:koy_muzigi'}]}, {ad: 'k1-dinle', bitti: {yapti: '^ses:dinle:koy_muzigi'}},
      ],
      durum: [
        {kod: '"koy_muzigi":', neden: 'Dinle', ad: 's1-dinle', iyi: true}, {kod: '"k_y_m_zi_i":', ad: 's1-oneri'}, {kod: '"[^"]*\\.(?:mp3|ogg|wav)":', ad: 's1-uzanti'}, {neden: 'kimlikli bir ses yok', kod: '"dosya":', ad: 's1-kimlik'}, {neden: 'listesi boş', ad: 's1-silindi', iyi: true},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni'},
      durum: [
        {kod: 'playStaticAudio\\(\\s*"koy_muzigi"\\s*\\)', ad: 's2-ayni'}, {hata: null, kod: 'playStaticSound', ad: 's2-eski', yer: '~playStaticSound'}, {hata: null, kod: 'playStaticAudio\\([^)]*\\d,\\d', ad: 's2-virgul', yer: '~playStaticAudio', yazi: 'Ondalık sayıda nokta kullanılır: 0.6'}, {hata: null, kod: 'playStaticAudio\\(\\s*"[^"]*"\\s*,\\s*[\\d.]', ad: 's2-yer', yer: '~playStaticAudio', yazi: 'Sıra: kimlik, döngü, düzey, hız'},
        {hata: true, kod: 'playStaticAudio\\(\\s*"[^"]*"\\s*,[^,]*,[^,]*\\)', ad: 's2-uc', yer: '~playStaticAudio', yazi: 'Düzeyden sonra hız da yazılır: ..., 0.6, 1.0)'}, {neden: 'Hiçbir ses|Çalan ses', kod: '\\.(?:mp3|ogg|wav)', ad: 's2-uzanti', yer: '~playStaticAudio'}, {neden: 'Hiçbir ses|Çalan ses', ad: 's2-kimlik', yer: '~playStaticAudio'},
        {neden: 'Döngü için', yok: '0\\.6', ad: 's2-dongu', yer: '~playStaticAudio'}, {neden: 'Sesin düzeyi', kod: 'true\\s*\\)', ad: 's2-duzey', yer: '~true', iyi: true}, {neden: 'Sesin düzeyi', kod: 'true\\s*,\\s*1(?:\\.0)?\\s*,\\s*0?\\.6', ad: 's2-sira', yer: '~true'}, {neden: 'Sesin düzeyi', ad: 's2-sayi', yer: '~playStaticAudio', yazi: 'Düzey 0 ile 1 arasındadır.'}, {neden: 'Döngü için', ad: 's2-kapali', yer: '~playStaticAudio', iyi: true},
      ],
    },
    3: {dogru: ['s3-dogru'], ipucu: ['s3-ipucu'], tasi: {0: 's3-muzik', 1: 's3-cesme', 2: 's3-satici'}},
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu', 's4-ipucu2'], goster: 's4-goster', tani: {degismedi: 's4-ayni'},
      durum: [
        {hata: null, kod: '(?:\\bp|\\bc2?|getSubject\\(\\))\\.(?:fade|stop)Audio', ad: 's4-dunya', yer: '~Audio(tutamac', yazi: 'Kumanda dünyadadır: c2.getWorld().fadeAudio(...)'}, {kod: '(?:fade|stop)Audio\\(\\s*"', ad: 's4-ad', yer: '~Audio("koy'}, {hata: null, kod: 'fadeAudio\\(\\s*[a-z]', yok: '=\\s*p\\.playStaticAudio', ad: 's4-kutusuz', yer: '~playStaticAudio', yazi: 'Bu satırın başına bir kutu koy: var tutamac = ...'},
        {kod: 'stopAudio', ad: 's4-kes', yer: '~stopAudio', iyi: true}, {kod: '=\\s*p\\.playStaticAudio', yok: 'fadeAudio', ad: 's4-sakladi', yer: '~scheduleScript', iyi: true}, {kod: 'fadeAudio\\([^,]*,\\s*[1-9]\\d*\\s*,\\s*0\\s*\\)', ad: 's4-sira', yer: '~fadeAudio', yazi: 'Sıra: tutamaç, düzey, kaç tick'}, {kod: 'fadeAudio[\\s\\S]*scheduleScript', ad: 's4-erken', yer: '~fadeAudio'},
        {kod: 'scheduleScript\\(\\s*(?!100\\b)\\d', ad: 's4-sure', yer: '~scheduleScript', yazi: '20 tick = 1 saniye'}, {neden: 'birden kesildi', ad: 's4-kisa', yer: '~fadeAudio', yazi: '20 tick = 1 saniye'}, {neden: 'hâlâ çalıyor', kod: 'fadeAudio\\([^,]*,\\s*0\\s*,', ad: 's4-uzun', yer: '~fadeAudio', yazi: '20 tick = 1 saniye'}, {neden: 'hâlâ çalıyor|yarıya', kod: 'fadeAudio', ad: 's4-sifir', yer: '~fadeAudio'}, {hata: null, neden: 'Zamanlanmış işte', ad: 's4-icerde', yer: '~fadeAudio'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu'], goster: 's5-goster', baska: false, kod: C5.join('\n'),
      kilavuz: [
        {ad: 'k-panel', bitti: [{acik: true}, {kod: 'setString.*fadeAudio.*reset'}]}, {ad: 'k5-kutu', bitti: {kod: '=\\s*p\\.playStaticAudio|setString\\([^;]*playStaticAudio'}}, {ad: 'k5-yaz', bitti: {kod: 'setString\\('}}, {ad: 'k5-kis', bitti: {kod: 'fadeAudio\\('}}, {ad: 'k5-sil', bitti: {kod: 'reset\\('}},
        {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k5-gir', bitti: {yapti: '^bolge:gir:0'}}, {ad: 'k5-cik', bitti: {yapti: '^bolge:cik:0'}},
      ],
      durum: [
        {neden: 'Köye girince [2-9]', ad: 's5-iki'}, {neden: 'Köye girince 0', ad: 's5-yok'}, {kod: '(?:\\bp|[^.\\w]c|getSubject\\(\\))\\.(?:fade|stop)Audio', ad: 's5-dunya'}, {kod: '(?:fade|stop)Audio\\(\\s*\\\\"', ad: 's5-adi'}, {kod: '"koy_sesi":"\\s*var |\\}(?:\\\\n)+var ', ad: 's5-disarida'}, {neden: 'aynı düzeyde|üst üste', yok: 'setString', ad: 's5-yazmadi'},
        {kod: 'setString\\(\\s*\\\\"muzik\\\\",\\s*\\\\"\\w', ad: 's5-tirnak'}, {kod: 'setString\\(\\s*[a-z]', ad: 's5-yer'}, {kod: 'setString\\(\\s*\\\\"(?!muzik\\\\")', ad: 's5-ad'}, {kod: 'stopAudio', neden: 'birden kesildi', ad: 's5-kes', iyi: true}, {neden: 'birden kesildi', ad: 's5-kisa'}, {neden: 'aynı düzeyde', kod: 'if \\(\\s*tutamac\\s*\\)\\s*return', ad: 's5-ters'},
        {neden: 'aynı düzeyde', yok: 'fadeAudio', ad: 's5-kis', iyi: true}, {kod: 'fadeAudio\\([^,]*,\\s*[1-9]\\d*\\s*,\\s*0\\s*\\)', ad: 's5-sira'}, {neden: 'aynı düzeyde|üç saniye sonra', kod: 'fadeAudio', ad: 's5-uzun'}, {neden: 'defterde duruyor', ad: 's5-silmedi', iyi: true}, {neden: 'Müziğin düzeyi', ad: 's5-duzey'},
      ],
    },
    6: {soru: ['s6-log', 's6-dogru', 's6-tutamac'], ipucu: ['s6-ipucu']},
    7: {
      dogru: ['s7-dogru'], ipucu: ['s7-ipucu'], goster: 's7-goster', baska: false, kod: C7.join('\n'),
      kilavuz: [
        {ad: 'k-panel', bitti: [{acik: true}, {kod: 'setString\\(\\\\"muzik_ad.*getString\\(\\\\"muzik_ad.*sustur\\(c, p\\)'}]}, {ad: 'k7-ad', bitti: {kod: 'setString\\(\\s*\\\\"muzik_ad'}}, {ad: 'k7-ayni', bitti: {kod: 'getString\\(\\s*\\\\"muzik_ad'}}, {ad: 'k7-sustur', bitti: {kod: 'function icinde.*sustur\\(.*function cikis'}},
        {ad: 'k-kapat', bitti: {acik: false}}, {ad: 'k5-gir', bitti: {yapti: '^bolge:gir:0'}},
      ],
      durum: [
        {kod: 'setString\\(\\s*\\\\"muzik_ad\\\\",\\s*\\\\"', ad: 's7-tirnak'}, {kod: '!==?\\s*ad\\s*\\)\\s*return', ad: 's7-ters'}, {kod: 'getString\\(\\s*\\\\"muzik_ad', yok: 'setString\\(\\s*\\\\"muzik_ad', ad: 's7-yazmadi'}, {kod: 'function icinde.*setString\\(\\s*\\\\"muzik_ad.*getString\\(\\s*\\\\"muzik_ad.*function cikis', ad: 's7-once'}, {neden: 'Gece oldu, hâlâ', ad: 's7-hangisi'},
        {kod: 'function icinde.*cal\\(c, p, ad\\).*sustur\\(c, p\\).*function cikis', ad: 's7-sira'}, {neden: 'Köyde altı', yok: 'muzik_ad\\\\",|muzik_ad\\\\"\\)\\s*=', ad: 's7-yigin'}, {neden: 'Köyde altı', yok: 'getString\\(\\s*\\\\"muzik_ad', ad: 's7-bekci', iyi: true}, {neden: 'Gece olduktan', ad: 's7-susturmadi', iyi: true}, {neden: 'yeniden girince', ad: 's7-cikis'},
      ],
    },
    8: {dogru: ['s8-dogru']},
  },
  tepki: {
    // Panel görevlerinde aynı olan adımlar
    'k-panel': {c: ['Oyunun altındaki şu düğmeyle paneli yeniden aç. Script orada seni bekliyor.'], i: KY('panelAc')},
    'k-kapat': {c: ['Kod hazır görünüyor. Paneli kapat, kendisi kaydolur.'], i: [['@0:paneli', 'fare', 'panel:kapat'], ['@0:paneli', 'isaret', 'panel:kapat']]},
    // 1: yükleme
    's1-dogru': {c: ['Müziğin artık sunucuda! Oyunculara kendiliğinden gider, kimse bir şey indirmez.'], i: [KUTLA]},
    'k1-sec': {c: ['Solda, listenin altındaki şu düğmeye bas. Bilgisayarının dosyaları açılır.'], i: KY('dosyaSec')},
    'k1-dosya': {c: ['Açılan pencereden şu dosyayı, Köy Müziği’ni seç. Video ses değildir, konser kaydı da çok büyük.'], i: KY('bilgisayar/Köy Müziği.mp3')},
    'k1-kimlik': {c: ['Şu kimlik kutusundakini sil, koy_muzigi yaz. Sonra yükle düğmesine bas.'], i: [['@0:şu', 'fare', 'panel:kimlik'], ['@0:şu', 'isaret', 'panel:kimlik'], ['@0:yükle', 'fare', 'panel:yukle']]},
    'k1-liste': {c: ['Ses sunucuda. Soldaki listede şu ada bas, düğmeleri açılır.'], i: KY('kayit/koy_muzigi')},
    'k1-dinle': {c: ['Yükleme bitti. Şu dinle düğmesine bas.'], i: KY('dinle')},
    's1-dinle': {c: ['Yüklendi, kimliği de doğru! Bir de dinle düğmesine bas.'], i: [['@0:dinle', 'fare', 'panel:dinle'], ['@0:dinle', 'isaret', 'panel:dinle']]},
    's1-oneri': {c: ['Panelin önerdiği ad kalmış, bunu scriptte kim yazabilir? Sil, dosyayı yeniden seç ve kimliği elle düzelt.'], i: [['@0:sil', 'fare', 'panel:sil'], ['@0:sil', 'isaret', 'panel:sil'], ['@0:dosyayı', 'fare', 'panel:dosyaSec']]},
    's1-uzanti': {c: ['Kimliğe uzantı da girmiş. Ad noktadan önce biter. Sil ve uzantısız yükle.'], i: [['@0:sil', 'fare', 'panel:sil'], ['@0:sil', 'isaret', 'panel:sil']]},
    's1-kimlik': {c: ['Dosya yüklendi, ama kimliği görevdekinden farklı. Sil, yeniden seç ve harfi harfine koy_muzigi yaz.'], i: [['@0:sil', 'fare', 'panel:sil'], ['@0:sil', 'isaret', 'panel:sil'], ['@0:koy_muzigi', 'fare', 'gorev']]},
    's1-silindi': {c: ['Liste yine boş. Dosyayı seç, kimliğini düzelt ve yükle.'], i: [['@0:dosyayı', 'fare', 'panel:dosyaSec'], ['@0:dosyayı', 'isaret', 'panel:dosyaSec']]},
    's1-goster': {gosteri: true, kurulum: G1, ortam: {}, panel: 'sounds', c: [
      ['Dosya seçiyorum. Köy Müziği.', null, 0.2], ['Kimliğini düzeltiyorum ve yüklüyorum.', null, 2.4], ['Listeye geldi. Dinliyorum!', null, 0.3],
    ], i: [['@0:dosya', 'panelbas', 'dosyaSec'], ['@0:köy', 'panelbas', 'bilgisayar/Köy Müziği.mp3'], ['@1:düzeltiyorum', 'panelyaz', 'kimlik', 'koy_muzigi', 10], ['@1:yüklüyorum', 'panelbas', 'yukle'], ['@2:dinliyorum', 'panelbas', 'dinle']]},
    // 2: scriptten çal
    's2-dogru': {c: ['Köyün müziği döngüde, tam istediğin düzeyde. Sen durdurana kadar susmaz!'], i: [KUTLA]},
    's2-ayni': {c: ['Müzik çalıyor, ama tam seste ve yalnız bir kez. Kimlikten sonra üç bilgi daha yaz.'], i: [['@0:kimlikten', 'fare', '5:"koy_muzigi"'], ['@0:kimlikten', 'isaret', '5:' + CAL('')]]},
    's2-eski': {c: ['Bu emir zile basar, oyunun kendi sesleri içindir. Yüklediğin dosyayı öteki emir çalar, sonu Audio ile biter.'], i: YERI},
    's2-virgul': {c: ['Sıfır ile altının arasına virgül girmiş. Oyun onları iki ayrı bilgi sanıyor, nokta koy.'], i: YERI},
    's2-yer': {c: ['İkinci yer döngünün. Oraya true yaz, düzey ondan sonra gelsin.'], i: YERI},
    's2-uc': {c: ['Üç bilgiyle bu emir yok. Düzeyden sonra hızı da yaz, bir nokta sıfır.'], i: YERI},
    's2-uzanti': {c: ['Kimliğe uzantı eklemişsin, öyle bir ses yok. Panelde ne yazdıysan yalnız onu yaz.'], i: YERI},
    's2-kimlik': {c: ['Bu kimlikle bir ses bulunamadı. Panelde koy_muzigi yazıyor, harfi harfine aynısı olmalı.'], i: YERI},
    's2-dongu': {c: ['Parça bitince köy sessiz kalıyor. İkinci bilgiyi true yap, düzeyi de ekle.'], i: YERI},
    's2-kapali': {c: ['Düzeyi tam istediğimiz gibi. Ama döngü kapalı, ikinci bilgiyi true yap.'], i: YERI},
    's2-duzey': {c: ['Döngü tamam! Düzeyi hâlâ en yüksekte. true yazısından sonra düzeyi ve hızı ekle.'], i: YERI},
    's2-sira': {c: ['Düzey ile hız yer değiştirmiş, müzik ağır çekim çalıyor. Düzey önce gelir.'], i: YERI},
    's2-sayi': {c: ['Düzey istenenden farklı. Sıfırla bir arasında bir sayı, burada sıfır nokta altı olacak.'], i: YERI},
    's2-ipucu': {c: ['Kuş sesini hatırla. Kimlikten sonra döngü, düzey ve hız, aralarında virgülle.'], i: [['@0:kimlikten', 'fare', '5:);']]},
    's2-ipucu2': {c: ['Kapanan parantezden önce şunlar gelecek. Virgül, true, virgül, sıfır nokta altı, virgül, bir nokta sıfır.'], i: [['@0:parantezden', 'fare', '5:);']]},
    's2-goster': {gosteri: true, kod: B2, ortam: {sesler: {koy_muzigi: {sn: 96}}, seviye: 1}, c: [
      ['Kimlikten sonra döngüyü açıyorum.', null, 0.2], ['Düzey sıfır nokta altı, hız bir.', null, 0.2], ['Çalıştırıyorum. Köyün müziği!', null, 0.5],
    ], i: [['@0:döngüyü', 'arasina', 5, ');', ', true'], ['@1:düzey', 'arasina', 5, ');', ', 0.6'], ['@1:hız', 'arasina', 5, ');', ', 1.0'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:köyün', 'fare', 'oyun']]},
    // 3: taşıma
    's3-dogru': {c: ['Üçü de yerinde! Kulakta, bir noktada ve NPC’nin üstünde.']},
    's3-muzik': {c: ['Bunu yalnız bir kişi duyacak ve yürüse de değişmeyecek. Ses kimin kulağında çalmalı?']},
    's3-cesme': {c: ['Çeşme yerinden oynamaz. Uzaktaki az, yakındaki çok duymalı. Bir konum isteyen çağrıya bak.']},
    's3-satici': {c: ['Satıcı durmadan dolaşıyor. Ses sabit bir yerde kalırsa arkasından bakar. Ses kime bağlı olmalı?']},
    's3-ipucu': {c: ['Çağrıların başına bak. Oyuncu, dünya ya da NPC. Sesin sahibi orada yazıyor.'], i: [['@0:çağrıların', 'fare', 'kutu-0'], ['@0:dünya', 'fare', 'kutu-1'], ['@0:npc', 'fare', 'kutu-2']]},
    // 4: kumanda
    's4-dogru': {c: ['Duydun mu? Müzik kesilmedi, usulca uzaklaştı. Kumanda sende!'], i: [KUTLA]},
    's4-ayni': {c: ['Müzik beş saniye sonra da sürüyor. Dönen tutamacı bir kutuya al, bekleyen işin içinde o sesi kıs.'], i: [['@0:tutamacı', 'fare', '5:p.playStaticAudio'], ['@0:tutamacı', 'isaret', '5:' + CAL()], ['@0:bekleyen', 'fare', '9://']]},
    's4-dunya': {c: ['Bu düğmeler oyuncuda değil, dünyada. Araya dünyayı veren emri koy.'], i: YERI},
    's4-ad': {c: ['Buraya sesin adı değil, kumandası gelir. Çalan emrin döndürdüğü kutuyu yaz.'], i: YERI},
    's4-kutusuz': {c: ['Kısarken kullandığın kutu hiç açılmamış. Çalan emrin döndürdüğünü o kutuya koy.'], i: YERI},
    's4-kes': {c: ['Müzik sustu, ama bıçak gibi kesildi. Usulca kısan emri kullan, bak, şöyle yazılır.'], i: [...YERI, ['@0:bak', 'etiket', 'gorev', KISMA, 'sari', '@0+900']]},
    's4-sakladi': {c: ['Kumanda artık kutuda! Şimdi bekleyen işin içinde o sesi kıs.'], i: YERI},
    's4-sira': {c: ['Son iki sayı yer değiştirmiş. Düzey önce gelir, süre sonra.'], i: YERI},
    's4-erken': {c: ['Kısma satırı bekleyen işin dışında, müzik daha başlarken kısılıyor. Onu içeri al.'], i: YERI},
    's4-sure': {c: ['Kısılma beşinci saniyede başlasın. Yirmi tick bir saniye, beş saniye kaç eder?'], i: YERI},
    's4-kisa': {c: ['O kadar hızlı kısıldı ki kesildi gibi oldu. İki saniye, kırk tick eder.'], i: YERI},
    's4-uzun': {c: ['Kısılıyor, ama çok yavaş. İki saniye, kırk tick eder.'], i: YERI},
    's4-sifir': {c: ['Ses kısıldı, ama hâlâ var. Tutamaçtan sonraki sayı ineceği düzeydir, sıfır olsun.'], i: YERI},
    's4-icerde': {c: ['Müzik başladı, ama bekleyen iş hata verdi. Kırmızı yazıda hangi satır olduğu yazıyor.'], i: [['@0:kırmızı', 'fare', 'gorev']]},
    's4-ipucu': {c: ['İki yer değişecek. Çalan satırın başına bir kutu, bekleyen işin içine kısma satırı.'], i: [['@0:çalan', 'fare', '5:p.playStaticAudio'], ['@0:bekleyen', 'fare', '7:scheduleScript']]},
    's4-ipucu2': {c: ['Kısma satırı üç şey ister. Tutamaç, sıfır, kırk. Rüzgârda olduğu gibi dünyaya söylenir.'], i: [['@0:kısma', 'fare', '7:scheduleScript']]},
    's4-goster': {gosteri: true, kod: B4, ortam: {sesler: {koy_muzigi: {sn: 96}}, seviye: 2}, c: [
      ['Dönen değeri tutamaç kutusuna alıyorum.', null, 0.2], ['Bekleyen işte dünyaya söylüyorum. Bu sesi kırk tickte sıfıra indir.', null, 0.2], ['Çalıştırıyorum. Müzik başladı, beş saniye bekliyoruz.', null, 2.4], ['Şimdi usulca kısılıyor.', null, 1],
    ], i: [['@0:tutamaç', 'degistir', 5, 'p.play', 'var tutamac = p.play'], ['@1:dünyaya', 'degistir', 9, NOT4, KIS], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:müzik', 'fare', 'oyun']]},
    // 5: köye girince
    's5-dogru': {art: 2.2, c: ['Giriş ve çıkış aynı kaydı paylaşıyor. Kaç kez girersen gir, tek müzik. Haydi köye bir yürü!'], i: [KUTLA, ['@0:haydi', 'fare', 'panel:yer/0'], ['@0:haydi', 'isaret', 'panel:yer/0']]},
    'k5-kutu': {c: ['Çalan satır bir tutamaç döndürüyor, ama onu tutan yok. Satırın başına bir kutu koy.'], i: [['@0:çalan', 'fare', '5:p.playStaticAudio']]},
    'k5-yaz': {c: ['Tutamaç kutuda. Altına bir satır ekle, onu muzik adıyla deftere yaz.'], i: [['@0:altına', 'fare', 'editor'], ['@0:muzik', 'fare', 'gorev']]},
    'k5-kis': {c: ['Giriş tamam. Çıkışta tutamaç zaten okunmuş, geriye onu kırk tickte sıfıra kısmak kaldı.'], i: [['@0:çıkışta', 'fare', 'editor'], ['@0:kısmak', 'etiket', 'gorev', KISMA, 'sari', '@0+900']]},
    'k5-sil': {c: ['Kısma tamam. Altına muzik kaydını silen satırı da ekle.'], i: [['@0:altına', 'fare', 'editor']]},
    'k5-gir': {c: ['Bağlantı hazır. Şu düğmeyle köye gir ve listeyi izle.'], i: KY('yer/0')},
    'k5-cik': {c: ['Müzik çalıyor. Şu düğmeyle köyden çık.'], i: KY('yer/1')},
    's5-iki': {c: ['Girince iki müzik birden başlıyor. Çalan satır iki kez yazılmış, birini sil.'], i: [['@0:çalan', 'fare', 'panel:panelAc']]},
    's5-yok': {c: ['Köye girince müzik başlamadı. Çalan satır yerinde mi, kimliği doğru mu, bir bak.'], i: [['@0:köye', 'fare', 'oyun']]},
    's5-dunya': {c: ['Kısan ve durduran emirler oyuncuda değil, dünyada. Araya dünyayı veren emri koy.']},
    's5-adi': {c: ['Kısma emrine müziğin adını verdin. O, defterden okuduğun tutamacı ister.']},
    's5-disarida': {c: ['En dıştaki kutu da işe yaramaz, her çalıştırma onu baştan kurar. Tutamacı defterden oku.'], i: [['@0:defterden', 'fare', 'defter']]},
    's5-yazmadi': {c: ['Çıktın, müzik susmadı. Çünkü defterde tutamaç yok. Girişte onu muzik adıyla yaz.'], i: [['@0:defterde', 'fare', 'defter']]},
    's5-tirnak': {c: ['Deftere kutunun içi değil, adı yazıldı. Kutunun çevresindeki tırnakları kaldır.'], i: [['@0:deftere', 'fare', 'defter']]},
    's5-yer': {c: ['Deftere yazarken önce kaydın adı gelir, sonra içi. İkisinin yerini değiştir.'], i: [['@0:deftere', 'fare', 'defter']]},
    's5-ad': {c: ['Girişte başka bir ada yazdın, çıkış muzik adını okuyor. İki ad aynı olmalı.'], i: [['@0:girişte', 'fare', 'defter']]},
    's5-kes': {c: ['Tutamaç bulundu, müzik sustu. Ama birden kesildi, onu kısan emirle değiştir.'], i: [['@0:müzik', 'fare', 'oyun'], ['@0:kısan', 'etiket', 'gorev', KISMA, 'sari', '@0+900']]},
    's5-kisa': {c: ['Müzik kısılmaya vakit bulamadı. Süreyi kırk tick yap.'], i: [['@0:müzik', 'fare', 'oyun']]},
    's5-ters': {c: ['Koşul ters duruyor. Tutamaç varken çıkıp gidiyor, oysa boşken çıkmalı. Başına ünlem koy.']},
    's5-kis': {c: ['Tutamaç defterde! Şimdi çıkışta onu kullan, müziği kırk tickte sıfıra indir.'], i: [['@0:defterde', 'fare', 'defter']]},
    's5-uzun': {c: ['Müzik çıktıktan çok sonra bile sürüyor. Sıfıra insin, süresi de kırk tick olsun.'], i: [['@0:müzik', 'fare', 'oyun']]},
    's5-sira': {c: ['Kısma emrinin son iki sayısı yer değiştirmiş. Düzey önce gelir, süre sonra.']},
    's5-silmedi': {c: ['Müzik usulca sustu! Geriye defterdeki eski kaydı silmek kaldı.'], i: [['@0:defterdeki', 'fare', 'defter']]},
    's5-duzey': {c: ['Müzik çalıyor, ama düzeyi değişmiş. Köyde sıfır nokta altı kalsın.'], i: [['@0:müzik', 'fare', 'oyun']]},
    's5-ipucu': {c: ['Hanı hatırla. Giren kumandayı deftere bırakıyordu, çıkan oradan alıyordu.'], i: [['@0:deftere', 'fare', 'defter']]},
    's5-goster': {gosteri: true, kurulum: G5(B5), ortam: O5, panel: 'scripts/koy_sesi', c: [
      ['Tutamacı kutuya alıp deftere yazıyorum.', null, 0.2], ['Çıkışta tutamaç yoksa çık. Varsa kırk tickte kıs, kaydı sil.', null, 0.2], ['Kapatıp giriyorum. Tek müzik.', null, 1.4], ['Çıkıyorum. Usulca sustu!', null, 1.6],
    ], i: [
      ['@0:kutuya', 'degistir', 5, 'p.play', 'var tutamac = p.play'], ['@0:deftere', 'ekle', 5, `    ${YAZ5}`], ['@1:çıkışta', 'degistir', 14, NOT5, 'if (!tutamac) return;'], ['@1:varsa', 'ekle', 14, `    ${KIS5}`], ['@1:kaydı', 'ekle', 15, `    ${SIL5}`],
      ['@2:kapatıp', 'panelkapat'], ['@2:giriyorum', 'panelbas', 'yer/0'], ['@2:tek', 'fare', 'oyun'], ['@3:çıkıyorum', 'panelbas', 'yer/1'], ['@3:usulca', 'fare', 'oyun'],
    ]},
    // 6: soru
    's6-dogru': {c: ['Doğru! Ona sesin kimliğini sorarsın, neden çalmadığını yazar. Sorun yoksa boş döner.']},
    's6-log': {c: ['Çalınamayan ses hata sayılmaz, script yoluna devam eder. Günlükte bir şey bulamazsın.']},
    's6-tutamac': {c: ['Ses çalınamayınca tutamaç da gelmez. Elinde bakacak bir şey yok, nedeni ayrıca sorman gerekir.']},
    's6-ipucu': {c: ['Birine sorman gerek. Hangi şıkta sesin kimliğini verip cevap alıyorsun?']},
    // 7: gündüz ve gece
    's7-dogru': {art: 2.6, c: ['Köyün gündüzü ayrı, gecesi ayrı, ikisi hiç üst üste binmiyor. Köye gir, geceyi işaretle ve dinle!'], i: [KUTLA, ['@0:köye', 'fare', 'panel:yer/0'], ['@0:geceyi', 'fare', 'panel:ayar/gece']]},
    'k7-ad': {c: ['Müziği başlatan fonksiyon tutamacı yazıyor. Hemen altına parçanın adını da yaz, kaydın adı muzik_ad.'], i: [['@0:başlatan', 'fare', '22:p.getStates'], ['@0:kaydın', 'fare', 'gorev']]},
    'k7-ayni': {c: ['Ad artık defterde. İçerideyken çalışan fonksiyonda ona bak, gereken adla aynıysa çık.'], i: [['@0:içerideyken', 'fare', 'editor']]},
    'k7-sustur': {c: ['Karşılaştırma tamam. Yenisini çalmadan önce eskisini susturan satırı ekle.'], i: [['@0:yenisini', 'fare', 'editor']]},
    's7-yigin': {c: ['Her saniye yeni bir müzik ekleniyor. Çalan parçanın adını deftere yaz, sonra ona bakıp karar ver.'], i: [['@0:her', 'fare', 'oyun'], ['@0:deftere', 'fare', 'defter']]},
    's7-bekci': {c: ['Ad deftere yazılıyor. Ama ona bakan yok, müzik her saniye baştan başlıyor. Aynıysa çıkan satırı koy.'], i: [['@0:ad', 'fare', 'defter']]},
    's7-yazmadi': {c: ['Karşılaştırma var, ama defterde ad yok. Müziği başlatan fonksiyona onu yazan satırı ekle.'], i: [['@0:defterde', 'fare', 'defter']]},
    's7-tirnak': {c: ['Deftere parçanın adı yerine düz bir yazı gitti. İkinci bilgideki tırnakları kaldır.'], i: [['@0:deftere', 'fare', 'defter']]},
    's7-ters': {c: ['Koşul ters duruyor. Ad farklıyken çıkıyor, köy sessiz kalıyor. Aynıysa çıkmalı.']},
    's7-once': {c: ['Adı karşılaştırmadan önce yazdın, hep aynı çıkıyor. Onu müziği başlatan fonksiyona taşı.']},
    's7-hangisi': {c: ['Bir şey çalıyor diye çıkıyorsun, ne çaldığına bakmıyorsun. Defterdeki adı, gereken adla karşılaştır.'], i: [['@0:defterdeki', 'fare', 'defter']]},
    's7-sira': {c: ['Yenisini çalıp hemen ardından onu susturuyorsun. Susturan satır önce gelsin.']},
    's7-susturmadi': {c: ['Gece parçası başladı, ama gündüzünki de sürüyor. Çalmadan önce eskisini sustur.'], i: [['@0:gece', 'fare', 'oyun']]},
    's7-cikis': {c: ['Çıkarken parçanın adı defterde kalıyor. Dönünce oyun onu çalıyor sanıyor. Susturan fonksiyon iki kaydı da silsin.'], i: [['@0:defterde', 'fare', 'defter']]},
    's7-ipucu': {c: ['İki kutuyu hatırla. Defterde yazan ad ve şimdi gereken ad. Aynıysa dokunma.'], i: [['@0:defterde', 'fare', 'defter']]},
    's7-goster': {gosteri: true, kurulum: G7(B7), ortam: O7, panel: 'scripts/koy_sesi', c: [
      ['Tutamacın altına parçanın adını da yazıyorum.', null, 0.2], ['İçerideyken bakıyorum, aynıysa çık. Değilse önce sustur.', null, 0.2], ['Kapatıp giriyorum. Gündüz parçası, tek başına.', null, 1], ['Gece oldu, parça değişti!', null, 1.8],
    ], i: [
      ['@0:altına', 'ekle', 22, `    ${AD7}`], ['@1:bakıyorum', 'ekle', 31, `    ${AYNI}\n`], ['@1:sustur', 'ekle', 33, `    ${SUS}`],
      ['@2:kapatıp', 'panelkapat'], ['@2:giriyorum', 'panelbas', 'yer/0'], ['@2:tek', 'fare', 'oyun'], ['@3:gece', 'panelbas', 'ayar/gece'], ['@3:değişti', 'fare', 'oyun'],
    ]},
    's8-dogru': {c: ['Artık sunucunda senin sesin var. Arkadaşların evine girince ne duyacak, ona sen karar veriyorsun.']},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['k1-sec', IP], ['k1-dosya', [['bas', 'dosyaSec'], ...IP]], ['k1-kimlik', [['bas', 'bilgisayar/Köy Müziği.mp3'], ...IP]], ['s1-oneri', [['bas', 'yukle']]], SILDI, ['s1-uzanti', YUKLE('Köy Müziği.mp3', 'koy_muzigi.mp3')],
      SILDI, ['s1-kimlik', YUKLE('Köy Müziği.mp3', 'koymuzigi')], SILDI, ['s1-dinle', YUKLE('Köy Müziği.mp3', 'koy_muzigi')], ['k1-dinle', IP], ['k1-liste', [['bas', 'dosyaSec'], ...IP]], ['s1-dogru', [['bas', 'kayit/koy_muzigi'], ['bas', 'dinle']]],
    ],
    2: [
      ['s2-ayni', B2], ['s2-uc', K2(', true, 0.6')], ['s2-uzanti', K2(', true, 0.6, 1.0', 'koy_muzigi.ogg')], ['s2-kimlik', K2(', true, 0.6, 1.0', 'Koy Muzigi')], ['s2-eski', MAIN('', 'p.playStaticSound("koy_muzigi", 0.6, 1.0);')], ['s2-virgul', K2(', true, 0,6, 1.0')], ['s2-yer', K2(', 0.6, true, 1.0')], ['s2-dongu', K2(', false')],
      ['s2-duzey', K2(', true')], ['s2-sira', K2(', true, 1.0, 0.6')], ['s2-sayi', K2(', true, 6, 1.0')], ['s2-kapali', K2(', false, 0.6, 1.0')], ['parantez', K2().map((x) => x.replace('1.0);', '1.0;'))], ['s2-dogru', C2],
    ],
    3: [['s3-ipucu', IP], ['s3-muzik', [['tasi', 1, 2]]], ['s3-cesme', [['tasi', 2, 3]]], ['s3-satici', [['tasi', 3, 2]]], ['s3-dogru', [['tasi', 1, 1], ['tasi', 2, 2], ['tasi', 3, 3]]]],
    4: [
      ['s4-ayni', B4], ['s4-sakladi', K4({is: NOT4})], ['s4-kes', K4({is: 'c2.getWorld().stopAudio(tutamac);'})], ['s4-ad', K4({is: KIS.replace('tutamac', '"koy_muzigi"')})], ['s4-dunya', K4({is: KIS.replace('c2.getWorld()', 'c2.getSubject()')})], ['s4-kutusuz', K4({cal: CAL()})], ['s4-sira', K4({is: KIS.replace('0, 40', '40, 0')})],
      ['s4-erken', MAIN(TUT(), '', 'c.getWorld().fadeAudio(tutamac, 0, 40);', '', ...BEKLE(100, NOT4))], ['s4-sure', K4({t: 5})], ['s4-kisa', K4({is: KIS.replace('40', '2')})], ['s4-uzun', K4({is: KIS.replace('40', '400')})], ['s4-sifir', K4({is: KIS.replace('0, 40', '0.2, 40')})], ['s4-icerde', K4({is: KIS.replace('(tutamac', '(tutamak')})], ['s4-dogru', C4],
    ],
    5: [
      ['k5-kutu', IP], ['s5-yazmadi', [['bas', 'yer/0']]], ['k-panel', IP], ['k5-yaz', [['bas', 'panelAc'], ['kod', K5({gir: [TUT()], cik: [NOT5]})], ...IP]], ['s5-iki', YAZK(K5({gir: [CAL(), TUT(), YAZ5]}))], ['s5-kis', YAZK(K5({cik: [NOT5]}))], ['k5-kis', IP], ['s5-adi', YAZK(K5({cik: [KIS5.replace('tutamac', '"koy_muzigi"'), SIL5]}))],
      ['s5-dunya', YAZK(K5({cik: [KIS5.replace('c.getWorld()', 'p'), SIL5]}))], ['s5-disarida', YAZK(K5({bas: ['var tutamac = null;', ''], gir: ['tutamac = ' + CAL()], cik: [KIS5], oku: ''}))], ['s5-tirnak', YAZK(K5({gir: [TUT(), 'p.getStates().setString("muzik", "tutamac");']}))], ['s5-yer', YAZK(K5({gir: [TUT(), 'p.getStates().setString(tutamac, "muzik");']}))],
      ['s5-ad', YAZK(K5({gir: [TUT(), YAZ5.replace('"muzik"', '"koy_muzigi"')]}))], ['s5-kes', YAZK(K5({cik: ['c.getWorld().stopAudio(tutamac);', SIL5]}))], ['s5-kisa', YAZK(K5({cik: [KIS5.replace('40', '4'), SIL5]}))], ['s5-ters', YAZK(K5({cik: ['if (tutamac) return;', KIS5, SIL5]}))], ['s5-uzun', YAZK(K5({cik: [KIS5.replace('40', '400'), SIL5]}))], ['s5-sira', YAZK(K5({cik: [KIS5.replace('0, 40', '40, 0'), SIL5]}))],
      ['k5-sil', [['kod', K5({cik: [KIS5]})], ...IP]], ['s5-silmedi', [['bas', 'kaydet']]], ['s5-duzey', YAZK(K5({gir: [TUT('tutamac', ', true, 1.0, 1.0'), YAZ5]}))], ['s5-yok', YAZK(K5({gir: [TUT('tutamac', undefined, 'koy_muzik'), YAZ5]}))], ['parantez', YAZK(C5.map((x) => x.replace('0, 40);', '0, 40;')))], ['k-kapat', [['kod', C5], ...IP]], ['k5-cik', [['bas', 'kapat']]], ['s5-dogru', [['bas', 'yer/0'], ['bas', 'yer/1']]],
    ],
    6: [['s6-log', 0], ['s6-tutamac', 2], ['s6-dogru', 1]],
    7: [
      ['k7-ad', IP], ['s7-yigin', [['bas', 'yer/0']]], ['k-panel', IP], ['s7-bekci', [['bas', 'panelAc'], ...YAZK(K7({ic: [CAL7]}))]], ['k7-ayni', IP], ['s7-yazmadi', YAZK(K7({ad: []}))], ['s7-susturmadi', YAZK(K7({ic: [AYNI, '', CAL7]}))], ['k7-sustur', IP], ['s7-hangisi', YAZK(K7({ad: [], ic: ['if (p.getStates().getString("muzik")) return;', '', CAL7]}))],
      ['s7-tirnak', YAZK(K7({ad: [AD7.replace(', ad', ', "ad"')]}))], ['s7-ters', YAZK(K7({ic: [AYNI.replace('===', '!=='), '', SUS, CAL7]}))], ['s7-once', YAZK(K7({ad: [], ic: [AD7, AYNI, SUS, CAL7]}))], ['s7-sira', YAZK(K7({ic: [AYNI, '', CAL7, SUS]}))], ['s7-cikis', YAZK(K7({sil: []}))],
      ['k-kapat', [['kod', C7], ...IP]], ['s7-dogru', [['bas', 'kapat']]],
    ],
  },
}));
