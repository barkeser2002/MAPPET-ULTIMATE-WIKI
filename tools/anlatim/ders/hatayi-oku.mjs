// 3. ders: hata mesajını oku, kendin düzelt. Biçim: ../OKU.md
import {B, GIRIS, K, OZET, ders} from './sahne/arac.mjs';
const SANDIK = K('p.send("Kapı açıldı.");', 'p.send("Sandık boş.);'), FAZLA = K('p.sendd("Kapı açıldı.");'), TITEL = K('p.send("Kapı açıldı.");', 'p.sendTitel("Hoş geldin!");'), ACIK = K('p.send("Kapı açıldı.");').slice(0, -1);
// Öğrencinin önündeki bozuk scriptler (dersteki başlangıç kodları)
const H1 = K('p.sent("Merhaba!");'), H2 = K('oyuncu.send("Buradayım!");'), H3 = B('p.send("Birinci mesaj");', 'p.send("İkinci mesaj);'), H4 = K('p.send("Parantezler tamam");').slice(0, -1);
const H5 = ['function mian(c)', ...K('p.send("Beni buldun!");').slice(1)], H6 = K('p.send("Hata avı başladı";', 'p.Send("Hata avı bitti");');
// Yüzeyde adı olmayan düğme: panel yolu [data-p="..."] seçicisine dönüştüğü için sayfadaki herhangi bir parça böyle gösterilebilir
const KAPATAN = 'simge-kapat';

