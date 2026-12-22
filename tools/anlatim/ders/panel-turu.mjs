// 11. ders: Mappet panelinde ilk script. Biçim: ../OKU.md (panel adımları)
import {GIRIS, OZET, S, ders} from './sahne/arac.mjs';
const KOD = ['function main(c)', '{', '    var p = c.getSubject();', '', '    p.send("§aPanelden çalışan ilk scriptim!");', '    p.sendTitle("§6Merhaba " + p.getName());', '}'];
const BOZUK = [...KOD.slice(0, 4), '    p.sendd("§eSelam, " + p.getname() + "!");', '}'], SAGLAM = [...KOD.slice(0, 4), '    p.send("§eSelam, " + p.getName() + "!");', '}'];
const MER = S({merhaba: KOD}), SEL = S({selam: BOZUK}), BOS = {scripts: {}}, F6 = {kip: 1, kontrol: ['f6']}, KIP = {kip: 1};

export default ders({
  slug: 'panel-turu', no: 11, seviye: 'kolay', baslik: 'Panel turu ve ilk gerçek scriptin',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', gosteri: true, adim: 2, kurulum: MER, ortam: F6, duzen: 'oyun', on: 0.9, art: 0.6, c: [
      'Bu derste scriptini tarayıcıdan çıkarıp gerçek yerine, Mappet panelinin içine koyuyoruz.',
      ['Paneli açıyorum, çalıştır düğmesine basıyorum ve oyuna dönüyorum.', null, 0.3],
      ['İşte burada! Hatta panele hiç girmeden, tek tuşla yeniden çalıştırabiliyorum.', null, 0.3],
    ], i: [
      ['@0:mappet', 'fare', 'panel:panelAc'], ['@1:açıyorum', 'panelbas', 'panelAc'], ['@1:çalıştır', 'panelbas', 'calistir'], ['@1:dönüyorum', 'panelkapat'],
      ['@2', 'kutla', 'oyun'], ['@2:tek', 'panelbas', 'f6'], ['@2:çalıştırabiliyorum', 'fare', 'sohbet'],
    ]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', gosteri: true, adim: 1, kurulum: BOS, ortam: KIP, duzen: 'tahta', on: 0.7, art: 0.5, c: [
      'Şimdiye kadar sayfadaki editörde yazdın. Gerçek oyunda aynı işi Mappet panelinde yaparsın.',
      'Bu derste script açacağız, çalıştıracağız, hatayı panelde okuyacağız ve öteki bölümleri tanıyacağız.',
    ], perde: {gorsel: GIRIS(11, 'Kolay', 'Panel turu ve ilk gerçek scriptin', [['Script açmak', '@1:script'], ['Çalıştırmak', '@1:çalıştıracağız'], ['Hatayı panelde okumak', '@1:hatayı'], ['Öteki bölümleri tanımak', '@1:öteki']])}},
    {ad: 'ac', kisim: 'anlat', bolum: 'Paneli açalım', gosteri: true, adim: 1, kurulum: BOS, ortam: KIP, duzen: 'oyun', on: 0.5, art: 0.5, c: [
      'Oyundayken eşittir tuşuna basarsın. Burada altındaki düğme de aynı işi yapar.',
      ['İşte Mappet paneli. Soldaki her simge ayrı bir bölüm.', null, 0.3],
      'Bizim bölümümüz scriptler, o zaten açık geldi. Listenin içi şimdilik boş.',
    ], i: [
      ['@0:altındaki', 'fare', 'panel:panelAc'], ['@0:altındaki', 'isaret', 'panel:panelAc', '@1'], ['@0:yapar', 'panelbas', 'panelAc'], ['@1:soldaki', 'fare', 'panel:bolum/quests'],
      ['@2:scriptler', 'fare', 'panel:bolum/scripts'], ['@2:scriptler', 'etiket', 'panel:bolum/scripts', 'Scriptler', 'yesil', '@son'], ['@2:listenin', 'fare', 'panel:+'],
    ]},
    {ad: 'ekle', kisim: 'anlat', gosteri: true, adim: 1, kurulum: BOS, ortam: KIP, panel: 'scripts', duzen: 'oyun', art: 0.5, c: [
      ['Ekle düğmesine basıyorum. Benden bir ad istiyor.', null, 0.2],
      ['Adı merhaba olsun. Küçük harf kullan, boşluk bırakma, çünkü scripti her yerden bu adla çağıracaksın.', null, 0.2],
      ['Tamam deyince script açıldı. İçinde hazır bir iskelet var.', null, 0.2],
    ], i: [
      ['@0:ekle', 'panelbas', '+'], ['@0:ad', 'fare', 'panel:ad'], ['@1:merhaba', 'panelyaz', 'ad', 'merhaba'], ['@2:tamam', 'panelbas', 'tamam'], ['@2:script', 'fare', 'panel:kayit/merhaba'], ['@2:iskelet', 'fare', '3:Buraya'],
    ]},
    {ad: 'yapistir', kisim: 'anlat', gosteri: true, adim: 1, kurulum: S({merhaba: ['function main(c)', '{', '    // Buraya kodunu yaz', '}']}), ortam: KIP, panel: 'scripts/merhaba', duzen: 'oyun', art: 0.5, c: [
      'Hepsini siliyorum ve kendi kodumu koyuyorum. Biri sohbete, öteki ekranın ortasına yazıyor.',
      'Üstteki küçük yazıya dikkat et. Kaydedilmedi diyor, çünkü sunucu bu kodu daha görmedi.',
      ['Kaydet düğmesine basıyorum. Artık sunucuda, oyunu kapatsan bile yerinde durur.', null, 0.2],
    ], i: [
      ['@0:hepsini', 'sec', 1, 4], ['@0:kendi', 'kod', KOD], ['@0:sohbete', 'fare', '5:p.send'], ['@0:ekranın', 'fare', '6:p.sendTitle'], ['@1:üstteki', 'fare', 'panel:kaydet'], ['@2:kaydet', 'panelbas', 'kaydet'],
    ]},
    {ad: 'sira1', bolum: 'Scriptini oluştur', gorev: 1, duzen: 'esit', on: 0.5, c: [
      'Sıra sende. Paneli aç, merhaba adında bir script oluştur.',
      'Yandaki kodu kopyala, scriptin içindekini silip onu yapıştır, sonra kaydet. Takılırsan ipucu düğmesi hep sıradaki adımı söyler.',
    ], i: [['@0:paneli', 'fare', 'panel:panelAc'], ['@0:paneli', 'isaret', 'panel:panelAc'], ['@1:kodu', 'fare', 'metin']]},
    {ad: 'calistir', bolum: 'Çalıştır ve yinele', gosteri: true, adim: 2, kurulum: MER, ortam: F6, panel: 'scripts/merhaba', duzen: 'oyun', on: 0.5, art: 0.6, c: [
      ['Çalıştır düğmesi iki iş yapar. Kaydeder, sonra scripti senin için çalıştırır.', null, 0.2],
      ['Yazı panelin arkasında kalır, o yüzden paneli kapatıyorum. İşte orada.', null, 0.2],
      ['Her denemede paneli açıp kapatmak yorar. F altı tuşu son scripti panelsiz çalıştırır.', 'Her denemede paneli açıp kapatmak yorar. Ef altı tuşu son scripti panelsiz çalıştırır.', 0.2],
    ], i: [
      ['@0:çalıştır', 'panelbas', 'calistir'], ['@1:kapatıyorum', 'panelkapat'], ['@1:işte', 'fare', 'sohbet'], ['@2:tuşu', 'isaret', 'panel:f6', '@son'], ['@2:tuşu', 'panelbas', 'f6'], ['@2:çalıştırır', 'kutla', 'sohbet'],
    ]},
    {ad: 'sira2', gorev: 2, duzen: 'esit', c: [
      'Sıra sende. Sohbete giden cümleyi değiştir ve çalıştır düğmesine bas.',
      ['Sonra paneli kapat, F altı düğmesiyle bir kez daha çalıştır.', 'Sonra paneli kapat, ef altı düğmesiyle bir kez daha çalıştır.'],
    ], i: [['@0:cümleyi', 'fare', '5:Panelden'], ['@0:cümleyi', 'isaret', '5:"§aPanelden çalışan ilk scriptim!"'], ['@0:çalıştır', 'fare', 'panel:calistir'], ['@1:kapat', 'fare', 'panel:kapat'], ['@1:düğmesiyle', 'fare', 'panel:f6']]},
    {ad: 'soru', bolum: 'Kısa soru', soru: 3, duzen: 'soru', on: 0.5, c: ['Kısa bir soru. Editörün üstünde kaydedilmedi yazıyorsa, bu sana neyi söyler?']},
    {ad: 'hata', bolum: 'Hatayı panelde oku', gosteri: true, adim: 4, kurulum: SEL, ortam: KIP, panel: 'scripts/selam', duzen: 'oyun', on: 0.5, art: 0.5, c: [
      ['Bu scriptte bir yanlış var. Çalıştırıyorum.', null, 0.3],
      'Beşinci satır kırmızı oldu, altta da nedeni yazıyor. Sayfadaki editörde gördüğünün aynısı.',
      'Panel kapalıysa aynı haber sohbete düşer. Onu yalnız yetkililer görür, oyuncular ise sadece çalışmıyor der.',
    ], i: [['@0:çalıştırıyorum', 'panelbas', 'calistir'], ['@1:beşinci', 'fare', '5:p.sendd'], ['@1:altta', 'fare', 'editor'], ['@2:kapalıysa', 'panelkapat'], ['@2:haber', 'fare', 'sohbet']]},
    {ad: 'sira4', gorev: 4, duzen: 'esit', c: [
      'Sıra sende. Bu scripti çalıştır, kırmızı satırı oku ve düzelt.',
      'İçinde iki yanlış var, ama Mappet ikisini birden söylemez. Birini düzelt, yeniden çalıştır, ötekini gör.',
    ], i: [['@0:çalıştır', 'fare', 'panel:calistir'], ['@0:çalıştır', 'isaret', 'panel:calistir']]},
    {ad: 'bolumler', bolum: 'Öteki bölümler', gosteri: true, adim: 4, kurulum: S({selam: SAGLAM}), ortam: KIP, panel: 'scripts/selam', duzen: 'oyun', on: 0.5, art: 0.5, c: [
      'Panelde yirmi bölüm var, hepsini bugün öğrenmeyeceksin. Şimdilik nerede ne olduğunu bil.',
      ['Diyaloglar konuşmaları, görevler işleri ve ödülleri tutar.', null, 0.2],
      ['Bölgeler, içine girince bir şey başlatan görünmez alanlardır.', null, 0.2],
      ['Genel olaylar sunucu ayarlarında, birikmiş hatalar loglarda durur.', null, 0.2],
    ], i: [['@1', 'panelbas', 'bolum/dialogues'], ['@1:görevler', 'panelbas', 'bolum/quests'], ['@2', 'panelbas', 'bolum/regions'], ['@3:sunucu', 'panelbas', 'bolum/settings'], ['@3:loglarda', 'panelbas', 'bolum/logs']]},
    {ad: 'sira5', gorev: 5, duzen: 'soru', c: ['Şimdi sıra sende. Yapmak istediğin işi seç, sonra onu yapan bölümün kutusuna dokun.'], i: [['@0:işi', 'fare', 'parca-0'], ['@0:işi', 'isaret', 'parca-0'], ['@0:kutusuna', 'fare', 'kutu-0']]},
    {ad: 'sira6', bolum: 'Kendi oyununda yap', gorev: 6, duzen: 'soru', on: 0.5, c: [
      'Şimdi aynısını kendi oyununda yapma zamanı. Deneme dünyanı aç, bu listeyi sırayla uygula.',
      'Yazmaya başlayınca editör emirleri kendisi önerir, seçmek için giriş tuşu yeter.',
      'Her işi bitirince işaretle. Oyunun yanında değilse geç, istediğin zaman dönebilirsin.',
    ], i: [['@0:listeyi', 'fare', 'madde-0'], ['@2:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', gosteri: true, adim: 1, kurulum: MER, ortam: KIP, duzen: 'tahta', on: 0.6, art: 1.2, c: [
      'Toparlayalım. Eşittir tuşu paneli açar, kodun scriptler bölümünde durur.',
      'Script adında küçük harf kullan, boşluk bırakma.',
      ['Çalıştır düğmesi kaydeder de. F altı ise son scripti yineler.', 'Çalıştır düğmesi kaydeder de. Ef altı ise son scripti yineler.'],
    ], perde: {gorsel: OZET([['= paneli açar, kod Scriptler’de durur.', '@0:eşittir'], ['Ad: küçük harf, boşluksuz.', '@1:script'], ['Çalıştır önce kaydeder.', '@2:çalıştır'], ['F6 son scripti yineler.', '@2:son']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['İlk gerçek scriptin artık sunucuda, eline sağlık! Sıradaki derste onu panele hiç girmeden, komutla çalıştıracağız.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {
      dogru: ['s1-dogru'], goster: 's1-goster', baska: false, kod: KOD.join('\n'),
      kilavuz: [
        {ad: 'k1-ac', bitti: [{acik: true}, {kod: '"merhaba":"[^"]*ilk scriptim'}]}, {ad: 'k1-bolum', bitti: [{panel: '+'}, {panel: 'ad'}]},
        {ad: 'k1-ekle', bitti: [{panel: 'ad'}, {kod: '"scripts":\\{"'}]}, {ad: 'k1-ad', bitti: {kod: '"scripts":\\{"'}}, {ad: 'k1-kod', bitti: {kod: 'ilk scriptim'}}, {ad: 'k1-kaydet', bitti: {yok: '^$', kod: '^$'}},
      ],
      durum: [
        {kod: '"scripts":\\{[^}]*"(?!merhaba")[^"]+":', yok: '"merhaba":', ad: 's1-ad'},
        {kod: '"merhaba":".*Buraya kodunu yaz.*ilk scriptim', ad: 's1-iki'}, {kod: '"merhaba":"[^}]*ilk scriptim', yok: 'sendTitle', ad: 's1-baslik'},
      ],
    },
    2: {
      dogru: ['s2-dogru'], goster: 's2-goster', baska: false, kod: KOD.join('\n'),
      kilavuz: [
        {ad: 'k2-yazi', bitti: {yok: 'Panelden çalışan ilk scriptim'}}, {ad: 'k2-calistir', bitti: {yapti: '^calistir:merhaba'}},
        {ad: 'k2-kapat', bitti: [{acik: false}, {yapti: '^f6:'}]}, {ad: 'k2-f6', bitti: {yapti: '^f6:merhaba'}},
      ],
      durum: [{kod: '"merhaba":"', yok: 'p\\.send\\(', ad: 's2-silindi'}],
    },
    3: {soru: ['s3-dogru', 's3-hata', 's3-silinir'], ipucu: ['s3-ipucu']},
    4: {
      dogru: ['s4-dogru'], goster: 's4-goster', baska: false, kod: SAGLAM.join('\n'),
      kilavuz: [{ad: 'k4-calistir', bitti: [{yapti: '^calistir:selam'}, {yok: 'getname'}]}, {ad: 'k4-getname', bitti: {yok: 'getname'}}, {ad: 'k4-sendd', bitti: {yok: 'sendd'}}, {ad: 'k4-yeniden', bitti: {kod: '^$'}}],
      durum: [{kod: '"selam":"', yok: 'getName', ad: 's4-adsiz', neden: 'adı yok'}],
    },
    5: {dogru: ['s5-dogru'], tasi: {0: 's5-konusma', 1: 's5-gorev', 2: 's5-bolge', 3: 's5-olay', 4: 's5-arayuz', 5: 's5-log', 6: 's5-guvenlik'}},
    6: {dogru: ['s6-dogru']},
  },
  tepki: {
    's1-dogru': {c: ['Tamamdır! Scriptin artık sunucuda, oyun kapansa da orada durur.'], i: [['@0', 'kutla', 'panel:kayit/merhaba']]},
    'k1-ac': {c: ['İlk iş paneli açmak. Oyunun altındaki şu düğmeye bas.'], i: [['@0:şu', 'fare', 'panel:panelAc'], ['@0:şu', 'isaret', 'panel:panelAc']]},
    'k1-bolum': {c: ['Soldaki simgelerden scriptler bölümünü seç.'], i: [['@0:scriptler', 'fare', 'panel:bolum/scripts'], ['@0:scriptler', 'isaret', 'panel:bolum/scripts']]},
    'k1-ekle': {c: ['Listenin altındaki ekle düğmesine bas, yeni bir script açalım.'], i: [['@0:ekle', 'fare', 'panel:+'], ['@0:ekle', 'isaret', 'panel:+']]},
    'k1-ad': {c: ['Kutuya merhaba yaz, sonra tamam düğmesine bas.'], i: [['@0:kutuya', 'fare', 'panel:ad'], ['@0:kutuya', 'isaret', 'panel:ad'], ['@0:tamam', 'fare', 'panel:tamam']]},
    'k1-kod': {c: ['Editörün içindekini sil, sonra yandaki kodu olduğu gibi yapıştır.'], i: [['@0:editörün', 'fare', 'editor'], ['@0:yandaki', 'fare', 'metin']]},
    'k1-kaydet': {c: ['Kod yerinde görünüyor. Kaydet düğmesine bas, sunucu da görsün.'], i: [['@0:kaydet', 'fare', 'panel:kaydet'], ['@0:kaydet', 'isaret', 'panel:kaydet']]},
    's1-ad': {c: ['Script açıldı, ama adı merhaba değil. Yeniden adlandır düğmesine bas, hepsi küçük harf olsun.'], i: [['@0:yeniden', 'fare', 'panel:adlandir'], ['@0:yeniden', 'isaret', 'panel:adlandir']]},
    's1-iki': {c: ['Hazır iskelet de kodun içinde kalmış. Editördeki her şeyi seçip sil, sonra yalnız kendi kodunu yapıştır.'], i: [['@0:editördeki', 'fare', 'editor']]},
    's1-baslik': {c: ['Sohbet satırı tamam, başlık satırı eksik kalmış. Kodun altıncı satırını da ekle.'], i: [['@0:altıncı', 'fare', '6:']]},
    's1-goster': {gosteri: true, kurulum: BOS, ortam: KIP, c: [
      ['Paneli açıyorum, ekle düğmesine basıyorum.', null, 0.2], ['Adına merhaba diyorum.', null, 0.2], ['Kodu koyuyorum ve kaydediyorum. Hepsi bu.', null, 0.2],
    ], i: [['@0:paneli', 'panelbas', 'panelAc'], ['@0:ekle', 'panelbas', '+'], ['@1:merhaba', 'panelyaz', 'ad', 'merhaba'], ['@1:diyorum', 'panelbas', 'tamam'], ['@2:kodu', 'kod', KOD], ['@2:kaydediyorum', 'panelbas', 'kaydet']]},
    's2-dogru': {c: ['Harika! Kaydet, çalıştır, bak, düzelt. Bundan sonra hep bu dört adım.'], i: [['@0', 'kutla', 'sohbet']]},
    'k2-yazi': {c: ['Beşinci satırda, tırnakların içindeki cümleyi kendi cümlenle değiştir.'], i: [['@0:beşinci', 'fare', '5:Panelden'], ['@0:beşinci', 'isaret', '5:Panelden çalışan ilk scriptim!']]},
    'k2-calistir': {c: ['Şimdi panelin üstündeki çalıştır düğmesine bas.'], i: [['@0:üstündeki', 'fare', 'panel:calistir'], ['@0:üstündeki', 'isaret', 'panel:calistir']]},
    'k2-kapat': {c: ['Çalıştı, ama yazı panelin arkasında kaldı. Kapat düğmesine bas ve sohbete bak.'], i: [['@0:kapat', 'fare', 'panel:kapat'], ['@0:kapat', 'isaret', 'panel:kapat']]},
    'k2-f6': {c: [['Panel kapandı. Şimdi oyunun altındaki F altı düğmesiyle yeniden çalıştır.', 'Panel kapandı. Şimdi oyunun altındaki ef altı düğmesiyle yeniden çalıştır.']], i: [['@0:oyunun', 'fare', 'panel:f6'], ['@0:oyunun', 'isaret', 'panel:f6']]},
    's2-silindi': {c: ['Sohbete yazan satır silinmiş. O satır kalsın, yalnızca tırnakların içini değiştir.']},
    's2-goster': {gosteri: true, kurulum: MER, ortam: F6, panel: 'scripts/merhaba', c: [
      ['Cümleyi değiştiriyorum ve çalıştırıyorum.', null, 0.2], ['Paneli kapatınca yazım orada. Bir de panelsiz çalıştırıyorum.', null, 0.2],
    ], i: [['@0:cümleyi', 'degistir', 5, 'Panelden çalışan ilk scriptim!', 'Bunu ben yazdım.'], ['@0:çalıştırıyorum', 'panelbas', 'calistir'], ['@1:kapatınca', 'panelkapat'], ['@1:panelsiz', 'panelbas', 'f6']]},
    's3-dogru': {c: ['Doğru! Ekrandaki kod yeni, sunucudaki hâlâ eski. Kaydedince ikisi eşitlenir.']},
    's3-hata': {c: ['Hata olsaydı satır kırmızı olurdu ve altında nedeni yazardı. Bu yazı yalnızca kaydetmeyle ilgili.']},
    's3-silinir': {c: ['Merak etme, panel kapanırken kendisi kaydeder. Hiçbir şey silinmez.']},
    's3-ipucu': {c: ['İki kopya düşün. Biri ekranında, öteki sunucuda. Bu yazı ikisinin aynı olup olmadığını söyler.']},
    's4-dogru': {c: ['İki yanlışı da buldun! Satır numarası, neden, düzeltme. Hep bu sıra.'], i: [['@0', 'kutla', 'editor']]},
    'k4-calistir': {c: ['Hiçbir şeyi değiştirmeden çalıştır düğmesine bas. Bakalım Mappet ne diyecek.'], i: [['@0:çalıştır', 'fare', 'panel:calistir'], ['@0:çalıştır', 'isaret', 'panel:calistir']]},
    'k4-getname': {c: ['İlk yanlış, oyuncunun adını isteyen emirde. Ortasındaki harf büyük olmalı.'], i: [['@0:ilk', 'fare', '5:getname'], ['@0:ilk', 'isaret', '5:getname']]},
    'k4-sendd': {c: ['İkinci yanlış satırın başında. Gönderme emrinde bir harf fazla.'], i: [['@0:satırın', 'fare', '5:sendd'], ['@0:satırın', 'isaret', '5:sendd']]},
    'k4-yeniden': {c: ['İkisini de düzeltmişsin. Bir kez daha çalıştır, sohbete selam gelsin.'], i: [['@0:çalıştır', 'fare', 'panel:calistir'], ['@0:çalıştır', 'isaret', 'panel:calistir']]},
    's4-adsiz': {c: ['Çalıştı, ama selamın içinde oyuncunun adı yok. Adı isteyen emri silme, yalnızca düzelt.'], i: [['@0:adı', 'fare', '5:']]},
    's4-goster': {gosteri: true, kurulum: SEL, ortam: KIP, panel: 'scripts/selam', c: [
      ['Çalıştırıyorum. Oyuncunun adını isteyen emirde ortadaki harf büyük olmalı.', null, 0.3], ['Yeniden çalıştırıyorum. Bu kez gönderme emrinde fazla bir harf çıktı, onu siliyorum.', null, 0.3], ['Üçüncü denemede kırmızı kalmadı.', null, 0.3],
    ], i: [['@0', 'panelbas', 'calistir'], ['@0:emirde', 'degistir', 5, 'getname', 'getName'], ['@1:yeniden', 'panelbas', 'calistir'], ['@1:siliyorum', 'degistir', 5, 'sendd', 'send'], ['@2:üçüncü', 'panelbas', 'calistir']]},
    's5-dogru': {c: ['Hepsi yerini buldu! Artık hangi işi nerede arayacağını biliyorsun.']},
    's5-konusma': {c: ['Karşılıklı konuşmalar için ayrı bir bölüm var, adı da buna benziyor.']},
    's5-gorev': {c: ['Bir hedef ve bir ödül varsa, buna oyunlarda ne denir?']},
    's5-bolge': {c: ['Kasabaya girince diyor. İçine girilen, görünmez bir alan arıyoruz.']},
    's5-olay': {c: ['Sunucuya giriş, herkes için olan genel bir olay. Sunucunun kendi ayarlarına bak.']},
    's5-arayuz': {c: ['Ekrana çizilen menüler, yani oyuncunun gördüğü arayüz. Hangi bölüm olabilir?']},
    's5-log': {c: ['Eski hatalar bir yerde birikir. Yazılan kayıtların durduğu bölümü ara.']},
    's5-guvenlik': {c: ['Kim neye dokunabilir sorusu bir güvenlik sorusudur.']},
    's6-dogru': {c: ['Hepsini gerçek oyunda da yaptın! Artık kendi sunucunda script yazabiliyorsun.']},
  },
  // Gerçek sayfada denenen durumlar (dene/cevap.cjs). Panel işleri sırayla yapılır, son işten sonra gelen cevap beklenir.
  dene: {
    1: [
      ['k1-ac', [['ipucu']]], ['k1-ekle', [['bas', 'panelAc'], ['ipucu']]], ['k1-ad', [['bas', '+'], ['ipucu']]], ['s1-ad', [['yaz', 'ad', 'selam'], ['bas', 'tamam'], ['kod', KOD], ['bas', 'kaydet']]],
      ['s1-dogru', [['bas', 'adlandir'], ['yaz', 'ad', 'merhaba'], ['bas', 'tamam']]],
    ],
    2: [
      ['k2-yazi', [['ipucu']]], ['s2-silindi', [['kod', KOD.filter((x) => !/p\.send\(/.test(x))], ['bas', 'kaydet']]], ['k2-calistir', [['kod', KOD.map((x) => x.replace('Panelden çalışan ilk scriptim!', 'Kendi yazım'))], ['ipucu']]],
      ['k2-kapat', [['bas', 'calistir'], ['ipucu']]], ['k2-f6', [['bas', 'kapat'], ['ipucu']]], ['s2-dogru', [['bas', 'f6']]],
    ],
    3: [['s3-hata', 1], ['s3-silinir', 2], ['s3-dogru', 0]],
    4: [
      ['k4-calistir', [['ipucu']]], ['harf', [['bas', 'calistir']]], ['k4-getname', [['ipucu']]], ['taninmadi', [['kod', BOZUK.map((x) => x.replace('getname', 'getName'))], ['bas', 'calistir']]],
      ['k4-sendd', [['ipucu']]], ['s4-adsiz', [['kod', [...KOD.slice(0, 4), '    p.send("§eSelam!");', '}']], ['bas', 'calistir']]], ['s4-dogru', [['kod', SAGLAM], ['bas', 'calistir']]],
    ],
  },
});
