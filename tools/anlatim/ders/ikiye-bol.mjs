// 66. ders: ikiye böl. Aralığı elle daraltmak, sonra aramayı koda yaptırmak. Sahne: on altı vagonlu trende kaçak yolcu. Biçim: ../OKU.md
import {GIRIS, K, OZET, ders} from './sahne/arac.mjs';
const ic = (l) => l.map((x) => (x ? '    ' + x : x)), DEG = (dizi, a, b) => dizi.map((x) => x.replace(a, b));
const LISTE = ['var LISTE = [', '    "iron_sword", "iron_axe", "bow", "arrow",', '    "bread", "apple", "cooked_beef", "golden_apple",', '    "leather_boots", "iron_helmet", "iron_chestplate", "iron_legings",', '    "torch", "ladder", "compass", "clock"', '];'];
// ---- 2. adım: elle bölme ----
const PARCA = ['function parca(p, bas, son)', '{', '    var bozuk = 0;', '', '    for (var i = bas; i < son; i++)', '    {', '        if (mappet.createItem("minecraft:" + LISTE[i], 1).isEmpty()) bozuk++;', '    }', '', '    p.send("§7" + bas + " ile " + (son - 1) + " arası: §f" + bozuk + " bozuk");', '}'];
const SOR = (bas, son) => ['function main(c)', '{', `    parca(c.getSubject(), ${bas}, ${son});`, '}'];
const K2 = (bas, son, bozuk = -1, liste = LISTE) => [...liste, '', `var BOZUK = ${bozuk};                 // bulduğun sıra numarası (ilk eleman 0)`, '', ...PARCA, '', ...SOR(bas, son)], B2 = K2(0, 8), C2 = K2(11, 12, 11);
// ---- 3. adım: bölmeyi koda yaptır ----
const VARMI = ['function bozukVarMi(bas, son)', '{', '    olcum++;', '', '    for (var i = bas; i < son; i++)', '    {', '        if (mappet.createItem("minecraft:" + LISTE[i], 1).isEmpty()) return true;', '    }', '', '    return false;', '}'];
const YORUM = "// sol yarı bozuksa son'u, değilse bas'ı değiştir", SOL = 'if (bozukVarMi(bas, orta)) son = orta;', SAG = 'else bas = orta;';
const K3 = (l, liste = LISTE) => [...liste, '', 'var olcum = 0;', '', ...VARMI, '', 'function bul()', '{', '    var bas = 0,', '        son = LISTE.length;', '', '    if (!bozukVarMi(bas, son)) return -1;', '', '    while (son - bas > 1)', '    {', '        var orta = Math.floor((bas + son) / 2);', '', ...ic(ic(l)), '    }', '', '    return bas;', '}', '', 'function main(c)', '{', '    var i = bul();', '', '    c.getSubject().send(i < 0 ? "§aListe temiz." : "§cBozuk: " + LISTE[i] + " §7(" + olcum + " ölçüm)");', '}'];
const B3 = K3([YORUM, 'break;']), C3 = K3([SOL, SAG]), SAGLAM = DEG(LISTE, 'legings', 'leggings');
// ---- Örnekler: kiler, tuttuğum sayı, dört iş ----
const KILER = (bas, son) => ['var LISTE = [', '    "diamond", "emerald", "coal", "gold_ingot",', '    "iron_ingot", "redston", "bone", "string"', '];', '', ...PARCA, '', ...SOR(bas, son)];
const BOS = K('var e = mappet.createItem("minecraft:appel", 1);', '', 'p.send("Boş mu? " + (e.isEmpty() ? "Evet" : "Hayır"));');
const SAYI = K('var GIZLI = 73,', '    bas = 0,', '    son = 100;', '', 'while (son - bas > 1)', '{', '    var orta = Math.floor((bas + son) / 2);', '', '    if (GIZLI < orta) son = orta;', '    else bas = orta;', '', '    p.send("§7" + bas + " ile " + (son - 1) + " arası");', '}', '', 'p.send("§aSayı: §f" + bas);');
const ISLER = (...l) => [...K('p.setHp(20);', '', ...l), '', 'function selam(p) { p.send("§aHoş geldin!"); }', 'function ekmek(p) { p.giveItem(mappet.createItem("minecraft:bread", 1)); }', 'function harita(p) { p.setHp(4); }', 'function rozet(p) { p.send("§eRozetin hazır."); }'];
const DORT = ISLER('selam(p);', 'ekmek(p);', 'harita(p);', 'rozet(p);'), YARI = ISLER('selam(p);', 'ekmek(p);', 'return;', 'harita(p);', 'rozet(p);'), UC = ISLER('selam(p);', 'ekmek(p);', 'harita(p);', 'return;', 'rozet(p);');
// ---- Tahta: tren. 0. vagon solda, kaçak 5. vagonda ----
const ALAN = []; for (let x = -13; x <= 13; x++) for (let z = 1; z <= 9; z++) for (let y = 64; y <= 66; y++) ALAN.push(['air', x, y, z]);
const VAGON = (l, renk) => l.flatMap((i) => (renk === null ? [['stone_slab', 8 - i, 64, 8], ['air', 8 - i, 65, 8]] : [['wool', 8 - i, 64, 8, renk ?? (i % 2 ? 14 : 4)], ['wool', 8 - i, 65, 8, renk ?? (i % 2 ? 14 : 4)]])), DIZI = (a, b) => Array.from({length: b - a}, (_, i) => a + i);
const TREN = [[0, [...ALAN, ...VAGON(DIZI(0, 16)), ['coal_block', 9, 64, 8], ['coal_block', 9, 65, 8], ['coal_block', 9, 66, 8]]], ['@2:arka', VAGON(DIZI(8, 16), null)], ['@3:dört', VAGON(DIZI(0, 4), null)], ['@3:iki', VAGON([6, 7], null)], ['@3:bir', [...VAGON([4], null), ['gold_block', 3, 64, 8], ['gold_block', 3, 65, 8]]]];

