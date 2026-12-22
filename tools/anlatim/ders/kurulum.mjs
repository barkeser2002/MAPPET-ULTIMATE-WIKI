// 10. ders: Mappet'i kendi bilgisayarına kurmak. Kod yazılmaz: taşıma, soru ve yapılacaklar listesi. Biçim: ../OKU.md
import {GIRIS, K, KOY3, OZET, ders} from './sahne/arac.mjs';
const G = {gosteri: true, kurulum: {scripts: {}}, ortam: {kip: 1}}, T = {...G, duzen: 'tahta'};
const ILK = K('p.send("Merhaba " + p.getName() + "!");');
/** Kuledeki bir parça: ad, renk, yer, geldiği an, yanındaki açıklama */
const KAT = (yazi, r, y, an, not, kay) => [{t: 'kod', x: 190, y, w: 700, punto: 66, an, r, satirlar: [yazi], kay}, {t: 'etiket', x: 920, y: y + 82, yer: 'sag', yazi: not, an, r, son: '@3-6', punto: 50}];
/** Klasöre uçan mod dosyası: ad, yer, uçtuğu an, klasördeki yeri */
const DOSYA = (yazi, y, an, hedef) => ({t: 'kod', x: 110, y, w: 900, punto: 48, an: 4, r: 'mavi', satirlar: [yazi], kay: [[an, 1210, hedef - y * 0.45, 0.45]]});

