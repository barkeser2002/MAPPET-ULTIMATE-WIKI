// 6. ders: if, else, else if, bekçi satırı, denetim sırası. Biçim: ../OKU.md
import {B, GIRIS, OZET, ders} from './sahne/arac.mjs';
const blok = (bas, ...ic) => [bas, '{', ...ic.map((x) => '    ' + x), '}'];
const AZ = 'p.send("§cCanın az, bir şeyler ye.");', YERINDE = 'p.send("§aSağlığın yerinde.");', GIZLI = 'p.send("Gizli moddasın");', YAVAS = 'p.send("Yavaş ol!");', NORMAL = 'p.send("Normal");', MESAJ = 'p.send("§6Buraya yalnızca oyuncular gelir.");', BEKCI = 'if (!p || !p.isPlayer()) return;';
const CANAZ = 'if (p.getHp() < 10)', EGIL = 'if (p.isSneaking())', KOS = 'if (p.isSprinting())';
// Görevlerin kodları; içine öğrencinin yazabileceği satırlar konur
const AZI = (soru = CANAZ, ...ek) => B('', ...blok(soru, AZ), ...ek), GIZ = (...ek) => B('', ...blok(EGIL, GIZLI), ...ek), KAPI = (...s) => B('', ...s);
const ODE = 'p.setXp(p.getXpLevel() - 1, 0);', TAM = blok('if (p.getHp() >= p.getMaxHp())', 'p.send("§7Canın zaten tam.");', 'return;'), SEV = blok('if (p.getXpLevel() < 1)', 'p.send("§cBunun için 1 seviye gerekir.");', 'return;'), SON = ['p.setHp(p.getMaxHp());', 'p.send("§aİyileştin.");'];
const DUKKAN = (...s) => B('', BEKCI, '', ...s);
const KARAR = AZI(CANAZ, ...blok('else', YERINDE)), TEC = B('', 'p.send("Tecrübelisin.");'), IKI = B('', ...blok('if (p.getXpLevel() > 10)', 'p.send("Tecrübelisin.");'));
const UC = B('', ...blok('if (p.getXpLevel() > 10)', 'p.send("Ustasın!");'), ...blok('else if (p.getXpLevel() > 5)', 'p.send("İyi gidiyorsun.");'), ...blok('else', 'p.send("Daha yeni başladın.");'));
// Yüzeyde adı olmayan parçalar: panel yolu [data-p="..."] seçicisine dönüştüğü için oyunun altındaki ayarlar böyle gösterilir ve değiştirilir
const CAN = 'panel:ayar/can', SEVIYE = 'panel:ayar/seviye', EGILKUTU = 'panel:ayar/egil', yol = (x) => x.slice(6);
const SEV3 = {seviye: 3, kontrol: ['seviye']};

