// 2. ders: kodun her parçası ne işe yarar. Biçim: ../OKU.md
import {GIRIS, K, OZET, UCLU, ders} from './sahne/arac.mjs';
const MER = K('p.send("Merhaba!");');
const Y1 = 'p.send("§7Yarış birazdan başlıyor.");', Y2 = 'p.sendActionBar("§eHazır ol");', Y3 = 'p.sendTitle("§6Başla!");';
const UC = K(Y1, Y2, Y3), KAPI = K('p.send("Dikkat! Kapı açıldı.");'), YESIL = K('p.send("Bu yazı yeşil olsun.");');
const GIZLI = K('p.send("Kapı açıldı.");', 'p.send("Gizli: anahtar halının altında.");');
const SAND = K('p.send("Kapı açıldı.");', 'p.send("Sandık boş.");');

export default ders({
  slug: 'satir-satir-oku', no: 2, seviye: 'kolay', baslik: 'Kodun her parçası ne işe yarar',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 3, kod: UC, duzen: 'oyun', on: 0.9, art: 0.9, c: [
      'Bu dersin sonunda, ekranın üç ayrı yerine renkli yazılar gönderebileceksin.',
      ['Bak, burada üç emir var. Çalıştır düğmesine basıyorum.', null, 0.2],
      'Sohbette bir mesaj, altta sarı bir uyarı, ekranın ortasında da kocaman bir başlık!',
    ], i: [
      ['@0:ekranın', 'kamera', {x: 0.5, z: 1.5, yon: 12, egim: 4}, 1.8], ['@0:renkli', 'duzen', 'esit'],
      ['@1:üç', 'oku', [5, 6, 7], 0.35], ['@1:çalıştır', 'tikla', 'calistir'],
      ['@2:sohbette', 'fare', 'sohbet'], ['@2:altta', 'fare', 'hotbar'], ['@2:kocaman', 'fare', 'oyun'], ['@2:başlık', 'kutla', 'oyun'],
    ]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 3, kod: UC, duzen: 'esit', art: 0.9, c: [
      'Bir satırı silmeden susturmak da mümkün. Başına iki eğik çizgi koyuyorum.',
      ['Yeniden basıyorum. Başlık gelmedi, ama satırım olduğu yerde duruyor.', null, 0.2],
      'Hepsini birazdan sen yapacaksın.',
    ], i: [
      ['@0:iki', 'arasina', 7, 'p.sendTitle', '// '], ['@1:yeniden', 'tikla', 'calistir'], ['@1:başlık', 'fare', 'oyun'], ['@1:satırım', 'fare', '7:sendTitle'], ['@1:satırım', 'odak', [7]],
      ['@2', 'odak', null], ['@2', 'duzen', 'oyun'],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: MER, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'İlk derste bu kodu yazdık. Şimdi içindeki her işaretin ne dediğini öğrenelim.',
      'Dört şey öğreneceksin. Satırı okumak, yazıyı renklendirmek, üç ayrı yere yazmak ve satır kapatmak.',
      'Ezberlemene gerek yok, hepsi her derste yeniden karşına çıkacak.',
    ], perde: {gorsel: GIRIS(2, 'Kolay', 'Kodun her parçası ne işe yarar', [['Satırı okumak', '@1:satırı'], ['Yazıyı renklendirmek', '@1:yazıyı'], ['Üç ayrı yere yazmak', '@1:üç'], ['Satırı silmeden kapatmak', '@1:satır#2']])}},
    {ad: 'cumle', bolum: 'Bir satırı oku', gosteri: true, adim: 1, kod: MER, duzen: 'tahta', on: 0.6, art: 0.7, c: [
      'Şu satıra bir cümle gibi bakalım.',
      ['En baştaki p, yazının kime gideceğini söyler. Nokta ise ona şunu yap demek.', 'En baştaki pe, yazının kime gideceğini söyler. Nokta ise ona şunu yap demek.'],
      ['Yapılacak iş, göndermek. Ne göndereceğin de parantezin içinde duruyor.'],
      'Noktalı virgül cümlenin noktası. Hepsini birlikte okursak, oyuncuya Merhaba yazısını gönder.',
    ].map((x) => (x.length === 1 ? x[0] : x)), perde: {gorsel: [
      {t: 'parcali', x: 130, y: 270, w: 1660, punto: 92, gir: 4, parcalar: [['p', 'kime?', '@1:kime', 'turuncu'], ['.', 'ona şunu yap', '@1:ona', 'mavi', 'ust'], ['send', 'gönder', '@2:göndermek', 'yesil'], ['('], ['"Merhaba!"', 'bu yazıyı', '@2:ne', 'sari'], [')'], [';', 'nokta', '@3:noktası', 'pembe']]},
      {t: 'buyuk', y: 690, yazi: 'Oyuncuya “Merhaba!” yazısını gönder.', punto: 84, an: '@3:hepsini', r: 'yesil'},
    ]}},
    {ad: 'hepsi', gosteri: true, adim: 1, kod: MER, duzen: 'kod', on: 0.5, art: 0.5, c: [
      ['Şimdi bütün kodu yukarıdan aşağı, Türkçe okuyalım.'],
      ['main adında bir iş tanımlıyorum.', 'Meyn adında bir iş tanımlıyorum.'],
      'Süslü parantezler bu işin başı ve sonu, aradaki satırlar ona ait.',
      'Bu işi kim başlattıysa bul, bir kutuya koy.',
      'Kutudaki oyuncuya da Merhaba yazısını gönder. İşte hepsi bu kadar.',
    ].map((x) => (x.length === 1 ? x[0] : x)), i: [
      ['@0', 'fare', '1:function'], ['@1', 'odak', [1]], ['@1', 'fare', '1:main'], ['@1:bir', 'etiket', '1:function main(c)', 'main adında bir iş', 'mavi', '@2'],
      ['@2', 'odak', [2, 6]], ['@2:başı', 'etiket', '2:{', 'başı', 'yesil', '@3'], ['@2:başı', 'fare', '2:{'], ['@2:sonu', 'etiket', '6:}', 'sonu', 'pembe', '@3'], ['@2:sonu', 'fare', '6:}'],
      ['@3', 'odak', [3]], ['@3:kim', 'etiket', '3:c.getSubject()', 'kim başlattı?', 'mavi', '@4'], ['@3:kim', 'fare', '3:getSubject'], ['@3:kutuya', 'fare', '3:var p'],
      ['@4', 'odak', [5]], ['@4:kutudaki', 'fare', '5:p'], ['@4:merhaba', 'fare', '5:Merhaba'], ['@4:işte', 'odak', null],
    ], perde: {yer: 'yan', gorsel: [{t: 'kagit', x: 90, y: 130, w: 780, baslik: 'main', gir: '@1', goster: '@1', isler: [['Başlatan oyuncuyu bul', '@3:kim'], ['p kutusuna koy', '@3:kutuya'], ['Ona yazı gönder', '@4:merhaba']]}]}},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 1, kod: MER, duzen: 'kod', c: [
      'Küçük bir deneme. Bu işin bittiği yeri gösteren işaret hangisi? Üstüne dokun.',
    ], dokun: {dogru: ['6:}'], yakin: ['2:{'], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-bas', baska: 'dokun-uzak'}}},
    {ad: 'ad', bolum: 'Kutunun adı', gosteri: true, adim: 1, kod: MER, duzen: 'kod', on: 0.5, art: 0.6, c: [
      ['Kutunun adını biz seçtik. p yerine oyuncu da yazabilirdim.', 'Kutunun adını biz seçtik. Pe yerine oyuncu da yazabilirdim.'],
      ['Ama iki yerde de değiştirmem gerekir. Birini unutursam Mappet kutuyu bulamaz.', null, 0.2],
      'Çalıştırıyorum. Gördün mü, sonuç aynı.',
    ], i: [
      ['@0:kutunun', 'etiket', '3:p', 'kutunun adı', 'turuncu', '@0:yerine'], ['@0:kutunun', 'fare', '3:p '], ['@0:yerine', 'degistir', 3, 'p ', 'oyuncu '],
      ['@1:iki', 'degistir', 5, 'p.', 'oyuncu.'], ['@1:birini', 'fare', '3:oyuncu'], ['@1:bulamaz', 'duzen', 'esit'], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:sonuç', 'fare', 'sohbet'],
    ], perde: {yer: 'yan', gorsel: [
      {t: 'kutu', x: 290, y: 90, boy: 380, ad: 'p', deger: [[-20, 'oyuncu']], gizle: '@0:yerine+20'}, {t: 'kutu', x: 290, y: 90, boy: 380, ad: 'oyuncu', deger: [[-20, 'oyuncu']], gir: '@0:yerine+20', goster: '@0:yerine+20', gizle: '@1:bulamaz'},
    ]}},
    {ad: 'paket', gosteri: true, adim: 1, kod: MER, duzen: 'kod', art: 0.6, c: [
      ['Bir de c var. O, olayın kendisi.', 'Bir de ce var. O, olayın kendisi.'],
      'Kim başlattı, hangi dünyada oldu, hepsini ona sorarız. Bütün scriptler bu soruyla başlar.',
    ], i: [['@0:c', 'fare', '1:(c)'], ['@0:c', 'etiket', '1:(c)', 'olayın kendisi', 'turuncu', '@1'], ['@1:kim', 'fare', '3:c.getSubject'], ['@1:kim', 'etiket', '3:c.getSubject()', 'kim başlattı?', 'mavi', '@son'], ['@1:bütün', 'odak', [3]]],
    perde: {yer: 'yan', gorsel: [{t: 'kutu', x: 290, y: 90, boy: 380, ad: 'c', deger: [], gir: '@0:c', gizle: '@1-8'}, {t: 'maddeler', x: 230, y: 300, w: 600, punto: 56, simge: 'kup', r: 'turuncu', an: '@1', maddeler: [['Kim başlattı?', '@1:kim'], ['Hangi dünyada?', '@1:hangi']]}]}},
    {ad: 'soru', bolum: 'Kısa soru', soru: 1, duzen: 'soru', on: 0.5, c: [
      ['Kısa bir soru. Gönderme satırının başındaki p nedir? Doğru bulduğuna dokun.', 'Kısa bir soru. Gönderme satırının başındaki pe nedir? Doğru bulduğuna dokun.'],
    ]},
    {ad: 'renk', bolum: 'Renkli yazı', gosteri: true, adim: 2, kod: KAPI, duzen: 'tahta', on: 0.6, art: 0.7, c: [
      'Şimdi işin eğlenceli kısmı, renkler.',
      'Yazının içine bu işareti ve bir harf koyarsan, ondan sonrası boyanır.',
      ['a yeşil, c kırmızı, e sarı, b açık mavi, altı altın rengi, f de beyaz.', 'A yeşil, ce kırmızı, e sarı, be açık mavi, altı altın rengi, fe de beyaz.'],
    ], perde: {gorsel: [
      {t: 'kod', x: 260, y: 250, w: 1400, punto: 74, an: 4, son: '@1-6', satirlar: ['p.send("Kapı açıldı!");']}, {t: 'buyuk', y: 520, yazi: 'Hadi bunu renklendirelim', punto: 100, an: '@0:renkler', son: '@1-6', r: 'yesil'},
      {t: 'buyuk', y: 300, yazi: '§a', punto: 260, r: 'yesil', an: '@1', son: '@2-6', alt: '§ işareti + bir harf', altAn: '@1:harf'},
      {t: 'renkler', x: 260, y: 170, goster: '@2-4', liste: [['a', 'yeşil', '@2:a'], ['c', 'kırmızı', '@2:c'], ['e', 'sarı', '@2:e'], ['b', 'açık mavi', '@2:b'], ['6', 'altın', '@2:altı'], ['f', 'beyaz', '@2:f']]},
    ]}},
    {ad: 'renk2', gosteri: true, adim: 2, kod: KAPI, duzen: 'esit', on: 0.5, art: 0.8, c: [
      'Türkçe klavyede bu işaret yok. O yüzden editörün üstünde bir renk düğmesi var.',
      ['Açılan tırnağın hemen sağına tıklıyorum, sonra kırmızıyı seçiyorum.', null, 0.2],
      ['Kapı kelimesinin önüne de yeşili koyuyorum.', null, 0.3],
      ['Çalıştırıyorum. Kırmızı başladı, yeşille devam etti. İşaretlerin kendisi oyunda görünmedi.', null, 0.3],
    ], i: [
      ['@0:o', 'fare', 'renk'], ['@0:o', 'isaret', 'renk', '@1'], ['@1:açılan', 'renksec', 5, 'Dikkat', 'c'], ['@2:kapı', 'renksec', 5, 'Kapı', 'a'],
      ['@3:çalıştırıyorum', 'tikla', 'calistir'], ['@3:kırmızı', 'fare', 'sohbet'], ['@3:kırmızı', 'kutla', 'sohbet'], ['@3:işaretlerin', 'fare', '5:§c'],
    ]},
    {ad: 'sira2', bolum: 'Yeşil yaz', gorev: 2, duzen: 'esit', on: 0.6, c: [
      'Sıra sende. Bu mesaj oyunda yeşil görünsün.',
      'Açılan tırnağın hemen sağına tıkla, renk düğmesine bas ve yeşili seç. Sonra çalıştır.',
    ], i: [['@0:mesaj', 'fare', '5:Bu yazı'], ['@1:açılan', 'isaret', '5:"Bu'], ['@1:açılan', 'fare', '5:"'], ['@1:renk', 'fare', 'renk'], ['@1:renk', 'isaret', 'renk'], ['@1:çalıştır', 'fare', 'calistir']]},
    {ad: 'yer', bolum: 'Yazının üç yeri', gosteri: true, adim: 3, kod: K(Y1), duzen: 'esit', on: 0.6, art: 1.0, c: [
      'Şimdiye kadar hep sohbete yazdık. Sohbet kalıcıdır, oyuncu geri dönüp okuyabilir.',
      ['İkinci yer aksiyon çubuğu. Eşyaların hemen üstünde çıkar ve üç saniyede kaybolur.', null, 0.3],
      ['Üçüncü yer başlık. Ekranın tam ortasında, kocaman!', null, 0.3],
    ], i: [
      ['@0:hep', 'tikla', 'calistir'], ['@0:sohbet#2', 'fare', 'sohbet'],
      ['@1:ikinci', 'ekle', 5, '    ' + Y2], ['@1:eşyaların', 'tikla', 'calistir'], ['@1:çıkar', 'fare', 'hotbar'],
      ['@2:üçüncü', 'ekle', 6, '    ' + Y3], ['@2:ekranın', 'tikla', 'calistir'], ['@2:kocaman', 'kutla', 'oyun'],
    ]},
    {ad: 'hangi', gosteri: true, adim: 3, kod: UC, duzen: 'tahta', art: 1, c: [
      'Peki hangisini ne zaman kullanacaksın?',
      'Uzun uzun okunacak şeyler sohbete, kısa bilgiler aksiyon çubuğuna, önemli anlar da başlığa yakışır.',
    ], perde: {gorsel: UCLU([
      ['Sohbet', 'Okunacak şeyler', '@0:hangisini', {sohbet: [['@1:okunacak', '§eGörev: 5 elma topla,'], ['@1:okunacak+8', '§eköydeki Ayla’ya götür.']]}],
      ['Aksiyon çubuğu', 'Kısa bilgi', '@0:ne', {aksiyon: [['@1:bilgiler', '§aElma: 3 / 5']]}],
      ['Başlık', 'Önemli an', '@0:zaman', {baslik: ['@1:anlar', '§6Kazandın!']}],
    ])}},
    {ad: 'sira3', bolum: 'Üç yere yaz', gorev: 3, duzen: 'esit', on: 0.5, c: [
      'Sıra sende. Sohbet satırı hazır, onun altına iki satır ekle.',
      'Aksiyon çubuğuna Hazır ol, ekranın ortasına Başla yazılsın.',
      ['p ve nokta yazınca editör sana emirleri listeler, oradan seçebilirsin.', 'Pe ve nokta yazınca editör sana emirleri listeler, oradan seçebilirsin.'],
    ], i: [['@0:sohbet', 'fare', '5:p.send'], ['@0:altına', 'fare', '6:'], ['@1:aksiyon', 'fare', 'hotbar'], ['@1:ekranın', 'fare', 'oyun'], ['@2', 'fare', '6:']]},
    {ad: 'kapat', bolum: 'Satır kapatma', gosteri: true, adim: 4, kod: SAND, duzen: 'esit', on: 0.6, art: 0.6, c: [
      'Sırada küçük ama çok işine yarayacak bir numara var.',
      'Mappet, iki eğik çizgiden sonrasını hiç okumaz. İkinci satırın başına koyuyorum.',
      ['Çalıştırıyorum. Yalnızca ilk mesaj geldi, ikinci satır uyuyor.', null, 0.2],
      ['İşareti sildiğim an satır uyanır. Yani denemek için bir satırı silmene hiç gerek yok.', null, 0.2],
    ], i: [
      ['@1:iki', 'fare', '6:p.send'], ['@1:ikinci', 'arasina', 6, 'p.send', '// '], ['@2:çalıştırıyorum', 'tikla', 'calistir'], ['@2:yalnızca', 'fare', 'sohbet'], ['@2:ikinci', 'odak', [6]], ['@2:ikinci', 'fare', '6://'],
      ['@3', 'odak', null], ['@3:işareti', 'degistir', 6, '// ', ''], ['@3:uyanır', 'tikla', 'calistir'], ['@3:yani', 'fare', 'sohbet'],
    ]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Buradaki gizli mesaj şimdilik görünmesin.',
      'Satırı silme, yalnızca başına iki eğik çizgi koyup kapat. Sonra çalıştır.',
    ], i: [['@0:gizli', 'fare', '6:Gizli'], ['@1:başına', 'isaret', '6:p.send'], ['@1:başına', 'fare', '6:p'], ['@1:çalıştır', 'fare', 'calistir']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 4, kod: GIZLI, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Tırnağın içi yazıdır, dışı emirdir.',
      'Renk işareti, kendinden sonrasını boyar.',
      'Yazının üç yeri vardır. Sohbet, aksiyon çubuğu ve başlık.',
      'İki eğik çizgi de satırı silmeden kapatır.',
    ], perde: {gorsel: OZET([['Tırnağın içi yazı, dışı emir.', '@0:tırnağın'], ['§ ve bir harf, sonrasını boyar.', '@1:renk'], ['Sohbet, aksiyon çubuğu, başlık.', '@2:sohbet'], ['// satırı silmeden kapatır.', '@3:iki']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'Artık bir scripti satır satır okuyabiliyorsun, eline sağlık! Sıradaki derste kodu bilerek bozacağız ve hata mesajlarını okuyacağız.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {soru: ['s1-emir', 's1-dogru', 's1-yazi'], ipucu: ['s1-ipucu']},
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu', 's2-ipucu2'], goster: 's2-goster', baska: false, tani: {degismedi: 's2-ayni', eksik: 's2-ayni'},
      durum: [
        {hata: null, kod: '\\(\\s*§', ad: 's2-disarida', yer: '~§', yazi: 'Renk kodunu tırnağın içine al: p.send("§a...")'},
        {kod: '"\\s*&\\s*a', ad: 's2-ve', yer: '~&'}, {kod: '§\\s+a|§"|§\\s*[^0-9a-fk-or]', ad: 's2-bosluk', yer: '~§'},
        {kod: '"[^"§]*[^"§\\s][^"§]*§a', ad: 's2-orta', yer: '~§a'}, {kod: '§[^a]', ad: 's2-baska', yer: '~§'},
      ],
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu', 's3-ipucu2'], goster: 's3-goster', baska: false, tani: {degismedi: 's3-ayni', eksik: 's3-yazi'},
      durum: [
        {yok: 'p\\s*\\.\\s*send\\s*\\(', ad: 's3-silindi'},
        {kod: 'sendActionBar\\s*\\(\\s*"[^"]*ba[sş]la', ad: 's3-karisik', yer: '~sendActionBar'}, {kod: 'sendTitle\\s*\\(\\s*"[^"]*haz[ıi]r', ad: 's3-karisik', yer: '~sendTitle'},
        {kod: '^\\s*p\\s*\\.\\s*sendActionBar|\\n\\s*p\\s*\\.\\s*sendActionBar', yok: '\\n\\s*p\\s*\\.\\s*sendTitle', ad: 's3-baslikyok'}, {kod: '\\n\\s*p\\s*\\.\\s*sendTitle', yok: '\\n\\s*p\\s*\\.\\s*sendActionBar', ad: 's3-aksiyonyok'},
      ],
    },
    4: {
      dogru: ['s4-dogru'], ipucu: ['s4-ipucu'], goster: 's4-goster', baska: false, tani: {degismedi: 's4-ayni', eksik: 's4-ayni', yorumda: null},
      durum: [
        {hata: true, kod: '\\\\\\\\', ad: 's4-ters', yer: '~\\\\'}, {hata: true, kod: '\\n\\s*/\\s*p\\.', ad: 's4-tek', yer: '~/'},
        {yok: 'anahtar', ad: 's4-silindi'}, {kod: '//\\s*p\\.send\\("Kap', ad: 's4-ilk', yer: '~//'}, {kod: 'anahtar[^\\n]*//', ad: 's4-son', yer: '~//'},
      ],
    },
  },
  tepki: {
    'dokun-dogru': {c: ['Evet! İki süslü parantez, işin başı ve sonu.'], i: [['@0:başı', 'fare', '2:{'], ['@0:sonu', 'fare', '6:}']]},
    'dokun-bas': {c: ['Orası işin başladığı yer. Biz kapandığı yeri arıyoruz, en alta bak.'], i: [['@0:en', 'fare', '6:}']]},
    'dokun-uzak': {c: ['Orası değil. En alttaki tek işarete bak, işi o kapatıyor.'], i: [['@0:en', 'fare', '6:}']]},
    's1-emir': {c: [['Hayır, p hazır bir emir değil. Üçüncü satırda o kutuyu biz açtık, adını da biz koyduk.', 'Hayır, pe hazır bir emir değil. Üçüncü satırda o kutuyu biz açtık, adını da biz koyduk.']]},
    's1-dogru': {c: ['Doğru! İçinde oyuncu duruyor, adını da biz seçtik.']},
    's1-yazi': {c: [['Gidecek yazı tırnağın içindeki kısım. p ise o yazının kime gideceğini söylüyor.', 'Gidecek yazı tırnağın içindeki kısım. Pe ise o yazının kime gideceğini söylüyor.']]},
    's1-ipucu': {c: ['Üçüncü satırı hatırla. Oyuncuyu bulup bir kutuya koymuştuk, o kutunun adı neydi?']},
    's2-dogru': {c: ['Yemyeşil oldu! İşaret görünmedi ama rengi o seçti.'], i: [['@0', 'kutla', 'sohbet']]},
    's2-ayni': {c: ['Mesaj hâlâ beyaz, çünkü renk kodu yok. Açılan tırnağın hemen sağına tıkla, renk düğmesinden yeşili seç.'], i: [['@0:mesaj', 'fare', 'sohbet'], ['@0:açılan', 'fare', '5:"'], ['@0:renk#2', 'fare', 'renk'], ['@0:renk#2', 'isaret', 'renk']]},
    's2-disarida': {c: ['Renk kodu tırnağın dışında kalmış. O da yazının bir parçası, tırnağın içine al.'], i: [['@0', 'isaret', '$yer'], ['@0:tırnağın#2', 'fare', '5:"']]},
    's2-ve': {c: ['Bazı eklentiler ve işaretiyle boyar, ama Mappet başka bir işaret ister. Renk düğmesine bas, doğrusunu o yazsın.'], i: [['@0', 'isaret', '$yer'], ['@0:renk', 'fare', 'renk'], ['@0:renk', 'isaret', 'renk']]},
    's2-bosluk': {c: ['Renk işaretinden sonra hemen harf gelmeli, arada boşluk kalmasın. Yeşilin harfi a.'], i: [['@0', 'isaret', '$yer']]},
    's2-orta': {c: ['Renk geldi, ama yazının ortasından başladı. Kod kendinden sonrasını boyar, onu en başa koy.'], i: [['@0:renk', 'fare', 'sohbet'], ['@0:kod', 'isaret', '$yer'], ['@0:en', 'fare', '5:"']]},
    's2-baska': {c: ['Güzel, yazı renklendi! Yalnız istediğimiz renk yeşildi, onun harfi a.'], i: [['@0:yazı', 'fare', 'sohbet'], ['@0:yeşildi', 'isaret', '$yer']]},
    's2-ipucu': {c: ['Tırnakla ilk harfin arasına tıkla. Renk kodu tam oraya gelecek.'], i: [['@0:tırnakla', 'fare', '5:"'], ['@0:tırnakla', 'isaret', '5:"Bu']]},
    's2-ipucu2': {c: ['Renk düğmesine bas, açılan renklerden yeşili seç. Gerisini editör yazar.'], i: [['@0:renk', 'fare', 'renk'], ['@0:renk', 'isaret', 'renk']]},
    's2-goster': {gosteri: true, kod: YESIL, c: ['Bak, tırnağın hemen sağına tıklıyorum ve yeşili seçiyorum.', ['Çalıştırıyorum. İşte, bütün mesaj yeşil.', null, 0.2]], i: [['@0:tırnağın', 'renksec', 5, 'Bu yazı', 'a'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:bütün', 'fare', 'sohbet']]},
    's3-dogru': {c: ['Üç emir, üç ayrı yer! Yarış artık hazır.'], i: [['@0', 'kutla', 'oyun']]},
    's3-ayni': {c: ['Şimdilik yalnızca sohbet satırı var. Onun altına iki yeni satır yazacaksın.'], i: [['@0:sohbet', 'fare', '5:p.send'], ['@0:altına', 'fare', '6:']]},
    's3-silindi': {c: ['Hazır gelen sohbet satırı kaybolmuş, o da dursun. Üç emir alt alta olmalı.'], i: [['@0:üç', 'fare', 'editor']]},
    's3-karisik': {c: ['Emirler doğru, ama yazılar yer değiştirmiş. Hazır ol aksiyon çubuğuna, Başla ekranın ortasına gidecek.'], i: [['@0', 'isaret', '$yer'], ['@0:aksiyon', 'fare', 'hotbar'], ['@0:ekranın', 'fare', 'oyun']]},
    's3-baslikyok': {c: ['Aksiyon çubuğu tamam. Geriye ekranın ortasındaki başlık kaldı.'], i: [['@0:aksiyon', 'fare', 'hotbar'], ['@0:ekranın', 'fare', 'oyun']]},
    's3-aksiyonyok': {c: ['Başlık tamam. Geriye eşyaların üstündeki aksiyon çubuğu kaldı.'], i: [['@0:başlık', 'fare', 'oyun'], ['@0:eşyaların', 'fare', 'hotbar']]},
    's3-yazi': {c: ['Az kaldı. Yazılardan biri istediğimiz gibi değil, kırmızı kalan madde hangisi olduğunu söylüyor.'], i: [['@0:kırmızı', 'fare', 'gorev']]},
    's3-ipucu': {c: [['Yeni satıra p ve nokta yaz. Açılan listede iki emri de göreceksin, adları send ile başlıyor.', 'Yeni satıra pe ve nokta yaz. Açılan listede iki emri de göreceksin, adları send ile başlıyor.']], i: [['@0:yeni', 'fare', '6:']]},
    's3-ipucu2': {c: ['Üstteki satırın aynısını iki kez yaz, sonra yalnızca emrin adını ve tırnağın içini değiştir.'], i: [['@0:üstteki', 'isaret', '5:p.send'], ['@0:üstteki', 'fare', '5:p.send']]},
    's3-goster': {gosteri: true, kod: K(Y1), c: [['Altına aksiyon çubuğunun emrini yazıyorum.', null, 0.2], ['Sonra da başlığın emrini.', null, 0.2], 'Çalıştırınca üçü birden geliyor.'], i: [['@0:altına', 'ekle', 5, '    ' + Y2], ['@1:başlığın', 'ekle', 6, '    ' + Y3], ['@2:çalıştırınca', 'tikla', 'calistir'], ['@2:üçü', 'fare', 'oyun']]},
    's4-dogru': {c: ['Tam istediğimiz gibi. Satır yerinde duruyor, ama Mappet onu görmüyor.'], i: [['@0', 'kutla', 'sohbet'], ['@0:satır', 'fare', '6://']]},
    's4-ayni': {c: ['Gizli mesaj hâlâ sohbete geliyor. Altıncı satırın en başına iki eğik çizgi koy.'], i: [['@0:gizli', 'fare', 'sohbet'], ['@0:altıncı', 'fare', '6:p'], ['@0:altıncı', 'isaret', '6:p.send']]},
    's4-silindi': {c: ['Mesaj gitti, ama satır da gitti. Biz onu yalnızca uyutmak istiyoruz. Başa al düğmesiyle geri getir, sonra başına iki çizgi koy.'], i: [['@0:başa', 'fare', 'basaal'], ['@0:başa', 'isaret', 'basaal']]},
    's4-ilk': {c: ['İlk satırı da kapatmışsın. O açık kalsın, yalnızca gizli mesaj uyusun.'], i: [['@0', 'isaret', '$yer'], ['@0:gizli', 'fare', '6:Gizli']]},
    's4-son': {c: ['Çizgiler satırın sonunda kalmış. Yalnızca kendi sağlarını kapatırlar, o yüzden en başa yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:en', 'fare', '6:p']]},
    's4-tek': {c: ['Bir çizgi yetmiyor, Mappet onu bölme işareti sanıyor. Yanına bir tane daha koy.'], i: [['@0', 'isaret', '$yer']]},
    's4-ters': {c: ['Bu çizgiler ters duruyor. Bölme işaretindeki gibi sağa yatık olanı kullan, iki tane yan yana.'], i: [['@0', 'isaret', '$yer']]},
    's4-ipucu': {c: [['Altıncı satırda p harfinin hemen önüne tıkla ve iki eğik çizgi yaz.', 'Altıncı satırda pe harfinin hemen önüne tıkla ve iki eğik çizgi yaz.']], i: [['@0:altıncı', 'fare', '6:p'], ['@0:altıncı', 'isaret', '6:p.send']]},
    's4-goster': {gosteri: true, kod: GIZLI, c: [['Satırın en başına tıklıyorum, iki eğik çizgi yazıyorum.', null, 0.1], 'Çalıştırıyorum. Gizli mesaj gelmedi, satır ise hâlâ yerinde.'], i: [['@0:satırın', 'arasina', 6, 'p.send', '// '], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:gizli', 'fare', 'sohbet'], ['@1:satır', 'fare', '6://']]},
  },
  /** Deneme: görev → [beklenen cevap, main içindeki satırlar ya da tam kod] (dene/ders.cjs) */
  dene: {
    2: [['s2-ayni', YESIL], ['s2-disarida', K('p.send(§a"Bu yazı yeşil olsun.");')], ['s2-ve', K('p.send("&aBu yazı yeşil olsun.");')], ['s2-bosluk', K('p.send("§ aBu yazı yeşil olsun.");')], ['s2-orta', K('p.send("Bu yazı §ayeşil olsun.");')], ['s2-baska', K('p.send("§cBu yazı yeşil olsun.");')], ['tirnak', K('p.send("§aBu yazı yeşil olsun.);')], ['s2-dogru', K('p.send("§aBu yazı yeşil olsun.");')]],
    3: [['s3-ayni', K(Y1)], ['s3-silindi', K(Y2, Y3)], ['s3-karisik', K(Y1, 'p.sendActionBar("Başla!");', 'p.sendTitle("Hazır ol");')], ['s3-baslikyok', K(Y1, Y2)], ['s3-aksiyonyok', K(Y1, Y3)], ['s3-yazi', K(Y1, 'p.sendActionBar("Dikkat");', Y3)], ['harf', K(Y1, 'p.sendactionbar("Hazır ol");', Y3)], ['s3-dogru', UC]],
    4: [['s4-ayni', GIZLI], ['s4-silindi', K('p.send("Kapı açıldı.");')], ['s4-ilk', K('// p.send("Kapı açıldı.");', '// p.send("Gizli: anahtar halının altında.");')], ['s4-son', K('p.send("Kapı açıldı.");', 'p.send("Gizli: anahtar halının altında."); //')], ['s4-tek', K('p.send("Kapı açıldı.");', '/ p.send("Gizli: anahtar halının altında.");')], ['s4-ters', K('p.send("Kapı açıldı.");', '\\\\ p.send("Gizli: anahtar halının altında.");')], ['s4-dogru', K('p.send("Kapı açıldı.");', '// p.send("Gizli: anahtar halının altında.");')]],
  },
});
