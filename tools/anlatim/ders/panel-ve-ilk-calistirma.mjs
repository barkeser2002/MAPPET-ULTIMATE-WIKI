// 1. ders: sayfanın kendisi oynar. Biçim: ../OKU.md
// "@cümle:sözcük+kare" anlatımdaki sözcüğe bağlar (src/zamanlama.ts). c: cümleler, i: sayfada olanlar, perde: üstte oynayan canlandırma.
import eski from './sahne/panel-ve-ilk-calistirma.mjs';
const E = Object.fromEntries(eski.sahneler.map((s) => [s.ad, s]));
const KOD = ['function main(c)', '{', '    var p = c.getSubject();', '', '    p.send("Merhaba!");', '}'];
const BENIM = [...KOD.slice(0, 4), '    p.send("Bu benim ilk scriptim");', '}'];
const TIRNAKSIZ = [...KOD.slice(0, 4), '    p.send("Merhaba!);', '}'];
const NOTLU = [...KOD.slice(0, 4), '    p.send("Bir varmış,");', '    // ikinci mesajı bu satıra yaz', '}'];
const IKILI = [...KOD.slice(0, 4), '    p.send("Bir varmış,");', '    p.send("bir yokmuş.");', '}'];
const KOY = {varliklar: [['villager', 2.4, 7.5], ['pig', -3.6, 6.4], ['sheep', 5.6, 9.6], ['chicken', 0.4, 9]]};
/** Eski sahnenin sesi aynen, oyun katmanı çıkarılmış canlandırması perde olarak */
const perde = (ad, at = (g) => g.t === 'oyun' && g.w === 1920) => ({c: E[ad].cumleler, perde: {gorsel: E[ad].gorsel.filter((g) => !at(g)), kamera: E[ad].kamera}, on: E[ad].on, art: E[ad].art});