export default ders({
  slug: 'karar-verme', no: 6, seviye: 'kolay', baslik: 'Karar verme: if ve else',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 2, kod: KARAR, ortam: {can: 18, kontrol: ['can']}, duzen: 'esit', on: 0.9, art: 1, c: [
      'Şimdiye kadar scriptlerin herkese aynı şeyi yaptı. Bu dersin sonunda duruma bakıp kendi karar verecek.',
      ['Canı on sekiz olan biri çalıştırıyor. Her şey yolunda.', null, 0.2],
      ['Canı altıya indirip yeniden çalıştırıyorum. Aynı script, bu kez uyardı!', null, 0.3],
    ], i: [
      ['@0:duruma', 'fare', '5:p.getHp'], ['@1:sekiz', 'fare', CAN], ['@1:çalıştırıyor', 'tikla', 'calistir'], ['@1:her', 'fare', 'sohbet'],
      ['@2:canı', 'panelyaz', yol(CAN), '6', 2], ['@2:yeniden', 'tikla', 'calistir'], ['@2:aynı', 'fare', 'sohbet'], ['@2:uyardı', 'kutla', 'sohbet'],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: TEC, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Karar vermek bir soruyla başlar. Hava yağmurlu mu? Evetse şemsiyeyi alırsın.',
      'Scriptin de böyle yapacak. Canı az olanı uyaracak, üç yoldan birini seçecek, kapıya bekçi koyacak, ödemeyi doğru sırada alacak.',
    ], perde: {gorsel: GIRIS(6, 'Kolay', 'Karar verme: if ve else', [['Canı az olanı uyarmak', '@1:canı'], ['Üç yoldan birini seçmek', '@1:üç'], ['Kapıya bekçi koymak', '@1:kapıya'], ['Ödemeyi doğru sırada almak', '@1:ödemeyi']])}},
    {ad: 'eger', kisim: 'anlat', bolum: 'Eğer canı azsa', gosteri: true, adim: 1, kod: TEC, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Baştaki kelime, eğer demek. Parantezin içinde de sorun durur. Canı, ondan küçük mü?',
      'Cevap evetse hemen altındaki süslü parantezin içi çalışır.',
      'Hayırsa orası atlanır, hiç yazılmamış gibi.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 310, y: 120, w: 1300, punto: 82, gir: 4, parcalar: [['if', 'eğer', '@0:eğer', 'pembe'], [' ('], ['p.getHp()', 'canı', '@0:canı', 'mavi', 'ust'], [' '], ['<', 'küçük mü?', '@0:küçük', 'yesil'], [' '], ['10', 'ondan', '@0:ondan', 'mor', 'ust'], [')']]},
      {t: 'oyun', x: 270, y: 510, w: 640, h: 400, olcek: 0.94, ad: 'Canı 6', can: 6, bak: [[0, 0.3, 3, -8, 5]], goster: '@1', sohbet: [['@1:çalışır', '§cCanın az, bir şeyler ye.']]}, {t: 'buyuk', x: 270, w: 640, y: 925, yazi: 'evet: çalışır', punto: 60, an: '@1:evetse', r: 'yesil'},
      {t: 'oyun', x: 1010, y: 510, w: 640, h: 400, olcek: 0.94, ad: 'Canı 20', can: 20, bak: [[0, 0.3, 3, -8, 5]], goster: '@2'}, {t: 'buyuk', x: 1010, w: 640, y: 925, yazi: 'hayır: atlanır', punto: 60, an: '@2:atlanır', r: 'pembe'},
    ]}},
    {ad: 'isaret', gosteri: true, adim: 1, kod: TEC, duzen: 'tahta', on: 0.4, art: 0.8, c: [
      'Soruyu bu işaretlerle kurarsın. Yanına eşittir gelince, ya da eşit mi diye de sorar.',
      'Tek eşittir soru sormaz, kutuya değer koyar. Eşit mi diye sorarken üç tane yaz.',
    ], perde: {gorsel: [
      {t: 'maddeler', x: 120, y: 110, w: 860, punto: 60, simge: 'kup', r: 'yesil', baslik: 'Soru işaretleri', an: 4, maddeler: [['<  küçük mü?', '@0'], ['>  büyük mü?', '@0:bu'], ['<=  küçük ya da eşit mi?', '@0:yanına'], ['>=  büyük ya da eşit mi?', '@0:gelince'], ['===  eşit mi?', '@1:eşit'], ['!==  farklı mı?', '@1:üç']]},
      {t: 'duzelt', x: 1040, y: 300, w: 780, baslik: 'Üç eşittir sorar', yanlis: 'if (can = 10)', dogru: 'if (can === 10)', an: '@1', duzelt: '@1:üç', punto: 56},
    ]}},
    {ad: 'eger2', gosteri: true, adim: 1, kod: TEC, ortam: SEV3, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Bu satır herkese tecrübelisin diyor, seviyesi üç olana bile.',
      ['Üstüne soruyu yazıyorum, seviyesi ondan büyük mü? Satırı süslü parantezlerin arasına alıyorum.', null, 0.2],
      ['Çalıştırıyorum. Yeni mesaj yok, çünkü cevap hayırdı.', null, 0.2],
      ['Seviyeyi on ikiye çıkarıp bir daha çalıştırıyorum. Bu kez geldi.', null, 0.3],
    ], i: [
      ['@0:herkese', 'tikla', 'calistir'], ['@0:seviyesi', 'fare', SEVIYE], ['@1:üstüne', 'ekle', 4, '    if (p.getXpLevel() > 10)'], ['@1:satırı', 'ekle', 5, '    {'], ['@1:süslü', 'arasina', 7, 'p.send', '    '], ['@1:alıyorum', 'ekle', 7, '    }'],
      ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:yeni', 'fare', 'sohbet'], ['@2:cevap', 'fare', '5:p.getXpLevel'], ['@3:on', 'panelyaz', yol(SEVIYE), '12', 1], ['@3:bir', 'tikla', 'calistir'], ['@3:bu', 'fare', 'sohbet'],
    ]},
    {ad: 'sira1', gorev: 1, duzen: 'esit', c: [
      'Sıra sende. Bu uyarı yalnızca canı ondan az olana gitsin.',
      'Az önceki gibi bir soru yaz. Sonra alttaki can sayısını değiştirip ikisini de dene.',
    ], i: [['@0:uyarı', 'fare', '5:p.send'], ['@1:soru', 'fare', '4:'], ['@1:soru', 'isaret', '4:'], ['@1:alttaki', 'fare', CAN], ['@1:alttaki', 'isaret', CAN]]},
    {ad: 'degilse', bolum: 'Değilse', gosteri: true, adim: 2, kod: IKI, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Cevap hayırsa şimdilik bir şey olmuyor. Oraya da bir yol açalım.',
      'İlk blok kapanınca altına değilse yazarsın. Onun kendi sorusu yoktur, geriye kalan herkes oradan geçer.',
      'Yani iki yoldan biri mutlaka çalışır.',
    ], perde: {gorsel: [
      {t: 'kod', x: 240, y: 110, w: 860, punto: 54, an: 4, satirlar: ['if (soru)', '{', '    // doğruysa burası', '}'], r: 'yesil'}, {t: 'kod', x: 240, y: 560, w: 860, punto: 54, an: '@1:değilse', satirlar: ['else', '{', '    // değilse burası', '}'], r: 'pembe'},
      {t: 'buyuk', x: 1160, w: 560, y: 220, yazi: 'cevap evet', punto: 84, an: '@0:cevap', r: 'yesil'}, {t: 'buyuk', x: 1160, w: 560, y: 670, yazi: 'cevap hayır', punto: 84, an: '@1:kalan', r: 'pembe', alt: 'sorusu yok', altAn: '@1:kalan'},
    ]}},
    {ad: 'degilse2', gosteri: true, adim: 2, kod: IKI, ortam: SEV3, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Az önceki scripte ikinci yolu ekliyorum. Değilse daha yolun var desin.',
      ['Seviyesi üç, çalıştırıyorum. İkinci yoldan geçti.', null, 0.2],
      ['On ikiye çıkarıyorum. Birinci yoldan geçti, ikincisi sustu.', null, 0.3],
    ], i: [
      ['@0:ikinci', 'ekle', 8, '    else'], ['@0:ekliyorum', 'ekle', 9, '    {'], ['@0:değilse', 'ekle', 10, '        p.send("Daha yolun var.");'], ['@0:desin', 'ekle', 11, '    }'],
      ['@1:seviyesi', 'fare', SEVIYE], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:ikinci', 'fare', 'sohbet'], ['@2:on', 'panelyaz', yol(SEVIYE), '12', 1], ['@2:çıkarıyorum', 'tikla', 'calistir'], ['@2:birinci', 'fare', 'sohbet'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Canı az olan uyarısını alıyor, ötekiler ise sessizlik görüyor.',
      'Kapanan süslü parantezin altına değilse bloğunu ekle. İçine görevdeki cümleyi yaz.',
    ], i: [['@0:uyarısını', 'fare', '7:p.send'], ['@1:kapanan', 'fare', '8:}'], ['@1:kapanan', 'isaret', '8:}'], ['@1:görevdeki', 'fare', 'gorev']]},
    {ad: 'ucyol', bolum: 'Üç yol', gosteri: true, adim: 3, kod: UC, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Yol ikiden çoksa araya yeni sorular girer. Suda mı? Değilse, yanıyor mu? O da değilse kuru yerde.',
      'Yukarıdan aşağı bakılır, ilk evette durulur.',
      'Diyelim oyuncu yanıyor. İlk cevap hayır, ikincisi evet. Üçüncüye bakılmaz bile.',
    ], perde: {gorsel: [
      {t: 'kod', x: 90, y: 110, w: 1370, punto: 40, an: 4, r: 'mavi', satirlar: ['if (p.isInWater())       { p.send("Sudasın."); }']}, {t: 'kod', x: 90, y: 250, w: 1370, punto: 40, an: '@0:değilse', r: 'turuncu', satirlar: ['else if (p.isBurning())  { p.send("Yanıyorsun!"); }']}, {t: 'kod', x: 90, y: 390, w: 1370, punto: 40, an: '@0:o', r: 'yesil', satirlar: ['else                     { p.send("Kuru yerdesin."); }']},
      {t: 'buyuk', x: 1490, w: 380, y: 116, yazi: 'hayır', punto: 56, an: '@2:hayır', r: 'pembe'}, {t: 'buyuk', x: 1490, w: 380, y: 256, yazi: 'evet, dur', punto: 56, an: '@2:evet', r: 'yesil'}, {t: 'buyuk', x: 1490, w: 380, y: 396, yazi: 'bakılmaz', punto: 56, an: '@2:bakılmaz', r: 'mor'},
      {t: 'tepki', x: 500, y: 590, w: 920, h: 400, kim: 'oyuncu', ad: 'Yanan oyuncu', yazi: 'Bana “Yanıyorsun!” dedi.', an: '@2:evet', durum: 'dogru', gir: '@2:oyuncu'},
    ]}},
    {ad: 'tahmin', gosteri: true, adim: 3, kod: UC, ortam: {seviye: 7, kontrol: ['seviye']}, duzen: 'esit', on: 0.5, c: [
      'Şimdi sen tahmin et. Bu oyuncunun seviyesi yedi. Hangi mesajı alır? O satıra dokun.',
    ], i: [['@0:seviyesi', 'fare', SEVIYE], ['@0:seviyesi', 'isaret', SEVIYE]], dokun: {dogru: ['11:'], yakin: ['9:'], cevap: {dogru: 'tahmin-dogru', yakin: 'tahmin-soru', baska: 'tahmin-uzak'}}},
    {ad: 'tahmin2', gosteri: true, adim: 3, kod: UC, ortam: {seviye: 7, kontrol: ['seviye']}, duzen: 'esit', art: 0.8, c: [
      'Çalıştıralım, görelim. İşte, tam da ortadaki yol.',
    ], i: [['@0:çalıştıralım', 'tikla', 'calistir'], ['@0:işte', 'fare', 'sohbet'], ['@0:ortadaki', 'odak', [9, 10, 11, 12]]]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Eğilen için yol hazır. Koşan için bir soru, geriye kalanlar için de son yolu ekle.',
      'Sonra alttaki kutuları işaretleyip hepsini dene.',
    ], i: [['@0:eğilen', 'fare', '5:p.isSneaking'], ['@0:koşan', 'fare', '8:}'], ['@0:koşan', 'isaret', '8:}'], ['@1:alttaki', 'fare', EGILKUTU], ['@1:alttaki', 'isaret', EGILKUTU]]},
    {ad: 'bekci', bolum: 'Kapıdaki bekçi', gosteri: true, adim: 4, kod: KAPI(MESAJ), ortam: {tetik: 'konsol'}, duzen: 'tahta', on: 0.6, art: 0.6, c: [
      'Scripti her zaman oyuncu çalıştırmaz. Sunucunun konsolu da çalıştırabilir, o zaman kutu boş kalır.',
      'Bazen de kutuda mesela bir inek olur. İkisine de mesaj gitmez.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 240, y: 280, boy: 360, ad: 'p', deger: [[10, 'oyuncu']], gir: 4, r: 'yesil'}, {t: 'buyuk', x: 170, w: 500, y: 800, yazi: 'oyuncu', punto: 60, an: 8, r: 'yesil'},
      {t: 'kutu', x: 780, y: 280, boy: 360, ad: 'p', deger: [], gir: '@0:konsolu', goster: '@0:konsolu', r: 'pembe'}, {t: 'buyuk', x: 710, w: 500, y: 800, yazi: 'konsol: boş', punto: 60, an: '@0:boş', r: 'pembe'},
      {t: 'kutu', x: 1320, y: 280, boy: 360, ad: 'p', deger: [['@1:inek', 'inek']], gir: '@1:kutuda', goster: '@1:kutuda', r: 'turuncu'}, {t: 'buyuk', x: 1250, w: 500, y: 800, yazi: 'hayvan', punto: 60, an: '@1:inek', r: 'turuncu'},
    ]}},
    {ad: 'bekci2', gosteri: true, adim: 4, kod: KAPI(MESAJ), ortam: {tetik: 'konsol'}, duzen: 'esit', on: 0.4, art: 0.7, c: [
      'Burada scripti konsol çalıştırıyor. Bak, hata verdi, çünkü boş kutuya mesaj gönderilmez.',
    ], i: [['@0:konsol', 'tikla', 'calistir'], ['@0:bak', 'fare', 'hata'], ['@0:boş', 'fare', '3:p '], ['@0:mesaj', 'fare', '5:p.send']]},
    {ad: 'bekci3', gosteri: true, adim: 4, kod: KAPI(MESAJ), ortam: {tetik: 'konsol'}, duzen: 'tahta', on: 0.4, art: 0.8, c: [
      'Çözüm, kapıya bir bekçi koymak. Tek satırda iki soru sorar.',
      'Ünlem, değil demektir. Kutu boş mu? Kutudaki oyuncu değil mi? İki düz çizgi de veya demek, biri bile evetse yeter.',
      'O zaman sondaki kelime işi orada bitirir. Aşağıya hiç inilmez, hata da çıkmaz.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 160, y: 190, w: 1600, punto: 72, gir: 4, parcalar: [['if ('], ['!p', 'boş mu?', '@1:boş', 'mavi'], [' '], ['||', 'veya', '@1:veya', 'mor', 'ust'], [' '], ['!p.isPlayer()', 'oyuncu değil mi?', '@1:kutudaki', 'turuncu'], [') '], ['return', 'burada bitir', '@2:sondaki', 'pembe', 'ust'], [';']]},
      {t: 'maddeler', x: 460, y: 560, w: 1000, punto: 60, simge: 'kup', r: 'yesil', baslik: 'Kapıya gelen', an: '@2', maddeler: [['konsol ve inek: geri döner', '@2:bitirir'], ['oyuncu: geçer, mesajı görür', '@2:hata']]},
    ]}},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Çalıştır, hatayı kendin gör. Sonra bekçi satırını ekle.',
      'Yerine dikkat et. Kutu açılmış olmalı, mesaj daha gitmemiş olmalı.',
    ], i: [['@0:çalıştır', 'fare', 'calistir'], ['@0:çalıştır', 'isaret', 'calistir'], ['@0:bekçi', 'etiket', '4:', BEKCI, 'mor'], ['@1:kutu', 'fare', '3:var p'], ['@1:mesaj', 'fare', '5:p.send']]},
    {ad: 'sira', bolum: 'Denetle, öde, ver', gosteri: true, adim: 5, kod: DUKKAN(ODE, '', ...TAM, '', ...SEV, '', ...SON), ortam: {can: 20, seviye: 3, kontrol: ['can', 'seviye']}, duzen: 'tahta', on: 0.6, art: 0.7, c: [
      'Bir dükkan düşün. Paranı baştan alıyor, sonra bu sende zaten var deyip seni gönderiyor. Paran gitti!',
      'İyi dükkan bütün soruları baştan sorar, sonra ödemeyi alır, en son ürünü verir.',
    ], perde: {gorsel: [
      {t: 'kagit', x: 130, y: 230, w: 780, baslik: 'Kötü dükkan', gir: 4, isler: [['Parayı al', '@0:paranı'], ['Sor', '@0:zaten'], ['Boş gönder', '@0:gönderiyor']]},
      {t: 'kagit', x: 1010, y: 230, w: 780, baslik: 'İyi dükkan', gir: '@1', goster: '@1', isler: [['Denetle', '@1:soruları'], ['Öde', '@1:ödemeyi'], ['Ver', '@1:ürünü']]},
    ]}},
    {ad: 'sira5a', gosteri: true, adim: 5, kod: DUKKAN(ODE, '', ...TAM, '', ...SEV, '', ...SON), ortam: {can: 20, seviye: 3, kontrol: ['can', 'seviye']}, duzen: 'esit', on: 0.4, art: 0.8, c: [
      'Bu script bir seviyeye canı dolduruyor. Oyuncunun canı zaten tam, seviyesi de üç.',
      ['Çalıştırıyorum. Canın tam dedi, ama seviye ikiye düştü. Kötü dükkan bu!', null, 0.2],
    ], i: [
      ['@0:seviyeye', 'fare', '7:p.setXp'], ['@0:canı#2', 'fare', CAN], ['@0:üç', 'fare', SEVIYE], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:canın', 'fare', 'sohbet'], ['@1:seviye', 'fare', SEVIYE], ['@1:seviye', 'isaret', SEVIYE], ['@1:kötü', 'odak', [7]],
    ]},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. Yalnızca bir satırın yeri yanlış. Onu bul, kes, doğru yere yapıştır.',
      'Geri çevrilen kimse ödememiş olsun.',
    ], i: [['@0:bir', 'fare', 'editor']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 5, kod: KARAR, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Eğer ile bir yol açarsın, değilse ile ötekini.',
      'Ünlem değil demek, iki düz çizgi veya.',
      'Bekçi her scriptin kapısında durur.',
      'Ödeme varsa sıra hiç değişmez. Denetle, öde, ver.',
    ], perde: {gorsel: OZET([['if doğruysa, else değilse.', '@0:eğer'], ['! değil, || veya demek.', '@1:ünlem'], ['Kapıda hep bir bekçi satırı.', '@2:bekçi'], ['Denetle, öde, ver.', '@3:denetle']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Scriptin artık kendi karar veriyor. Eline sağlık! Sıradaki derste iki soruyu tek cümlede birleştireceğiz.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu'], goster: 's1-goster', tani: {degismedi: 's1-ayni'},
      durum: [
        {hata: true, kod: '\\beğer\\b', ad: 'ingilizce', yer: '~eğer', yazi: 'eğer yerine if yaz.'}, {hata: true, kod: '\\bif\\s+[^(\\s]', ad: 's1-parantez', yer: '~if'}, {hata: true, kod: '\\(\\s*(can|hp)\\b', ad: 's1-kutu', yer: '~if', yazi: '5. satır: soru p.getHp() ile sorulur.'},
        {hata: true, kod: '\\(\\s*getHp', ad: 'kimin', yer: '~getHp'}, {kod: 'if\\s*\\([^\\n"]*\\)\\s*;', ad: 'noktali', yer: '~if'}, {kod: 'getHp\\s*[<>]', ad: 'simdi', yer: '~getHp'}, {kod: '\\{\\s*\\}\\s*p\\.send', ad: 's1-disarida', yer: '~p.send'},
        {kod: 'getHp\\(\\)\\s*<=\\s*10', ad: 's1-esit', yer: '~<='}, {kod: 'getHp\\(\\)\\s*>', ad: 's1-ters', yer: '~>'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu'], goster: 's2-goster', tani: {degismedi: 's2-ayni'}, baska: false,
      durum: [
        {hata: true, kod: 'değilse\\s*\\{?\\s*\\n', ad: 'ingilizce', yer: '~eğilse', yazi: 'değilse yerine else yaz.'}, {hata: true, kod: 'p\\.send\\([^\\n]*\\s*else\\b', ad: 's2-kapat', yer: '~else', yazi: 'else satırının üstüne bir } koy.'}, {hata: null, kod: 'else\\s*\\(', ad: 's2-soru', yer: '~else'},
        {kod: 'else\\s*;', ad: 'noktali', yer: '~else'}, {kod: 'az,[^}]*yerinde', yok: '\\belse\\b', ad: 's2-icinde', yer: '~yerinde'}, {kod: 'yerinde', yok: '\\belse\\b', ad: 's2-herkese', yer: '~yerinde'}, {kod: '\\belse\\b', yok: 'yerinde', ad: 'mesaj', yer: '~else'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu'], goster: 's3-goster', tani: {degismedi: 's3-ayni'}, baska: false,
      durum: [
        {hata: true, kod: '\\belse?if\\b', ad: 's3-bitisik', yer: '~if (p.isSprinting', yazi: 'else ile if arasına bir boşluk koy.'}, {hata: true, kod: 'else\\s*\\{[^}]*\\}\\s*else\\s+if', ad: 's3-sira', yer: '~else if'}, {hata: null, kod: 'else\\s*\\(', ad: 's3-eger', yer: '~else ('},
        {kod: 'is(Sneaking|Sprinting)\\s*\\)', ad: 'simdi', yer: '~isSprinting'}, {kod: '(if\\s*\\([^\\n"]*\\)|else)\\s*;', ad: 'noktali', yer: '~else'}, {kod: '(\\}|\\n)\\s*if\\s*\\(\\s*p\\.isSprinting', ad: 's3-ayri', yer: '~isSprinting'},
        {kod: 'else', yok: 'isSprinting', ad: 's3-kosan', yer: '~else'}, {kod: 'else\\s+if', yok: 'else\\s*\\{|else\\s+p', ad: 's3-kalan', yer: '~else if'}, {kod: 'isSprinting[\\s\\S]*else\\s*(\\{|p)', ad: 'mesaj', yer: '~else if'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu2', 's4-ipucu'], goster: 's4-goster', tani: {degismedi: 's4-ayni'},
      durum: [
        {neden: 'isplayer is not a function', ad: 'harf', yer: '~isPlayer', yazi: 'Harfi harfine: isPlayer'}, {hata: true, yok: 'isPlayer|!\\s*p\\b|\\bif\\b', ad: 's4-ayni', yer: '~p.send', yazi: 'Mesajın üstüne: ' + BEKCI}, {hata: null, kod: 'return[^\\n]*\\n[\\s\\S]*\\bvar\\s+p\\b', ad: 's4-erken', yer: '~return'}, {hata: null, kod: 'p\\.send\\([^\\n]*\\n[\\s\\S]*return', ad: 's4-gec', yer: '~return'},
        {hata: null, kod: '!\\s*p\\s*(&&?|\\|(?!\\|))', ad: 's4-veya', yer: '~isPlayer'}, {hata: null, kod: '\\|\\|\\s*p\\.isPlayer|\\(\\s*p\\s*\\|\\|', ad: 's4-unlem', yer: '~isPlayer'}, {hata: null, kod: '!\\s*isPlayer', ad: 'kimin', yer: '~isPlayer'}, {hata: null, kod: 'isPlayer\\s*\\)', ad: 'simdi', yer: '~isPlayer'},
        {hata: true, kod: 'isPlayer', yok: '!\\s*p\\s*\\|\\||p\\s*&&', ad: 's4-bos', yer: '~isPlayer'}, {hata: null, kod: 'isPlayer', yok: 'return|&&', ad: 's4-bitir', yer: '~isPlayer'}, {kod: '!\\s*p\\s*\\)|\\(\\s*p\\s*\\)', yok: 'isPlayer', ad: 's4-inek', yer: '~if'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu'], goster: 's5-goster', tani: {degismedi: 's5-ayni'}, baska: false,
      durum: [
        {hata: null, yok: 'setXp', ad: 's5-silindi', yer: '~p.setHp'}, {kod: 'setXp[\\s\\S]*setXp', ad: 's5-iki', yer: '~p.setXp'}, {kod: '\\{[^{}]*(setXp[^{}]*(zaten tam|1 seviye)|(zaten tam|1 seviye)[^{}]*setXp)', ad: 's5-icinde', yer: '~p.setXp'},
        {kod: 'zaten tam[\\s\\S]*setXp[\\s\\S]*1 seviye', ad: 's5-ara', yer: '~p.setXp'}, {kod: 'setXp[\\s\\S]*zaten tam', ad: 's5-ayni', yer: '~p.setXp'},
      ],
    },
  },
  tepki: {
    'tahmin-dogru': {c: ['Evet! Yedi ondan büyük değil, ama beşten büyük.'], i: [['@0:yedi', 'fare', '5:10'], ['@0:beşten', 'fare', '9:5']]},
    'tahmin-soru': {c: ['Doğru soruyu buldun. Mesaj onun hemen altında, süslü parantezin içinde.'], i: [['@0:mesaj', 'fare', '10:{']]},
    'tahmin-uzak': {c: ['Üstten başla. Yedi, ondan büyük mü? Değilse sonraki soruya geç.'], i: [['@0:yedi', 'fare', '5:p.getXpLevel'], ['@0:değilse', 'fare', '9:p.getXpLevel']]},
    // Birkaç görevde ortak
    'ingilizce': {c: [['Kodda bunların İngilizcesi yazılır. Eğer için if, değilse için else.', 'Kodda bunların İngilizcesi yazılır. Eğer için if, değilse için els.']], i: [['@0', 'isaret', '$yer']]},
    'noktali': {c: ['Bu noktalı virgül yolu hemen kapatıyor, alttaki blok herkese çalışıyor. Onu sil.'], i: [['@0', 'isaret', '$yer']]},
    'simdi': {c: ['Adını yazdın, ama sormadın. Yanına açılıp kapanan bir parantez ekle.'], i: [['@0', 'isaret', '$yer']]},
    'kimin': {c: [['Bunu kime sorduğun belli değil. Başına p ve nokta koy.', 'Bunu kime sorduğun belli değil. Başına pe ve nokta koy.']], i: [['@0', 'isaret', '$yer']]},
    'mesaj': {c: ['Yol doğru, yalnız mesaj görevdekine uymuyor. Oradaki cümleyi aynen kullan.'], i: [['@0', 'isaret', '$yer'], ['@0:görevdekine', 'fare', 'gorev']]},
    's1-dogru': {c: ['Artık script herkese değil, yalnızca canı az olana sesleniyor.'], i: [['@0', 'kutla', 'sohbet'], ['@0:canı', 'fare', CAN]]},
    's1-ayni': {c: ['Uyarı hâlâ herkese gidiyor. Üstüne soruyu yaz, bu satırı da süslü parantezlerin arasına al.'], i: [['@0:bu', 'fare', '5:p.send'], ['@0:bu', 'isaret', '5:p.send']]},
    's1-esit': {c: ['Çok yakın! Canı tam on olan da uyarı aldı, oysa az değil. Eşittiri sil.'], i: [['@0:eşittiri', 'fare', '$yer'], ['@0:eşittiri', 'isaret', '$yer']]},
    's1-ters': {c: ['İşaret öbür yana bakıyor, uyarı canı çok olana gitti. Onu çevir.'], i: [['@0', 'isaret', '$yer']]},
    's1-disarida': {c: ['Süslü parantezlerin içi boş, uyarı dışarıda kalmış. Satırı araya taşı.'], i: [['@0', 'isaret', '$yer']]},
    's1-parantez': {c: ['Soru parantez içinde durmalı. İlk kelimeden sonra aç, sorunun sonunda kapat.'], i: [['@0', 'isaret', '$yer']]},
    's1-kutu': {c: ['Bu adda bir kutu açmadın. Canı oyuncunun kendisine sor.'], i: [['@0', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Soru şu, canı ondan küçük mü? Onu gönderme satırının üstüne yaz, satırı süslü parantezlerin arasına al.'], i: [['@0:gönderme', 'fare', '4:'], ['@0:gönderme', 'isaret', '4:']]},

    's1-goster': {gosteri: true, kod: KAPI(AZ), ortam: {can: 6, kontrol: ['can']}, c: ['Üstüne soruyu yazıyorum, satırı da süslü parantezlerin arasına alıyorum.', ['Canı altı, uyarı geldi. Yirmi olsaydı gelmezdi.', null, 0.2]], i: [['@0:üstüne', 'ekle', 4, '    ' + CANAZ], ['@0:satırı', 'ekle', 5, '    {'], ['@0:süslü', 'arasina', 7, 'p.send', '    '], ['@0:alıyorum', 'ekle', 7, '    }'], ['@1:canı', 'tikla', 'calistir'], ['@1:geldi', 'fare', 'sohbet']]},
    's2-dogru': {c: ['Artık kimse cevapsız kalmıyor. Canı değiştirip öteki yolu da gör.'], i: [['@0', 'kutla', 'sohbet'], ['@0:canı', 'fare', CAN], ['@0:canı', 'isaret', CAN]]},
    's2-ayni': {c: ['Canı on sekiz olan bir şey görmedi. Bu süslü parantezin altına değilse bloğunu ekle.'], i: [['@0:bu', 'fare', '8:}'], ['@0:bu', 'isaret', '8:}']]},
    's2-herkese': {c: ['Bu satır bir yolun içinde değil, herkese gider. Onu değilse bloğuna koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-icinde': {c: ['İki mesaj da aynı yolda. İkincisi için altta bir değilse bloğu aç.'], i: [['@0', 'isaret', '$yer']]},
    's2-soru': {c: ['Değilsenin kendi sorusu olmaz. Yanındaki parantezi ve içini sil.'], i: [['@0', 'isaret', '$yer']]},
    's2-kapat': {c: ['İlk blok kapanmadan ikincisi başlamış. Araya kapanan bir süslü parantez koy.'], i: [['@0', 'isaret', '$yer']]},
    's2-ipucu': {c: ['İkinci blok da ilkine benzer. Yalnız başında soru yok, tek kelime var.'], i: [['@0:ikinci', 'fare', '8:}'], ['@0:ikinci', 'isaret', '8:}'], ['@0:ilkine', 'fare', '5:if']]},
    's2-goster': {gosteri: true, kod: AZI(), ortam: {can: 18, kontrol: ['can']}, c: ['İlk blok kapandı. Altına değilse, süslü parantez ve öteki mesaj geliyor.', ['Canı on sekiz, çalıştırıyorum. İkinci yoldan geçti.', null, 0.2]], i: [['@0:altına', 'ekle', 8, '    else'], ['@0:süslü', 'ekle', 9, '    {'], ['@0:öteki', 'ekle', 10, '        ' + YERINDE], ['@0:geliyor', 'ekle', 11, '    }'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:ikinci', 'fare', 'sohbet']]},
    's3-dogru': {c: ['Üç yol da hazır, her oyuncu yalnızca birinden geçiyor.'], i: [['@0', 'kutla', 'sohbet']]},
    's3-ayni': {c: ['Şimdilik tek yol var. Bu süslü parantezin altına koşan için ikinci soruyu ekle.'], i: [['@0:bu', 'fare', '8:}'], ['@0:bu', 'isaret', '8:}']]},
    's3-kalan': {c: ['İki soru da tamam! Ne eğilen ne koşan için en alta bir değilse bloğu daha ekle.'], i: [['@0', 'isaret', '$yer']]},
    's3-kosan': {c: ['Koşan oyuncu da normal sayılıyor. Araya bir soru daha koy, koşuyor mu?'], i: [['@0:araya', 'isaret', '$yer']]},
    's3-ayri': {c: ['Eğilen oyuncu iki mesaj birden alıyor. Bu sorunun başına değilse kelimesini ekle.'], i: [['@0', 'isaret', '$yer']]},
    's3-eger': {c: ['Değilsenin yanına soru gelecekse araya eğer kelimesi de girer.'], i: [['@0', 'isaret', '$yer']]},
    's3-bitisik': {c: ['Bunlar iki ayrı kelime, aralarına bir boşluk koy.'], i: [['@0', 'isaret', '$yer']]},
    's3-sira': {c: ['Sorusu olmayan yol en sona kalır. Koşma sorusunu onun üstüne taşı.'], i: [['@0', 'isaret', '$yer']]},
    's3-ipucu': {c: ['İkinci yolun başında iki kelime durur, değilse ve eğer. Üçüncüde yalnızca değilse.'], i: [['@0:ikinci', 'fare', '8:}'], ['@0:ikinci', 'isaret', '8:}']]},
    's3-goster': {gosteri: true, kod: GIZ(), ortam: {kontrol: ['egil', 'kos'], egil: true}, c: ['Değilse, koşuyor mu diye soruyorum. Mesajını içine yazıyorum.', ['En alta da sorusu olmayan son yol.', null, 0.2], ['Oyuncu eğiliyor, çalıştırıyorum. Tek mesaj geldi.', null, 0.2]],
      i: [['@0:değilse', 'ekle', 8, '    else ' + KOS], ['@0:koşuyor', 'ekle', 9, '    {'], ['@0:mesajını', 'ekle', 10, '        ' + YAVAS], ['@0:yazıyorum', 'ekle', 11, '    }'], ['@1', 'ekle', 12, '    else'], ['@1:sorusu', 'ekle', 13, '    {'], ['@1:son', 'ekle', 14, '        ' + NORMAL], ['@1:yol', 'ekle', 15, '    }'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:tek', 'fare', 'sohbet']]},
    's4-dogru': {c: ['Bekçi yerinde! Konsol ve inek kapıdan döner, oyuncu mesajını görür.'], i: [['@0', 'kutla', 'editor']]},
    's4-ayni': {c: ['İşte o hata, kutu boş kaldı. Bu satırın üstüne bekçiyi koy.'], i: [['@0:hata', 'fare', 'hata'], ['@0:bu', 'fare', '5:p.send'], ['@0:bu', 'isaret', '5:p.send']]},
    's4-inek': {c: ['Konsol tamam. Ama inek gelince kutu boş değil, bekçi onu geçirir. İkinci soruyu da ekle.'], i: [['@0:ikinci', 'isaret', '$yer']]},
    's4-bos': {c: ['Boş kutuya soru sorulmaz, hata oradan. Başa kutu boş mu sorusunu da koy.'], i: [['@0', 'isaret', '$yer']]},
    's4-gec': {c: ['Bekçi geç kalmış, mesaj ondan önce gidiyor. Onu gönderme satırının üstüne taşı.'], i: [['@0', 'isaret', '$yer']]},
    's4-erken': {c: ['Kutu açılmadan bakılmış, bekçi herkesi çeviriyor. Onu kutuyu açan satırın altına taşı.'], i: [['@0', 'isaret', '$yer']]},
    's4-unlem': {c: ['Bir ünlem eksik, soru tersine dönmüş. İki sorunun da başında ünlem olmalı.'], i: [['@0', 'isaret', '$yer']]},
    's4-veya': {c: ['Ortadaki işaret farklı olmuş. Veya demek için yan yana iki düz çizgi yazılır.'], i: [['@0', 'isaret', '$yer']]},
    's4-bitir': {c: [['Bekçi sordu, ama durdurmadı. Sorudan sonra işi bitiren kelimeyi yaz, return.', 'Bekçi sordu, ama durdurmadı. Sorudan sonra işi bitiren kelimeyi yaz, ritörn.']], i: [['@0', 'isaret', '$yer']]},
    's4-ipucu': {c: ['Kutu üçüncü satırda açılıyor, mesaj beşincide gidiyor. Bekçinin yeri ikisinin arası.'], i: [['@0:arası', 'fare', '4:'], ['@0:arası', 'isaret', '4:']]},
    's4-ipucu2': {c: ['İki soru, aralarında veya, sonunda işi bitiren kelime. Satırın tamamı şu.'], i: [['@0', 'fare', '4:'], ['@0:satırın', 'etiket', '4:', BEKCI, 'mor']]},
    's4-goster': {gosteri: true, kod: KAPI(MESAJ), ortam: {tetik: 'konsol'}, c: ['Kutunun altına, mesajın üstüne geliyorum. Bekçi satırını yazıyorum.', ['Konsoldan çalıştırıyorum. Hata yok, script kapıdan sessizce döndü.', null, 0.2]], i: [['@0:kutunun', 'ekle', 4, '    ' + BEKCI], ['@0:yazıyorum', 'ekle', 5, ''], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:hata', 'fare', '5:return']]},
    's5-dogru': {c: ['Tam bir iyi dükkan! Denetledi, ödemeyi aldı, sonra verdi.'], i: [['@0', 'kutla', 'editor']]},
    's5-ayni': {c: ['Ödeme hâlâ soruların üstünde, herkes ödüyor. Bu satırı kes, iki sorunun da altına yapıştır.'], i: [['@0:ödüyor', 'fare', SEVIYE], ['@0:bu', 'isaret', '$yer'], ['@0:bu', 'fare', '$yer']]},
    's5-silindi': {c: ['Ödeme satırı kaybolmuş, artık bedava iyileştiriyor. Onu soruların altına geri yaz.'], i: [['@0:geri', 'isaret', '$yer']]},
    's5-iki': {c: ['Ödeme iki yerde birden duruyor. Yukarıdakini sil, alttaki kalsın.'], i: [['@0:yukarıdakini', 'isaret', '$yer']]},
    's5-ara': {c: ['Seviye sorusu daha sorulmadan ödeme alınıyor. Bir blok daha aşağı taşı.'], i: [['@0', 'isaret', '$yer']]},
    's5-icinde': {c: ['Ödeme bir sorunun bloğuna girmiş. Onu süslü parantezin dışına, iki sorunun da altına al.'], i: [['@0', 'isaret', '$yer']]},
    's5-ipucu': {c: ['Bu satır ödemeyi alıyor. Kes, canı dolduran satırın hemen üstüne yapıştır.'], i: [['@0:bu', 'fare', '7:p.setXp'], ['@0:bu', 'isaret', '7:p.setXp']]},
    's5-goster': {gosteri: true, on: 0.7, kod: DUKKAN(ODE, '', ...TAM, '', ...SEV, '', ...SON), ortam: {can: 20, seviye: 3, kontrol: ['can', 'seviye']}, c: ['Ödeme satırını buradan alıyorum, canı dolduran satırın üstüne koyuyorum.', ['Çalıştırıyorum. Canın tam dedi, seviye üçte kaldı.', null, 0.2]], i: [['@0:buradan', 'sec', 7, 7], ['@0:alıyorum', 'kod', DUKKAN(...TAM, '', ...SEV, '', ...SON)], ['@0:koyuyorum', 'ekle', 18, '    ' + ODE], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:canın', 'fare', 'sohbet'], ['@1:seviye', 'fare', SEVIYE]]},
  },
  /** Deneme: görev → [beklenen cevap, kod satırları] */
  dene: {
    1: [
      ['s1-ayni', KAPI(AZ)], ['s1-esit', AZI('if (p.getHp() <= 10)')], ['s1-ters', AZI('if (p.getHp() > 10)')], ['noktali', AZI('if (p.getHp() < 10);')], ['simdi', AZI('if (p.getHp < 10)')], ['s1-disarida', B('', CANAZ, '{', '}', AZ)], ['ingilizce', AZI('eğer (p.getHp() < 10)')], ['s1-parantez', AZI('if p.getHp() < 10')],
      ['s1-kutu', AZI('if (can < 10)')], ['kimin', AZI('if (getHp() < 10)')], ['parantez', AZI('if (p.getHp() < 10')], ['suslu', AZI().slice(0, -1)], ['harf', AZI('If (p.getHp() < 10)')], ['s1-dogru', AZI()],
    ],
    2: [
      ['s2-ayni', AZI()], ['s2-herkese', AZI(CANAZ, YERINDE)], ['s2-icinde', B('', ...blok(CANAZ, AZ, YERINDE))], ['s2-soru', AZI(CANAZ, ...blok('else (p.getHp() >= 10)', YERINDE))], ['s2-kapat', B('', CANAZ, '{', '    ' + AZ, ...blok('else', YERINDE))], ['noktali', AZI(CANAZ, ...blok('else;', YERINDE))],
      ['mesaj', AZI(CANAZ, ...blok('else', 'p.send("Canın iyi.");'))], ['ingilizce', AZI(CANAZ, ...blok('değilse', YERINDE))], ['harf', AZI(CANAZ, ...blok('Else', YERINDE))], ['suslu', KARAR.slice(0, -1)], ['s2-dogru', KARAR],
    ],
    3: [
      ['s3-ayni', GIZ()], ['s3-kalan', GIZ(...blok('else ' + KOS, YAVAS))], ['s3-kosan', GIZ(...blok('else', NORMAL))], ['s3-ayri', GIZ(...blok(KOS, YAVAS), ...blok('else', NORMAL))], ['s3-eger', GIZ(...blok('else (p.isSprinting())', YAVAS), ...blok('else', NORMAL))], ['s3-bitisik', GIZ(...blok('elseif (p.isSprinting())', YAVAS), ...blok('else', NORMAL))],
      ['simdi', GIZ(...blok('else if (p.isSprinting)', YAVAS), ...blok('else', NORMAL))], ['s3-sira', GIZ(...blok('else', NORMAL), ...blok('else ' + KOS, YAVAS))], ['mesaj', GIZ(...blok('else ' + KOS, 'p.send("Koşma!");'), ...blok('else', NORMAL))], ['s3-dogru', GIZ(...blok('else ' + KOS, YAVAS), ...blok('else', NORMAL))],
    ],
    4: [
      ['s4-ayni', KAPI(MESAJ)], ['s4-inek', KAPI('if (!p) return;', '', MESAJ)], ['s4-bos', KAPI('if (!p.isPlayer()) return;', '', MESAJ)], ['s4-gec', KAPI(MESAJ, BEKCI)], ['s4-erken', ['function main(c)', '{', '    ' + BEKCI, '    var p = c.getSubject();', '', '    ' + MESAJ, '}']], ['s4-unlem', KAPI('if (!p || p.isPlayer()) return;', '', MESAJ)],
      ['s4-veya', KAPI('if (!p && !p.isPlayer()) return;', '', MESAJ)], ['s4-bitir', KAPI('if (!p || !p.isPlayer())', '', MESAJ)], ['simdi', KAPI('if (!p || !p.isPlayer) return;', '', MESAJ)], ['kimin', KAPI('if (!p || !isPlayer()) return;', '', MESAJ)], ['harf', KAPI('if (!p || !p.isplayer()) return;', '', MESAJ)], ['s4-dogru', KAPI(BEKCI, '', MESAJ)],
    ],
    5: [
      ['s5-ayni', DUKKAN(ODE, '', ...TAM, '', ...SEV, '', ...SON)], ['s5-silindi', DUKKAN(...TAM, '', ...SEV, '', ...SON)], ['s5-iki', DUKKAN(ODE, '', ...TAM, '', ...SEV, '', ODE, ...SON)], ['s5-ara', DUKKAN(...TAM, '', ODE, '', ...SEV, '', ...SON)], ['s5-icinde', DUKKAN(...TAM, '', ...SEV.slice(0, 2), '    ' + ODE, ...SEV.slice(2), '', ...SON)],
      ['s5-dogru', DUKKAN(...TAM, '', ...SEV, '', ODE, ...SON)],
    ],
  },
});
