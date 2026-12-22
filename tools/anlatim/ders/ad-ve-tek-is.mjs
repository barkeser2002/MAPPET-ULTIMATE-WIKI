// 55. ders (zor seviyenin ilki): işe doğru adı ver, nedenini söyle, aynı şeyi üç kez yazma. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
const ic = (s) => s.map((x) => (x ? '    ' + x : x)), DEG = (l, a, b) => l.map((x) => x.replace(a, b));
/** Bir fonksiyonun satırları */
const F = (bas, ...s) => [`function ${bas}`, '{', ...ic(s), '}'];
const IF = (sart, evet, hayir) => [`if (${sart})`, '{', ...ic(evet), '}', ...(hayir ? ['else', '{', ...ic(hayir), '}'] : [])];
/** Cümle ve okunuşu: VIP, null, return gibi sözcükler */
const O = (t, w) => [t, [['VIP', 'vi ay pi'], [/\bnull\b/g, 'nal'], [/\bNull\b/g, 'Nal'], [/\breturn\b/g, 'riturn'], [/\btrue\b/g, 'tru'], [/\bfalse\b/g, 'fols'], ['alabilirMi', 'alabilir mi']].reduce((s, [a, b]) => s.replaceAll(a instanceof RegExp ? a : new RegExp(a, 'g'), b), t), ...(w ? [w] : [])];
// ---- 1. adım: soruya ad ver ----
const SABIT = ['var FIYAT = 50,', '    EN_AZ_SEVIYE = 5;', ''], DEFTER = 'var s = p.getStates();';
const ALTIN = 's.getNumber("altin") >= FIYAT', SEV = 'p.getXpLevel() >= EN_AZ_SEVIYE', YOK = '!s.has("vip")', SART = `${ALTIN} && ${SEV} && ${YOK}`, SOR = 'alabilirMi(p)';
const ANA1 = (sart) => F('main(c)', 'var p = c.getSubject(),', '    s = p.getStates();', '', ...IF(sart, ['s.add("altin", -FIYAT);', 's.setNumber("vip", 1);', 'p.send("§6Artık VIP oyuncusun!");'], ['p.send("§cVIP alamazsın.");']));
const K1 = (fn, sart = SOR) => [...SABIT, ...(fn ? [...fn, ''] : []), ...ANA1(sart)], AL = (...s) => F(SOR, DEFTER, '', ...s), RET = (x) => AL(`return ${x};`);
const B1 = K1(null, SART), C1 = K1(RET(SART));
// ---- 2. adım: nedenini söyle ----
const ENG = ['if (s.has("vip")) return "Zaten VIP oyuncusun.";', 'if (p.getXpLevel() < EN_AZ_SEVIYE) return EN_AZ_SEVIYE + ". seviye gerekiyor.";', 'if (s.getNumber("altin") < FIYAT) return FIYAT + " altın gerekiyor.";'], BOS = 'return null;';
const K2 = (...s) => [...SABIT, ...F('engel(p)', DEFTER, '', ...s), '', ...F('main(c)', 'var p = c.getSubject(),', '    sorun = engel(p);', '', ...IF('sorun', ['p.send("§c" + sorun);', 'return;']), '', 'p.getStates().add("altin", -FIYAT);', 'p.getStates().setNumber("vip", 1);', 'p.send("§6Artık VIP oyuncusun!");')];
const B2 = K2(BOS), C2 = K2(...ENG, '', BOS), UC = (a = ENG[0], b = ENG[1], c = ENG[2]) => K2(...[a, b, c].filter(Boolean), '', BOS);
// ---- 3. adım: aynı şeyi üç kez yazma ----
const BAS = '"§8[§6Sunucu§8] §f" + ', PLING = (perde) => `p.playStaticSound("minecraft:block.note.pling", 1, ${perde});`, YAZI = ['"Hoş geldin!"', '"Bugün çift deneyim var."', '"Etkinlik saat 20\'de."'], PERDE = ['1', '1.2', '1.4'];
const ESKI = YAZI.flatMap((y, i) => [...(i ? [''] : []), `p.send(${BAS}${y});`, PLING(PERDE[i])]), CAGRI = YAZI.map((y, i) => `bildir(p, ${y}, ${PERDE[i]});`), BILDIR = [`p.send(${BAS}yazi);`, PLING('perde')];
const ANA3 = (...s) => F('main(c)', 'var p = c.getSubject();', '', ...s), K3 = (govde, cagri = CAGRI, bas = 'bildir(p, yazi, perde)') => [...F(bas, ...govde), '', ...ANA3(...cagri)], B3 = ANA3(...ESKI), C3 = K3(BILDIR);
// ---- Ortamlar ----
const O1 = {seviye: 7, defter: {altin: 80}, defterGoster: true, kontrol: ['seviye']}, O2 = {...O1, seviye: 2}, SEVIYE = 'ayar/seviye', EGIL = 'ayar/egil';
// ---- Örnekler ----
const VER3 = 'p.giveItem(mappet.createItem("minecraft:diamond", 3));', ISLEM = [...F('islem1(p)', VER3), '', ...F('islem2(p)', 'p.getInventory().clear();'), '', ...ANA3('islem2(p);')];
const GIZLI = [...F('selamla(p)', 'p.send("§eHoş geldin!");'), '', ...F('iyilestir(p)', 'p.setHp(20);', VER3), '', ...F('zipla(p)', 'p.setMotion(0, 1, 0);')];
const UCSART = 'p.getHp() > 10 && p.isSneaking()', UCUS = ['var GUC = 1;', '', ...ANA3(...IF(UCSART, ['p.setMotion(0, GUC, 0);'], ['p.send("§cUçamazsın.");']))], UCFN = F('ucabilirMi(p)', `return ${UCSART};`);
const MERDIVEN = ANA3(...IF('p.getHp() > 5', IF('p.isSneaking()', ['p.send("§aKapı açıldı.");'], ['p.send("§cEğilerek gel.");']), ['p.send("§cCanın çok az.");']));
const DUZ = [...F('kapiEngeli(p)', BOS), '', ...F('main(c)', 'var p = c.getSubject(),', '    sorun = kapiEngeli(p);', '', 'p.send(sorun ? "§c" + sorun : "§aKapı açıldı.");')];
const URUN = [['Ekmek', 'bread', 1], ['Kurabiye', 'cookie', 8], ['Elma', 'apple', 3]], FIRIN = (...s) => ['// Fırının sabah işi', '', ...s];
const FIRIN1 = FIRIN(...ANA3(...URUN.flatMap(([a, e, n], i) => [...(i ? [''] : []), `p.send("§e[Fırın] §f" + "${a} hazır!");`, `p.giveItem(mappet.createItem("minecraft:${e}", ${n}));`])));
const HAZIR = F('hazir(p, yazi, esya, adet)', 'p.send("§e[Fırın] §f" + yazi);', 'p.giveItem(mappet.createItem(esya, adet));'), FIRIN2 = FIRIN(...HAZIR, '', ...ANA3(...URUN.map(([a, e, n]) => `hazir(p, "${a} hazır!", "minecraft:${e}", ${n});`)));
const BAK = [[0, 0.3, 0.8, 0, 5]];

