// Her derste kullanılan cevaplar. Anahtarlar yönetmenin tanı kodlarıyla aynıdır (src/tani.ts).
// $yer: hatanın editördeki yeri. Aynı anahtarın -2, -3'ü sırayla söylenir ki kendini tekrar etmesin.
const YER = [['@0', 'isaret', '$yer']];
export default {
  slug: 'ortak',
  tepki: {
    // Doğru
    'dogru': {c: ['İşte bu kadar, çalıştı!']},
    'dogru-2': {c: ['Harika, tam istediğimiz gibi oldu.']},
    'dogru-3': {c: ['Güzel, bunu da hallettin.']},
    'dogru-4': {c: ['Evet, doğru. Devam edelim.']},
    'duzelttin': {c: ['Gördün mü, hatayı bulup kendin düzelttin. Kod yazmanın yarısı budur.']},
    'baska': {c: ['Benimkinden farklı yazdın ama o da çalışıyor. Kodda çoğu zaman tek bir doğru yol yoktur.']},
    // Yazım hataları
    'tirnak': {c: ['Kırmızı bir hata çıktı, telaşlanma. Bir tırnak eksik kalmış.', 'Yazının başında da sonunda da tırnak olmalı. İşaretlediğim satıra bak.'], i: YER},
    'egik': {c: ['Tırnakların eğik duruyor. Başka bir yerden kopyalanınca böyle olur.', 'Onları silip klavyenden düz tırnak yaz.'], i: YER},
    'disarida': {c: ['Yazdığın cümle tırnakların dışında kalmış, Mappet onu emir sanıyor.', 'Cümleni iki tırnağın arasına al.'], i: YER},
    'parantez': {c: ['Bir parantez eksik kalmış. Açtığın her parantezin kapanması gerekir.', 'İşaretlediğim satıra bak.'], i: YER},
    'suslu': {c: ['Süslü parantezlerden biri eksik. Baştaki işi açar, en sondaki kapatır.', 'İkisi de yerinde mi, bir bak.'], i: YER},
    'fazla': {c: ['Burada fazladan bir işaret kalmış. İşaretlediğim yere bak ve fazla olanı sil.'], i: YER},
    'nokta': {c: ['Bir nokta eksik. Nokta, kutudakine şunu yap demektir, onsuz emir yerine ulaşmaz.'], i: YER},
    'harf': {c: ['Neredeyse oldu, yalnızca büyük ve küçük harf karışmış.', 'Mappet için bunlar farklı harflerdir. İşaretlediğim kelimeyi düzelt.'], i: YER},
    'taninmadi': {c: ['Mappet bu kelimeyi tanımadı. Büyük ihtimalle bir harf eksik ya da fazla.', 'İşaretlediğim yeri yavaşça oku ve düzelt.'], i: YER},
    'hata': {c: ['Bir hata çıktı ama sorun değil, hatalar sana nereye bakacağını söyler.', 'İşaretlediğim satırı ilk haliyle karşılaştır.'], i: YER},
    // Kod çalışıyor, görev tamam değil
    'degismedi': {c: ['Kod hâlâ ilk haliyle duruyor. İstenen değişikliği yap, sonra yeniden çalıştır.'], i: YER},
    'yorumda': {c: ['Yazdığın satırın başında hâlâ iki eğik çizgi var. Onları silmezsen Mappet bu satırı not sanıp atlar.'], i: YER},
    'bos': {c: ['Editör boş kalmış. Baştaki kodu geri istersen başa al düğmesine bas.'], i: [['@0:başa', 'fare', 'basaal']]},
    'mainyok': {c: ['Kodun başındaki iş tanımı kaybolmuş. Mappet main adını arar ve bulamayınca hiçbir satırı çalıştırmaz.', 'Başa al düğmesi hazır kodu geri getirir.'].map((x, i) => i ? x : [x, x.replace('main', 'meyn')]), i: [['@1', 'fare', 'basaal']]},
    'hicsohbet': {c: ['Kod çalıştı ama sohbete hiçbir şey gelmedi. Gönderme satırın yerinde mi, bir bak.'], i: [...YER, ['@0:sohbete', 'fare', 'sohbet']]},
    'sonsuz': {c: ['Bu kod hiç bitmeyen bir döngüye girdi, o yüzden durdurdum. Merak etme, bir şey bozulmadı.', 'Döngünün ne zaman duracağını söyleyen kısma bak.'], i: [['@1', 'isaret', '$yer']]},
    'eksik': {c: ['Kod çalıştı ama görev daha tamamlanmadı. Kırmızı kalan maddeye bak, ne eksik onu söylüyor.'], i: [['@0:kırmızı', 'fare', 'gorev']]},
    'tekrar': {c: ['Aynı yerde takıldık, herkese olur. İstersen ben göstereyim, sonra aynısını sen yaparsın.'], i: [...YER, ['@0:göstereyim', 'fare', 'goster']]},
    // Takılınca
    'bosta': {c: ['Acelemiz yok, buradayım. Hazır olunca devam ederiz.']},
    'bosta-3': {c: ['Takıldıysan hiç sorun değil. İstersen ben yapayım, sen izle, sonra aynısını sen yaparsın.'], i: [['@0:ben', 'fare', 'goster']]},
    'calistirmadi': {c: ['Kodu yazdın, geriye çalıştır düğmesine basmak kaldı.'], i: [['@0:çalıştır', 'fare', 'calistir']]},
    'simdisen': {c: ['Şimdi aynısını sen yap. Kendi kodun bıraktığın gibi duruyor.']},
    'atladi': {c: ['Tamam, bu adımı geçiyoruz. İstediğin zaman geri dönebilirsin.']},
    'devam': {c: ['Tekrar hoş geldin. Kaldığımız yerden devam edelim.']},
    // Taşıma soruları
    'tasi-yanlis': {c: ['Onun yeri orası değil. Bir daha düşün, hangi işe yarıyordu?']},
    'tasi-yanlis-2': {c: ['Bu kutuya uymadı. Ötekilere de bir bak.']},
    'tasi-ipucu': {c: ['İşaretlediğim parçayı seç, sonra doğru bulduğun kutuya dokun.']},
    'yanlis': {c: ['Bu değil ama sorun yok. Bir daha düşün, sonra başka birini dene.']},
  },
};