export default ders({
  slug: 'kurulum', no: 10, seviye: 'kolay', baslik: 'Mappet’i bilgisayarına kur',
  akis: [
    // ---- Bana sonucu göster ----
    {ad: 'sonuc', kisim: 'sonuc', bolum: 'Sonucu gör', ...G, adim: 6, duzen: 'oyun', on: 0.9, art: 0.5, c: [
      'Bu dersin sonunda kendi oyununda eşittir tuşuna basacaksın, karşına Mappet paneli gelecek.',
    ], perde: {gorsel: [{t: 'tus', x: 960, y: 420, boy: 300, yazi: '=', gir: '@0:kendi', goster: '@0:kendi', bas: '@0:basacaksın', gizle: '@0:karşına'}]}, i: [['@0:eşittir', 'fare', 'panel:panelAc'], ['@0:karşına', 'panelbas', 'panelAc'], ['@0:paneli', 'fare', 'panel:bolum/scripts']]},
    {ad: 'sonuc2', kisim: 'sonuc', gosteri: true, adim: 6, kod: ILK, duzen: 'oyun', on: 0.3, art: 1, c: [
      'Solda tarayıcıda yazdığın kod var, sağda oyundaki panel. Aynı kod orada da çalışacak!',
    ], perde: {gorsel: [
      {t: 'panel', script: -99, ekle: [-99, -99, -90], dosya: 'merhaba', calistirGor: true, calistir: '@0:aynı', kapa: '@0:orada'}, {t: 'editor', x: 250, y: 170, w: 1090, h: 726, dosya: 'merhaba.js', kod: ILK, gizle: '@0:orada'},
      {t: 'fare', duraklar: [['@0', 900, 640], ['@0:aynı', 1302, 112, true]], son: '@0:orada'},
    ]}, i: [['@0:solda', 'odak', [5]], ['@0:sağda', 'odak', null], ['@0:çalışacak', 'sohbet', 'Merhaba Oyuncu!'], ['@0:çalışacak+8', 'kutla', 'sohbet']]},
    // ---- Bana anlat, nasıl yapıldı ----
    {ad: 'giris', bolum: 'Başlarken', ...T, adim: 1, on: 0.7, art: 0.5, c: [
      'Bugün kod yok, kurulum var. Birkaç dosyayı doğru yere koymak, hepsi bu.',
      'Dört parçayı tanıyacak, hata ekranını okuyacak ve rahatça deneme yapacağın bir dünya açacaksın.',
      'Bilgisayarın yanında değilse sorun yok. Dersi bitir, kurulumu sonra yaparsın.',
    ], perde: {gorsel: GIRIS(10, 'Kolay', 'Mappet’i bilgisayarına kur', [['Dört parça', '@1:dört'], ['Dosyaların yeri', '@1:tanıyacak'], ['Hata ekranını okumak', '@1:hata'], ['Deneme dünyası', '@1:rahatça']])}},
    {ad: 'parcalar', bolum: 'Dört parça', ...T, adim: 1, on: 0.6, art: 0.8, c: [
      'Mappet tek başına çalışmaz. Üst üste duran dört parçalık bir kule düşün.',
      ['En altta Forge var, oyuna mod yüklemeyi o öğretir. Üstündeki McLib, ötekilerin ortak malzemesini taşır.', 'En altta Forc var, oyuna mod yüklemeyi o öğretir. Üstündeki Mek Lib, ötekilerin ortak malzemesini taşır.'],
      ['Metamorph görünüm değiştirir. En tepede de Mappet, yani panel ve scriptler.', 'Metamorf görünüm değiştirir. En tepede de Mappet, yani panel ve scriptler.'],
      'Aradan birini çekersen kule yıkılır. Oyun hiç açılmaz.',
    ], perde: {gorsel: [
      ...KAT('Forge', 'turuncu', 750, '@1:altta', 'mod yüklemeyi öğretir'),
      ...KAT('McLib', 'mavi', 560, '@1:mclib', 'ortak malzemeyi taşır', [['@3:çekersen', -1100, 0]]),
      ...KAT('Metamorph', 'mor', 370, '@2', 'görünüm değiştirir', [['@3:kule', 120, 900]]),
      ...KAT('Mappet', 'yesil', 180, 4, 'panel ve scriptler', [['@3:kule+4', 260, 1100]]).map((k) => (k.t === 'etiket' ? {...k, an: '@2:panel'} : k)),
      {t: 'buyuk', x: 940, w: 860, y: 330, yazi: '4 parça', punto: 150, an: '@0:dört', son: '@1-6'}, {t: 'buyuk', x: 940, w: 860, y: 420, yazi: 'Oyun açılmaz', punto: 120, r: 'pembe', an: '@3:oyun'},
    ]}},
    {ad: 'morph', ...T, adim: 1, on: 0.4, art: 0.8, c: [
      'Görünüm değiştirmek ne demek? Ece köyde duruyor.',
      ['Şimdi bir kurda dönüşüyor. Adına morph denir, içindeki yine Ece.', 'Şimdi bir kurda dönüşüyor. Adına morf denir, içindeki yine Ece.'],
      ['Mappet de NPC dediğimiz oyun karakterlerini bununla çizer.', 'Mappet de en pi si dediğimiz oyun karakterlerini bununla çizer.'],
    ], perde: {gorsel: [
      {t: 'oyun', x: 360, y: 90, w: 1200, h: 800, ad: 'Köy', olcek: 1.4, bak: [[0, 0.3, 3, -8, 5]], canlilar: [{tur: 'player', x: 1, z: 7, yon: 172, bit: '@1:dönüşüyor'}, {tur: 'wolf', x: 1, z: 7, yon: 150, bas: '@1:dönüşüyor'}, ...KOY3.slice(1)], parcacik: [['@1:dönüşüyor', 'cloud', 1, 65, 7, 26, 0.6, 0.05]]},
      {t: 'etiket', x: 860, y: 330, yazi: 'Ece', an: 6, r: 'mavi', son: '@1:dönüşüyor-4'}, {t: 'etiket', x: 860, y: 330, yazi: 'yine Ece', an: '@1:içindeki', r: 'mavi'},
    ]}},
    {ad: 'sira1', gorev: 1, duzen: 'soru', c: ['Sıra sende. Bir iş seç, sonra o işi yapan parçanın kutusuna dokun.'], i: [['@0:iş', 'fare', 'parca-0'], ['@0:iş', 'isaret', 'parca-0'], ['@0:kutusuna', 'fare', 'kutu-0']]},
    {ad: 'ad', bolum: 'Dosyanın adını oku', ...T, adim: 2, on: 0.6, art: 0.8, c: [
      'İndirdiğin dosyanın adı, sana ne olduğunu söyler. Başta modun adı var, sonra modun kendi sürümü.',
      ['Sondaki ise Minecraft sürümü. Bizde hep 1.12.2 olmalı.', 'Sondaki ise Minecraft sürümü. Bizde hep, bir on iki iki, olmalı.'],
      'Başka sürüm için yapılmış dosyayı oyunun açamaz. Adı aynı olsa bile.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 160, y: 250, w: 1600, punto: 92, gir: 2, parcalar: [['metamorph', 'modun adı', '@0:modun', 'mor'], ['-'], ['1.3.1', 'modun sürümü', '@0:kendi', 'mavi', 'ust'], ['-'], ['1.12.2', 'Minecraft sürümü', '@1:minecraft', 'yesil'], ['.jar']]},
      {t: 'duzelt', x: 510, y: 660, w: 900, baslik: 'Dosya adının sonu', yanlis: '1.20.1', dogru: '1.12.2', an: '@2:başka', duzelt: '@2:açamaz', punto: 60},
    ]}},
    {ad: 'forge', bolum: 'Forge kurulur', ...T, adim: 2, on: 0.6, art: 0.8, c: [
      ['Forge bir kurulum programıdır. Çift tıkla, Install client seçiliyken onayla.', 'Forc bir kurulum programıdır. Çift tıkla, instol klayınt seçiliyken onayla.'],
      ['Çift tıklayınca açılmıyorsa Java 8 kur, sonra yeniden dene.', 'Çift tıklayınca açılmıyorsa Cava sekiz kur, sonra yeniden dene.'],
      ['Başlatıcıda forge profilini seç, oyunu bir kez aç ve kapat. Mods klasörü işte o zaman oluşur.', 'Başlatıcıda forc profilini seç, oyunu bir kez aç ve kapat. Mods klasörü işte o zaman oluşur.'],
    ], perde: {gorsel: [
      {t: 'kagit', x: 130, y: 170, w: 860, baslik: 'Forge', gir: 2, isler: [['Çift tıkla', '@0:çift'], ['Install client, onayla', '@0:client'], ['forge profilini seç', '@2:profilini'], ['Bir kez aç, kapat', '@2:bir']]},
      {t: 'buyuk', x: 1060, w: 780, y: 230, yazi: 'Açılmıyor mu?', punto: 80, an: '@1', alt: 'Java 8 kur', altAn: '@1:java', son: '@2-6'}, {t: 'kutu', x: 1260, y: 260, boy: 380, ad: 'mods', deger: [], r: 'yesil', gir: '@2:mods', goster: '@2:mods', not: 'yeni klasör'},
    ]}},
    {ad: 'mods', bolum: 'Modlar konur', ...T, adim: 2, on: 0.5, art: 0.8, c: [
      'Modlar ise kurulmaz, klasöre konur. Üç dosyayı olduğu gibi içine bırak.',
      'İçini açma, adını değiştirme.',
    ], perde: {gorsel: [
      DOSYA('mclib-2.4.2-1.12.2.jar', 200, '@0:üç', 560), DOSYA('metamorph-1.3.1-1.12.2.jar', 380, '@0:olduğu', 495), DOSYA('mappet-1.12.2.jar', 560, '@0:içine', 430),
      {t: 'kutu', x: 1230, y: 350, boy: 460, ad: 'mods', deger: [], r: 'yesil'},
      {t: 'buyuk', x: 110, w: 900, y: 330, yazi: 'İçini açma', punto: 100, an: '@1'}, {t: 'buyuk', x: 110, w: 900, y: 500, yazi: 'Adını değiştirme', punto: 100, an: '@1:adını'},
    ]}},
    {ad: 'klasor', ...T, adim: 2, on: 0.4, art: 0.8, c: [
      ['Klasörü bulmanın kısa yolu, Windows ve R tuşlarına birlikte basıp bu adresi yazmak.', 'Klasörü bulmanın kısa yolu, Vindovs ve Re tuşlarına birlikte basıp bu adresi yazmak.'],
      'Ya da başlatıcıda Kurulumlar bölümüne gir, profilin yanındaki klasör simgesine tıkla.',
    ], perde: {gorsel: [
      {t: 'tus', x: 770, y: 270, boy: 260, yazi: 'Win', gir: 2, bas: '@0:birlikte'}, {t: 'buyuk', x: 900, w: 120, y: 200, yazi: '+', punto: 110, an: 4}, {t: 'tus', x: 1150, y: 270, boy: 260, yazi: 'R', gir: 6, bas: '@0:birlikte'},
      {t: 'kod', x: 410, y: 500, w: 1100, punto: 60, an: '@0:adresi', r: 'yesil', satirlar: ['%appdata%\\.minecraft\\mods']},
      {t: 'maddeler', x: 410, y: 720, w: 1300, punto: 58, an: '@1', r: 'mavi', simge: 'kup', maddeler: [['Başlatıcı, Kurulumlar', '@1:kurulumlar'], ['Profilin yanındaki klasör', '@1:profilin']]},
    ]}},
    {ad: 'sira2', gorev: 2, duzen: 'soru', on: 0.4, c: ['Sıra sende. Altı dosya indirdin, her birini doğru yere koy.', 'Dikkatli bak, aralarında hiç işe yaramayanlar da var.'], i: [['@0:altı', 'fare', 'parca-0'], ['@0:doğru', 'fare', 'kutu-0']]},
    {ad: 'surum', bolum: 'Hangi Mappet?', ...T, adim: 3, on: 0.6, art: 0.8, c: [
      'İki Mappet var. Biri herkese açık, internetten inen sürüm. Öteki yeni sürüm, onu sunucunun sahibinden alırsın.',
      'Kurs yenisini anlatır. Eskisinde script dersleri yine çalışır, panelin görünüşü biraz farklıdır.',
      'Bir sunucuya gireceksen, sendeki dosya oradakiyle aynı sürüm olmalı.',
    ], perde: {gorsel: [
      {t: 'buyuk', x: 130, w: 800, y: 230, yazi: '0.7', punto: 240, kod: true, r: 'mavi', an: 4, alt: 'herkese açık', altAn: '@0:herkese', son: '@2-6'}, {t: 'buyuk', x: 990, w: 800, y: 230, yazi: '1.3', punto: 240, kod: true, r: 'yesil', an: '@0:öteki', alt: 'sunucunun sahibinden', altAn: '@0:sunucunun', son: '@2-6'},
      {t: 'buyuk', x: 990, w: 800, y: 660, yazi: 'Kurs bunu anlatır', punto: 70, an: '@1', son: '@2-6'}, {t: 'buyuk', x: 130, w: 800, y: 660, yazi: 'Script dersleri çalışır', punto: 70, an: '@1:script', son: '@2-6'},
      {t: 'kutu', x: 390, y: 220, boy: 400, ad: 'Sen', r: 'mavi', gir: '@2', goster: '@2', deger: [['@2:sendeki', '1.3']]}, {t: 'kutu', x: 1130, y: 220, boy: 400, ad: 'Sunucu', r: 'yesil', gir: '@2', goster: '@2', deger: [['@2:oradakiyle', '1.3']]},
      {t: 'buyuk', x: 810, w: 300, y: 400, yazi: '=', punto: 180, an: '@2:aynı'},
    ]}},
    {ad: 'soru3', soru: 3, duzen: 'soru', on: 0.5, c: ['Kısa bir soru. Arkadaşının sunucusunda yeni sürüm var, sen eskisini indirdin. Ne olur?']},
    {ad: 'hata', bolum: 'Hata ekranını oku', ...T, adim: 4, on: 0.6, art: 0.9, c: [
      ['Oyun açılırken durup İngilizce bir liste gösterirse korkma. Forge sana eksiğini söylüyor.', 'Oyun açılırken durup İngilizce bir liste gösterirse korkma. Forc sana eksiğini söylüyor.'],
      'Hep aynı üç şeyi yazar. Hangi mod istiyor, ne istiyor, sende ne var.',
      ['Şu son sözcük missing, yok demektir. Burada dur ve yanındaki ada bak.', 'Şu son sözcük, mising, yok demektir. Burada dur ve yanındaki ada bak.'],
    ], perde: {gorsel: [
      {t: 'kod', x: 90, y: 190, w: 1210, punto: 46, an: 4, r: 'pembe', satirlar: ['Mappet  (mappet)']}, {t: 'kod', x: 90, y: 340, w: 1210, punto: 46, an: 8, r: 'pembe', satirlar: ['   requires   metamorph   1.3.1 or above']}, {t: 'kod', x: 90, y: 490, w: 1210, punto: 46, an: 12, r: 'pembe', satirlar: ['   you have   metamorph   missing']},
      {t: 'etiket', x: 1310, y: 248, yer: 'sag', yazi: 'Hangi mod?', an: '@1:hangi', r: 'mavi'}, {t: 'etiket', x: 1310, y: 398, yer: 'sag', yazi: 'Ne istiyor?', an: '@1:ne', r: 'sari'}, {t: 'etiket', x: 1310, y: 548, yer: 'sag', yazi: 'Sende ne var?', an: '@1:sende', r: 'yesil'},
      {t: 'buyuk', y: 730, yazi: 'missing = yok', punto: 110, r: 'pembe', an: '@2:missing'},
    ]}},
    {ad: 'soru4', soru: 4, duzen: 'soru', on: 0.4, c: ['Şimdi sıra sende. Bu ekranı gören kişi ne yapmalı?']},
    {ad: 'dunya', bolum: 'Deneme dünyası', ...T, adim: 5, on: 0.6, art: 0.8, c: [
      'Emek verdiğin, sevdiğin dünyada asla deneme yapma.',
      'Kurs için ayrı, boş bir dünya aç. Yaratıcı modda, hileleri açık, süper düz olsun.',
    ], perde: {gorsel: [
      {t: 'oyun', x: 110, y: 150, w: 800, h: 660, ad: 'Sevdiğin dünya', olcek: 1.1, bak: [[0, 0.3, 3, -8, 5]], canlilar: KOY3}, {t: 'buyuk', x: 110, w: 800, y: 840, yazi: 'Burada deneme yok', punto: 70, r: 'pembe', an: '@0:asla'},
      {t: 'kagit', x: 1010, y: 220, w: 780, baslik: 'Deneme dünyası', gir: '@1', goster: '@1', isler: [['Mod: Yaratıcı', '@1:yaratıcı'], ['Hileler: açık', '@1:hileleri'], ['Dünya: süper düz', '@1:süper']]},
    ]}},
    {ad: 'ac', ...G, adim: 5, duzen: 'oyun', on: 0.6, art: 0.7, c: [
      'Dünya açılınca eşittir tuşuna bas.',
      ['Panel geldiyse kurulum bitti! Soldaki simgeleri sıradaki derste gezeceğiz.', null, 0.3],
      ['Panel yalnız yetkili olana açılır. Kendi dünyanda yetki, hilelerin açık olması demektir.', null, 0.2],
    ], perde: {gorsel: [{t: 'tus', x: 960, y: 420, boy: 300, yazi: '=', gir: '@0:eşittir', goster: '@0:eşittir', bas: '@0:bas', gizle: '@0!'}]}, i: [['@0:bas', 'fare', 'panel:panelAc'], ['@1', 'panelbas', 'panelAc'], ['@1:bitti', 'kutla', 'panel:bolum/scripts'], ['@1:soldaki', 'fare', 'panel:bolum/quests'], ['@2:kendi', 'fare', 'panel:kapat'], ['@2:hilelerin', 'panelkapat']]},
    {ad: 'soru5', soru: 5, duzen: 'soru', on: 0.4, c: ['Son soru. Eşittir tuşuna bastın, hiçbir şey olmadı. İlk hangi ikisine bakarsın?']},
    {ad: 'dosyalar', bolum: 'Scriptlerin nerede durur?', ...T, adim: 6, on: 0.6, art: 0.8, c: [
      'Yazdığın scriptler, dünyanın kendi klasöründe dosya olarak durur.',
      'Oyun kapalıyken dünya klasörünü kopyala, adına tarih ekle. İşte yedeğin.',
      'Bir gün bir şey bozulursa, sağlam kopyan hazır olur.',
    ], perde: {gorsel: [
      {t: 'parcali', x: 130, y: 220, w: 1660, punto: 84, gir: 2, parcalar: [['saves/'], ['denemem/', 'senin dünyan', '@0:dünyanın', 'sari'], ['mappet/'], ['scripts', 'yazdıkların', '@0:dosya', 'yesil', 'ust']]},
      {t: 'kod', x: 200, y: 660, w: 640, punto: 60, an: '@1:dünya', r: 'sari', satirlar: ['denemem']}, {t: 'kod', x: 200, y: 660, w: 640, punto: 60, an: '@1:kopyala', r: 'yesil', satirlar: ['denemem'], kay: [['@1:kopyala', 780, 0]], son: '@1:tarih'}, {t: 'kod', x: 980, y: 660, w: 740, punto: 60, an: '@1:tarih', r: 'yesil', satirlar: ['denemem 14 Mart']},
    ]}},
    {ad: 'sira6', bolum: 'Kendi oyununda yap', gorev: 6, duzen: 'soru', on: 0.5, c: [
      'Şimdi hepsini kendi bilgisayarında yap. Listeyi yukarıdan aşağı uygula, biten işi işaretle.',
      'İşaretlerin burada saklanır, yarın kaldığın yerden sürersin. Bilgisayarın yanında değilse bu adımı geç, sonra dönersin.',
    ], i: [['@0:listeyi', 'fare', 'madde-0'], ['@0:işaretle', 'isaret', 'madde-0']]},
    {ad: 'ozet', bolum: 'Toparlayalım', ...T, adim: 6, on: 0.6, art: 1.2, c: [
      ['Toparlayalım. Forge kurulur, üç mod klasöre konur.', 'Toparlayalım. Forc kurulur, üç mod klasöre konur.'],
      'Hepsinin Minecraft sürümü aynı olmalı.',
      'Hata ekranı, eksik olanı adıyla söyler.',
      'Denemeler ayrı dünyada yapılır, eşittir tuşu da paneli açar.',
    ], perde: {gorsel: OZET([['Forge kurulur, modlar konur.', '@0:forge'], ['Hepsi 1.12.2 için.', '@1'], ['Hata ekranı eksiği söyler.', '@2'], ['Ayrı dünya, hileler açık.', '@3'], ['= paneli açar.', '@3:eşittir']])}},
    {ad: 'son', bitis: true, duzen: 'oyun', art: 1, c: ['Artık gerçek oyuna hazırsın, eline sağlık! Sıradaki derste paneli gezip ilk gerçek scriptini yazacaksın.'], i: [['@0:eline', 'kutla', 'oyun']]},
  ],
  gorevler: {
    1: {dogru: ['s1-dogru'], tasi: {0: 's1-panel', 1: 's1-klasor', 2: 's1-ejder', 3: 's1-ortak'}},
    2: {dogru: ['s2-dogru'], tasi: {0: 's2-installer', 1: 's2-mclib', 2: 's2-metamorph', 3: 's2-mappet', 4: 's2-surum', 5: 's2-acik'}},
    3: {soru: ['s3-dogru', 's3-girerim', 's3-gunceller'], ipucu: ['s3-ipucu']},
    4: {soru: ['s4-dogru', 's4-mappet', 's4-bastan'], ipucu: ['s4-ipucu']},
    5: {soru: ['s5-dogru', 's5-kart', 's5-forge'], ipucu: ['s5-ipucu']},
    6: {dogru: ['s6-dogru']},
  },
  tepki: {
    's1-dogru': {c: ['Kule tamam! Hangi parçanın ne işe yaradığını artık biliyorsun.']},
    's1-panel': {c: ['Paneli ve scriptleri getiren parça, kulenin en tepesindeydi.']},
    's1-klasor': {c: ['Klasöre bakıp modları oyuna yükleyen bir parça arıyoruz. Bütün kule onun üstünde duruyordu.']},
    's1-ejder': {c: [['Ejderhaya dönüşmek, görünüm değiştirmektir. Ece kurda dönüşünce buna ne demiştik?', null]]},
    's1-ortak': {c: ['Öteki iki mod diyor. Kendisi bir şey yapmayan, ötekilere malzeme taşıyan parçayı düşün.']},
    's2-dogru': {c: ['Hepsi yerinde! Bir kurulum, üç mod, iki de işe yaramayan dosya.']},
    's2-installer': {c: [['Adında installer yazıyor, kurulum programı demek. Bir kurulum programıyla ne yapılır?', 'Adında instolır yazıyor, kurulum programı demek. Bir kurulum programıyla ne yapılır?']]},
    's2-mclib': {c: ['Bu bir mod, sondaki sürüm de bizimki. Modlar kurulmaz, bir klasöre konur.']},
    's2-metamorph': {c: [['İki Metamorph dosyası var. Bunun sonundaki Minecraft sürümüne bak, bizimki.', 'İki Metamorf dosyası var. Bunun sonundaki Minecraft sürümüne bak, bizimki.']]},
    's2-mappet': {c: ['Sürümü doğru, içi de açılmamış. Öteki modlar nereye gidiyorsa bu da oraya.']},
    's2-surum': {c: ['Adının sonuna iyi bak. Biz hangi Minecraft sürümünü kullanıyoruz?']},
    's2-acik': {c: [['Bu bir dosya değil, içi açılmış bir klasör. Forge ona bakmaz.', 'Bu bir dosya değil, içi açılmış bir klasör. Forc ona bakmaz.']]},
    's3-dogru': {c: ['Doğru! Aynı modun iki ayrı sürümü birbirini anlamaz. Dosyayı arkadaşından iste.']},
    's3-girerim': {c: [['Keşke öyle olsa. Forge girişte sürümleri karşılaştırır, uymuyorsa içeri almaz.', 'Keşke öyle olsa. Forc girişte sürümleri karşılaştırır, uymuyorsa içeri almaz.']]},
    's3-gunceller': {c: ['Minecraft modları kendisi güncellemez. Dosyayı her zaman sen değiştirirsin.']},
    's3-ipucu': {c: ['Az önceki iki kutuyu düşün. Sendeki ile sunucudaki aynı sayı mı?']},
    's4-dogru': {c: ['Tam isabet! İsteyen başka, eksik olan başka. Tek dosyayı koyman yeter.']},
    's4-mappet': {c: ['Mappet yerinde duruyor, eksiğini söyleyen de o. Son satırdaki ada bak.']},
    's4-bastan': {c: ['O kadar uzağa gitme. Oyun sağlam, yalnız bir mod dosyası eksik.']},
    's4-ipucu': {c: ['İlk satır isteyeni yazar. Son satır ise sende olmayanı.']},
    's5-dogru': {c: ['Evet! Yetkin yoksa panel açılmaz. Tuşu başka bir mod kaptıysa, kontrollerde kırmızı görünür.']},
    's5-kart': {c: ['Panel ekran kartına da internete de bakmaz. Paneli kimin açabildiğini düşün.']},
    's5-forge': {c: [['Oyun açıldıysa Forge çalışıyordur. Dünyanın ayarını ve bastığın tuşu düşün.', 'Oyun açıldıysa Forc çalışıyordur. Dünyanın ayarını ve bastığın tuşu düşün.']]},
    's5-ipucu': {c: ['Panel yalnız yetkili olana açılıyordu. Bir de, o tuşu başka bir mod kullanıyor olabilir mi?']},
    's6-dogru': {c: ['Kurulum tamam, yedeğin de hazır! Artık kendi oyununda script çalıştırabilirsin.']},
  },
  dene: {
    3: [['s3-girerim', 1], ['s3-gunceller', 2], ['s3-dogru', 0]],
    4: [['s4-mappet', 1], ['s4-bastan', 2], ['s4-dogru', 0]],
    5: [['s5-kart', 1], ['s5-forge', 2], ['s5-dogru', 0]],
  },
});
