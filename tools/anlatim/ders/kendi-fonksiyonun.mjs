// 8. ders: işe ad vermek, çağırmak, cevap almak. Biçim: ../OKU.md
import {GIRIS, KOY3, OZET, ders} from './sahne/arac.mjs';
/** Bir fonksiyonun satırları */
const F = (bas, ...ic) => [`function ${bas}`, '{', ...ic.map((x) => (x ? '    ' + x : x)), '}'], P = 'var p = c.getSubject();';
const MAIN = (...s) => F('main(c)', P, '', ...s);
const BASARI = F('basari(p, yazi)', 'p.sendActionBar("§a" + yazi);', 'p.playStaticSound("minecraft:entity.experience_orb.pickup", 1.0, 1.0);'), KIRMIZI = 'p.sendActionBar("§c" + yazi);', BAS = 'p.playStaticSound("minecraft:block.note.bass", 1.0, 1.0);';
const C1 = (...s) => [...BASARI, '', ...MAIN(...s)], TAMAM = 'basari(p, "Görev tamam!");';
const C2 = (...ic) => [...BASARI, '', ...F('hata(p, yazi)', ...ic), '', ...MAIN('hata(p, "Anahtarın yok!");')], B2 = C2('// iki satırı buraya yaz'), COZ2 = C2(KIRMIZI, BAS), IKISI = COZ2.map((x) => x.replace('hata(p, "Anahtarın yok!");', TAMAM));
const C3 = (...ic) => [...F('kalp(can)', ...ic), '', ...MAIN('p.send("Kalbin: " + kalp(p.getHp()));')], TOP = 'var sonuc = a + b;', C4 = (...ic) => [...F('topla(a, b)', ...ic), '', ...MAIN('p.send("Toplam: " + topla(5, 7));')];
const ANA5 = MAIN('p.send("En yüksek puan: " + buyuk(35, 80));'), B5 = ['// buyuk fonksiyonunu buraya yaz', '', '', ...ANA5], IC5 = ['if (a > b)', '{', '    return a;', '}', '', 'return b;'], C5 = (bas, ...ic) => [...F(bas, ...ic), '', ...ANA5];
const DUYUR = [...F('duyur(p, yazi)'), '', ...MAIN('duyur(p, "Kapı açıldı.");', 'duyur(p, "Yarış başlıyor.");')], IKIKATI = [...F('ikiKati(sayi)', 'return 0;'), '', ...MAIN('p.send("Sonuç: " + ikiKati(5));')];
const SINAV = [...F('sinav(puan)', 'if (puan > 50)', '{', '    return "geçti";', '}', '', 'return "kaldı";'), '', ...MAIN('p.send("Ece " + sinav(80));', 'p.send("Kaan " + sinav(30));')], CAN = {can: 13, kontrol: ['can']};