export default ders({
  slug: 'ad-ve-tek-is', no: 55, seviye: 'zor', baslik: 'Ad ve tek iş',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 2, kod: C2, ortam: O2, duzen: 'oyun', on: 0.9, art: 0.5, c: [
      O('VIP olmak istiyorum. Olmadı, ama nedenini söyledi. Beşinci seviye gerekiyormuş.', 0.2),
      O('Seviyemi yediye çıkarıyorum, bir daha basıyorum. Artık VIP oyuncusun!', 0.3),
    ], i: [['@0:istiyorum', 'tikla', 'calistir'], ['@0:nedenini', 'fare', 'sohbet'], ['@1:seviyemi', 'panelyaz', SEVIYE, '7', 1], ['@1:bir', 'tikla', 'calistir'], ['@1:artık', 'kutla', 'sohbet']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 2, kod: C2, ortam: O2, duzen: 'kod', art: 0.8, c: [
      'Ana fonksiyon da cümle gibi okunuyor. Sorun varsa söyle ve bitir, yoksa ver.',
    ], i: [['@0:ana', 'odak', [15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29]], ['@0:ana', 'fare', '15:main'], ['@0:sorun', 'fare', '20:sorun'], ['@0:söyle', 'fare', '22:p.send'], ['@0:yoksa', 'fare', '27:"vip"']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Zor seviyeye hoş geldin. Orta seviye bitti, kodun artık çalışıyor. Bundan sonra onu usta işi yapmayı konuşacağız.',
      'Bugün işlere doğru adı vereceğiz, oyuncuya nedenini söyleyeceğiz, aynı satırları üç kez yazmayı bırakacağız.',
    ], perde: {gorsel: GIRIS(55, 'Zor', 'Ad ve tek iş', [['Ad, işi söylesin', '@1:işlere'], ['Olmadıysa nedenini söyle', '@1:oyuncuya'], ['Üç kez yazma, bir kez yaz', '@1:aynı']])}},
    {ad: 'kavanoz', kisim: 'anlat', bolum: 'Ad ne söyler', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Mutfakta üç kavanoz var. Üstlerinde bir, iki, üç yazıyor. Çayına hangisinden koyarsın?',
      'İkinciyi mi seçtin? Tuzmuş!',
      'Üstünde şeker yazsaydı hiç düşünmezdin. Koddaki adlar da bu etiketlerdir.',
    ], perde: {gorsel: [
      ...['un', 'tuz', 'şeker'].flatMap((v, i) => [
        {t: 'kutu', x: 170 + i * 600, y: 130, boy: 380, ad: `islem${i + 1}`, r: 'turuncu', gir: 4 + i * 5, gizle: '@2:üstünde', deger: i === 1 ? [['@1:tuzmuş', v]] : [[9999, v]]},
        {t: 'kutu', x: 170 + i * 600, y: 130, boy: 380, ad: v, r: 'yesil', goster: `@2:üstünde+${6 + i * 5}`, gir: `@2:üstünde+${6 + i * 5}`, deger: [[`@2:şeker+${8 + i * 6}`, v]]}]),
      {t: 'buyuk', y: 770, yazi: 'Çaya hangisi?', punto: 120, r: 'sari', an: '@0:çayına', son: '@1:tuzmuş-4'}, {t: 'buyuk', y: 770, yazi: 'Tuzlu çay!', punto: 130, r: 'pembe', an: '@1:tuzmuş', son: '@2-4'}, {t: 'buyuk', y: 770, yazi: 'Koddaki ad, kavanozun etiketi', punto: 104, r: 'yesil', an: '@2:koddaki'},
    ]}},
    {ad: 'eyvah', kisim: 'anlat', gosteri: true, adim: 1, kod: ISLEM, ortam: {esyalar: ['iron_sword', ['bread', 5], ['apple', 8], ['emerald', 12]]}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bunu üç ay önce yazmışım. Elmas veren hangisiydi? İkinci işlemdir herhalde.',
      ['Çalıştırıyorum. Eyvah, çantam boşaldı!', null, 0.2],
      ['Adları düzeltiyorum. Biri elmas ver, öteki çantayı boşalt.', null, 0.3],
      ['Şimdi içine bakmadan doğru olanı seçiyorum. İşte elmaslar!', null, 0.2],
    ], i: [
      ['@0:elmas', 'fare', '1:islem1'], ['@0:ikinci', 'fare', '15:islem2'], ['@0:ikinci', 'isaret', '15:islem2', '@1'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:eyvah', 'fare', 'hotbar'],
      ['@2:biri', 'degistir', 1, 'islem1', 'elmasVer'], ['@2:öteki', 'degistir', 6, 'islem2', 'cantayiBosalt'], ['@3:doğru', 'degistir', 15, 'islem2', 'elmasVer'], ['@3:işte', 'tikla', 'calistir'], ['@3:elmaslar', 'kutla', 'hotbar'],
    ]},
    {ad: 'dokun', bolum: 'Tek iş', gosteri: true, adim: 1, kod: GIZLI, ortam: {can: 8}, duzen: 'kod', c: ['İkinci kural da şu. Bir fonksiyon tek iş yapar, adı da o işi söyler. Burada bir satır, adının söylemediği bir işi gizlice yapıyor. Hangisi? Üstüne dokun.'],
      dokun: {dogru: ['9:' + VER3], yakin: ['6:function iyilestir(p)', '8:p.setHp(20);'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'tren', kisim: 'anlat', bolum: 'Soruya ad ver', gosteri: true, adim: 1, kod: B1, ortam: O1, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Hız treninin kapısındaki görevli üç şeye bakar. Boyun, biletin, kemerin.',
      'Ama arkadaşın sana tek soru sorar. Binebilir misin? Cevap ya evet, ya hayır.',
      O('Bizim kodda da üç bakış var, soru ise tek. Bu oyuncu VIP alabilir mi?'),
    ], perde: {gorsel: [
      {t: 'kagit', x: 110, y: 130, w: 800, baslik: 'Hız treni', gir: 4, gizle: '@2', isler: [['Boyu yetiyor mu?', '@0:boyun'], ['Bileti var mı?', '@0:biletin'], ['Kemeri takılı mı?', '@0:kemerin']]},
      {t: 'kagit', x: 110, y: 130, w: 800, baslik: 'Bizim kod', gir: '@2+6', goster: '@2+6', isler: [['Altını yetiyor mu?', '@2:üç'], ['Seviyesi yetiyor mu?', '@2:üç+8'], ['VIP değil mi?', '@2:üç+16']]},
      {t: 'buyuk', x: 990, w: 820, y: 180, yazi: 'Binebilir mi?', punto: 112, r: 'sari', an: '@1:binebilir', son: '@2:soru-4'}, {t: 'buyuk', x: 990, w: 820, y: 180, yazi: 'Alabilir mi?', punto: 112, r: 'sari', an: '@2:soru'},
      {t: 'buyuk', x: 990, w: 410, y: 400, yazi: 'evet', punto: 96, r: 'yesil', an: '@1:evet', alt: 'true', altAn: '@2:alabilir'}, {t: 'buyuk', x: 1400, w: 410, y: 400, yazi: 'hayır', punto: 96, r: 'pembe', an: '@1:hayır', alt: 'false', altAn: '@2:alabilir'},
      {t: 'kod', x: 990, y: 700, w: 820, punto: 66, an: '@2:alabilir', r: 'yesil', satirlar: ['if (alabilirMi(p))']},
    ]}},
    {ad: 'ucus', kisim: 'anlat', gosteri: true, adim: 1, kod: UCUS, ortam: {can: 20, egil: true}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bu script, canı yerinde olup eğileni uçuruyor. Çalıştırıyorum, uçtum.',
      O('Soruyu yeni bir fonksiyona taşıyorum, adı da soru gibi. Karşılaştırmanın cevabı zaten evet ya da hayır, return yetiyor.', 0.3),
      ['Eski yerinde yalnız adı kaldı. Uçabilirse, fırlat.', null, 0.2],
      ['Yine uçtum. Dışarıdan hiçbir şey değişmedi, içi toplandı. Buna yeniden düzenleme denir.', null, 0.2],
    ], i: [
      ['@0:canı', 'fare', '7:p.getHp'], ['@0:eğileni', 'fare', '7:p.isSneaking'], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@1:yeni', 'ekle', 1, '\n' + UCFN.join('\n')], ['@1:karşılaştırmanın', 'fare', '5:p.getHp'], ['@1:return', 'fare', '5:return'],
      ['@2:yalnız', 'degistir', 12, UCSART, 'ucabilirMi(p)'], ['@2:fırlat', 'fare', '14:setMotion'], ['@3:yine', 'tikla', 'calistir'], ['@3:içi', 'odak', [3, 4, 5, 6, 12]], ['@3:yeniden', 'kutla', 'oyun'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu kod çalışıyor, onu bozmadan toparlayacaksın.',
      O('Uzun şartı alabilirMi adında bir fonksiyona taşı. Ana fonksiyon da yalnız onu sorsun.'),
    ], i: [['@0:kod', 'fare', '4:main'], ['@1:uzun', 'fare', '9:s.getNumber'], ['@1:uzun', 'isaret', '9:if'], ['@1:fonksiyona', 'fare', '2:EN_AZ_SEVIYE']]},
    // ---- Nedenini söyle ----
    {ad: 'neden', kisim: 'anlat', bolum: 'Nedenini söyle', gosteri: true, adim: 2, kod: C1, ortam: O2, duzen: 'esit', on: 0.5, art: 0.7, c: [
      O('Şimdi seviyesi iki olan biri deniyor. VIP alamazsın. Bir daha, yine aynı.', 0.2),
      'Neden? Altını mı az, seviyesi mi? Oyuncu bilemez. Ya yönetime sorar, ya da küser gider.',
    ], i: [['@0:deniyor', 'tikla', 'calistir'], ['@0:alamazsın', 'fare', 'sohbet'], ['@0:daha', 'tikla', 'calistir'], ['@1:neden', 'etiket', 'sohbet', 'ama neden?', 'pembe', '@son'], ['@1:altını', 'fare', 'defter'], ['@1:seviyesi', 'fare', 'panel:' + SEVIYE]]},
    {ad: 'merdiven', kisim: 'anlat', gosteri: true, adim: 2, kod: MERDIVEN, ortam: {can: 20, kontrol: ['egil']}, duzen: 'kod', on: 0.4, art: 0.6, c: [
      'Nedenleri iç içe şartlarla yazarsan kod merdivene döner. Her yeni neden bir basamak daha içeri iter.',
    ], i: [['@0:iç', 'oku', [5, 7, 9], 0.7], ['@0:merdivene', 'fare', '9:p.send'], ['@0:her', 'odak', [5, 7, 9, 13, 18]], ['@0:basamak', 'fare', '18:p.send']]},
    {ad: 'havaalani', kisim: 'anlat', gosteri: true, adim: 2, kod: DUZ, ortam: {can: 20, kontrol: ['egil']}, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Havaalanında kapılar sırayla gelir. Takıldığın ilk kapıda sebebini söyler, geri çevirirler.',
      O('Hepsinden geçersen kimse bir şey demez. Fonksiyon da öyle. Sebebi yazı olarak verir, sorun yoksa null der, yani boş.'),
    ], perde: {gorsel: [
      {t: 'kagit', x: 110, y: 140, w: 820, baslik: 'Havaalanı', gir: 4, isler: [['Pasaport', '@0:kapılar'], ['Bilet', '@0:kapılar+8'], ['Çanta', '@0:kapılar+16']], okuma: [[1, '@0:takıldığın'], [2, '@0:kapıda'], [3, '@1:geçersen']]},
      {t: 'kutu', x: 1180, y: 110, boy: 440, ad: 'sorun', r: 'turuncu', gir: 12, gizle: '@0:sebebini-6', deger: [[9999, '']]}, {t: 'kutu', x: 1180, y: 110, boy: 440, ad: 'sorun', r: 'pembe', goster: '@0:sebebini-6', gizle: '@1-4', deger: [['@0:sebebini', '"Bilet yok"']]}, {t: 'kutu', x: 1180, y: 110, boy: 440, ad: 'sorun', r: 'yesil', gir: '@1+6', goster: '@1+6', deger: [['@1:geçersen', 'null']]},
      {t: 'buyuk', x: 930, w: 940, y: 780, yazi: 'Geri dön', punto: 116, r: 'pembe', an: '@0:söyler', son: '@1-4'}, {t: 'buyuk', x: 930, w: 940, y: 780, yazi: 'Sorun yok, geç', punto: 104, r: 'yesil', an: '@1:null'},
    ]}},
    {ad: 'duz', kisim: 'anlat', gosteri: true, adim: 2, kod: DUZ, ortam: {can: 20, kontrol: ['egil']}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Aynı kapıyı düz yazıyorum. Her neden tek satır, takılan orada çıkar.', null, 0.2],
      ['Çalıştırıyorum. Eğilerek gel diyor. Eğiliyorum, kapı açıldı!', null, 0.3],
    ], i: [
      ['@0:düz', 'ekle', 2, '    if (p.getHp() <= 5) return "Canın çok az.";'], ['@0:takılan', 'ekle', 3, '    if (!p.isSneaking()) return "Eğilerek gel.";\n'],
      ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:eğilerek', 'fare', 'sohbet'], ['@1:eğiliyorum', 'panelbas', EGIL], ['@1:kapı', 'tikla', 'calistir'], ['@1:açıldı', 'kutla', 'sohbet'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Engel fonksiyonu şimdilik herkese sorun yok diyor. Üç nedeni sen yazacaksın.',
      O('Sıra önemli. İlk VIP mi diye bak, sonra seviye, sonra altın. Sayıları da en üstteki kutulardan al.'),
    ], i: [['@0:engel', 'fare', '4:engel'], ['@0:sorun', 'fare', '8:null'], ['@0:üç', 'isaret', '8:return null;'], ['@1:ilk', 'fare', 'gorev'], ['@1:sayıları', 'fare', '1:FIYAT']]},
    // ---- Aynı şeyi üç kez yazma ----
    {ad: 'firin', kisim: 'anlat', bolum: 'Üç kez yazma', gosteri: true, adim: 3, kod: FIRIN1, ortam: {can: 20}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Fırınımın adını pastane yapıyorum. Birinci satır tamam, ikincisi de tamam.', null, 0.2],
      ['Çalıştırıyorum. Üçüncüsü hâlâ fırın diyor! Aynı şeyi üç yere yazınca, biri hep unutulur.', null, 0.3],
    ], i: [['@0:pastane', 'degistir', 7, 'Fırın', 'Pastane'], ['@0:ikincisi', 'degistir', 10, 'Fırın', 'Pastane'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:hâlâ', 'fare', 'sohbet'], ['@1:aynı', 'odak', [7, 10, 13]], ['@1:biri', 'fare', '13:Fırın'], ['@1:biri', 'isaret', '13:Fırın']]},
    {ad: 'kalip', kisim: 'anlat', gosteri: true, adim: 3, kod: FIRIN1, ortam: {can: 20}, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Kurabiye kalıbını düşün. Kalıp hep aynı, içine koyduğun hamur değişir.',
      'Kodda da iki soru sor. Aynı kalan ne, değişen ne? Aynı kalan fonksiyonun içine girer, değişen parantezden gelir.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 420, y: 180, boy: 420, ad: 'kalıp', r: 'mavi', gir: 4, gizle: '@1', deger: [['@0:kalıp', 'sade'], ['@0:içine', 'kakaolu'], ['@0:değişir', 'limonlu']]},
      {t: 'oyun', x: 940, y: 130, w: 580, h: 700, olcek: 0.94, ad: 'Pastane', gir: 8, gizle: '@1', bak: BAK, canlilar: KOY3, esyalar: [[0, 'cookie', '@0:hep', 8], [1, 'cookie', '@0:hamur', 8], [2, 'cookie', '@0:değişir+10', 8]], sohbet: [['@0:hep', '§eSade kurabiye hazır!'], ['@0:hamur', '§eKakaolu kurabiye hazır!'], ['@0:değişir+10', '§eLimonlu kurabiye hazır!']]},
      {t: 'parcali', x: 390, y: 150, w: 1140, punto: 62, gir: '@1+6', goster: '@1+6', parcalar: [['p.send("[Fırın] " + ', 'aynı kalan', '@1:aynı', 'mavi'], ['"Ekmek"', 'değişen', '@1:değişen', 'sari', 'ust'], [');']]},
      {t: 'buyuk', y: 460, yazi: 'hazir(p, yazi, esya, adet)', punto: 68, kod: true, r: 'yesil', an: '@1:fonksiyonun'},
      ...[['yazi', '"Ekmek"', '"Elma"'], ['esya', 'bread', 'apple'], ['adet', '1', '3']].map(([ad, a, b], i) => ({t: 'kutu', x: 450 + i * 370, y: 620, boy: 280, ad, r: 'sari', gir: `@1:fonksiyonun+${8 + i * 4}`, goster: `@1:fonksiyonun+${8 + i * 4}`, deger: [[`@1:parantezden+${i * 5}`, a], [`@1:gelir+${18 + i * 5}`, b]]})),
    ]}},
    {ad: 'kalip-yaz', kisim: 'anlat', gosteri: true, adim: 3, kod: FIRIN1, ortam: {can: 20}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Kalıbı yazıyorum. Başlık ve verme işi içeride kaldı.', null, 0.2],
      ['Altı satırın yerine üç çağrı geldi. Her birinde yalnız değişen var.', null, 0.3],
      ['Adı yine değiştiriyorum, bu kez tek yerde. Üçü birden pastane oldu!', null, 0.2],
    ], i: [
      ['@0:kalıbı', 'ekle', 1, '\n' + HAZIR.join('\n')], ['@0:başlık', 'fare', '5:p.send'], ['@1:altı', 'kod', FIRIN2], ['@1:üç', 'fare', '14:Kurabiye'], ['@1:üç', 'odak', [13, 14, 15]],
      ['@2', 'odak', null], ['@2:adı', 'degistir', 5, 'Fırın', 'Pastane'], ['@2:üçü', 'tikla', 'calistir'], ['@2:pastane', 'kutla', 'sohbet'],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Üç duyuru var. Başlık ve ses hep aynı, yazı ile sesin perdesi değişiyor.',
      'Aynı kalanı bildir fonksiyonuna taşı, ana fonksiyon onu üç kez çağırsın.',
    ], i: [['@0:başlık', 'fare', '5:Sunucu'], ['@0:ses', 'fare', '6:pling'], ['@0:yazı', 'fare', '8:Bugün'], ['@0:perdesi', 'fare', '9:1.2'], ['@1:bildir', 'fare', '1:main'], ['@1:üç', 'isaret', '5:p.send']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: {can: 20}, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Ad, içini açtırmadan ne yaptığını söylesin.',
      'Evet hayır cevabı veren fonksiyonun adı, soru gibi olsun.',
      O('Sorunu yazı olarak ver, sorun yoksa null. Merdiven düzleşir.'),
      'Üçüncü kez kopyaladığın an, fonksiyon zamanı gelmiştir.',
    ], perde: {gorsel: OZET([['Ad, işi söyler. Tek ad, tek iş.', '@0:ad'], ['Soru gibi ad: alabilirMi(p)', '@1'], ['engel(p): sebep ya da null', '@2'], ['Üçüncü kopya mı? Fonksiyon yaz.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Kodun artık okununca anlaşılıyor, eline sağlık! Düzenlerken küçük adım at, her adımda dene. Sıradaki derste bir fonksiyona bilgi yerine iş vereceğiz.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', tani: {degismedi: 's1-ayni', eksik: 's1-ters', hicsohbet: 's1-cagrisiz'},
      durum: [
        {yok: 'alabilirMi', ad: 's1-ayni', yer: '~if ('}, {hata: null, kod: 'function main[\\s\\S]*\\n[ \\t]+function\\s+alabilirMi', ad: 's1-icte', yer: '~function alabilirMi', yazi: 'Fonksiyon, main’in dışında durmalı.'}, {hata: null, kod: 'function\\s+alabilirMi\\s*\\(\\s*\\)', ad: 's1-kutusuz', yer: '~function alabilirMi', yazi: 'Parantezin içine p yaz: alabilirMi(p)'},
        {hata: null, kod: 'function\\s+alabilirMi[^{]*\\{(?:(?!\\bs\\s*=|\\nfunction)[\\s\\S])*\\bs\\.', ad: 's1-defter', yer: '~function alabilirMi', yazi: 'Bu fonksiyonun içinde s kutusu yok. Başına: var s = p.getStates();'}, {hata: null, kod: 'if\\s*\\(\\s*!?\\s*alabilirMi\\s*\\)', ad: 's1-parantez', yer: '~if (', yazi: 'Çağırmak için parantez ister: alabilirMi(p)'}, {hata: null, kod: 'alabilirMi\\(\\s*\\)', ad: 's1-kim', yer: '~alabilirMi()', yazi: 'Kimin için? Parantezin içine p yaz.'},
        {neden: 'bulunamadı', ad: 's1-ad', yer: '~function ala', yazi: 'Ad harfi harfine: alabilirMi'}, {kod: 'return\\s+"(true|false)"', ad: 's1-tirnak', yer: '~return "'}, {neden: '80 altını', yok: 'function\\s+alabilirMi[^{]*\\{(?:(?!\\nfunction)[\\s\\S])*return', ad: 's1-cevapsiz', yer: '~function alabilirMi'}, {neden: '80 altını', kod: '(&&|return|\\()\\s*s\\.has\\(', ad: 's1-vipters', yer: '~s.has('}, {neden: '80 altını', ad: 's1-ters', yer: '~return'}, {neden: '10 altını', kod: '\\|\\|', ad: 's1-yada', yer: '~||'}, {neden: '10 altını', ad: 's1-altin', yer: '~return'},
        {neden: 'iki yerde', yok: 'getXpLevel', ad: 's1-seviye', yer: '~return'}, {neden: 'çağrılmıyor', ad: 's1-cagrisiz', yer: '~if (s'}, {neden: 'iki yerde', ad: 's1-kopya', yer: '~if ('}, {neden: '80 altınla', kod: '!\\s*alabilirMi', ad: 's1-unlem', yer: '~!alabilirMi'}, {neden: 'İkinci kez|Zaten VIP', ad: 's1-vip', yer: '~return', iyi: true}, {neden: 'Tam 50', ad: 's1-esit', yer: '~return', yazi: 'Tam yeten de alabilsin: >='},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', tani: {degismedi: 's2-ayni', eksik: 's2-mesaj', hicsohbet: 's2-mesaj'},
      durum: [
        {kod: 'getStates\\(\\);\\s*return null;\\s*\\}', ad: 's2-ayni', yer: '~return null'}, {kod: 'return\\s+null\\s*;\\s*\\n\\s*if\\s*\\((s\\.|p\\.)', ad: 's2-asagi', yer: '~return null'}, {hata: true, kod: 'return\\s+(Zaten|5\\.\\s|50\\s)', ad: 's2-tirnak', yer: '~return ', yazi: 'Yazılar iki tırnağın arasında durur.'}, {hata: null, kod: 'function\\s+engel[^{]*\\{(?:(?!\\nfunction)[\\s\\S])*\\.send\\(', ad: 's2-gonder', yer: '~p.send('}, {hata: null, kod: 'if\\s*\\([^\\n]*\\)\\s*\\{?\\s*("|FIYAT|EN_AZ_SEVIYE)', ad: 's2-returnsuz', yer: '~if (', yazi: 'Yazının önüne return gelir.'}, {kod: 'return\\s+(true|false)', ad: 's2-true', yer: '~return '},
        {neden: '2\\. seviye', kod: 'getXpLevel\\(\\)\\s*>', ad: 's2-ters', yer: '~getXpLevel'}, {neden: '10 altınlı', kod: '"altin"\\s*\\)\\s*>', ad: 's2-ters', yer: '~getNumber("altin")'}, {neden: 'Tam 50', ad: 's2-esit', yer: '~<=', yazi: 'Yetmiyor demek < demektir.'}, {neden: 'VIP oyuncuya', yok: 'has\\(|"vip"\\s*\\)\\s*[=>]', ad: 's2-vip', yer: '~return', iyi: true}, {neden: 'VIP oyuncuya', kod: '(getXpLevel|getNumber\\(\\s*"altin")[\\s\\S]*(has\\(|"vip"\\s*\\)\\s*[=>])', ad: 's2-sira', yer: '~"vip")'},
        {neden: '2\\. seviye', yok: 'getXpLevel', ad: 's2-seviye', yer: '~return null', iyi: true}, {neden: '10 altınlı', yok: 'getNumber\\(\\s*"altin"', ad: 's2-altin', yer: '~return null', iyi: true}, {neden: '10 altınlı', kod: 'FIYAT\\s*\\+\\s*"\\S', ad: 's2-bosluk', yer: '~FIYAT + "', yazi: 'Tırnaktan sonra bir boşluk: " altın gerekiyor."'}, {neden: 'yazdı|olamadı', ad: 's2-mesaj', yer: '~return '},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', tani: {degismedi: 's3-ayni', eksik: 's3-baslik', hicsohbet: 's3-cagrisiz'},
      durum: [
        {yok: 'bildir', ad: 's3-ayni', yer: '~function main'}, {hata: null, kod: '\\n\\s+bildir\\(\\s*["\']', ad: 's3-kim', yer: '~bildir("', yazi: 'Sıra: bildir(p, yazı, perde)'}, {hata: null, kod: '\\n\\s+bildir\\(\\s*p\\s*,\\s*[\\d.]+\\s*,', ad: 's3-sira', yer: '~bildir(p, 1', yazi: 'Sıra: bildir(p, yazı, perde)'}, {hata: null, kod: '["\']yazi["\']|§fyazi', ad: 's3-tirnak', yer: '~yazi"'}, {neden: 'bildir 1 kez', kod: 'forEach|\\bfor\\b', ad: 's3-dongu', yer: '~for', iyi: true}, {yok: '\\n\\s+bildir\\(', ad: 's3-cagrisiz', yer: '~function main'},
        {kod: 'function\\s+bildir[^}]*(Hoş geldin|Bugün çift|Etkinlik saat)', ad: 's3-sabit', yer: '~p.send('}, {neden: 'perdesi', kod: 'function\\s+bildir[^}]*pling"\\s*,\\s*1\\s*,\\s*[\\d.]+\\s*\\)', ad: 's3-perde', yer: '~pling'}, {neden: 'perdesi', ad: 's3-perdeler', yer: '~bildir(p, "'}, {neden: 'Üç mesaj', kod: 'main\\(c\\)\\s*\\{(?=[^}]*\\.send\\()[^}]*bildir\\(', ad: 's3-kalan', yer: '~function main'},
        {neden: 'bildir [12] kez', ad: 's3-az', yer: '~function main', iyi: true}, {neden: 'yalnız birer', ad: 's3-kalan', yer: '~function main'}, {neden: 'Üç mesaj', ad: 's3-baslik', yer: '~p.send('},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! İyileştir diyor, bir de gizlice elmas veriyor. Ve dediğin yerde iki iş vardır, ikiye ayır.'], i: [['@0:iyileştir', 'fare', '6:iyilestir'], ['@0:gizlice', 'fare', '9:giveItem']]},
    'dokun-yakin': {c: ['Doğru fonksiyondasın. Ama iyileştirme işi adında zaten yazıyor. Yazmayan satır hangisi?'], i: [['@0:iyileştirme', 'fare', '8:setHp']]},
    'dokun-uzak': {c: ['Orası adının dediğini yapıyor. İki satırı olan fonksiyona bak.'], i: [['@0:iki', 'odak', [6, 7, 8, 9, 10]]]},
    // 1: soruya ad ver
    's1-dogru': {c: ['Ana fonksiyon artık cümle gibi. Alabilirse ver, alamazsa söyle. Üstelik hiçbir şey bozulmadı!'], i: [['@0', 'kutla', 'sohbet'], ['@0:alabilirse', 'fare', '16:alabilirMi']]},
    's1-ayni': {c: [O('Şart hâlâ ana fonksiyonun içinde. Üste alabilirMi adında bir fonksiyon aç, şartı oraya taşı.')], i: [['@0:şart', 'isaret', '$yer'], ['@0:üste', 'fare', '3:']]},
    's1-icte': {c: ['Fonksiyonu ana fonksiyonun içine yazmışsın, dışarıdan görünmüyor. Onu yukarı, dışarı taşı.'], i: [['@0', 'isaret', '$yer']]},
    's1-kutusuz': {c: ['Fonksiyon hangi oyuncuya bakacağını bilmiyor. Parantezinin içine oyuncu kutusunu koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-defter': {c: ['Defter kutusu öteki fonksiyonda kaldı, burada yok. İlk satırda defteri burada da aç.'], i: [['@0:burada', 'isaret', '$yer'], ['@0:defteri', 'fare', 'defter']]},
    's1-parantez': {c: ['Fonksiyonun adı var, çağrısı yok. Böyle hep evet sayılır. Parantez ve oyuncuyu ekle.'], i: [['@0', 'isaret', '$yer']]},
    's1-kim': {c: ['Soruyu soruyorsun ama kimin için olduğu yazmıyor. Parantezin içine oyuncuyu koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-ad': {c: [O('Fonksiyonun adı başka yazılmış. Harfi harfine alabilirMi olsun, sondaki M büyük.')], i: [['@0', 'isaret', '$yer'], ['@0:harfi', 'fare', 'gorev']]},
    's1-tirnak': {c: ['Tırnak içindeki cevap bir yazı olur, evet ya da hayır olmaz. Tırnakları sil.'], i: [['@0', 'isaret', '$yer']]},
    's1-cevapsiz': {c: [O('Fonksiyon bakıyor ama cevabı söylemiyor. Şartın önüne return koy.')], i: [['@0', 'isaret', '$yer']]},
    's1-vipters': {c: [O('Son soru ters olmuş, yalnız VIP olana evet diyor. Başına ünlem koy.')], i: [['@0', 'isaret', '$yer']]},
    's1-yada': {c: ['Biri tutunca yetiyor, parasız oyuncu da geçiyor. Üçü birden tutsun, aralarına ve işareti koy.'], i: [['@0', 'isaret', '$yer']]},
    's1-altin': {c: ['On altını olan da alabilir görünüyor. Altın sorusunu da bu fonksiyona taşı.'], i: [['@0', 'isaret', '$yer'], ['@0:altın', 'fare', 'defter']]},
    's1-seviye': {c: ['Taşırken seviye sorusu kaybolmuş. Üç soru da fonksiyonun içinde olmalı.'], i: [['@0:seviye', 'fare', '2:EN_AZ_SEVIYE'], ['@0:üç', 'isaret', '$yer']]},
    's1-cagrisiz': {c: ['Fonksiyon hazır, ama onu soran yok. Ana fonksiyondaki uzun şartın yerine çağrısını yaz.'], i: [['@0:uzun', 'isaret', '$yer']]},
    's1-kopya': {c: ['Aynı soru şimdi iki yerde. Ana fonksiyondaki şartı sil, yalnız çağrı kalsın.'], i: [['@0:ana', 'isaret', '$yer']]},
    's1-unlem': {c: ['Tam ters çalışıyor, alabilene alamazsın diyor. Çağrının başındaki ünlemi sil.'], i: [['@0', 'isaret', '$yer']]},
    's1-vip': {c: [O('Az kaldı. VIP olan biri ikinci kez de alabiliyor. Bu soruyu da fonksiyona ekle.')], i: [['@0:bu', 'isaret', '$yer']]},
    's1-esit': {c: ['Tam elli altını ve tam beşinci seviyesi olan alamıyor. Büyüktürlerin yanında eşittir de olsun.'], i: [['@0:büyüktürlerin', 'isaret', '$yer']]},
    's1-ters': {c: [O('Parası da seviyesi de yetene hayır diyor. Şart tutuyorsa true, tutmuyorsa false versin.')], i: [['@0:şart', 'isaret', '$yer']]},
    's1-ipucu': {c: [O('Şartı olduğu gibi kes, yeni fonksiyonun içine yapıştır, önüne return yaz.')], i: [['@0:şartı', 'fare', '9:s.getNumber'], ['@0:şartı', 'isaret', '9:if']]},
    's1-ipucu2': {c: ['Yeni fonksiyon defteri kendi açar. Ana fonksiyonda, şartın yerinde yalnız adı ve oyuncu kalır.'], i: [['@0:defteri', 'fare', '7:s = p.getStates'], ['@0:ana', 'fare', '9:if']]},
    's1-goster': {gosteri: true, kod: B1, ortam: O1, c: [
      ['Soruyu yeni bir fonksiyona taşıyorum. Defteri de kendisi açıyor.', null, 0.2], ['Eski yerinde yalnız adı kalıyor.', null, 0.2], O('Çalıştırıyorum. Aynı sonuç, VIP oldum.', 0.2),
    ], i: [['@0:yeni', 'ekle', 3, [...RET(SART), ''].join('\n')], ['@1:yalnız', 'degistir', 16, SART, SOR], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:aynı', 'fare', 'sohbet']]},
    // 2: nedenini söyle
    's2-dogru': {c: ['Oyuncu artık ne yapacağını biliyor. Seviyeyi artır, bir daha dene. Ana fonksiyona da hiç dokunmadın!'], i: [['@0', 'kutla', 'sohbet'], ['@0:seviyeyi', 'fare', 'panel:' + SEVIYE], ['@0:ana', 'fare', '15:main']]},
    's2-ayni': {c: [O('Engel hep sorun yok diyor, ikinci seviye oyuncu bile VIP oldu. İlk nedeni, null satırının üstüne yaz.')], i: [['@0:ikinci', 'fare', 'sohbet'], ['@0:ilk', 'isaret', '$yer']]},
    's2-asagi': {c: [O('Fonksiyon null deyince orada biter, altındakilere hiç gelmez. O satırı en sona taşı.')], i: [['@0', 'isaret', '$yer']]},
    's2-tirnak': {c: ['Sebep bir yazı. Onu iki tırnağın arasına al.'], i: [['@0', 'isaret', '$yer']]},
    's2-gonder': {c: [O('Bu fonksiyon mesaj göndermesin, sebebi versin. Gönderme işini ana fonksiyon yapıyor. Burada return kullan.')], i: [['@0', 'isaret', '$yer'], ['@0:ana', 'fare', 'editor']]},
    's2-returnsuz': {c: [O('Sebep yazılı ama dışarı verilmiyor. Yazının önüne return koy.')], i: [['@0', 'isaret', '$yer']]},
    's2-true': {c: ['Evet ya da hayır değil, sebebin kendisini ver. Oyuncu bu yazıyı okuyacak.'], i: [['@0', 'isaret', '$yer'], ['@0:oyuncu', 'fare', 'sohbet']]},
    's2-ters': {c: ['Burası ters, yeteni geri çeviriyor. Engel, sayı küçük kalınca çıksın.'], i: [['@0', 'isaret', '$yer']]},
    's2-esit': {c: ['Sayısı tam yeten oyuncu da geri dönüyor. Küçüktürün yanındaki eşittiri sil.'], i: [['@0', 'isaret', '$yer']]},
    's2-vip': {c: [O('Seviye ve altın tamam! Şimdi VIP olana bak. Bu soru hepsinden üstte dursun.')], i: [['@0:hepsinden', 'isaret', '$yer']]},
    's2-sira': {c: [O('Yazdıkların doğru, sıra farklı. VIP olana seviye sorma, o satırı en üste taşı.')], i: [['@0', 'isaret', '$yer']]},
    's2-seviye': {c: ['Güzel başladın. Şimdi seviyeye bak, beşten küçükse sebebini ver.'], i: [['@0:seviyeye', 'fare', '2:EN_AZ_SEVIYE'], ['@0:beşten', 'isaret', '$yer']]},
    's2-altin': {c: ['Seviye engeli çalışıyor! Sıra altında. Fiyattan azsa onun da sebebini ver.'], i: [['@0:altında', 'fare', 'defter'], ['@0:sebebini', 'isaret', '$yer']]},
    's2-bosluk': {c: ['Sayı ile yazı yapışık çıktı. Tırnağı açınca bir boşluk bırak.'], i: [['@0', 'isaret', '$yer'], ['@0:yapışık', 'fare', 'sohbet']]},
    's2-mesaj': {c: ['Az kaldı, sebep yazılarından biri başka. Görev kutusundakiyle harfi harfine karşılaştır.'], i: [['@0:sebep', 'fare', 'sohbet'], ['@0:görev', 'fare', 'gorev']]},
    's2-ipucu': {c: [O('Her neden tek satır. Şart, sonra return, sonra sebebin yazısı. İlki, defterde VIP sayfası var mı?')], i: [['@0:şart', 'fare', '8:return'], ['@0:defterde', 'fare', 'defter']]},
    's2-ipucu2': {c: ['Seviye ve altın için küçük mü diye sor. Sayıyı kutudan al, yanına artıyla yazıyı ekle.'], i: [['@0:sayıyı', 'fare', '1:FIYAT']]},
    's2-goster': {gosteri: true, kod: B2, ortam: O2, c: [
      O('İlk neden, zaten VIP mi?', 0.2), ['İkincisi seviye, üçüncüsü altın. Sayılar kutulardan geliyor.', null, 0.2], ['Çalıştırıyorum. Beşinci seviye gerekiyor diyor.', null, 0.2],
    ], i: [['@0:ilk', 'ekle', 7, '    ' + ENG[0]], ['@1:seviye', 'ekle', 8, '    ' + ENG[1]], ['@1:altın', 'ekle', 9, '    ' + ENG[2] + '\n'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:beşinci', 'fare', 'sohbet']]},
    // 3: aynı şeyi üç kez yazma
    's3-dogru': {c: ['Bir kural, bir yer. Yarın sesi değiştirmek istersen tek satıra dokunacaksın!'], i: [['@0', 'kutla', 'sohbet'], ['@0:sesi', 'fare', '4:pling'], ['@0:tek', 'odak', [3, 4]]]},
    's3-ayni': {c: ['Üç duyuru hâlâ kopya duruyor. Üste bildir adında bir fonksiyon aç, mesaj ve ses ikilisini bir kez oraya yaz.'], i: [['@0:üç', 'odak', [5, 6, 8, 9, 11, 12]], ['@0:üste', 'isaret', '$yer']]},
    's3-kim': {c: ['Çağırırken ilk sıraya oyuncu gelir, sonra yazı, sonra perde. Oyuncuyu başa ekle.'], i: [['@0', 'isaret', '$yer']]},
    's3-sira': {c: ['Bilgiler yanlış kutuya düşmüş, sayı yazının yerinde. Yazı ikinci, perde üçüncü olsun.'], i: [['@0', 'isaret', '$yer']]},
    's3-tirnak': {c: ['Kutunun adı tırnağın içinde kalmış, sohbete o çıkıyor. Tırnaktan dışarı al.'], i: [['@0', 'isaret', '$yer'], ['@0:sohbete', 'fare', 'sohbet']]},
    's3-cagrisiz': {c: ['Kalıp hazır, ama kullanan yok. Ana fonksiyondaki üç ikilinin yerine üç çağrı yaz.'], i: [['@0:ana', 'isaret', '$yer']]},
    's3-sabit': {c: ['Bu yazı kalıbın içine yapışmış, üç duyuru da aynı şeyi söyler. Yerine yazı kutusunu koy.'], i: [['@0', 'isaret', '$yer'], ['@0:üç', 'fare', 'sohbet']]},
    's3-perde': {c: ['Yazılar doğru, ama üç ses de aynı. Sondaki sayının yerine perde kutusunu yaz.'], i: [['@0:sondaki', 'isaret', '$yer']]},
    's3-perdeler': {c: ['Yazılar doğru, seslerden biri başka. Her çağrının sonunda kendi perdesi olsun, ilk koddaki sırayla.'], i: [['@0:her', 'isaret', '$yer'], ['@0:ilk', 'fare', 'basaal']]},
    's3-kalan': {c: ['Eski satırlardan kalan var, yani iş iki yerde yapılıyor. Ana fonksiyonda yalnız çağrılar kalsın.'], i: [['@0:ana', 'isaret', '$yer']]},
    's3-dongu': {c: ['Döngü de güzel fikir! Bu görevde üç duyuru üç ayrı satır olsun, her birini kendin çağır.'], i: [['@0:üç', 'isaret', '$yer']]},
    's3-az': {c: ['Güzel gidiyor, bir kısmı tamam. Kalan duyuruları da aynı çağrıya çevir.'], i: [['@0:kalan', 'isaret', '$yer']]},
    's3-baslik': {c: ['Duyurulardan biri eskisi gibi çıkmıyor. Başlık ve yazı harfi harfine aynı kalsın.'], i: [['@0:biri', 'fare', 'sohbet'], ['@0:başlık', 'isaret', '$yer']]},
    's3-ipucu': {c: ['Değişen iki şey var, yazı ve perde. Onlar parantezde birer kutu olur, geri kalanı içeride durur.'], i: [['@0:yazı', 'fare', '8:Bugün'], ['@0:perde', 'fare', '9:1.2'], ['@0:geri', 'fare', '5:Sunucu']]},
    's3-ipucu2': {c: ['Fonksiyonun içinde iki satır olur, bir mesaj ve bir ses. Ana fonksiyonda da üç çağrı.'], i: [['@0:mesaj', 'fare', '5:p.send'], ['@0:ses', 'fare', '6:p.playStaticSound'], ['@0:ana', 'fare', '1:main']]},
    's3-goster': {gosteri: true, kod: B3, ortam: {can: 20}, c: [
      ['Kalıbı üste yazıyorum. İki satır, iki değişen kutu.', null, 0.2], ['Ana fonksiyonda altı satır gitti, üç çağrı geldi.', null, 0.2], ['Çalıştırıyorum. Üç duyuru da eskisi gibi.', null, 0.2],
    ], i: [['@0:üste', 'degistir', 1, 'function main(c)', [...F('bildir(p, yazi, perde)', ...BILDIR), '', 'function main(c)'].join('\n')], ['@1:altı', 'kod', C3], ['@1:üç', 'odak', [11, 12, 13]], ['@2', 'odak', null], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:üç', 'fare', 'sohbet']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [
      ['s1-ayni', B1], ['s1-icte', K1(null).slice(0, 7).concat('', ic(RET(SART)), K1(null).slice(7))], ['s1-kutusuz', DEG(C1, 'function alabilirMi(p)', 'function alabilirMi()')], ['s1-defter', K1(F(SOR, `return ${SART};`))], ['s1-parantez', K1(RET(SART), 'alabilirMi')], ['s1-kim', K1(RET(SART), 'alabilirMi()')], ['s1-ad', DEG(C1, 'alabilirMi', 'alabilirmi')],
      ['s1-tirnak', K1(AL(`if (${SART}) return "true";`, '', 'return "false";'))], ['s1-cevapsiz', K1(AL(`${SART};`))], ['s1-vipters', K1(RET(SART.replace('!', '')))], ['s1-yada', K1(RET(SART.replaceAll('&&', '||')))], ['s1-altin', K1(RET(`${SEV} && ${YOK}`))], ['s1-seviye', K1(RET(`${ALTIN} && ${YOK}`))], ['s1-cagrisiz', K1(RET(SART), SART)], ['s1-kopya', K1(RET(SART), `${SOR} && ${SEV}`)],
      ['s1-unlem', K1(RET(SART), '!' + SOR)], ['s1-vip', K1(RET(`${ALTIN} && ${SEV}`))], ['s1-esit', K1(RET(SART.replaceAll('>=', '>')))], ['s1-ters', K1(AL(`if (${SART}) return false;`, '', 'return true;'))], ['s1-ipucu', [['ipucu']]], ['s1-ipucu2', [['ipucu']]], ['s1-dogru', C1],
    ],
    2: [
      ['s2-ayni', B2], ['s2-asagi', K2(BOS, '', ...ENG)], ['s2-tirnak', UC('if (s.has("vip")) return Zaten VIP oyuncusun;')], ['s2-gonder', K2('if (s.has("vip")) p.send("§cZaten VIP oyuncusun.");', '', BOS)], ['s2-returnsuz', DEG(C2, /\) return /, ') ')], ['s2-true', UC(ENG[0], 'if (p.getXpLevel() < EN_AZ_SEVIYE) return true;')], ['s2-ters', DEG(C2, 'getXpLevel() <', 'getXpLevel() >=')], ['s2-esit', DEG(C2, ' < ', ' <= ')],
      ['s2-vip', UC('')], ['s2-sira', K2(ENG[1], ENG[2], ENG[0], '', BOS)], ['s2-seviye', K2(ENG[0], '', BOS)], ['s2-altin', K2(ENG[0], ENG[1], '', BOS)], ['s2-bosluk', DEG(C2, '" altın', '"altın')], ['s2-mesaj', DEG(C2, '. seviye gerekiyor.', '. seviye lazım.')], ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', C2],
    ],
    3: [
      ['s3-ayni', B3], ['s3-kim', DEG(C3, 'bildir(p, "', 'bildir("')], ['s3-sira', K3(BILDIR, YAZI.map((y, i) => `bildir(p, ${PERDE[i]}, ${y});`))], ['s3-tirnak', K3([`p.send(${BAS}"yazi");`, PLING('perde')])], ['s3-cagrisiz', K3(BILDIR, ESKI)], ['s3-sabit', K3([`p.send(${BAS}"Hoş geldin!");`, PLING('perde')])], ['s3-perde', K3([BILDIR[0], PLING('1')])], ['s3-perdeler', K3(BILDIR, YAZI.map((y) => `bildir(p, ${y}, 1);`))],
      ['s3-kalan', K3(BILDIR, [...CAGRI, '', ...ESKI])], ['s3-dongu', K3(BILDIR, [`[${YAZI.join(', ')}].forEach(function (yazi, i) { bildir(p, yazi, [1, 1.2, 1.4][i]); });`])], ['s3-az', K3(BILDIR, [CAGRI[0], CAGRI[1], '', ...ESKI.slice(6)])], ['s3-baslik', K3(['p.send("§f" + yazi);', PLING('perde')])], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