export default ders({
  slug: 'ikiye-bol', no: 66, seviye: 'zor', baslik: 'İkiye böl',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: C3, ortam: {}, duzen: 'esit', on: 0.9, art: 1.1, c: [
      'Bu listede on altı eşya var, birinin adı bozuk. Okumuyorum bile, çalıştırıyorum.',
      ['Buldu! On altı eşya için yalnız beş ölçüm.', null, 0.3],
      ['Onu düzeltip başkasını bozuyorum, bu sefer yay. Yine şıp diye buldu!', null, 0.2],
    ], i: [
      ['@0:on', 'oku', [2, 3, 4, 5], 0.35], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@1:buldu', 'fare', 'sohbet'], ['@2:onu', 'kod', K3([SOL, SAG], SAGLAM)], ['@2:yay', 'degistir', 2, '"bow"', '"boow"'], ['@2:yine', 'tikla', 'calistir'], ['@2:buldu', 'fare', 'sohbet'], ['@2:buldu', 'kutla', 'sohbet'],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 2, kod: B2, ortam: {}, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Geçen derste tek şüpheliyi sorguya çektin. Peki şüpheli çoksa?',
      'Bugün kalabalığı sorularla eleyeceksin, listeyi okumadan. Elle böleceksin, sonra bölmeyi koda yaptıracaksın.',
    ], perde: {gorsel: GIRIS(66, 'Zor', 'İkiye böl', [['Her soruda yarısını ele', '@1:kalabalığı'], ['Suçluyu elle bul', '@1:elle'], ['Aramayı koda yaptır', '@1:koda']])}},
    {ad: 'tren', kisim: 'anlat', bolum: 'Kaçak yolcu', gosteri: true, adim: 2, kod: B2, ortam: {}, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'On altı vagonlu bir trende bir kaçak yolcu var. Vagonları tek tek gezersen, şansın kötüyse on altı kapı açarsın.',
      'Biletçi dedektif ortadaki kapıyı kilitliyor, yalnız ön yarıyı arıyor. Neden ortadaki? Cevap ne çıkarsa çıksın, yarısı eleniyor da ondan.',
      'Orada olduğunu anladı. Arkadaki sekiz vagon, tek soruyla elendi!',
      'Kalanı yine ortadan bölüyor. Dört vagon kaldı, iki vagon kaldı, bir vagon kaldı.',
      'Yakalandı. On altı vagon, dört soru.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 90, y: 50, w: 1740, h: 730, ad: 'Tren', gir: 2, bak: [[0, 0.5, 0.2, 0, 17, 4.8], ['@3:bir', 0.5, 0.2, 0, 17, 4.8], ['@4:dört', 3.4, 3, 0, 17, 4]], ek: TREN, canlilar: [{tur: 'villager', x: 3.5, z: 8.5, y: 66, yon: 180, bas: '@3:bir+6', unlem: '@4'}], parcacik: [['@3:bir+4', 'cloud', 3.5, 66.4, 8.4, 24, 0.5, 0.1]]},
      ...[['16 vagon', '1. soru: ön 8 vagon', 4, '@2:arkadaki', '@1:yalnız', 'mavi'], ['8 vagon', '2. soru: ilk 4', '@2:arkadaki', '@3:dört', '@3', 'mavi'], ['4 vagon', '3. soru: ilk 2', '@3:dört', '@3:iki', '@3:dört+8', 'sari'], ['2 vagon', '4. soru: ilki', '@3:iki', '@3:bir', '@3:iki+8', 'turuncu'], ['1 vagon!', '16 vagon, 4 soru', '@3:bir', undefined, '@4:on', 'yesil']].map(([yazi, alt, an, son, altAn, r]) => ({t: 'buyuk', x: 90, w: 790, y: 800, yazi, alt, altAn, punto: 120, r, an, son, kay: [[-60, 475, 0]]})),
    ]}},
    {ad: 'kat', kisim: 'anlat', gosteri: true, adim: 2, kod: B2, ortam: {}, duzen: 'tahta', on: 0.4, art: 0.9, c: [
      'Tersinden sayalım. Bir soru iki vagona yeter. İki soru dörde, üç soru sekize, dört soru on altıya.',
      'Her yeni soru, arayabildiğin yeri ikiye katlıyor. O yüzden bin satırlık listeye bile on soru yeter. Gözle arasan, çayın soğurdu.',
    ], perde: {gorsel: [
      ...[['1 soru', '2 vagon', 4, '@0:bir'], ['2 soru', '4 vagon', '@0:iki#2', '@0:dörde'], ['3 soru', '8 vagon', '@0:üç', '@0:sekize'], ['4 soru', '16 vagon', '@0:dört', '@0:on'], ['10 soru', '1000 satır', '@1:on', '@1:bin']].flatMap(([a, b, an, an2], i) => { const r = i === 4 ? 'yesil' : 'mavi', y = 70 + i * 190; return [{t: 'buyuk', x: 260, w: 620, y, yazi: a, punto: 104, r, an: i === 4 ? an2 : an}, {t: 'buyuk', x: 1040, w: 700, y, yazi: b, punto: 104, r: i === 4 ? 'yesil' : undefined, an: i === 4 ? an2 : an2}]; }),
    ]}},
    {ad: 'soru1', soru: 1, duzen: 'soru', bolum: 'Kaç deneme?', c: ['Şimdi sen say. Altmış dört script var, biri sohbeti bozuyor. Her seferinde yarısını kapatıp deniyorsun. En çok kaç denemede bulursun?']},
    // ---- Elle bölme ----
    {ad: 'bos', kisim: 'anlat', bolum: 'Elle bölme', gosteri: true, adim: 2, kod: BOS, ortam: {}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Listeye dönelim. Bozuk bir ad neden saklanabiliyor? Çünkü ses çıkarmıyor.',
      ['Burada elmanın adını yanlış yazdım. Çalıştırıyorum. Kırmızı hata yok, elime içi boş bir eşya geldi.', null, 0.2],
      'İşimize yarar. Bir aralıktaki eşyaları deneriz, kaç tanesi boş çıktı diye sayarız.',
    ], i: [
      ['@0:bozuk', 'fare', '5:appel'], ['@1:elmanın', 'etiket', '5:appel', 'doğrusu apple', 'pembe', '@1:kırmızı'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:elime', 'fare', 'sohbet'], ['@2:deneriz', 'kod', KILER(0, 4)], ['@2:aralıktaki', 'fare', '5:'], ['@2:kaç', 'fare', '8:bozuk'], ['@2:kaç', 'etiket', '8:var bozuk = 0;', 'boş çıkanları sayar', 'yesil', '@son'],
    ]},
    {ad: 'kiler', kisim: 'anlat', gosteri: true, adim: 2, kod: KILER(0, 4), ortam: {}, duzen: 'esit', on: 0.5, art: 1, c: [
      ['Sekiz eşyalık bir kiler, birinin adı yanlış. Gözle aramak yok. İlk dördünü soruyorum.', null, 0.2],
      ['Sıfır bozuk. Demek ki öteki yarıda, dört eşyaya hiç bakmadan geçtim. Şimdi dörtten altıya kadar soruyorum.', null, 0.3],
      'Dikkat, ikinci sayı aralığın dışında kalır. Yani dörtle beşe baktı. Bir bozuk, burada!',
      ['İki şüpheli kaldı. Birini soruyorum, temiz çıktı. Öyleyse öteki, beş numara! Üç soruda bitti.', null, 0.2],
    ], i: [
      ['@0:ilk', 'fare', '20:0, 4'], ['@0:soruyorum', 'tikla', 'calistir'], ['@1:sıfır', 'fare', 'sohbet'], ['@1:dörtten', 'degistir', 20, '0, 4', '4, 6'], ['@2:dikkat', 'fare', '10:i < son'], ['@2:dikkat', 'etiket', '10:i < son', 'son dahil değil', 'sari', '@2:bir'], ['@2:yani', 'tikla', 'calistir'], ['@2:bir', 'fare', 'sohbet'],
      ['@3:birini', 'degistir', 20, '4, 6', '4, 5'], ['@3:soruyorum', 'tikla', 'calistir'], ['@3:temiz', 'fare', 'sohbet'], ['@3:beş', 'fare', '3:redston'], ['@3:beş', 'etiket', '3:"redston"', '5 numara', 'pembe', '@son'], ['@3:beş', 'kutla', '3:"redston"'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Bu listede on altı şüpheli var. En alttaki iki sayıyı değiştir, çalıştır, yarısını ele.',
      'Suçluyu bulunca numarasını bozuk kutusuna yaz. Numaralar sıfırdan başlıyor. İlk soru hazır, çalıştır.',
    ], i: [['@0:alttaki', 'fare', '24:0, 8'], ['@0:alttaki', 'isaret', '24:0, 8'], ['@1:bozuk', 'fare', '8:BOZUK'], ['@1:çalıştır', 'fare', 'calistir']]},
    // ---- Bölmeyi koda yaptır ----
    {ad: 'parmak', kisim: 'anlat', bolum: 'Koda yaptır', gosteri: true, adim: 3, kod: B3, ortam: {}, duzen: 'tahta', on: 0.4, art: 1, c: [
      'Aynı aramayı koda öğretelim. Kod iki parmak tutar, biri aralığın başında, biri sonunda.',
      'Ortayı bulur, sol yarıyı sorar. Sol temizse, baş ortaya atlar.',
      'Sol bozuksa, son ortaya çekilir. Sonra kalan yarıya aynı soruyu sorar, aralık her turda yarıya iner.',
      'Tek eşya kalınca durur. Suçlu, başın gösterdiği yerdedir.',
    ], perde: {gorsel: [
      ...DIZI(0, 8).map((i) => ({t: 'buyuk', x: 160 + i * 200, w: 200, y: 110, yazi: String(i), punto: 130, kod: true, r: 'mavi', an: 4 + i * 2, son: i < 4 ? '@1:baş' : i > 5 ? '@2:son' : i === 4 ? '@3:tek' : '@3:suçlu'})), {t: 'buyuk', y: 110, yazi: 'Suçlu: 5 numara', punto: 130, r: 'pembe', an: '@3:suçlu'},
      {t: 'kutu', x: 240, y: 430, boy: 340, ad: 'bas', r: 'yesil', gir: 14, deger: [['@0:başında', '0'], ['@1:baş', '4'], ['@3:tek', '5']]}, {t: 'kutu', x: 790, y: 430, boy: 340, ad: 'orta', r: 'sari', gir: 17, deger: [['@1:ortayı', '4'], ['@2', '6'], ['@2:turda', '5']]}, {t: 'kutu', x: 1340, y: 430, boy: 340, ad: 'son', r: 'turuncu', gir: 20, deger: [['@0:sonunda', '8'], ['@2:son', '6']]},
    ]}},
    {ad: 'sayi', kisim: 'anlat', gosteri: true, adim: 3, kod: SAYI, ortam: {}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Bir oyunla görelim. Yüze kadar bir sayı tuttum, yetmiş üç. Kod her turda ortadan küçük mü diye soruyor.', null, 0.2],
      'Küçükse sonu çekiyor, değilse başı getiriyor.',
      ['Çalıştırıyorum. Aralık yarıya indi, yine indi, yine. Yedi soruda buldu! Birden saysaydı yetmiş üç adım sürerdi.', null, 0.2],
    ], i: [
      ['@0:bir', 'fare', '1:function'], ['@0:yetmiş', 'fare', '5:73'], ['@0:ortadan', 'fare', '13:GIZLI < orta'], ['@1:sonu', 'fare', '13:son = orta'], ['@1:başı', 'fare', '14:bas = orta'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:aralık', 'fare', 'sohbet'], ['@2:buldu', 'kutla', 'sohbet'],
    ]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 3, kod: SAYI, ortam: {}, duzen: 'kod', c: ['Küçük bir deneme. Tek sayı kalınca döngünün durması gerek. Bunu hangi satır söylüyor? Üstüne dokun.'],
      dokun: {dogru: ['9:while (son - bas > 1)'], yakin: ['11:var orta = Math.floor((bas + son) / 2);', '13:if (GIZLI < orta) son = orta;', '14:else bas = orta;'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-yakin', baska: 'dokun-uzak'}}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Döngü hazır, ortayı da buluyor. Ama daha ilk turda çıkıp gidiyor.',
      'O çıkış satırını sil. Sol yarıda bozuk varsa sonu ortaya çek, yoksa başı ortaya getir.',
    ], i: [['@0:ortayı', 'fare', '31:orta'], ['@0:ilk', 'fare', '34:break'], ['@1:çıkış', 'isaret', '34:break;'], ['@1:sol', 'fare', '10:bozukVarMi']]},
    {ad: 'isler', kisim: 'anlat', bolum: 'Uzun scriptte', gosteri: true, adim: 3, kod: DORT, ortam: {can: 20}, duzen: 'esit', on: 0.5, art: 0.9, c: [
      ['Bu yöntem listeyle bitmez. Burada dört işten biri canımı düşürüyor, ama hangisi? İçlerini tek tek okumuyorum.', null, 0.2],
      ['Ortaya bir return koyuyorum. Can dolu kaldı, demek suçlu alt yarıda.', 'Ortaya bir riturn koyuyorum. Can dolu kaldı, demek suçlu alt yarıda.', 0.2],
      ['Bir iş aşağı indiriyorum. Düştü! Suçlu haritaymış.', null, 0.2],
      'Sunucunda on script varsa da böyle. Beşini kapat, bak, hangi yarıda olduğunu öğren.',
    ], i: [
      ['@0:burada', 'oku', [7, 8, 9, 10], 0.3], ['@0:biri', 'tikla', 'calistir'], ['@0:hangisi', 'fare', 'hotbar'], ['@1:return', 'ekle', 8, '    return;'], ['@1:can', 'tikla', 'calistir'], ['@1:dolu', 'fare', 'hotbar'],
      ['@2:bir', 'kod', UC], ['@2:indiriyorum', 'fare', '10:return'], ['@2:düştü', 'tikla', 'calistir'], ['@2:suçlu', 'fare', '9:harita'], ['@2:suçlu', 'etiket', '9:harita(p);', 'suçlu', 'pembe', '@son'],
    ]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 3, kod: C3, ortam: {}, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Yarısını dene, suçlunun olduğu yarıyı seç, yine böl.',
      'On altı satıra dört soru, bin satıra on soru.',
      ['Uzun scriptte ortaya bir return koy.', 'Uzun scriptte ortaya bir riturn koy.'],
      'Yalnız, tek suçlu varken en iyi çalışır. İki suçlu varsa birini düzelt, baştan başla.',
    ], perde: {gorsel: OZET([['Yarısını dene, yarısını ele.', '@0:yarısını'], ['16 satır 4 soru, 1000 satır 10 soru.', '@1'], ['Uzun scriptte ortaya return;', '@2'], ['İki suçlu varsa birer birer.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Kaçak yakalandı, eline sağlık! Artık uzun listeler seni korkutmasın. Sıradaki derste suçluların en sevdiği yere bakacağız, kenarlara.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {soru: ['s1-otuziki', 's1-dogru', 's1-sekiz']},
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', baska: false, tani: {degismedi: 's2-on', eksik: 's2-yanlis', hicsohbet: 's2-yanlis'},
      durum: [
        {kod: 'BOZUK\\s*=\\s*["\'\\w]*[a-z]', ad: 's2-ad', yer: '~BOZUK =', yazi: 'BOZUK bir sayı ister, tırnaksız.'}, {neden: 'sağlam', kod: 'BOZUK\\s*=\\s*12\\b', ad: 's2-birfazla', yer: '~BOZUK ='}, {neden: 'sağlam', ad: 's2-yanlis', yer: '~BOZUK ='}, {yok: 'iron_legings', ad: 's2-tamir', yer: '~BOZUK ='},
        {kod: 'parca\\(c\\.getSubject\\(\\),\\s*(\\d+),\\s*\\1\\)', ad: 's2-bosaralik', yer: '~parca(c', yazi: 'İkinci sayı aralığa girmez: 8, 9 yalnız 8. eşyaya bakar.'}, {sohbet: 'ile (1[6-9]|[2-9]\\d) arası', ad: 's2-tasti', yer: '~parca(c', yazi: 'Son numara 15, ikinci sayı en çok 16.'}, {sohbet: '0 ile 15 arası', ad: 's2-hepsi', yer: '~parca(c'},
        {sohbet: '11 ile 11 arası: 1', ad: 's2-buldun', yer: '~BOZUK =', iyi: true}, {sohbet: '10 ile 10 arası: 0', ad: 's2-tekkaldi', yer: '~BOZUK =', iyi: true}, {sohbet: '10 ile 11 arası: 1', ad: 's2-iki', yer: '~parca(c', iyi: true}, {sohbet: '8 ile 9 arası: 0', ad: 's2-sekizdokuz', yer: '~parca(c', iyi: true}, {sohbet: '8 ile 11 arası: 1', ad: 's2-dort', yer: '~parca(c', iyi: true},
        {sohbet: '8 ile 15 arası: 1', ad: 's2-arka', yer: '~parca(c', iyi: true}, {sohbet: '0 ile 7 arası: 0', ad: 's2-on', yer: '~parca(c', iyi: true}, {sohbet: 'arası: 0', ad: 's2-temiz', yer: '~parca(c', iyi: true}, {sohbet: 'arası: \\d', ad: 's2-var', yer: '~parca(c', iyi: true},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni', eksik: 's3-izle', hicsohbet: 's3-izle'},
      durum: [
        {hata: null, kod: '(son|bas)\\s*={2,3}\\s*orta', ad: 's3-esittir', yer: '~orta;', yazi: 'Kutuya koymak için tek eşittir.'}, {hata: true, yok: '(son|bas)\\s*=\\s*orta|bozukVarMi\\([^)]*orta', ad: 's3-bosdongu', yer: '~var orta', yazi: 'Aralık daralmayınca döngü bitmez.'}, {hata: true, yok: 'bas\\s*=\\s*orta', kod: 'son\\s*=\\s*orta', ad: 's3-tek', yer: '~son = orta'}, {hata: true, yok: 'son\\s*=\\s*orta', kod: 'bas\\s*=\\s*orta', ad: 's3-tek', yer: '~bas = orta'},
        {hata: null, kod: 'if\\s*\\(\\s*bozukVarMi\\s*\\)', ad: 's3-aralik', yer: '~if (bozukVarMi'}, {hata: null, kod: 'bozukVarMi\\(\\s*(orta)?\\s*\\)', ad: 's3-aralik', yer: '~if (bozukVarMi'}, {hata: null, kod: 'if\\s*\\(\\s*bozukVarMi\\(\\s*bas\\s*,\\s*son', ad: 's3-hepsi', yer: '~if (bozukVarMi'}, {hata: null, kod: 'bozukVarMi\\(\\s*orta\\s*,\\s*son\\s*\\)\\s*\\)\\s*\\{?\\s*son\\s*=', ad: 's3-sag', yer: '~bozukVarMi(orta'},
        {hata: null, kod: 'if\\s*\\(\\s*bozukVarMi\\(\\s*bas\\s*,\\s*orta\\s*\\)\\s*\\)\\s*\\{?\\s*bas\\s*=', ad: 's3-ters', yer: '~bozukVarMi(bas, orta'}, {kod: 'var orta[\\s\\S]*(son|bas)\\s*=\\s*orta[\\s\\S]*break\\s*;', ad: 's3-break', yer: '~break;', iyi: true}, {hata: null, kod: 'bas\\s*=\\s*orta\\s*\\+', ad: 's3-arti', yer: '~bas = orta'}, {hata: null, kod: 'son\\s*=\\s*orta\\s*-', ad: 's3-eksi', yer: '~son = orta'},
        {hata: null, kod: 'son\\s*=\\s*orta;?\\s*\\}?\\s*bas\\s*=\\s*orta', ad: 's3-elsesiz', yer: '~bas = orta', yazi: 'İki satırın arasına else gelir.'}, {yok: 'iron_legings', ad: 's3-liste', yer: '~LISTE'}, {neden: 'ölçüm yapıldı', ad: 's3-cok', yer: '~while'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Son ile baş arasında tek adım kalınca döngü biter.'], i: [['@0:tek', 'fare', '9:son - bas']]},
    'dokun-yakin': {c: ['O satır aralığı daraltıyor. Durup durmamaya karar veren satır, döngünün başında.'], i: [['@0:döngünün', 'odak', [9]]]},
    'dokun-uzak': {c: ['Orası değil. Döngüyü başlatan satıra bak, şartı yanında yazıyor.'], i: [['@0:döngüyü', 'odak', [9]]]},
    // 1: kaç deneme
    's1-otuziki': {c: ['İlk denemede otuz ikisini birden eledin ya! Sonra on altı, sonra sekiz. Kaç kez böldüğünü say.']},
    's1-dogru': {c: ['Doğru, altı! Otuz iki, on altı, sekiz, dört, iki, bir. Altmış dört kere aç kapa yapmaktan iyidir.']},
    's1-sekiz': {c: ['Biraz fazla. Sekiz soru iki yüz elli altıya yeterdi. Altmış dörtten bire kadar kaç kez yarıya iniyorsun?']},
    // 2: elle bölme
    's2-dogru': {c: ['Suçlu on bir numara! Pantolonun adında bir harf eksikmiş. Listeyi okumadın, ölçerek buldun.'], i: [['@0', 'kutla', 'oyun'], ['@0:pantolonun', 'fare', '4:iron_legings']]},
    's2-on': {c: ['Sıfırla yedi arası temiz. Tek soruda sekizi elendi! Suçlu arka yarıda, şimdi sekizle on iki sayılarını dene.'], i: [['@0:temiz', 'fare', 'sohbet'], ['@0:sekizle', 'isaret', '$yer'], ['@0:sekizle', 'fare', '$yer']]},
    's2-arka': {c: ['Doğru yarıdasın. Ama sekiz şüpheli hâlâ içeride. Bu yarının da yalnız ilk yarısını sor.'], i: [['@0:sor', 'isaret', '$yer']]},
    's2-dort': {c: ['Buralarda! Dört şüpheli kaldı, sekizden on bire. Yine yarısını sor.'], i: [['@0:dört', 'fare', 'sohbet'], ['@0:sor', 'isaret', '$yer']]},
    's2-sekizdokuz': {c: ['Sekizle dokuz temiz. Geriye yalnız on ve on bir kaldı. Birini sor.'], i: [['@0:temiz', 'fare', 'sohbet'], ['@0:sor', 'isaret', '$yer']]},
    's2-iki': {c: ['İki şüpheli kaldı, on ve on bir. Birini sor, ötekini de bilmiş olursun.'], i: [['@0:birini', 'isaret', '$yer']]},
    's2-tekkaldi': {c: ['On numara temiz. Öyleyse geriye tek kişi kaldı. Numarasını bozuk kutusuna yaz.'], i: [['@0:temiz', 'fare', 'sohbet'], ['@0:numarasını', 'isaret', '$yer']]},
    's2-buldun': {c: ['Köşeye sıkıştı! Numarasını bozuk kutusuna yaz ve bir daha çalıştır.'], i: [['@0', 'kutla', 'sohbet'], ['@0:numarasını', 'isaret', '$yer']]},
    's2-temiz': {c: ['Burada yok. Bu aralığı ele, kalan şüphelilere geç.'], i: [['@0:burada', 'fare', 'sohbet'], ['@0:kalan', 'isaret', '$yer']]},
    's2-var': {c: ['Bozuk bu aralığın içinde. Şimdi bu aralığın yalnız ilk yarısını sor.'], i: [['@0:bozuk', 'fare', 'sohbet'], ['@0:sor', 'isaret', '$yer']]},
    's2-hepsi': {c: ['Hepsini birden sorunca, yalnız birinin bozuk olduğunu öğrenirsin. Onu zaten biliyoruz. Yarısını sor.'], i: [['@0:yarısını', 'isaret', '$yer']]},
    's2-bosaralik': {c: ['İki sayı aynı olunca aralık boş kalıyor, kimseye bakmıyor. İkinci sayı en az bir fazla olsun.'], i: [['@0:ikinci', 'isaret', '$yer']]},
    's2-tasti': {c: ['Listenin dışına çıktın, orada eşya yok, o yüzden bozuk sayılıyor. İkinci sayı en çok on altı olsun.'], i: [['@0:ikinci', 'isaret', '$yer']]},
    's2-birfazla': {c: ['Çok yakın! Listede on ikinci sırada, ama numaralar sıfırdan başlıyor. Bir eksiğini yaz.'], i: [['@0:bir', 'isaret', '$yer']]},
    's2-yanlis': {c: ['O numaradaki eşya sağlam. Şüphelini tek başına sor, bozuk çıkarsa numarasını yaz.'], i: [['@0:sor', 'fare', '24:parca'], ['@0:numarasını', 'isaret', '$yer']]},
    's2-ad': {c: ['Adını bulmuşsun, güzel. Kutu ise sıra numarasını istiyor. Tırnaksız bir sayı yaz.'], i: [['@0:kutu', 'isaret', '$yer']]},
    's2-tamir': {c: ['Eşyanın adını düzeltmişsin bile! Kaçıncı sırada olduğunu da bozuk kutusuna yaz, saymaya sıfırdan başla.'], i: [['@0:bozuk', 'isaret', '$yer']]},
    's2-ipucu': {c: ['Sıfır bozuk çıkarsa öteki yarıya geç. Bozuk çıkarsa o aralıkta kal ve yine ortadan böl.'], i: [['@0:öteki', 'fare', '24:parca'], ['@0:ortadan', 'isaret', '24:']]},
    's2-ipucu2': {c: ['Sıra şöyle gidebilir. Sekizle on iki, sonra sekizle on. Orası temizse geriye iki numara kalıyor.'], i: [['@0:sekizle', 'fare', '24:parca']]},
    's2-goster': {gosteri: true, kod: B2, ortam: {}, c: [
      ['İlk sekizi soruyorum. Temiz.', null, 0.2], ['Sekizden on ikiye kadar. Bozuk burada.', null, 0.2], ['Sekizle dokuz temiz. Kaldı on ve on bir.', null, 0.2], ['On bire soruyorum. İşte suçlu! Numarasını yazıyorum.', null, 0.2],
    ], i: [['@0:soruyorum', 'tikla', 'calistir'], ['@1:sekizden', 'degistir', 24, '0, 8', '8, 12'], ['@1:bozuk', 'tikla', 'calistir'], ['@2:sekizle', 'degistir', 24, '8, 12', '8, 10'], ['@2:temiz', 'tikla', 'calistir'], ['@3:on', 'degistir', 24, '8, 10', '11, 12'], ['@3:soruyorum', 'tikla', 'calistir'], ['@3:yazıyorum', 'degistir', 8, '-1', '11']]},
    // 3: bölmeyi koda yaptır
    's3-dogru': {c: ['Kendi kendine buldu, beş ölçümde! İlki listede bozuk var mı diye sordu, dördü ikiye böldü.'], i: [['@0', 'kutla', 'sohbet'], ['@0:ilki', 'fare', '27:bozukVarMi'], ['@0:dördü', 'fare', '33:bozukVarMi']]},
    's3-ayni': {c: ['Döngü ilk turda çıktı, o yüzden hep birinci eşyayı suçluyor. Çıkış satırının yerine, sol yarıyı soran şartı yaz.'], i: [['@0:suçluyor', 'fare', 'sohbet'], ['@0:çıkış', 'isaret', '34:break;']]},
    's3-esittir': {c: ['Üç eşittir yalnız sorar, kutuyu değiştirmez. Parmağı taşımak için tek eşittir yaz.'], i: [['@0', 'isaret', '$yer']]},
    's3-bosdongu': {c: ['Çıkış satırı gitti, ama parmaklar yerinden oynamıyor. Döngü hiç bitmiyor. Altına sol yarıyı soran şartı yaz.'], i: [['@0:altına', 'isaret', '$yer']]},
    's3-tek': {c: ['Yalnız bir parmak hareket ediyor. Öteki durumda aralık hiç daralmıyor, döngü bitmiyor. Şartın bir de değilse kısmı olsun.'], i: [['@0', 'isaret', '$yer']]},
    's3-aralik': {c: ['Nereye bakacağını söylemedin. Parantezin içine sol yarıyı yaz, baştan ortaya kadar.'], i: [['@0', 'isaret', '$yer']]},
    's3-hepsi': {c: ['Aralığın tamamını soruyorsun, cevap hep bozuk var olur. Yalnız sol yarıyı sor, baştan ortaya kadar.'], i: [['@0', 'isaret', '$yer']]},
    's3-sag': {c: ['Sağ yarıyı sorup sola gidiyorsun. Baştan ortaya kadar sor, gerisi yerine oturur.'], i: [['@0', 'isaret', '$yer']]},
    's3-ters': {c: ['Parmaklar ters gidiyor. Bozuk soldaysa solda kalmalısın, yani son ortaya çekilsin. Yoksa baş gelsin.'], i: [['@0', 'isaret', '$yer']]},
    's3-break': {c: ['Şartın doğru! Ama altındaki çıkış satırı döngüyü ilk turda bitiriyor. Onu sil.'], i: [['@0:çıkış', 'isaret', '$yer']]},
    's3-arti': {c: ['Bir fazlası suçluyu atlayabilir. Ortadaki eşya henüz sorulmadı, sağ yarının ilki o. Artı biri sil.'], i: [['@0', 'isaret', '$yer']]},
    's3-eksi': {c: ['Bir eksiği suçluyu atlayabilir. Son zaten aralığın dışında kalıyor. Eksi biri sil.'], i: [['@0', 'isaret', '$yer']]},
    's3-elsesiz': {c: ['İkinci satır her turda çalışıyor, iki parmak birden ortaya geliyor. Başına değilse anlamında else koy.'].map((x) => [x, x.replace('else', 'els')]), i: [['@0', 'isaret', '$yer']]},
    's3-liste': {c: ['Listeyi elinle düzeltmişsin, şimdi arayacak suçlu yok. Adı eski haline getir, bu sefer kodun bulsun.'], i: [['@0:adı', 'fare', '4:']]},
    's3-cok': {c: ['Buluyor, ama çok soruyor. Tek tek gezmek yerine her turda aralığı yarıya indir.'], i: [['@0:her', 'isaret', '$yer']]},
    's3-izle': {c: ['Buldu sandı, ama yanlış eşya. Kendine sor, sol yarı bozuksa hangi parmak ortaya gelmeli?'], i: [['@0:yanlış', 'fare', 'sohbet'], ['@0:sol', 'fare', '31:orta']]},
    's3-ipucu': {c: ['Sayı tutma oyununu hatırla. Orada küçük mü diye soruyordu, burada sol yarıda bozuk var mı diye soracak.'], i: [['@0:sol', 'fare', '10:bozukVarMi']]},
    's3-ipucu2': {c: ['İki satır yeter. Baştan ortaya kadar bozuk varsa son ortaya gelir. Değilse baş ortaya gelir.'], i: [['@0:baştan', 'fare', '31:orta'], ['@0:son', 'isaret', '34:break;']]},
    's3-goster': {gosteri: true, kod: B3, ortam: {}, c: [
      ['Sol yarıda bozuk varsa, son ortaya çekilsin.', null, 0.2], ['Çıkış satırının yerine de ötekisi. Değilse baş ortaya gelsin.', null, 0.2], ['Çalıştırıyorum. Beş ölçümde buldu!', null, 0.2],
    ], i: [['@0:sol', 'degistir', 33, YORUM, SOL], ['@1:çıkış', 'degistir', 34, 'break;', SAG], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:buldu', 'fare', 'sohbet']]},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs)
  dene: {
    1: [['s1-otuziki', 0], ['s1-sekiz', 2], ['s1-dogru', 1]],
    2: [
      ['s2-on', B2], ['s2-hepsi', K2(0, 16)], ['s2-arka', K2(8, 16)], ['s2-tasti', K2(8, 20)], ['s2-bosaralik', K2(8, 8)], ['s2-dort', K2(8, 12)], ['s2-sekizdokuz', K2(8, 10)], ['s2-iki', K2(10, 12)], ['s2-tekkaldi', K2(10, 11)], ['s2-buldun', K2(11, 12)], ['s2-temiz', K2(12, 16)], ['s2-var', K2(6, 13)],
      ['s2-birfazla', K2(11, 12, 12)], ['s2-yanlis', K2(8, 10, 9)], ['s2-ad', K2(11, 12, '"iron_legings"')], ['s2-tamir', K2(11, 12, -1, SAGLAM)], ['s2-ipucu', [['ipucu']]], ['s2-ipucu2', [['ipucu']]], ['s2-dogru', C2],
    ],
    3: [
      ['s3-ayni', B3], ['s3-esittir', K3(['if (bozukVarMi(bas, orta)) son === orta;', 'else bas === orta;'])], ['s3-bosdongu', K3([YORUM])], ['s3-tek', K3([SOL])], ['s3-aralik', K3(['if (bozukVarMi(orta)) son = orta;', SAG])], ['s3-hepsi', K3(['if (bozukVarMi(bas, son)) son = orta;', SAG])], ['s3-sag', K3(['if (bozukVarMi(orta, son)) son = orta;', SAG])],
      ['s3-ters', K3(['if (bozukVarMi(bas, orta)) bas = orta;', 'else son = orta;'])], ['s3-break', K3([SOL, SAG, 'break;'])], ['s3-arti', K3([SOL, 'else bas = orta + 1;'])], ['s3-eksi', K3(['if (bozukVarMi(bas, orta)) son = orta - 1;', SAG])], ['s3-elsesiz', K3([SOL, 'bas = orta;'])], ['s3-liste', K3([SOL, SAG], SAGLAM)],
      ['s3-cok', K3(['if (bozukVarMi(bas, bas + 1)) son = bas + 1;', 'else bas = bas + 1;'])], ['s3-izle', K3(['if (!bozukVarMi(bas, orta)) son = orta;', SAG])], ['s3-ipucu', [['ipucu']]], ['s3-ipucu2', [['ipucu']]], ['s3-dogru', C3],
    ],
  },
});