export default ders({
  slug: 'kendi-fonksiyonun', no: 8, seviye: 'kolay', baslik: 'Kendi fonksiyonunu yaz',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 2, kod: IKISI, duzen: 'oyun', on: 0.9, art: 0.6, c: [
      'Bu dersin sonunda kendi emirlerini yazacaksın. Mesela bu, başarı emri.',
      ['Tek satırla çağırıyorum. Yeşil yazı geldi, bir de ses çaldı.', null, 0.2],
    ], i: [
      ['@0:kendi', 'duzen', 'esit'], ['@0:mesela', 'fare', '1:basari'], ['@0:mesela', 'odak', [1, 2, 3, 4, 5]], ['@1', 'odak', null], ['@1:tek', 'fare', '17:basari'], ['@1:çağırıyorum', 'tikla', 'calistir'], ['@1:yeşil', 'fare', 'hotbar'], ['@1:ses', 'kutla', 'oyun'],
    ]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 2, kod: IKISI, duzen: 'esit', art: 0.8, c: [
      ['Bu da onun kardeşi. Yalnız adını değiştiriyorum, bu kez kırmızı yazı ve kalın bir ses geliyor.', null, 0.2],
    ], i: [['@0:bu', 'fare', '7:hata'], ['@0:yalnız', 'degistir', 17, TAMAM, 'hata(p, "Anahtarın yok!");'], ['@0:kırmızı', 'tikla', 'calistir'], ['@0:kalın', 'fare', 'hotbar']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: C1(), duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Şimdiye kadar hep başkasının yazdığı emirleri kullandık. Bugün kendi emrini yazıyorsun.',
      'Hazır bir işi çağıracağız, kendi işimizi tarif edeceğiz, ona soru sorup cevap alacağız.',
      'Cevap gelmeyince nereye bakacağını da göreceksin.',
    ], perde: {gorsel: GIRIS(8, 'Kolay', 'Kendi fonksiyonunu yaz', [['Hazır bir işi çağırmak', '@1:hazır'], ['Kendi işini tarif etmek', '@1:kendi'], ['Soru sorup cevap almak', '@1:soru'], ['Cevap gelmezse ne yapmalı', '@2']])}},
    {ad: 'tarif', bolum: 'Fonksiyon nedir', gosteri: true, adim: 1, kod: C1(), duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Fonksiyon, üstünde adı yazan bir tarif kâğıdıdır. İçinde yapılacak işler sırayla durur.',
      'Kâğıt masada dururken hiçbir şey olmaz. Adını söyleyince, yani çağırınca işler yapılır.',
      ['Aslında baştan beri bir tane yazıyordun. Adı main, onu da Mappet çağırıyor.', 'Aslında baştan beri bir tane yazıyordun. Adı meyn, onu da Mappet çağırıyor.'],
    ], perde: {gorsel: [
      {t: 'kagit', x: 130, y: 210, w: 760, baslik: 'basari', gir: 4, isler: [['Yeşil yazı göster', '@0:yapılacak'], ['Ses çal', '@0:sırayla']], okuma: [[1, '@1:işler'], [2, '@1:işler+14']]},
      {t: 'oyun', x: 1000, y: 160, w: 790, h: 640, ad: 'Oyun', goster: '@1', bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3, aksiyon: [['@1:işler', '§aGörev tamam!']]},
      {t: 'kod', x: 1000, y: 850, w: 790, punto: 42, an: '@1:adını', r: 'yesil', satirlar: [TAMAM]},
    ]}},
    {ad: 'arguman', gosteri: true, adim: 1, kod: C1(), duzen: 'tahta', on: 0.6, art: 0.7, c: [
      'Parantezin içindeki adlar birer boş kutudur, onlara argüman denir. İşin ihtiyaç duyduğu bilgiler bunlar.',
      'Çağırırken kutuları sırayla doldurursun. İlkine oyuncu, ikincisine yazı düşer.',
      'Sırayı karıştırırsan, yanlış kutuya yanlış şey girer.',
    ], perde: {gorsel: [
      {t: 'kod', x: 300, y: 110, w: 1320, punto: 64, an: 4, r: 'mavi', satirlar: ['function basari(p, yazi)']}, {t: 'kod', x: 300, y: 290, w: 1320, punto: 64, an: '@1', r: 'yesil', satirlar: [TAMAM]},
      {t: 'kutu', x: 470, y: 500, boy: 350, ad: 'p', gir: '@0:boş', goster: '@0:boş', deger: [['@1:oyuncu', 'oyuncu']]}, {t: 'kutu', x: 1100, y: 500, boy: 350, ad: 'yazi', gir: '@0:kutudur', goster: '@0:kutudur', deger: [['@1:yazı', 'Görev tamam!']]},
    ]}},
    {ad: 'cagir', bolum: 'Fonksiyonu çağır', gosteri: true, adim: 1, kod: C1(), duzen: 'esit', on: 0.5, art: 0.8, c: [
      'Tarif burada, hazır. Ama çağıran yok. Çalıştırıyorum, hiçbir şey olmadı.',
      ['Main içinde adını yazıyorum. Parantezde kime ve hangi yazı olduğu var.', 'Meyn içinde adını yazıyorum. Parantezde kime ve hangi yazı olduğu var.', 0.2],
      ['Yeniden basıyorum. İki satırlık iş, tek satırla yapıldı.', null, 0.2],
    ], i: [
      ['@0:tarif', 'odak', [1, 2, 3, 4, 5]], ['@0:tarif', 'fare', '1:basari'], ['@0:ama', 'odak', null], ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@1:adını', 'ekle', 10, '    basari(p, "Kapı açıldı!");'],
      ['@2:yeniden', 'tikla', 'calistir'], ['@2:iki', 'fare', 'hotbar'],
    ]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 1, kod: C1('basari(p, "Kapı açıldı!");'), duzen: 'kod', c: ['Küçük bir deneme. Fonksiyonun çağrıldığı satır hangisi? Üstüne dokun.'],
      dokun: {dogru: ['11:basari(p, "Kapı açıldı!");'], yakin: ['1:function basari(p, yazi)'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-tarif', baska: 'dokun-uzak'}}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Aynı fonksiyonu sen çağır, bu kez Görev tamam yazsın.',
      'Yeri main içinde, eğik çizgili notun olduğu satır.',
    ].map((x) => (x.includes('main') ? [x, x.replace('main', 'meyn')] : x)), i: [['@0:fonksiyonu', 'fare', '1:basari'], ['@1:eğik', 'fare', '11:// basari'], ['@1:eğik', 'isaret', '11:// basari fonksiyonunu burada çağır']]},
    {ad: 'yaz', bolum: 'Kendi tarifini yaz', gosteri: true, adim: 2, kod: DUYUR, duzen: 'esit', on: 0.6, art: 0.8, c: [
      'Şimdi içini biz yazalım. Bu fonksiyonun adı duyur, içi henüz boş.',
      ['Bir gönderme satırı koyuyorum. Dikkat et, cümle değil kutunun adını yazdım.', null, 0.2],
      ['O yüzden iki çağrı, iki ayrı mesaj verdi. Cümleyi içine yazsaydım, hep aynı şeyi söylerdi.', null, 0.2],
    ], i: [
      ['@0:adı', 'fare', '1:duyur'], ['@0:içi', 'fare', '2:{'], ['@1:gönderme', 'ekle', 2, '    p.send("§e" + yazi);'], ['@1:kutunun', 'fare', '3:yazi'], ['@1:kutunun', 'etiket', '3:yazi', 'kutunun adı', 'turuncu', '@2'],
      ['@2', 'tikla', 'calistir'], ['@2:ayrı', 'fare', 'sohbet'], ['@2:cümleyi', 'fare', '10:Kapı açıldı.'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Hata fonksiyonunun içi boş, iki satırını sen yazacaksın.',
      'Yazı kırmızı görünsün, bir de kalın nota sesi çalsın. Üstteki kardeşine bakabilirsin.',
    ], i: [['@0:içi', 'fare', '9:// iki'], ['@0:içi', 'isaret', '9:// iki satırı buraya yaz'], ['@1:yazı', 'fare', '3:p.sendActionBar'], ['@1:kalın', 'fare', '4:p.playStaticSound'], ['@1:üstteki', 'fare', '1:basari']]},
    {ad: 'cevap', bolum: 'Cevap veren fonksiyon', gosteri: true, adim: 3, kod: IKIKATI, ortam: CAN, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Bazı fonksiyonlar iş yapmaz, hesaplayıp cevap verir. Bir hesap makinesi gibi.',
      ['Beş verirsin, on der. Cevabı geri veren kelime return.', 'Beş verirsin, on der. Cevabı geri veren kelime riturn.'],
      'Sonra o cevap, çağrının durduğu yere geçer. Sanki oraya on yazılmış gibi.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 240, y: 110, boy: 320, ad: 'sayi', gir: 4, deger: [['@1:beş', '5']]}, {t: 'buyuk', x: 600, w: 720, y: 280, yazi: 'return sayi * 2;', punto: 62, kod: true, an: '@1:cevabı', r: 'yesil'},
      {t: 'kutu', x: 1360, y: 110, boy: 320, ad: 'cevap', r: 'yesil', gir: '@0:cevap', goster: '@0:cevap', deger: [['@1:on', '10']]},
      {t: 'kod', x: 260, y: 660, w: 1400, punto: 62, an: '@2', son: '@2:sanki-4', satirlar: ['p.send("Sonuç: " + ikiKati(5));']}, {t: 'kod', x: 260, y: 660, w: 1400, punto: 62, an: '@2:sanki', r: 'yesil', satirlar: ['p.send("Sonuç: " + 10);']},
    ]}},
    {ad: 'cevap-yap', gosteri: true, adim: 3, kod: IKIKATI, ortam: CAN, duzen: 'esit', on: 0.5, art: 0.7, c: [
      ['Bu fonksiyon ne sorarsan sor, sıfır diyor.'],
      ['Sıfırın yerine hesabı yazıyorum. Kutudaki sayı çarpı iki.', null, 0.2],
      ['Şimdi doğru cevap geldi, on.', null, 0.2],
    ].map((x) => (x.length === 1 ? x[0] : x)), i: [['@0:bu', 'tikla', 'calistir'], ['@0:sıfır', 'fare', 'sohbet'], ['@1:hesabı', 'degistir', 3, '0;', 'sayi * 2;'], ['@2:şimdi', 'tikla', 'calistir'], ['@2:on', 'fare', 'sohbet']]},
    {ad: 'kalp', bolum: 'Canı kalbe çevir', gosteri: true, adim: 3, kod: IKIKATI, ortam: CAN, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Bir kalp, iki candır. On üç can, altı buçuk kalp eder.',
      'Yarım kalp de ekranda yer kaplar, yani oyuncu yedi kalp görür. Bu emir, yarımı yukarı yuvarlar.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 110, y: 130, w: 880, h: 720, ad: 'Canı 13', can: 13, olcek: 1.35, bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3},
      {t: 'buyuk', x: 1040, w: 800, y: 220, yazi: '13 / 2 = 6.5', punto: 110, an: '@0:altı', r: 'sari'}, {t: 'buyuk', x: 1040, w: 800, y: 480, yazi: 'Math.ceil(6.5)', punto: 78, kod: true, an: '@1:bu', r: 'mavi'}, {t: 'buyuk', x: 1040, w: 800, y: 630, yazi: '7', punto: 170, an: '@1:yukarı', r: 'yesil'},
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Kalp fonksiyonu, verilen candan kalp sayısını bulsun.',
      'Canın şu an on üç, sohbette yedi görmelisin.',
    ], i: [['@0:kalp', 'fare', '1:kalp'], ['@0:sayısını', 'fare', '3:return 0'], ['@0:sayısını', 'isaret', '3:0;'], ['@1:canın', 'fare', 'hotbar']]},
    {ad: 'bos', bolum: 'Cevap gelmezse', gosteri: true, adim: 4, kod: C4(TOP), duzen: 'esit', on: 0.6, art: 0.8, c: [
      ['Bu kod beşle yediyi toplamalıydı. Bak ne yazıyor, undefined.', 'Bu kod beşle yediyi toplamalıydı. Bak ne yazıyor, andifaynd.'],
      ['Bir şey yok demek. Oysa içeride hesap yapıldı, kutuya on iki kondu.', null, 0.2],
      'Ama cevap dışarı hiç verilmedi. Dışarıdaki satır boşuna bekledi.',
    ], i: [['@0:toplamalıydı', 'tikla', 'calistir'], ['@0:bak', 'fare', 'sohbet'], ['@1:oysa', 'fare', '3:var sonuc'], ['@1:oysa', 'odak', [3]], ['@2:dışarıdaki', 'odak', [10]], ['@2:dışarıdaki', 'fare', '10:topla(5, 7)']],
    perde: {yer: 'yan', gorsel: [{t: 'kutu', x: 300, y: 60, boy: 340, ad: 'sonuc', gir: '@1:oysa', goster: '@1:oysa', deger: [['@1:on', '12']]}, {t: 'kutu', x: 300, y: 560, boy: 340, ad: 'cevap', r: 'pembe', gir: '@2', goster: '@2', deger: [['@2:boşuna', 'undefined']]}]}},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: ['Sıra sende. Fonksiyona cevabı geri verdir, sohbette on iki yazsın.'], i: [['@0:fonksiyona', 'fare', '3:var sonuc'], ['@0:sohbette', 'fare', '10:topla']]},
    {ad: 'karar', bolum: 'Karar veren fonksiyon', gosteri: true, adim: 5, kod: SINAV, duzen: 'esit', on: 0.6, art: 0.8, c: [
      'Bir fonksiyon karar da verebilir. Bu, sınav puanına bakıyor.',
      ['Puan elliden büyükse ilk return işi bitirir, aşağıya hiç inilmez.', 'Puan elliden büyükse ilk riturn işi bitirir, aşağıya hiç inilmez.'],
      ['Değilse, en alttaki return cevap verir. Çalıştırıyorum, Ece geçti, Kaan kaldı.', 'Değilse, en alttaki riturn cevap verir. Çalıştırıyorum, Ece geçti, Kaan kaldı.'],
    ], i: [['@0:sınav', 'fare', '1:puan'], ['@1:puan', 'odak', [3, 5]], ['@1:puan', 'fare', '3:puan > 50'], ['@1:işi', 'fare', '5:return'], ['@2', 'odak', [8]], ['@2', 'fare', '8:return'], ['@2:cevap', 'odak', null], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:ece', 'fare', 'sohbet']]},
    {ad: 'sira5', bolum: 'Baştan sona sen', gorev: 5, duzen: 'esit', c: [
      ['Bu kez iskeleti de sen yazıyorsun. Main üstünde buyuk adında bir fonksiyon olsun.', 'Bu kez iskeleti de sen yazıyorsun. Meynin üstünde büyük adında bir fonksiyon olsun.'],
      'Adı Türkçe harfsiz, iki de kutusu var. Verilen iki sayıdan büyük olanı cevap versin.',
    ], i: [['@0:iskeleti', 'fare', '1:// buyuk'], ['@0:iskeleti', 'isaret', '1:// buyuk fonksiyonunu buraya yaz'], ['@1:adı', 'fare', '8:buyuk'], ['@1:verilen', 'fare', '8:35, 80']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 5, kod: C5('buyuk(a, b)', ...IC5), duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Fonksiyon bir tariftir, adıyla çağırınca çalışır.',
      'Parantezdeki kutular sırayla dolar.',
      ['Cevabı return verir. Undefined görürsen ilk ona bak.', 'Cevabı riturn verir. Andifaynd görürsen ilk ona bak.'],
      'Aynı satırları ikinci kez yazıyorsan, fonksiyon yazma zamanı gelmiştir.',
    ], perde: {gorsel: OZET([['function tarif eder, adı çalıştırır.', '@0:fonksiyon'], ['Kutular sırayla dolar.', '@1'], ['return cevap verir, yoksa undefined.', '@2'], ['Aynı satırlar iki kez mi? Fonksiyon yaz.', '@3']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık kendi emirlerin var, eline sağlık! Sıradaki derste bir satırı yüz kez yazmadan, yüz kez çalıştıracağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu', 's1-ipucu2'], goster: 's1-goster', baska: false, tani: {degismedi: 's1-ayni', eksik: 's1-yazi'},
      durum: [
        {hata: true, kod: '\\n\\s+function\\s+basari|function\\s+basari\\s*\\(\\s*p\\s*,\\s*"', ad: 's1-function', yer: '~    function basari', yazi: 'Çağırırken function yazılmaz.'}, {hata: true, kod: 'başar[ıi]\\s*\\(', ad: 's1-turkce', yer: '~başar', yazi: 'Adı Türkçe harfsiz: basari'},
        {hata: true, kod: 'p\\s*\\.\\s*basari', ad: 's1-nokta', yer: '~p.basari', yazi: 'Başına p. yazma: basari(p, "...")'}, {hata: true, kod: 'basari\\(\\s*"', ad: 's1-sira', yer: '~basari("', yazi: 'Sıra: oyuncu, sonra yazı.'},
        {hata: true, kod: '\\}\\s*basari\\s*\\(', ad: 's1-disari', yazi: 'Çağrı main içinde olmalı.'}, {kod: 'basari\\(\\s*p\\s*\\)', ad: 's1-yazisiz', yer: '~basari(p)'}, {kod: '\\n\\s*basari\\s*;', ad: 's1-parantez', yer: '~basari;'}, {kod: 'sendActionBar\\s*\\(\\s*"[^"]*g[öo]rev', ad: 's1-elle', yer: '~Görev'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', baska: false, tani: {degismedi: 's2-ayni'},
      durum: [
        {kod: 'hata\\(p, yazi\\)\\s*\\{[^}]*"(§c)?Anahtar', ad: 's2-sabit', yer: '~"§cAnahtar'}, {kod: '§c\\s*(\\+\\s*)?yazi\\s*"', ad: 's2-tirnak', yer: '~§c'}, {kod: 'hata\\(p, yazi\\)\\s*\\{[^}]*§a', ad: 's2-yesil'},
        {kod: 'hata\\(p, yazi\\)\\s*\\{[^}]*sendActionBar\\(\\s*yazi', ad: 's2-renksiz', yer: '~sendActionBar(yazi'}, {kod: 'hata\\(p, yazi\\)\\s*\\{[^}]*experience_orb', ad: 's2-ses'}, {kod: 'hata\\(p, yazi\\)\\s*\\{[^}]*sendActionBar', yok: 'note\\.', ad: 's2-sessiz', yer: '~"§c"'},
        {kod: 'note\\.bass', yok: 'hata\\(p, yazi\\)\\s*\\{[^}]*sendActionBar', ad: 's2-yazisiz', yer: '~note.bass'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni'},
      durum: [
        {sohbet: 'undefined', ad: 's3-return', yer: '~can'}, {hata: true, kod: 'return[^\\n]*p\\.', ad: 's3-p', yer: '~return', yazi: 'Bu fonksiyonda p yok. Elindeki kutu: can'}, {kod: 'return\\s+7', ad: 's3-sabit', yer: '~return 7'}, {kod: 'can\\s*\\*\\s*2', ad: 's3-carp', yer: '~*'},
        {kod: 'ceil\\(\\s*can\\s*\\)', ad: 's3-parantez', yer: '~Math.ceil'}, {kod: 'floor', ad: 's3-asagi', yer: '~Math.floor'}, {sohbet: '6[.,]5', ad: 's3-yarim', yer: '~return'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu'], goster: 's4-goster', baska: false, tani: {degismedi: 's4-ayni'},
      durum: [
        {hata: true, kod: '\\}\\s*return', ad: 's4-disari', yer: '~return', yazi: 'return fonksiyonun içinde olmalı.'}, {kod: 'return\\s*;', ad: 's4-bos', yer: '~return'}, {kod: 'return\\s+sonuc\\s*;?\\s*var', ad: 's4-yukari', yer: '~return'},
        {kod: 'return\\s+"?12', ad: 's4-sabit', yer: '~return'}, {kod: 'return\\s+"', ad: 's4-tirnak', yer: '~return'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu', 's5-ipucu2'], goster: 's5-goster', baska: false,
      durum: [
        {hata: true, kod: 'function\\s+büyük', ad: 's5-turkce', yer: '~büyük', yazi: 'Adı Türkçe harfsiz: buyuk'}, {hata: true, yok: 'function\\s+buyuk', ad: 's5-ayni'}, {hata: true, kod: 'function\\s+buyuk\\s*(\\(\\s*\\)|\\{|\\n)', ad: 's5-kutusuz', yer: '~function buyuk', yazi: 'Parantezin içine iki kutu yaz: a, b'},
        {yok: '\\breturn\\b', ad: 's5-return', yer: '~function buyuk'}, {sohbet: 'undefined', ad: 's5-ikinci', yer: '~return'}, {kod: 'a\\s*>\\s*b|b\\s*<\\s*a|b\\s*>\\s*a|a\\s*<\\s*b', neden: 'buyuk\\(35, 80\\) cevabı 35', ad: 's5-ters', yer: '~return'},
        {neden: 'buyuk\\(6, 6\\)', ad: 's5-esit'}, {yok: '\\bif\\b|\\?|Math', ad: 's5-tek', yer: '~return'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Adı burada söyleniyor, iş burada başlıyor.'], i: [['@0:burada', 'fare', '11:basari']]},
    'dokun-tarif': {c: ['Orası tarifin kendisi. Biz kullanıldığı yeri arıyoruz, aşağıya bak.'], i: [['@0:aşağıya', 'fare', '11:basari']]},
    'dokun-uzak': {c: ['Orası değil. Fonksiyonun adı bir de altta geçiyor.'], i: [['@0:altta', 'fare', '11:basari']]},
    's1-dogru': {c: ['İşte bu! Tek satır yazdın, hem yazı hem ses geldi.'], i: [['@0', 'kutla', 'hotbar']]},
    's1-ayni': {c: ['Tarif duruyor, ama hâlâ çağıran yok. Notun yerine fonksiyonun adını yaz.'], i: [['@0:notun', 'fare', '11://'], ['@0:notun', 'isaret', '11:// basari fonksiyonunu burada çağır']]},
    's1-function': {c: [['Baştaki function kelimesi yeni bir tarif başlatır. Çağırırken yalnız adıyla başla.', 'Baştaki fankşın kelimesi yeni bir tarif başlatır. Çağırırken yalnız adıyla başla.']], i: [['@0', 'isaret', '$yer']]},
    's1-turkce': {c: ['Fonksiyonun adında Türkçe harf yok. Harfi harfine aynısını yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:adı', 'fare', '1:basari']]},
    's1-nokta': {c: ['Bu emir oyuncunun değil, senin. Başındaki noktayı kaldır, yalnız adıyla çağır.'], i: [['@0', 'isaret', '$yer']]},
    's1-sira': {c: ['Oyuncunun kutusuna yazı düşmüş. Sırası, oyuncu, sonra yazı.'], i: [['@0', 'isaret', '$yer'], ['@0:sıra', 'fare', '1:(p, yazi)']]},
    's1-disari': {c: [['Çağrı main dışında kalmış, orada oyuncu yok. Onu süslü parantezin içine al.', 'Çağrı meynin dışında kalmış, orada oyuncu yok. Onu süslü parantezin içine al.']], i: [['@0:süslü', 'fare', '11:']]},
    's1-yazisiz': {c: ['Çağırdın, ama yazı kutusu boş kaldı. Virgül koyup yazıyı da ver.'], i: [['@0', 'isaret', '$yer']]},
    's1-parantez': {c: ['Adı tamam, parantezi eksik. Parantez, şimdi yap demektir.'], i: [['@0', 'isaret', '$yer']]},
    's1-elle': {c: ['Yazı geldi, ama ses yok. Elle yazmak yerine hazır fonksiyonu çağır.'], i: [['@0', 'isaret', '$yer'], ['@0:hazır', 'fare', '1:basari']]},
    's1-yazi': {c: ['Fonksiyon çalıştı! Yalnız yazı farklı, tırnağın içinde Görev tamam olsun.'], i: [['@0:yazı', 'fare', 'hotbar']]},
    's1-ipucu': {c: ['Fonksiyonun adı, parantez, içinde iki bilgi. Aralarına virgül koy.'], i: [['@0:adı', 'fare', '1:basari(p, yazi)'], ['@0:adı', 'isaret', '1:basari(p, yazi)']]},
    's1-ipucu2': {c: ['İlk bilgi oyuncunun kutusu, ikincisi tırnak içinde yazı.'], i: [['@0:oyuncunun', 'fare', '9:p '], ['@0:yazı', 'fare', '11:']]},
    's1-goster': {gosteri: true, kod: C1(), c: [['Adını yazıyorum, parantezde oyuncu ve yazı.', null, 0.2], ['Çalıştırıyorum. Yazı da ses de geldi.', null, 0.2]], i: [['@0:adını', 'ekle', 10, '    ' + TAMAM], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:yazı', 'fare', 'hotbar']]},
    's2-dogru': {c: ['İlk kendi emrini yazdın! Artık istediğin yazıyla çağırabilirsin.'], i: [['@0', 'kutla', 'hotbar']]},
    's2-ayni': {c: ['Fonksiyonun içi hâlâ boş. Notun yerine iki satır yaz.'], i: [['@0:notun', 'fare', '9://'], ['@0:notun', 'isaret', '9:// iki satırı buraya yaz']]},
    's2-sabit': {c: ['Çalışıyor, ama hep aynı cümleyi söyler. Cümlenin yerine yazı kutusunun adını koy.'], i: [['@0', 'isaret', '$yer'], ['@0:yazı', 'fare', '7:yazi']]},
    's2-tirnak': {c: ['Kutunun adı tırnağın içinde kalmış. Tırnağı renkten sonra kapat, artıyla ekle.'], i: [['@0', 'isaret', '$yer']]},
    's2-yesil': {c: ['Yazı geldi, ama hâlâ yeşil. Kırmızının harfi ce.'].map((x) => ['Yazı geldi, ama hâlâ yeşil. Kırmızının harfi c.', x]), i: [['@0:kırmızının', 'fare', '9:']]},
    's2-renksiz': {c: ['Yazı geldi, rengi eksik. Kardeşindeki gibi, başına renk kodunu ekle.'], i: [['@0', 'isaret', '$yer'], ['@0:kardeşindeki', 'fare', '3:"§a" +']]},
    's2-ses': {c: ['Yazı tamam, ama çalan hâlâ kardeşinin sesi. Doğru sesin adı görevde yazıyor.'], i: [['@0:çalan', 'fare', '10:'], ['@0:görevde', 'fare', 'gorev']]},
    's2-sessiz': {c: ['Yazı tamam. Geriye ses satırı kaldı, onu altına ekle.'], i: [['@0', 'isaret', '$yer'], ['@0:ses', 'fare', '4:p.playStaticSound']]},
    's2-yazisiz': {c: ['Ses tamam. Geriye aksiyon çubuğuna yazan satır kaldı.'], i: [['@0:geriye', 'fare', '3:p.sendActionBar']]},
    's2-ipucu': {c: ['Üstteki iki satırı kopyala. Sonra renk harfini ve ses adını değiştir.'], i: [['@0:üstteki', 'fare', '3:p.sendActionBar'], ['@0:üstteki', 'isaret', '3:p.sendActionBar("§a" + yazi);'], ['@0:ses', 'fare', '4:minecraft']]},
    's2-ipucu2': {c: ['Cümleyi elle yazma, kutunun adını kullan. Ses adı görevde hazır duruyor.'], i: [['@0:kutunun', 'fare', '7:yazi'], ['@0:ses', 'fare', 'gorev']]},
    's2-goster': {gosteri: true, kod: B2, c: [['Notun yerine kırmızı yazıyı koyuyorum.', null, 0.2], ['Altına kalın nota sesini ekliyorum.', null, 0.2], ['Çalıştırıyorum, ikisi de geldi.', null, 0.2]], i: [['@0:notun', 'degistir', 9, '// iki satırı buraya yaz', KIRMIZI], ['@1:altına', 'ekle', 9, '    ' + BAS], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:ikisi', 'fare', 'hotbar']]},
    's3-dogru': {c: ['Tam yedi! Cevap, çağrının yerine geçti.'], i: [['@0', 'kutla', 'sohbet']]},
    's3-ayni': {c: ['Fonksiyon hep sıfır diyor. Sıfırın yerine hesabı yaz.'], i: [['@0:sıfırın', 'fare', '3:0;'], ['@0:sıfırın', 'isaret', '3:0;']]},
    's3-return': {c: [['Hesap var, ama cevap geri verilmiyor. Satırın başına return yaz.', 'Hesap var, ama cevap geri verilmiyor. Satırın başına riturn yaz.']], i: [['@0:hesap', 'fare', 'sohbet'], ['@0:satırın', 'fare', '3:']]},
    's3-p': {c: ['Bu fonksiyon oyuncuyu tanımıyor, ona yalnız can verildi. Hesabı can kutusuyla yap.'], i: [['@0', 'isaret', '$yer'], ['@0:can', 'fare', '1:can']]},
    's3-sabit': {c: ['Canı yirmi olana da yedi der. Yediyi elle yazma, candan hesaplat.'], i: [['@0', 'isaret', '$yer']]},
    's3-carp': {c: ['Sayı büyüdü. İki can bir kalpse, bölmek gerekir.'], i: [['@0', 'isaret', '$yer']]},
    's3-parantez': {c: ['Yalnız canı yuvarladın, bölme dışarıda kaldı. Bütün hesap parantezin içinde olsun.'], i: [['@0', 'isaret', '$yer']]},
    's3-asagi': {c: ['Bu emir aşağı yuvarlar, yarım kalp kayboldu. Yukarı yuvarlayanı kullan.'], i: [['@0', 'isaret', '$yer']]},
    's3-yarim': {c: ['Hesap doğru, altı buçuk. Şimdi hepsini yukarı yuvarlayan emrin içine al.'], i: [['@0:altı', 'fare', 'sohbet'], ['@0:hepsini', 'isaret', '$yer']]},
    's3-ipucu': {c: ['Bir kalp iki can. Öyleyse kalp sayısı, can bölü iki.'], i: [['@0:öyleyse', 'fare', '3:0;']]},
    's3-ipucu2': {c: ['Yukarı yuvarlayan emir dersin metninde yazıyor. Hesabı onun parantezine koy.'], i: [['@0:yukarı', 'fare', 'metin'], ['@0:hesabı', 'fare', '3:return']]},
    's3-goster': {gosteri: true, kod: C3('return 0;'), ortam: CAN, c: [['Sıfırın yerine can bölü iki yazıyorum, hepsi yuvarlama emrinin içinde.', null, 0.2], ['On üç can, yedi kalp.', null, 0.2]], i: [['@0:sıfırın', 'degistir', 3, '0;', 'Math.ceil(can / 2);'], ['@1:on', 'tikla', 'calistir'], ['@1:yedi', 'fare', 'sohbet']]},
    's4-dogru': {c: ['On iki geldi! Hesaplamak yetmez, cevabı geri vermek gerekir.'], i: [['@0', 'kutla', 'sohbet']]},
    's4-ayni': {c: ['Hâlâ cevap yok. Hesabın altına, sonuç kutusunu geri veren bir satır ekle.'], i: [['@0:hâlâ', 'fare', 'sohbet'], ['@0:hesabın', 'fare', '3:var sonuc']]},
    's4-disari': {c: ['Cevap satırı fonksiyonun dışında kalmış. Onu süslü parantezin içine al.'], i: [['@0', 'isaret', '$yer']]},
    's4-bos': {c: ['Ne vereceğini yazmamışsın. Yanına kutunun adını ekle.'], i: [['@0', 'isaret', '$yer']]},
    's4-yukari': {c: ['Cevap hesaptan önce verilmiş, kutu o an boştu. Satırı hesabın altına taşı.'], i: [['@0', 'isaret', '$yer']]},
    's4-sabit': {c: ['Bu cevap başka sayılarda da on iki der. Onun yerine kutunun adını yaz.'], i: [['@0', 'isaret', '$yer']]},
    's4-tirnak': {c: ['Tırnak içine alınca kutunun adı yazı oldu. Tırnakları sil.'], i: [['@0', 'isaret', '$yer']]},
    's4-ipucu': {c: ['Cevabı geri veren kelime neydi? Yanına kutunun adını yaz.'], i: [['@0:kutunun', 'fare', '3:sonuc'], ['@0:kutunun', 'isaret', '3:sonuc']]},
    's4-goster': {gosteri: true, kod: C4(TOP), c: [['Hesabın altına, sonucu geri veren satırı yazıyorum.', null, 0.2], 'Çalıştırıyorum. On iki.'], i: [['@0:hesabın', 'ekle', 3, '\n    return sonuc;'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:on', 'fare', 'sohbet']]},
    's5-dogru': {c: ['Baştan sona kendin yazdın! İçinde karar da var, cevap da.'], i: [['@0', 'kutla', 'editor']]},
    's5-ayni': {c: [['Bu adda bir fonksiyon daha yok. İlk satıra function, sonra adını ve parantezde iki kutu yaz.', 'Bu adda bir fonksiyon daha yok. İlk satıra fankşın, sonra adını ve parantezde iki kutu yaz.']], i: [['@0:ilk', 'fare', '1:']]},
    's5-turkce': {c: ['Neredeyse tamam. Aşağıda adı Türkçe harfsiz, tarifte de öyle olmalı.'], i: [['@0:aşağıda', 'fare', '$yer'], ['@0:tarifte', 'isaret', '$yer']]},
    's5-kutusuz': {c: ['Sayıları koyacak kutu yok. Parantezin içine iki ad yaz, araya virgül koy.'], i: [['@0', 'isaret', '$yer']]},
    's5-return': {c: [['Karar var, ama cevap yok. Büyük olanı return ile geri ver.', 'Karar var, ama cevap yok. Büyük olanı riturn ile geri ver.']], i: [['@0', 'isaret', '$yer']]},
    's5-ikinci': {c: ['İkinci sayı büyükken cevap gelmiyor. Bloğun altına onu geri veren satırı ekle.'], i: [['@0:ikinci', 'fare', 'sohbet'], ['@0:bloğun', 'isaret', '$yer']]},
    's5-ters': {c: ['Küçük olanı seçiyor, iki cevap yer değiştirmiş.'], i: [['@0:küçük', 'fare', 'sohbet'], ['@0:iki', 'isaret', '$yer']]},
    's5-esit': {c: ['Güzel, yalnız iki sayı eşitse cevap yok. Son cevabı şartsız bırak.']},
    's5-tek': {c: ['Hep aynı kutuyu geri veriyor. Hangisi büyük diye sorman gerek.'], i: [['@0', 'isaret', '$yer']]},
    's5-ipucu': {c: ['İskeletle başla. Tarif kelimesi, ad, parantezde iki kutu. Altına süslü parantezler.'], i: [['@0:iskeletle', 'fare', '1:']]},
    's5-ipucu2': {c: ['İçinde sor, ilk sayı ikinciden büyük mü? Büyükse ilkini, değilse ikincisini geri ver.'], i: [['@0:içinde', 'fare', '2:']]},
    's5-goster': {gosteri: true, kod: B5, c: [
      ['Notun yerine tarifin başını yazıyorum. Adı, bir de iki kutu.', null, 0.2], ['İlki büyükse onu veriyorum.', null, 0.2], ['Değilse ikincisini. Fonksiyon kapandı.', null, 0.2], ['En yüksek puan, seksen.', null, 0.2],
    ], i: [['@0:notun', 'degistir', 1, B5[0], 'function buyuk(a, b)'], ['@0:kutu', 'ekle', 1, '{'], ['@1:ilki', 'ekle', 2, '    if (a > b)\n    {\n        return a;\n    }'], ['@2:değilse', 'ekle', 6, '\n    return b;\n}'], ['@3:en', 'tikla', 'calistir'], ['@3:seksen', 'fare', 'sohbet']]},
  },
  dene: {
    1: [
      ['s1-ayni', C1('// basari fonksiyonunu burada çağır')], ['s1-function', C1('function basari(p, "Görev tamam!");')], ['s1-turkce', C1('başarı(p, "Görev tamam!");')], ['s1-nokta', C1('p.basari("Görev tamam!");')], ['s1-sira', C1('basari("Görev tamam!", p);')], ['s1-disari', [...C1(), '', TAMAM]],
      ['s1-yazisiz', C1('basari(p);')], ['s1-parantez', C1('basari;')], ['s1-elle', C1('p.sendActionBar("Görev tamam!");')], ['s1-yazi', C1('basari(p, "Kapı açıldı!");')], ['s1-dogru', C1(TAMAM)],
    ],
    2: [
      ['s2-ayni', B2], ['s2-sabit', C2('p.sendActionBar("§cAnahtarın yok!");', BAS)], ['s2-tirnak', C2('p.sendActionBar("§c yazi");', BAS)], ['s2-yesil', C2('p.sendActionBar("§a" + yazi);', BAS)], ['s2-renksiz', C2('p.sendActionBar(yazi);', BAS)],
      ['s2-ses', C2(KIRMIZI, 'p.playStaticSound("minecraft:entity.experience_orb.pickup", 1.0, 1.0);')], ['s2-sessiz', C2(KIRMIZI)], ['s2-yazisiz', C2(BAS)], ['s2-dogru', COZ2],
    ],
    3: [['s3-ayni', C3('return 0;')], ['s3-return', C3('Math.ceil(can / 2);')], ['s3-sabit', C3('return 7;')], ['s3-carp', C3('return can * 2;')], ['s3-parantez', C3('return Math.ceil(can) / 2;')], ['s3-asagi', C3('return Math.floor(can / 2);')], ['s3-yarim', C3('return can / 2;')], ['s3-dogru', C3('return Math.ceil(can / 2);')]],
    4: [['s4-ayni', C4(TOP)], ['s4-disari', [...F('topla(a, b)', TOP), 'return sonuc;', '', ...MAIN('p.send("Toplam: " + topla(5, 7));')]], ['s4-bos', C4(TOP, 'return;')], ['s4-yukari', C4('return sonuc;', TOP)], ['s4-sabit', C4(TOP, 'return 12;')], ['s4-tirnak', C4(TOP, 'return "sonuc";')], ['s4-dogru', C4(TOP, '', 'return sonuc;')]],
    5: [
      ['s5-ayni', B5], ['s5-turkce', C5('büyük(a, b)', ...IC5)], ['s5-return', C5('buyuk(a, b)', 'if (a > b)', '{', '    a;', '}')], ['s5-ikinci', C5('buyuk(a, b)', 'if (a > b)', '{', '    return a;', '}')],
      ['s5-ters', C5('buyuk(a, b)', 'if (a > b)', '{', '    return b;', '}', '', 'return a;')], ['s5-esit', C5('buyuk(a, b)', 'if (a > b) return a;', 'if (b > a) return b;')], ['s5-tek', C5('buyuk(a, b)', 'return b;')], ['s5-dogru', C5('buyuk(a, b)', ...IC5)],
    ],
  },
});