const D = {
  slug: 'panel-ve-ilk-calistirma', no: 1, seviye: 'kolay', baslik: 'İlk scriptini çalıştır',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 1, kod: KOD, duzen: 'oyun', on: 0.9, art: 0.5, c: E.sonuc.cumleler, i: [
      ['@0:ben', 'kamera', {x: 0.5, z: 0.5, yon: 14, egim: 4}, 1.6],
      ['@0:göstereyim', 'duzen', 'esit'],
      ['@1:şu', 'fare', '1:function'], ['@1:altı', 'fare', '5:Merhaba'], ['@1:basıyorum', 'tikla', 'calistir'],
      ['@2', 'fare', 'sohbet'], ['@2+4', 'kutla', 'sohbet'],
    ]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 1, kod: KOD, duzen: 'esit', art: 1.0, c: E.sonuc2.cumleler, i: [
      ['@0:değiştirebilirim', 'degistir', 5, 'Merhaba!', 'Ben yazdım!'],
      ['@1:ekleyebilirim', 'ekle', 5, '    p.send("Bu da ikinci!");'],
      ['@2:basıyorum', 'tikla', 'calistir'], ['@2:iki+10', 'fare', 'sohbet'], ['@2:iki#2', 'kutla', 'sohbet'],
      ['@3', 'duzen', 'oyun'],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kod: KOD, duzen: 'tahta', ...perde('giris', () => false)},
    {ad: 'nedir', bolum: 'Script nedir?', gosteri: true, adim: 1, kod: KOD, duzen: 'tahta', ...perde('nedir')},
    {ad: 'sira1', bolum: 'Sen çalıştır', gorev: 1, duzen: 'esit', on: 0.6, c: [
      'Şimdi ilk işi sen yap. Kod hazır, hiçbir yerini değiştirmene gerek yok.',
      'Yeşil çalıştır düğmesine bas, sonra oyunun sohbetine bak.',
    ], i: [['@0:kod', 'fare', 'editor'], ['@1:çalıştır', 'fare', 'calistir'], ['@1:çalıştır', 'isaret', 'calistir'], ['@1:oyunun', 'fare', 'sohbet']]},
    {ad: 'yaz', kisim: 'anlat', bolum: 'Kodu sıfırdan yazalım', gosteri: true, adim: 1, kod: KOD, duzen: 'kod', on: 0.6, c: [
      'Peki bu kod nasıl yazıldı? Hepsini siliyorum, sıfırdan birlikte yazacağız.',
      'Satır satır gidelim, her satırda ne dediğimizi konuşalım.',
    ], i: [['@0:bu', 'fare', '1:function'], ['@0:hepsini', 'sec', 1, 6], ['@0:siliyorum', 'kod', []], ['@1', 'fare', 'editor']]},
    {ad: 'main', kisim: 'anlat', gosteri: true, adim: 1, kod: [], duzen: 'kod', on: 0.5, c: E.main.cumleler, i: [
      ['@0:function', 'yaz', 1, 'function'], ['@0:iş', 'etiket', '1:function', 'bir iş tanımla', 'mavi', '@1'],
      ['@1', 'yaz', 1, ' main(c)'], ['@1:o', 'etiket', '1:main', 'işin adı', 'yesil', '@3'], ['@1:o', 'fare', '1:main'],
      ['@3:c', 'etiket', '1:(c)', 'bilgi paketi', 'turuncu', '@son'], ['@3:c', 'fare', '1:(c)'],
    ], perde: {yer: 'yan', gorsel: [
      {t: 'duzelt', x: 60, y: 120, w: 840, punto: 56, baslik: 'Mappet hangi adı arar?', yanlis: 'function basla(c)', dogru: 'function main(c)', an: '@2:mappet', duzelt: '@2:mappet+20', gizle: '@3-4'},
      {t: 'kutu', x: 270, y: 110, boy: 400, ad: 'c', deger: [], gir: '@3:mappet', goster: '@3:mappet'},
    ]}},
    {ad: 'parantez', kisim: 'anlat', gosteri: true, adim: 1, kod: KOD.slice(0, 1), duzen: 'kod', c: E.parantez.cumleler, i: [
      ['@0', 'yaz', 2, '{'], ['@0:parantez', 'etiket', '2:{', 'iş burada başlar', 'yesil', '@son'], ['@0:parantez', 'fare', '2:{'],
      ['@0:alttaki-12', 'yaz', 4, '}'], ['@0:alttaki', 'etiket', '4:}', 'burada biter', 'pembe', '@son'], ['@0:alttaki+6', 'fare', '4:}'],
      ['@1:satır', 'odak', [3]], ['@1:açtığın', 'odak', null], ['@1:kapat', 'fare', '4:}'],
    ], perde: {yer: 'yan', gorsel: [{t: 'buyuk', x: 0, w: 960, y: 250, yazi: '{ }', kod: true, punto: 260, an: '@1:açtığın', alt: 'Her açılan kapanır.', altAn: '@1:kapat'}]}},
    {ad: 'kutu', kisim: 'anlat', gosteri: true, adim: 1, kod: ['function main(c)', '{', '', '}'], duzen: 'kod', c: E.kutu.cumleler, i: [
      ['@0', 'yaz', 3, '    var p = c.getSubject();'], ['@0:kim', 'etiket', '3:c.getSubject()', 'kim çalıştırdı?', 'mavi', '@2'], ['@0:kim', 'fare', '3:getSubject'],
      ['@1:sensin', 'fare', {varlik: 'ben'}], ['@2:p', 'etiket', '3:var p', 'p adlı kutu', 'turuncu', '@son'], ['@2:p', 'fare', '3:var p'], ['@3:p', 'fare', '3:p'],
    ], perde: {yer: 'yan', gorsel: [
      {t: 'buyuk', x: 0, w: 960, y: 200, yazi: 'Sen!', punto: 230, r: 'mavi', an: '@1:sensin', son: '@2-6'},
      {t: 'kutu', x: 270, y: 60, boy: 400, ad: 'p', gir: '@2:mappet', goster: '@2:mappet', deger: [['@2:kutuya', 'oyuncu']]},
      {t: 'buyuk', x: 0, w: 960, y: 650, yazi: 'p = sen', punto: 120, r: 'turuncu', an: '@3:p'},
    ]}},
    {ad: 'gonder', kisim: 'anlat', gosteri: true, adim: 1, kod: [...KOD.slice(0, 3), '}'], duzen: 'esit', c: E.gonder.cumleler, i: [
      ['@0', 'ekle', 3, '\n    p.send("Merhaba!");'], ['@0:kutudaki', 'etiket', '5:p', 'kime?', 'turuncu', '@0:gönderiyor'], ['@0:kutudaki', 'fare', '5:p'],
      ['@0:gönderiyor', 'etiket', '5:send', 'gönder', 'yesil', '@1'], ['@0:gönderiyor', 'fare', '5:send'],
      ['@1:tırnakların', 'etiket', '5:"Merhaba!"', 'oyuncuya giden yazı', 'sari', '@2'], ['@1:tırnakların', 'fare', '5:Merhaba'],
      ['@1:oyuncuya', 'fare', 'oyun'], ['@1:dışında', 'fare', '5:p.send'],
      ['@2:noktalı', 'etiket', '5:;', 'emir bitti', 'pembe', '@son'], ['@2:noktalı', 'fare', '5:;'],
    ]},
    {ad: 'calistir', kisim: 'anlat', gosteri: true, adim: 1, kod: KOD, duzen: 'esit', art: 0.9, c: [
      'Kod bitti, çalıştırıyorum.',
      'Mappet yukarıdan aşağı okudu ve yazıyı gönderdi.',
    ], i: [['@0:çalıştırıyorum', 'tikla', 'calistir'], ['@1:yukarıdan', 'oku', [1, 3, 5, 6], 0.9], ['@1:yazıyı', 'fare', 'sohbet']]},
    {ad: 'dokun', bolum: 'Küçük bir deneme', gosteri: true, adim: 1, kod: KOD, duzen: 'kod', c: [
      'Küçük bir deneme yapalım. Oyuncuya giden yazı bu kodun neresinde? Üstüne dokun.',
    ], dokun: {dogru: ['5:"Merhaba!"'], yakin: ['5:p.send('], cevap: {dogru: 'dokun-dogru', yakin: 'dokun-emir', baska: 'dokun-uzak'}}},
    {ad: 'sira2', bolum: 'Kendi cümleni yaz', gorev: 2, duzen: 'esit', on: 0.6, c: [
      'Şimdi sıra sende. Merhaba yazısını sil, yerine kendi cümleni yaz.',
      'Tırnaklar yerinde kalsın. Bitince çalıştır düğmesine bas.',
    ], i: [['@0:merhaba', 'fare', '5:Merhaba!'], ['@0:merhaba', 'isaret', '5:Merhaba!'], ['@1:çalıştır', 'fare', 'calistir']]},
    {ad: 'bilerek', bolum: 'Hata çıkarsa', atla: 'hata', gosteri: true, adim: 1, kod: KOD, duzen: 'esit', on: 0.6, c: [
      'Peki bir harf eksik kalsaydı ne olurdu? Bilerek bir tırnağı siliyorum.',
      ['Çalıştırınca kırmızı bir hata çıktı. Mappet durdu ve bana hangi satırda durduğunu söyledi.', null, 0.3],
      'Tırnağı geri koyuyorum ve yeniden çalışıyor. Yani hata kötü bir şey değil, sana nereye bakacağını gösterir.',
    ], i: [
      ['@0:bilerek', 'fare', '5:"Merhaba!"'], ['@0:siliyorum', 'kod', TIRNAKSIZ],
      ['@1', 'tikla', 'calistir'], ['@1:hangi', 'fare', 'hata'], ['@1:satırda', 'odak', [5]],
      ['@2', 'odak', null], ['@2:geri', 'kod', KOD], ['@2:yeniden', 'tikla', 'calistir'], ['@2:yani', 'fare', 'sohbet'],
    ]},
    {ad: 'ikinci', bolum: 'İkinci satır', gosteri: true, adim: 3, kod: NOTLU, duzen: 'kod', on: 0.6, c: [
      'Bir scriptte istediğin kadar emir olabilir. Her emir kendi satırına yazılır ve yukarıdan aşağı sırayla çalışır.',
      'Altıncı satıra bak, başında iki eğik çizgi var. Bu bir emir değil, okuyana bırakılmış bir nottur. Mappet onu atlar.',
    ], i: [
      ['@0:emir#2', 'fare', '5:p.send'], ['@0:yukarıdan', 'oku', [3, 5, 6], 1.1],
      ['@1:altıncı', 'fare', '6://'], ['@1:iki', 'etiket', '6://', 'not işareti', 'pembe', '@son'], ['@1:atlar', 'odak', [6]],
    ]},
    {ad: 'sira3', gorev: 3, duzen: 'esit', c: [
      'Sıra yine sende. O notu sil, yerine ikinci bir gönderme satırı yaz.',
      'Çalıştırınca sohbette iki ayrı mesaj görmek istiyoruz.',
    ], i: [['@0:notu', 'fare', '6://'], ['@0:notu', 'isaret', '6:// ikinci mesajı bu satıra yaz'], ['@0:gönderme', 'fare', '5:p.send'], ['@1:sohbette', 'fare', 'sohbet']]},
    {ad: 'ornek', bolum: 'Neler yapılır?', gosteri: true, adim: 1, kod: KOD, duzen: 'tahta', ...perde('ornek', () => false)},
    {ad: 'panel', bolum: 'Gerçek oyunda nerede?', gosteri: true, adim: 1, kod: KOD, duzen: 'oyun', on: 0.6, c: [
      'Şimdi aynı işi gerçek oyunda nerede yapacağını göstereyim.',
      ...E.panel.cumleler.slice(1),
    ], perde: {gorsel: E.panel.gorsel.filter((g) => g.t !== 'oyun')}},
    {ad: 'ekle', gosteri: true, adim: 1, kod: KOD, duzen: 'oyun', ...perde('ekle')},
    {ad: 'yapistir', gosteri: true, adim: 1, kod: KOD, duzen: 'oyun', art: 1.2, c: [
      'Hazır gelen yazıyı sil, bu sayfada yazdığın kodu yapıştır.',
      ['Sonra üçgen düğmeye bas. Paneli kapatınca yazı sohbette seni bekler.', null, 0.7],
    ], perde: {gorsel: [
      {t: 'panel', script: -99, ekle: [-99, -99, -90], calistirGor: true, calistir: '@1:düğmeye', kapa: '@1:kapatınca'},
      {t: 'editor', x: 250, y: 170, w: 1090, h: 726, kod: ['function main(c)', '{', '    // Code...', '    var s = c.getSubject();', '}'], degis: [['@0:sil', []], ['@0:kodu', KOD, 40]], gizle: '@1:kapatınca'},
      {t: 'fare', duraklar: [['@0', 900, 640], ['@1:düğmeye', 1302, 112, true]], son: '@1:kapatınca'},
    ]}, i: [['@1:yazı', 'sohbet', 'Merhaba!'], ['@1:yazı+8', 'fare', 'sohbet']]},
    {ad: 'komut', gosteri: true, adim: 1, kod: KOD, duzen: 'oyun', ...perde('komut', () => false)},
    {ad: 'soru', bolum: 'Son soru', soru: 4, duzen: 'soru', on: 0.5, c: [
      'Son bir soru. Scriptinin adı selam olsaydı, komut nasıl olurdu? Doğru bulduğuna dokun.',
    ]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 1, kod: KOD, duzen: 'tahta', ...perde('ozet')},
    {ad: 'kapanis', gosteri: true, adim: 1, kod: KOD, duzen: 'tahta', ...perde('kapanis'), art: 0.8},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: [
      'İlk dersin bitti, eline sağlık! Sıradaki derste bu satırların her birini daha yakından tanıyacağız.',
    ], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], ipucu: ['s1-ipucu'], goster: 's1-goster',
      // Bu görevde kod değişmemeli
      tani: {degismedi: null, eksik: 'bozulmus', hicsohbet: 'bozulmus'},
    },
    2: {
      dogru: ['s2-dogru'], ipucu: ['s2-ipucu'], goster: 's2-goster', baska: false,
      tani: {degismedi: 's2-ayni', bostirnak: 's2-bos'},
      ayni: {metin: '5:Merhaba!'},
    },
    3: {
      dogru: ['s3-dogru'], ipucu: ['s3-ipucu'], goster: 's3-goster',
      tani: {eksik: 's3-tek', degismedi: 's3-tek'},
    },
    4: {soru: ['s4-ilk', 's4-dogru', 's4-eksik'], ipucu: ['s4-ipucu']},
  },
  tepki: {
    'dokun-dogru': {c: ['Evet, tam orası. Tırnakların arasındaki yazı.']},
    'dokun-emir': {c: ['Orası emrin kendisi. Oyuncuya giden yazı tırnakların arasında duruyor.'], i: [['@0:tırnakların', 'fare', '5:"Merhaba!"']]},
    'dokun-uzak': {c: ['Orası değil. Beşinci satıra bak, tırnakların arasını arıyoruz.'], i: [['@0:beşinci', 'fare', '5:"Merhaba!"']]},
    'bozulmus': {c: ['Kod değişmiş görünüyor. Başa al düğmesine bas, hazır kod geri gelsin.'], i: [['@0:başa', 'fare', 'basaal']]},
    's1-dogru': {c: ['Merhaba yazısı geldi! İlk scriptini çalıştırdın.'], i: [['@0', 'kutla', 'sohbet']]},
    's1-ipucu': {c: ['Şu yeşil düğme, tam burada. Üstüne bas, gerisini Mappet yapacak.'], i: [['@0:yeşil', 'fare', 'calistir'], ['@0:yeşil', 'isaret', 'calistir']]},
    's1-goster': {gosteri: true, kod: KOD, c: ['Bak, ben basıyorum.', 'Yazı sohbete geldi. Şimdi bir de sen bas.'], i: [['@0:basıyorum', 'tikla', 'calistir'], ['@1:sohbete', 'fare', 'sohbet']]},
    's2-dogru': {c: ['İşte senin cümlen oyunda! Artık kod yazmış birisin.'], i: [['@0', 'kutla', 'sohbet']]},
    's2-ayni': {c: ['Sohbette hâlâ Merhaba yazıyor. Tırnakların içini değiştir, sonra yeniden çalıştır.'], i: [['@0:tırnakların', 'isaret', '5:Merhaba!'], ['@0:tırnakların', 'fare', '5:Merhaba!']]},
    's2-bos': {c: ['Tırnakların içi boş kalmış, o yüzden oyuncuya boş bir satır gitti. Araya bir cümle yaz.'], i: [['@0', 'isaret', '$yer'], ['@0:araya', 'fare', '$yer']]},
    's2-ipucu': {c: ['Yalnızca Merhaba yazısını seç ve üstüne yaz. Tırnaklar seçimin dışında kalsın.'], i: [['@0:merhaba', 'isaret', '5:Merhaba!'], ['@0:merhaba', 'fare', '5:Merhaba!']]},
    's2-goster': {gosteri: true, kod: KOD, c: ['Bak, Merhaba yazısını seçiyorum ve üstüne kendi cümlemi yazıyorum.', 'Tırnaklara hiç dokunmadım. Çalıştırıyorum, işte cümlem oyunda.'], i: [['@0:seçiyorum', 'degistir', 5, 'Merhaba!', 'Bu benim ilk scriptim'], ['@1:tırnaklara', 'fare', '5:"Bu'], ['@1:çalıştırıyorum', 'tikla', 'calistir'], ['@1:cümlem', 'fare', 'sohbet']]},
    's3-dogru': {c: ['İki emir, iki mesaj! Mappet yukarıdan aşağı okudu ve sırayla yaptı.'], i: [['@0', 'kutla', 'sohbet']]},
    's3-tek': {c: ['Sohbete tek mesaj geldi. Altına bir gönderme satırı daha ekle.'], i: [['@0:tek', 'fare', 'sohbet'], ['@0:altına', 'fare', '6:']]},
    's3-ipucu': {c: ['Üstteki gönderme satırının aynısını altına yaz, sonra yalnızca tırnağın içini değiştir.'], i: [['@0:gönderme', 'fare', '5:p.send'], ['@0:gönderme', 'isaret', '5:p.send("Bir varmış,");'], ['@0:altına', 'fare', '6:']]},
    's3-goster': {gosteri: true, kod: NOTLU, c: ['Notu siliyorum, yerine üstteki satırın aynısını yazıyorum.', 'Yalnızca tırnağın içi farklı. Çalıştırınca iki mesaj alt alta geliyor.'], i: [['@0:siliyorum', 'degistir', 6, '// ikinci mesajı bu satıra yaz', 'p.send("bir yokmuş.");'], ['@1:tırnağın', 'fare', '6:"bir'], ['@1:çalıştırınca', 'tikla', 'calistir'], ['@1:alt', 'fare', 'sohbet']]},
    's4-ilk': {c: ['Bu komut ilk adlı scripti çalıştırır. Sondaki kelime scriptin adıdır, bir daha bak.']},
    's4-dogru': {c: ['Doğru! Sondaki kelime scriptin adı, ortadaki işaret de sensin.']},
    's4-eksik': {c: ['Az kaldı, ama bu komut eksik. Çalıştır diyen kısım ve kimin için çalışacağı da yazılmalı.']},
    's4-ipucu': {c: ['Komutun sonundaki kelimeye bak. Orada scriptin adı yazar.']},
  },
};
// Gösterilerin hepsi aynı küçük köyde geçer
for (const x of [...D.akis, ...Object.values(D.tepki)]) if (x.gosteri) x.ortam = KOY;
export default D;