export default ders({
  slug: 'hatayi-oku', no: 3, seviye: 'kolay', baslik: 'Hata mesajını oku, kendin düzelt',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: SANDIK, duzen: 'esit', on: 0.9, art: 1, c: [
      'Kırmızı bir hata çıkınca ne yapacaksın? Bu dersin sonunda onu okuyup kendin düzelteceksin.',
      ['Bak, bu scripti çalıştırıyorum. Kıpkırmızı!', null, 0.3],
      ['Mesaj altıncı satır diyor, bir tırnak eksikmiş. Gidip koyuyorum.', null, 0.2],
      ['Yeniden çalıştırıyorum. İki mesaj da geldi!', null, 0.2],
    ], i: [
      ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:kıpkırmızı', 'fare', 'hata'],
      ['@2:altıncı', 'fare', '6:p.send'], ['@2:altıncı', 'odak', [6]], ['@2:koyuyorum', 'arasina', 6, ');', '"'],
      ['@3', 'odak', null], ['@3:yeniden', 'tikla', 'calistir'], ['@3:iki', 'fare', 'sohbet'], ['@3:geldi', 'kutla', 'sohbet'],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: FAZLA, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Kırmızı yazı seni korkutmasın. Herkes hata yapar, yıllardır kod yazanlar da.',
      'Tek fark, onlar mesajı okur. Bugün beş ayrı hata göreceksin, beşini de sen düzelteceksin.',
    ], perde: {gorsel: GIRIS(3, 'Kolay', 'Hata mesajını oku, kendin düzelt', [['Mesajın üç parçasını okumak', '@1:mesajı'], ['Yanlış yazılan adı bulmak', '@1:beş'], ['Unutulan işareti koymak', '@1:göreceksin'], ['Üst üste hataları sırayla düzeltmek', '@1:beşini']])}},
    {ad: 'mesaj', kisim: 'anlat', bolum: 'Mesajı parçala', gosteri: true, adim: 1, kod: FAZLA, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Hata mesajı bir adres tarifine benzer, üç parçası var.',
      'Başta dosyanın adı durur, yani hangi script.',
      'Yanında satır numarası. Beş yazıyorsa beşinci satıra gidersin.',
      'En sonda da ne olduğu. Buradaki, böyle bir emir yok diyor.',
      'Bu sayfa altına Türkçesini de yazar, oyunda yalnızca İngilizcesi çıkar. Ama birkaç kalıbı tanıman yeter.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 100, y: 250, w: 1720, punto: 74, gir: 4, parcalar: [['ilk.js', 'hangi script?', '@1:dosyanın', 'mavi'], [':5', 'kaçıncı satır?', '@2:satır', 'sari', 'ust'], ['  '], ['p.sendd is not a function', 'ne olmuş?', '@3:ne', 'pembe']]},
      {t: 'buyuk', y: 650, yazi: '“p.sendd diye bir emir yok.”', punto: 88, an: '@3:böyle', r: 'yesil', alt: 'Oyunda yalnızca İngilizcesi görünür.', altAn: '@4:oyunda'},
    ]}},
    {ad: 'emir', bolum: 'Böyle bir emir yok', gosteri: true, adim: 1, kod: FAZLA, duzen: 'esit', on: 0.5, art: 0.9, c: [
      'Aynı mesajı burada da görelim. Çalıştırıyorum.',
      ['Beşinci satır kırmızı oldu. Mesajdaki ada bakıyorum, sonunda bir harf fazla.', null, 0.2],
      ['Siliyorum, yeniden çalıştırıyorum. İşte, geldi.', null, 0.2],
      ['Hep bu sıra. Oku, o satıra git, düzelt, yeniden çalıştır.', null, 0.2],
    ], i: [
      ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@1:beşinci', 'fare', '5:p.sendd'], ['@1:mesajdaki', 'fare', 'hata'], ['@1:sonunda', 'fare', '5:sendd'], ['@1:sonunda', 'etiket', '5:sendd', 'böyle bir emir yok', 'pembe', '@2'],
      ['@2:siliyorum', 'degistir', 5, 'sendd', 'send'], ['@2:yeniden', 'tikla', 'calistir'], ['@2:işte', 'fare', 'sohbet'], ['@3:oku', 'fare', '5:p.send'], ['@3:yeniden', 'fare', 'calistir'],
    ], perde: {yer: 'yan', gorsel: [{t: 'kagit', x: 80, y: 190, w: 800, baslik: 'Hata çıkınca', gir: '@3', goster: '@3', isler: [['Mesajı oku', '@3:oku'], ['O satıra git', '@3:satıra'], ['Düzelt', '@3:düzelt'], ['Yeniden çalıştır', '@3:yeniden']]}]}},
    {ad: 'dokun', gosteri: true, adim: 1, kod: TITEL, duzen: 'esit', c: [
      'Şimdi senin gözünü deneyelim. Çalıştırıyorum.',
      ['Kırmızı satırda hangi kelime yanlış yazılmış? Üstüne dokun.', null, 0.2],
    ], i: [['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@1:kırmızı', 'fare', 'hata']], dokun: {dogru: ['6:sendTitel'], yakin: ['6:'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-satir', baska: 'dokun-uzak'}}},
    {ad: 'sira1', gorev: 1, duzen: 'esit', on: 0.5, c: [
      'Sıra sende. Bu scriptte de emrin adı yanlış yazılmış.',
      'Çalıştır, mesajı oku, sonra adı düzelt. Merhaba sohbete gelsin.',
    ], i: [['@0:bu', 'fare', '5:p.sent'], ['@1:çalıştır', 'fare', 'calistir'], ['@1:çalıştır', 'isaret', 'calistir']]},
    {ad: 'kutu', bolum: 'Böyle bir kutu yok', gosteri: true, adim: 2, kod: H2, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      ['İkinci hata kutularla ilgili. Kutuyu p adıyla açtık, içine oyuncuyu koyduk.', 'İkinci hata kutularla ilgili. Kutuyu pe adıyla açtık, içine oyuncuyu koyduk.'],
      'Ama bu satır kahraman adında bir kutuya sesleniyor. Öyle bir kutu hiç açılmadı.',
      'Mesaj tam da bunu söyler. Kahraman diye bir kutu tanımıyorum.',
    ], perde: {gorsel: [
      {t: 'kutu', x: 270, y: 130, boy: 320, ad: 'p', deger: [['@0:içine', 'oyuncu']], gir: 6, not: 'var ile açıldı'},
      {t: 'kod', x: 655, y: 270, w: 610, punto: 38, an: '@1', satirlar: ['kahraman.send("Selam");']},
      {t: 'kutu', x: 1330, y: 130, boy: 320, ad: 'kahraman', deger: [], gir: '@1:kahraman', r: 'pembe', not: 'hiç açılmadı'},
      {t: 'hatamesaji', x: 260, y: 790, w: 1400, yazi: '"kahraman" is not defined', turkce: 'kahraman adında bir kutu açılmamış.', an: '@2', cevir: '@2:kahraman'},
    ]}},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Burada da iki satır kutuya başka başka adlar veriyor.',
      'Açan satırı ya da kullanan satırı değiştir, hangisini istersen. Yeter ki ikisinde aynı ad yazsın.',
    ], i: [['@0:iki', 'fare', '5:oyuncu'], ['@1:açan', 'fare', '3:var p'], ['@1:açan', 'isaret', '3:p '], ['@1:kullanan', 'fare', '5:oyuncu'], ['@1:kullanan', 'isaret', '5:oyuncu']]},
    {ad: 'tirnak', bolum: 'Unutulan işaretler', gosteri: true, adim: 3, kod: H3, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Dersin başındaki hatayı hatırla, bir tırnak eksikti.',
      'Açılan tırnak, yazı başladı demek. Kapanmazsa Mappet satırın sonuna kadar her şeyi yazı sanır.',
      'Üstelik bu bir yazım hatası. Dosya baştan sona okunamadığı için sağlam satırlar da çalışmaz.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 160, y: 170, w: 1600, punto: 80, gir: 4, parcalar: [['p.send('], ['"', 'yazı başladı', '@1:yazı', 'sari', 'ust'], ['Sandık boş.);', 'hepsi yazı sanıldı', '@1:her', 'pembe']]},
      {t: 'hatamesaji', x: 260, y: 520, w: 1400, yazi: 'Missing close quote', turkce: 'Kapanan tırnak eksik.', an: '@0:tırnak', cevir: '@0:eksikti'},
      {t: 'buyuk', y: 800, yazi: 'Yazım hatası varsa hiçbir satır çalışmaz.', punto: 74, an: '@2:sağlam', r: 'turuncu'},
    ]}},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra sende. Eksik tırnağı koy, iki mesaj birden gelsin.',
      'Yerini bulamazsan bir üstteki satıra bak. O satır sağlam, harf harf karşılaştır.',
    ], i: [['@0:tırnağı', 'fare', '5:p.send'], ['@1:üstteki', 'fare', '4:Birinci'], ['@1:üstteki', 'isaret', '4:p.send("Birinci mesaj");']]},
    {ad: 'suslu', gosteri: true, adim: 4, kod: H4, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      ['Bu hata ise biraz şaşırtır. Mesajda eof yazar, yani dosyanın sonu.', 'Bu hata ise biraz şaşırtır. Mesajda i o ef yazar, yani dosyanın sonu.'],
      'Mappet diyor ki, işi kapatan işareti bekliyordum, ama dosya bitti.',
      'Eksiği ancak en sonda fark ettiği için, gösterdiği satır seni yanıltabilir.',
      'Sen say. Kaç tane açtıysan, o kadar da kapatman gerekir.',
    ], perde: {gorsel: [
      {t: 'kod', x: 200, y: 110, w: 1000, punto: 48, an: 4, satirlar: [...ACIK, '']},
      {t: 'hatamesaji', x: 200, y: 730, w: 1520, yazi: 'Expected } but found eof', turkce: 'Bir } bekliyordum ama dosya bitti.', an: '@0:mesajda', cevir: '@1:işi'},
      {t: 'etiket', x: 280, y: 247, yazi: 'açıldı', an: '@3:açtıysan', r: 'yesil', yer: 'sag', uzak: 960}, {t: 'etiket', x: 280, y: 554, yazi: 'kapanan nerede?', an: '@3:kapatman', r: 'pembe', yer: 'sag', uzak: 960},
    ]}},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Bu iş açılmış, ama kapanmamış. Eksik işareti doğru yere koy.',
      'Klavyende bulamazsan editörün üstündeki düğmeyi kullan.',
    ], i: [['@0:açılmış', 'fare', '2:{'], ['@0:açılmış', 'isaret', '2:{'], ['@1:düğmeyi', 'fare', KAPATAN], ['@1:düğmeyi', 'isaret', KAPATAN]]},
    {ad: 'main', bolum: 'İş bulunamadı', gosteri: true, adim: 5, kod: H5, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Beşinci hatada satır numarası yok. Çünkü sorun bir satırda değil, Mappet başlayacağı işi bulamıyor.',
      ['Her scriptte main adını arar, hem de harfi harfine. Tek bir büyük harf bile onu şaşırtır.', 'Her scriptte meyn adını arar, hem de harfi harfine. Tek bir büyük harf bile onu şaşırtır.'],
    ], perde: {gorsel: [
      {t: 'hatamesaji', x: 260, y: 170, w: 1400, yazi: 'No such function main', turkce: 'main adında bir iş bulamadım.', an: 6, cevir: '@0:mappet'},
      {t: 'duzelt', x: 260, y: 500, w: 1400, baslik: 'Harfi harfine aynı olmalı', yanlis: 'function Main(c)', dogru: 'function main(c)', an: '@1', duzelt: '@1:harfi', punto: 56},
    ]}},
    {ad: 'sira5', gorev: 5, duzen: 'esit', c: [
      'Sıra sende. İlk satırdaki adı harf harf oku, sonra Mappet’in aradığı ada çevir.',
    ], i: [['@0:ilk', 'fare', '1:mian'], ['@0:ilk', 'isaret', '1:mian']]},
    {ad: 'sirayla', bolum: 'Hata avı', gosteri: true, adim: 6, kod: H6, duzen: 'tahta', on: 0.6, art: 0.8, c: [
      'Peki bir scriptte birden çok hata varsa? Mappet hepsini söylemez, yalnızca ilk takıldığını söyler.',
      'Onu düzeltip yeniden çalıştırırsın, bu kez sıradaki görünür.',
      'Yani yeni bir hata görmek kötü haber değildir. Bir adım ilerledin demektir.',
    ], perde: {gorsel: [
      {t: 'buyuk', y: 110, yazi: 'Biri gider, sıradaki görünür', punto: 92, an: 4},
      {t: 'hatamesaji', x: 260, y: 350, w: 1400, yazi: 'Missing close quote', turkce: 'Kapanan tırnak eksik.', an: '@0:yalnızca', cevir: '@0:ilk', coz: '@1:düzeltip'},
      {t: 'hatamesaji', x: 260, y: 600, w: 1400, yazi: '"oyuncu" is not defined', turkce: 'Böyle bir kutu açılmamış.', an: '@1:sıradaki', cevir: '@1:görünür', coz: '@2:ilerledin'},
    ]}},
    {ad: 'sira6', gorev: 6, duzen: 'esit', c: [
      'Son görev, hata avı! Bu scriptte birden çok hata saklı.',
      'Çalıştır, çıkan hatayı düzelt, yeniden çalıştır. İki mesaj da gelince av biter.',
    ], i: [['@0:bu', 'fare', 'editor'], ['@1:çalıştır', 'fare', 'calistir'], ['@1:çalıştır', 'isaret', 'calistir']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 6, kod: H6, duzen: 'tahta', on: 0.6, art: 1.4, c: [
      'Toparlayalım. Bu beş kalıbı tanırsan gerisi kolay.',
      'İlkinde emrin adı yanlıştır, ikincisinde kutunun adı.',
      'Üçüncüde tırnak, dördüncüde parantez gibi bir işaret eksiktir. Sonuncuda ise ilk satıra bakarsın.',
    ], perde: {gorsel: OZET([['is not a function: emrin adı yanlış.', '@0:bu'], ['is not defined: öyle bir kutu yok.', '@1:ikincisinde'], ['Missing close quote: tırnak eksik.', '@2:tırnak'], ['Expected ... but found ...: işaret eksik.', '@2:dördüncüde'], ['No such function main: ilk satıra bak.', '@2:sonuncuda']], 62)}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Beş hatayı da kendin düzelttin, eline sağlık! Sıradaki derste kutulara değer koyacağız ve scriptin oyuncuya adıyla seslenecek.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu'], goster: 's1-goster', baska: false,
      durum: [
        {hata: true, kod: 'p\\s*\\.\\s*sent\\b', ad: 's1-ilk', yer: '~sent', yazi: '5. satır: sent diye bir emir yok.'}, {hata: true, kod: '(^|\\n)\\s*send\\s*\\(', ad: 's1-kime', yer: '~send'},
        {hata: true, kod: 'p\\s*\\.\\s*send(t|d|s|i|\\s)+\\(', ad: 's1-fazla', yer: '~send', yazi: '5. satır: emrin sonunda fazladan bir harf var.'}, {hata: true, kod: 'p\\s*\\.\\s*(sendMessage|sendMsg|g[öo]nder|yaz|say|msg|message|mesaj|chat|write|print)', ad: 's1-uydurma', yer: '~p.'},
        {kod: '//\\s*p\\s*\\.', ad: 'kapali', yer: '~//'}, {kod: 'send(Title|ActionBar)', ad: 's1-yer', yer: '~send'}, {yok: '\\.\\s*send', ad: 'silindi'}, {kod: '\\.\\s*send\\s*\\(', yok: 'merhaba', ad: 'yazi', yer: '~send'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu'], goster: 's2-goster', baska: false,
      durum: [
        {hata: true, kod: '["\']\\s*(oyuncu|p)\\s*["\']\\s*\\.', ad: 's2-tirnak', yer: '~send', yazi: '5. satır: kutunun adı tırnaksız yazılır.'}, {hata: true, kod: 'var\\s+oyuncu[\\s\\S]*\\n\\s*p\\s*\\.\\s*send', ad: 's2-ters', yer: '~p.send', yazi: 'Kutu şimdi oyuncu adıyla açılıyor, p diye bir kutu kalmadı.'},
        {hata: true, kod: 'var\\s+p\\b[\\s\\S]*oyuncu\\s*\\.\\s*send', ad: 's2-ilk', yer: '~oyuncu', yazi: '5. satır: oyuncu adında bir kutu açılmamış.'},
        {kod: '//[^\\n]*send', ad: 'kapali', yer: '~//'}, {yok: '\\.\\s*send', ad: 'silindi'}, {kod: '\\.\\s*send\\s*\\(', yok: 'buraday.m', ad: 'yazi', yer: '~send'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu'], goster: 's3-goster', baska: false,
      durum: [
        {hata: true, kod: '"[^"]kinci mesaj\\);', ad: 's3-ilk', yer: '~kinci mesaj);'}, {hata: true, kod: 'mesaj\\s*\\)\\s*;?\\s*"', ad: 's3-gec', yer: '~)', yazi: '5. satır: tırnak, parantezden önce kapanmalı.'}, {hata: true, kod: 'mesaj\\s*[”“’‘]', ad: 'egik', yer: '~İkinci'},
        {hata: true, kod: "mesaj\\s*'", ad: 's3-tek', yer: "~'", yazi: '5. satır: çift tırnakla açılan yazı çift tırnakla kapanır.'},
        {kod: '//[^\\n]*send', ad: 'kapali', yer: '~//'}, {yok: '(birinci|kinci) mesaj', ad: 'silindi'}, {yok: '[^r].kinci mesaj', ad: 'silindi'}, {yok: 'birinci mesaj', ad: 'silindi'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu'], goster: 's4-goster', baska: false,
      durum: [
        {hata: true, kod: '\\{[\\s\\S]*\\{', ad: 's4-acan'}, {hata: true, yok: '\\}', kod: '\\)\\s*;?\\s*[)\\]]\\s*;?\\s*$', ad: 's4-yuvarlak'}, {hata: true, kod: '\\}[\\s\\S]*p\\s*\\.\\s*send', ad: 's4-erken', yer: '~}', yazi: 'İşi kapatan }, gönderme satırından sonra gelmeli.'},
        {hata: true, yok: '\\}', kod: '\\{[\\s\\S]*Parantezler tamam"\\s*\\)', ad: 's4-ilk'}, {yok: '\\.\\s*send', ad: 'silindi'},
      ],
    },
    5: {
      dogru: ['s5-dogru'], ipucu: ['s5-ipucu'], goster: 's5-goster', baska: false,
      durum: [
        {hata: true, kod: 'function\\s+mian\\b', ad: 's5-ilk', yer: '~mian'}, {hata: true, kod: 'function\\s+maın', ad: 's5-noktasiz', yer: '~maın', yazi: '1. satır: maın yerine main yaz.'},
        {hata: true, yok: '\\bfunction\\b', ad: 's5-tanim', yer: '~(c)', yazi: 'İlk satır böyle başlamalı: function main(c)'}, {hata: true, kod: 'function\\s+(?!m[aiın]{2,3}\\b|main|maim|man)[\\p{L}_]+\\s*\\(', ad: 's5-baska', yer: '~function', yazi: 'Bu işin adı main olmalı.'},
      ],
    },
    6: {
      dogru: ['s6-dogru'], ipucu: ['s6-ipucu', 's6-ipucu2'], goster: 's6-goster', baska: false,
      durum: [
        {hata: true, kod: 'ba[sş]lad[ıi]\\s*\\)\\s*"', ad: 's6-icinde', yer: '~başladı', yazi: '5. satır: kapanan parantez, tırnağın dışında durmalı.'}, {hata: true, neden: '6\\. satırda hata: p\\.Send is not', ad: 's6-ikinci', yer: '~Send', yazi: '6. satır: Send diye bir emir yok.'},
        {hata: true, kod: 'başladı"\\s*;', ad: 's6-ilk', yer: '~başladı', yazi: '5. satır: açılan parantez kapanmamış.'}, {kod: '//[^\\n]*send', ad: 'kapali', yer: '~//'}, {yok: 'Hata av. ba.lad.', ad: 'silindi'}, {yok: 'Hata av. bitti', ad: 'silindi'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! Sondaki iki harf yer değiştirmiş, o yüzden Mappet böyle bir emir bulamıyor.'], i: [['@0:sondaki', 'fare', '6:Titel']]},
    'dokun-satir': {c: ['Doğru satırdasın. Mesajda geçen ada bak, sonra onun üstüne dokun.'], i: [['@0:mesajda', 'fare', 'hata']]},
    'dokun-uzak': {c: ['Kırmızı satıra bak, yanlış kelime orada.'], i: [['@0:kırmızı', 'fare', '6:p']]},
    // Birkaç görevde ortak
    'silindi': {c: ['Hata gitti, çünkü satır da gitti. Başa al düğmesiyle geri getir, sonra yalnızca yanlış yeri düzelt.'], i: [['@0:başa', 'fare', 'basaal'], ['@0:başa', 'isaret', 'basaal']]},
    'kapali': {c: ['Satırı kapatınca hata sustu, ama mesaj da sustu. İki eğik çizgiyi sil, bu kez yanlışı düzelt.'], i: [['@0:iki', 'isaret', '$yer'], ['@0:iki', 'fare', '$yer']]},
    'yazi': {c: ['Hata gitti, emir çalışıyor! Yalnız mesajın yazısı değişmiş, onu ilk hâline çevir.'], i: [['@0:yazısı', 'isaret', '$yer']]},
    's1-ipucu': {c: ['Kırmızı satırdaki emrin yalnızca son harfi yanlış. Sohbete yazan emri ilk derste kullanmıştın.'], i: [['@0:emrin', 'fare', '5:p.sen'], ['@0:emrin', 'isaret', '5:p.sen']]},
    's2-ipucu': {c: ['Üçüncü satırda kutu bir adla açılıyor, beşinci satırda başka bir adla aranıyor. Birini öteki gibi yaz.'], i: [['@0:üçüncü', 'fare', '3:var'], ['@0:üçüncü', 'isaret', '3:var'], ['@0:beşinci', 'fare', '5:'], ['@0:beşinci', 'isaret', '5:']]},
    's3-ipucu': {c: ['Beşinci satırda mesaj kelimesiyle parantezin arasına tıkla, oraya bir tırnak yaz.'], i: [['@0:beşinci', 'fare', '5:mesaj'], ['@0:beşinci', 'isaret', '5:mesaj);']]},
    's4-ipucu': {c: ['Beşinci satırın sonuna tıkla, alt satıra geç, sonra editörün üstündeki şu düğmeye bas.'], i: [['@0:beşinci', 'fare', '5:tamam'], ['@0:şu', 'fare', KAPATAN], ['@0:şu', 'isaret', KAPATAN]]},
    's5-ipucu': {c: [['Harfler tamam, yalnızca ortadaki ikisi yer değiştirmiş. İlk satırdaki ad main olacak.', 'Harfler tamam, yalnızca ortadaki ikisi yer değiştirmiş. İlk satırdaki ad meyn olacak.']], i: [['@0:ortadaki', 'fare', '1:mian'], ['@0:ortadaki', 'isaret', '1:mian']]},
    's1-dogru': {c: ['Bir harf, bütün fark buydu! Merhaba sohbete geldi.'], i: [['@0', 'kutla', 'sohbet']]},
    's1-ilk': {c: ['İşte mesaj. Beşinci satırda, böyle bir emir yok diyor. Emrin son harfine dikkatli bak.'], i: [['@0:mesaj', 'fare', 'hata'], ['@0:emrin', 'fare', '$yer'], ['@0:emrin', 'isaret', '$yer']]},
    's1-kime': {c: [['Emir düzelmiş, ama baştaki p ve nokta gitmiş. Yazının kime gideceğini onlar söylüyordu.', 'Emir düzelmiş, ama baştaki pe ve nokta gitmiş. Yazının kime gideceğini onlar söylüyordu.']], i: [['@0:baştaki', 'isaret', '$yer']]},
    's1-fazla': {c: ['Çok yaklaştın. Doğru harfi koymuşsun, ama sonda bir harf fazla kalmış.'], i: [['@0:sonda', 'isaret', '$yer']]},
    's1-uydurma': {c: ['Bu adda da bir emir yok. Önceki derslerde sohbete hep aynı emirle yazdık, yalnızca son harfi yanlıştı.'], i: [['@0', 'isaret', '$yer']]},
    's1-yer': {c: ['Bu da gerçek bir emir, ama yazıyı sohbete göndermez. Bize sohbete yazanı lazım.'], i: [['@0:emir', 'isaret', '$yer'], ['@0:sohbete', 'fare', 'sohbet']]},
    's1-goster': {gosteri: true, kod: H1, c: ['Çalıştırıyorum. Beşinci satırdaki emri tanımadı.', ['Son harfi düzeltip yeniden çalıştırıyorum. Merhaba geldi.', null, 0.3]], i: [['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:beşinci', 'fare', '5:p.sent'], ['@1:düzeltip', 'degistir', 5, 'sent', 'send'], ['@1:yeniden', 'tikla', 'calistir'], ['@1:merhaba', 'fare', 'sohbet']]},
    's2-dogru': {c: ['İki satır da aynı kutuyu gösteriyor, mesaj yerine ulaştı.'], i: [['@0', 'kutla', 'sohbet'], ['@0:iki', 'fare', '3:var']]},
    's2-ilk': {c: ['Mesaj, oyuncu adında bir kutu yok diyor. Yukarıda kutuyu hangi adla açmışız?'], i: [['@0:mesaj', 'fare', 'hata'], ['@0:oyuncu', 'isaret', '$yer'], ['@0:yukarıda', 'fare', '3:var']]},
    's2-ters': {c: ['İki satırı da değiştirmişsin, adlar yalnızca yer değiştirdi. Birini öteki gibi yap, yeter.'], i: [['@0:adlar', 'isaret', '$yer'], ['@0:adlar', 'isaret', '3:var']]},
    's2-tirnak': {c: ['Tırnağa alınca o artık kutu değil, düz bir yazı oldu. Tırnakları sil, yalnızca kutunun adı kalsın.'], i: [['@0', 'isaret', '$yer']]},
    's2-goster': {gosteri: true, kod: H2, c: [['Kutu p adıyla açılmış, o yüzden aşağıda da p yazıyorum.', 'Kutu pe adıyla açılmış, o yüzden aşağıda da pe yazıyorum.'], ['Çalıştırıyorum. Buradayım mesajı geldi.', null, 0.3]], i: [['@0:kutu', 'fare', '3:var p'], ['@0:aşağıda', 'degistir', 5, 'oyuncu', 'p'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:buradayım', 'fare', 'sohbet']]},
    's3-dogru': {c: ['İki mesaj birden geldi! Sağlam satır da o tek tırnağı bekliyormuş.'], i: [['@0', 'kutla', 'sohbet'], ['@0:sağlam', 'fare', '4:p.send']]},
    's3-ilk': {c: ['Gördün mü, birinci mesaj da gelmedi. Beşinci satırdaki yazının bittiği yere bir tırnak koy.'], i: [['@0:birinci', 'fare', 'sohbet'], ['@0:beşinci', 'fare', '$yer'], ['@0:beşinci', 'isaret', '$yer']]},
    's3-gec': {c: ['Tırnağı koydun, ama parantezden sonra gelmiş. Yazı biter bitmez kapansın, parantez dışarıda kalsın.'], i: [['@0', 'isaret', '$yer']]},
    's3-tek': {c: ['Çift tırnakla açtın, tek tırnakla kapattın. İkisi birbirinin aynısı olmalı.'], i: [['@0', 'isaret', '$yer']]},
    's3-goster': {gosteri: true, kod: H3, c: [['Yazının bittiği yere, parantezden önce tırnağı koyuyorum.', null, 0.2], 'Çalıştırıyorum. İki mesaj da geldi.'], i: [['@0:parantezden', 'arasina', 5, ');', '"'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:iki', 'fare', 'sohbet']]},
    's4-dogru': {c: ['Açılan iş kapandı, script de rahatça çalıştı!'], i: [['@0', 'kutla', 'sohbet'], ['@0:açılan', 'fare', '2:{']]},
    's4-ilk': {c: ['İşte o mesaj, dosya bitti diyor. İkinci satırda açılan işaretin eşi, kodun en altında olmalı.'], i: [['@0:mesaj', 'fare', 'hata'], ['@0:ikinci', 'isaret', '2:{'], ['@0:en', 'fare', '6:']]},
    's4-acan': {c: ['Bu da açan işaret oldu. Bize kapatan lazım, yani öteki yöne bakanı.'], i: [['@0:kapatan', 'fare', KAPATAN], ['@0:kapatan', 'isaret', KAPATAN]]},
    's4-yuvarlak': {c: ['Yeri doğru, işaret değil. İşi süslü parantez açtı, onu yine süslü parantez kapatır.'], i: [['@0:açtı', 'isaret', '2:{'], ['@0:onu', 'fare', KAPATAN], ['@0:onu', 'isaret', KAPATAN]]},
    's4-erken': {c: ['İşi erken kapatmışsın, gönderme satırı dışarıda kaldı. İşareti en alta, o satırın altına taşı.'], i: [['@0:erken', 'isaret', '$yer']]},
    's4-goster': {gosteri: true, kod: H4, c: ['En alta inip işi kapatan işareti yazıyorum.', ['Çalıştırıyorum. Bu kez hata yok.', null, 0.2]], i: [['@0:kapatan', 'ekle', 5, '}'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:hata', 'fare', 'sohbet']]},
    's5-dogru': {c: ['Buldu! Artık bu mesajı görünce doğruca ilk satıra bakarsın.'], i: [['@0', 'kutla', 'sohbet'], ['@0:ilk', 'fare', '1:main']]},
    's5-ilk': {c: ['Mesajda satır numarası yok, Mappet başlayacağı işi bulamadı. İlk satırdaki adın harfleri yer değiştirmiş.'], i: [['@0:mesajda', 'fare', 'hata'], ['@0:ilk', 'fare', '$yer'], ['@0:ilk', 'isaret', '$yer']]},
    's5-noktasiz': {c: ['Türkçe klavyenin küçük tuzağı, harfin noktası eksik kalmış. Mappet noktalı olanını arıyor.'], i: [['@0', 'isaret', '$yer']]},
    's5-baska': {c: [['Bu işe istediğimiz adı veremeyiz. Mappet yalnızca main adını arar.', 'Bu işe istediğimiz adı veremeyiz. Mappet yalnızca meyn adını arar.']], i: [['@0', 'isaret', '$yer']]},
    's5-tanim': {c: ['Baştaki kelime silinmiş. O kelime, burada bir iş tanımlıyorum demekti. Başa al düğmesi geri getirir.'], i: [['@0:baştaki', 'isaret', '$yer'], ['@0:başa', 'fare', 'basaal']]},
    's5-goster': {gosteri: true, kod: H5, c: ['Harfleri sırasına koyuyorum.', ['Çalıştırıyorum. Mappet işi buldu.', null, 0.2]], i: [['@0:harfleri', 'degistir', 1, 'mian', 'main'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:mappet', 'fare', 'sohbet']]},
    's6-dogru': {c: ['Av bitti, iki hatayı da yakaladın! Biri gitti, öteki göründü, o da gitti.'], i: [['@0', 'kutla', 'sohbet']]},
    's6-ilk': {c: ['İlk hata beşinci satırda. Açılan parantez, noktalı virgülden önce kapanmalı.'], i: [['@0:ilk', 'fare', 'hata'], ['@0:açılan', 'fare', '$yer'], ['@0:açılan', 'isaret', '$yer']]},
    's6-ikinci': {c: ['Birinci gitti, sıradaki göründü! Altıncı satırdaki emrin ilk harfine bak, büyük mü küçük mü?'], i: [['@0:altıncı', 'fare', '$yer'], ['@0:altıncı', 'isaret', '$yer']]},
    's6-icinde': {c: ['Parantezi tırnağın içine koymuşsun, orada yazı sayılıyor. Tırnak kapandıktan sonra gelsin.'], i: [['@0', 'isaret', '$yer']]},
    's6-ipucu': {c: ['Beşinci satırda tırnaktan sonra ne eksik? Altıncı satırla karşılaştır.'], i: [['@0:beşinci', 'fare', '5:başladı'], ['@0:beşinci', 'isaret', '5:başladı"'], ['@0:altıncı', 'fare', '6:bitti'], ['@0:altıncı', 'isaret', '6:bitti")']]},
    's6-ipucu2': {c: ['Bu kez emirlere bak. Beşinci satırdaki küçük harfle başlıyor, altıncı satırdaki de öyle olmalı.'], i: [['@0:beşinci', 'fare', '5:send'], ['@0:beşinci', 'isaret', '5:send'], ['@0:altıncı', 'fare', '6:Send'], ['@0:altıncı', 'isaret', '6:Send']]},
    's6-goster': {gosteri: true, kod: H6, c: ['Çalıştırıyorum. Beşinci satırda parantez eksikmiş, koyuyorum.', ['Yeniden çalıştırıyorum. Bu kez altıncı satır çıktı, büyük harfi küçültüyorum.', null, 0.2], ['Bir kez daha. İki mesaj da geldi, av bitti.', null, 0.2]], i: [
      ['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@0:koyuyorum', 'arasina', 5, ';', ')'], ['@1:yeniden', 'tikla', 'calistir'], ['@1:büyük', 'degistir', 6, 'Send', 'send'], ['@2:bir', 'tikla', 'calistir'], ['@2:iki', 'fare', 'sohbet']]},
  },
  /** Deneme: görev → [beklenen cevap, kod satırları] */
  dene: {
    1: [
      ['s1-ilk', H1], ['harf', K('p.Send("Merhaba!");')], ['s1-kime', K('send("Merhaba!");')], ['s1-fazla', K('p.sendt("Merhaba!");')], ['s1-uydurma', K('p.sendMessage("Merhaba!");')], ['kapali', K('// p.sent("Merhaba!");')],
      ['s1-yer', K('p.sendTitle("Merhaba!");')], ['silindi', K('')], ['yazi', K('p.send("Selam!");')], ['tirnak', K('p.send("Merhaba!);')], ['s1-dogru', K('p.send("Merhaba!");')],
    ],
    2: [
      ['s2-ilk', H2], ['s2-tirnak', K('"oyuncu".send("Buradayım!");')], ['s2-ters', [...H2.slice(0, 2), '    var oyuncu = c.getSubject();', '', '    p.send("Buradayım!");', '}']], ['harf', K('P.send("Buradayım!");')],
      ['kapali', K('// oyuncu.send("Buradayım!");')], ['silindi', K('')], ['yazi', K('p.send("Selam!");')], ['s2-dogru', K('p.send("Buradayım!");')],
    ],
    3: [
      ['s3-ilk', H3], ['s3-gec', B('p.send("Birinci mesaj");', 'p.send("İkinci mesaj)";')], ['s3-tek', B('p.send("Birinci mesaj");', "p.send(\"İkinci mesaj');")], ['egik', B('p.send("Birinci mesaj");', 'p.send("İkinci mesaj”);')],
      ['disarida', B('p.send("Birinci mesaj");', 'p.send(İkinci mesaj);')], ['silindi', B('p.send("Birinci mesaj");')], ['s3-dogru', B('p.send("Birinci mesaj");', 'p.send("İkinci mesaj");')],
    ],
    4: [
      ['s4-ilk', H4], ['s4-yuvarlak', [...H4, ')']], ['s4-acan', [...H4, '{']], ['s4-erken', [...H4.slice(0, 3), '}', H4[4]]], ['fazla', [...H4, '}', '}']], ['s4-dogru', [...H4, '}']],
    ],
    5: [
      ['s5-ilk', H5], ['harf', ['function Main(c)', ...H5.slice(1)]], ['s5-noktasiz', ['function maın(c)', ...H5.slice(1)]], ['taninmadi', ['function mainn(c)', ...H5.slice(1)]], ['s5-baska', ['function merhaba(c)', ...H5.slice(1)]], ['s5-tanim', ['main(c)', ...H5.slice(1)]],
      ['s5-dogru', ['function main(c)', ...H5.slice(1)]],
    ],
    6: [
      ['s6-ilk', H6], ['s6-icinde', K('p.send("Hata avı başladı)";', 'p.Send("Hata avı bitti");')], ['s6-ikinci', K('p.send("Hata avı başladı");', 'p.Send("Hata avı bitti");')], ['kapali', K('p.send("Hata avı başladı");', '// p.Send("Hata avı bitti");')],
      ['silindi', K('p.send("Hata avı başladı");')], ['s6-dogru', K('p.send("Hata avı başladı");', 'p.send("Hata avı bitti");')],
    ],
  },
});
