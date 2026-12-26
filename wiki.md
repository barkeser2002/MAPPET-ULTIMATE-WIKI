# MAPPET ULTIMATE WIKI

Minecraft 1.12.2 Mappet modunda script yazmak için Türkçe bilgi bankasının ana sayfası. Wiki'deki her sayfaya buradan gidilir.

## Nereden başlamalı

- **Hiç kod yazmadım:** [Bootcamp](bootcamp/index.md) ile başla. Tarayıcıda kod yazarak ilerlenen kurs, kurulum gerekmez. Yazılı olarak çalışmak istersen aynı konular [ilk adımlar](calismalar/ilk-adimlar/index.md) derslerinde A1'den A12'ye sıralı.
- **Kod biliyorum, Mappet'i öğreneceğim:** [Temeller](rehberler/temeller/index.md) rehberini oku, sonra [başlangıç çalışmalarına](calismalar/baslangic/index.md) geç. Bilmediğin terim için [sözlük](sozluk/index.md).
- **Script yazıyorum:** işini [yapmak istediğin iş](#yapmak-istediğin-iş) tablosunda bul; her satır rehberi, hazır örnekleri, benzer gerçek scriptleri ve kopya kâğıdını gösterir.
- **Bir şey arıyorum:** yöntem, hata mesajı, komut ya da ses adı için [aradığın bilgi](#aradığın-bilgi) tablosuna bak.
- **Scriptim çalışmıyor:** [script çalışmıyor](sss/script-calismiyor.md) sayfasından başla, sonra [hata mesajları](sss/hata-mesajlari.md).

### Yapmak istediğin iş

| Yapmak istediğin | Rehber | Hazır örnek | Gerçek scriptler | Açık tut |
|---|---|---|---|---|
| Hiç kod bilmeden başlamak | [Bootcamp](bootcamp/index.md), [İlk adımlar](calismalar/ilk-adimlar/index.md) | [Başlangıç örnekleri](ornekler/index.md) | - | [JavaScript temelleri](kopya-kagidi/javascript-temelleri.md), [Sözlük](sozluk/index.md) |
| İlk scripti yazmak, tetikleyiciye bağlamak | [Temeller](rehberler/temeller/index.md) | [Başlangıç örnekleri](ornekler/index.md) | [Yönetim ve yardımcı araçlar](#yönetim-ve-yardımcı-araçlar) | [Olay nesnesi](kopya-kagidi/olay-nesnesi.md), [Tetikleyiciler](kopya-kagidi/tetikleyiciler.md) |
| Menü, panel ya da HUD yapmak | [Arayüz](rehberler/arayuz/index.md), [Grafik](rehberler/grafik/index.md) | [Arayüz ve mini oyun](ornekler/arayuz-minioyun/index.md) | [Rol yapma sistemleri ve paneller](#rol-yapma-sistemleri-ve-paneller) | [Arayüz](kopya-kagidi/arayuz.md) |
| AthenaRP istemcisinde özel tuval çizmek | [Athena UI](rehberler/athena-arayuz/index.md) | [Arayüz ve mini oyun](ornekler/arayuz-minioyun/index.md) | - | [Athena UI](kopya-kagidi/athena-ui.md) |
| Saldırı ya da yetenek yazmak | [Hedef bulma](rehberler/hedefleme/index.md), [Hasar](rehberler/hasar/index.md), [Efektler](rehberler/efektler/index.md) | [Güç ve efekt](ornekler/guc-efekt/index.md) | [Güç setleri ve saldırılar](#güç-setleri-ve-saldırılar) | [Efekt adları](kopya-kagidi/efekt-adlari.md) |
| Yeteneği bir eşyaya bağlamak | [Scriptli eşyalar](rehberler/esya-tetikleyici/index.md) | [Güç ve efekt](ornekler/guc-efekt/index.md) | [Güç setleri ve saldırılar](#güç-setleri-ve-saldırılar) | [Olay nesnesi](kopya-kagidi/olay-nesnesi.md), [Eşya ve envanter](kopya-kagidi/esya-ve-envanter.md) |
| Patlama, krater, geri gelen blok yapmak | [Bloklar ve dünya](rehberler/bloklar/index.md) | [Güç ve efekt](ornekler/guc-efekt/index.md) | [Patlama, alan ve blok etkileri](#patlama-alan-ve-blok-etkileri) | [Efekt adları](kopya-kagidi/efekt-adlari.md), [Dünya ve blok](kopya-kagidi/dunya-ve-blok.md) |
| Oyuncuyu dondurmak, çekmek, uçurmak, ışınlamak | [Hareket ve konum](rehberler/hareket/index.md) | [Güç ve efekt](ornekler/guc-efekt/index.md) | [Kilitleme, tutma ve kontrol](#kilitleme-tutma-ve-kontrol), [Hareket ve ışınlanma](#hareket-ve-ışınlanma) | [Oyuncu ve varlık](kopya-kagidi/oyuncu-ve-varlik.md), [Matematik ve yön](kopya-kagidi/matematik-ve-yon.md) |
| Kılık, skin, klon ya da animasyon yapmak | [Morph ve görünüm](rehberler/morph/index.md), [teknikler](teknikler/index.md) | [Güç ve efekt](ornekler/guc-efekt/index.md) | [Morph, klon ve animasyon](#morph-klon-ve-animasyon) | [Oyuncu ve varlık](kopya-kagidi/oyuncu-ve-varlik.md) |
| NPC çağırmak ve yönetmek | [NPC yönetimi](rehberler/npc/index.md) | [NPC ve görev](ornekler/npc-gorev/index.md) | [NPC ve muhafızlar](#npc-ve-muhafızlar) | [Oyuncu ve varlık](kopya-kagidi/oyuncu-ve-varlik.md), [NPC](kopya-kagidi/npc.md) |
| Görev, diyalog ya da boss yapmak | [NPC yönetimi](rehberler/npc/index.md) | [NPC ve görev](ornekler/npc-gorev/index.md) | [NPC ve muhafızlar](#npc-ve-muhafızlar) | [NPC](kopya-kagidi/npc.md), [State](kopya-kagidi/state.md) |
| Sohbet komutu yazmak | [Sohbet ve komutlar](rehberler/sohbet-ve-komut/index.md) | [Sunucu ve RP](ornekler/sunucu-rp/index.md) | [Yönetim ve yardımcı araçlar](#yönetim-ve-yardımcı-araçlar) | [Komutlar](kopya-kagidi/komutlar.md), [Tetikleyiciler](kopya-kagidi/tetikleyiciler.md) |
| Veri saklamak: puan, seviye, ayar | [Veri saklama](rehberler/veri-saklama/index.md) | [Sunucu ve RP](ornekler/sunucu-rp/index.md) | [Rol yapma sistemleri ve paneller](#rol-yapma-sistemleri-ve-paneller) | [State](kopya-kagidi/state.md) |
| Bekleme süresi, döngü, geri sayım kurmak | [Zamanlama](rehberler/zamanlama/index.md) | [Güç ve efekt](ornekler/guc-efekt/index.md) | [Güç setleri ve saldırılar](#güç-setleri-ve-saldırılar) | [Zamanlama](kopya-kagidi/zamanlama.md) |
| Market, çanta ya da ödül menüsü yapmak | [Eşya ve envanter](rehberler/envanter/index.md), [Büyük sistemler](rehberler/sistemler/index.md) | [Sunucu ve RP](ornekler/sunucu-rp/index.md), [Arayüz ve mini oyun](ornekler/arayuz-minioyun/index.md) | [Eşya, envanter ve market](#eşya-envanter-ve-market) | [Arayüz](kopya-kagidi/arayuz.md), [Eşya ve envanter](kopya-kagidi/esya-ve-envanter.md) |
| Oyun içinde oyun yapmak | [Mini oyunlar](rehberler/oyunlar/index.md) | [Arayüz ve mini oyun](ornekler/arayuz-minioyun/index.md) | [Mini oyunlar](#mini-oyunlar) | [Arayüz](kopya-kagidi/arayuz.md) |
| Sunucu düzeni kurmak: rol, meslek, bölge, yetkili aracı | [Büyük sistemler](rehberler/sistemler/index.md), [Sohbet ve komutlar](rehberler/sohbet-ve-komut/index.md) | [Sunucu ve RP](ornekler/sunucu-rp/index.md) | [Rol yapma sistemleri ve paneller](#rol-yapma-sistemleri-ve-paneller), [Yönetim ve yardımcı araçlar](#yönetim-ve-yardımcı-araçlar) | [Komutlar](kopya-kagidi/komutlar.md) |
| Event, arayüz ve sunucu tetiklerini panelde elle değil scriptle kurmak | [İçeriği scriptle kurma](rehberler/icerik-kurulumu/index.md) | [Tek scriptle sunucu kurulumu](ornekler/sunucu-rp/tek-scriptle-kurulum.md) | - | [Tetik adımları](kopya-kagidi/tetik-adimlari.md) |
| Video göstermek, sinema açmak | [Video ve sinema](rehberler/video/index.md) | - | - | [Komutlar](kopya-kagidi/komutlar.md) |
| Kurucu olmadan kendi scriptini yazmak | [Özel alan](ozel-alan/index.md) | - | - | [Özel alanın sınırları](ozel-alan/sinirlar.md) |

### Aradığın bilgi

| Aradığın | Bak |
|---|---|
| Bir yöntemin imzası | [Mappet API sınıfları](#mappet-api-sınıfları); hepsi tek dosyada: [ai/api-turkce.txt](ai/api-turkce.txt) |
| "Şunu nasıl yaparım" sorusunun kısa cevabı | [Nasıl yaparım](sss/nasil-yaparim.md) |
| Tetikleyicinin gönderdiği değerler | [Sunucu tetikleyicileri](kopya-kagidi/tetikleyiciler.md), eşyalar için [tetikleyici değerleri](rehberler/esya-tetikleyici/tetikleyici-degerleri.md) |
| Parçacık, ses, iksir adı | [Efekt adları](kopya-kagidi/efekt-adlari.md) |
| Blok, eşya ya da varlık adı | [Blok ve eşya adları](kopya-kagidi/blok-ve-esya-adlari.md), [varlık adları](kopya-kagidi/varlik-adlari.md) |
| Renk kodu | [Renk kodları](kopya-kagidi/renk-kodlari.md) |
| Komut yazımı | [Komutlar](kopya-kagidi/komutlar.md) |
| Hata mesajının anlamı | [Hata mesajları ne diyor](sss/hata-mesajlari.md) |
| Hatalı satırın doğrusu | [Hatalı satır, doğru satır](sss/hatali-dogru.md) |
| Scriptin eski sürümü, kimin neyi değiştirdiği | [Scriptin sürüm geçmişi](rehberler/temeller/surum-gecmisi.md) |
| Sunucu neden takılıyor | [Performans ve takılma](sss/performans.md) |
| Bir terimin anlamı | [Sözlük](sozluk/index.md) |
| `let`, `=>`, `class` neden çalışmıyor | [ES5 karşılıkları](kopya-kagidi/es5-karsiliklari.md) |
| Bir Java sınıfı engelli mi | [Güvenlik](guvenlik/index.md) |
| Kopyalayıp değiştireceğin hazır script | [Örnek scriptler](#örnek-scriptler) |
| Bir işi yapan gerçek script | [Gerçek scriptler](#gerçek-scriptler) |
| Bir script hangi rehberde geçiyor | [Kaynak script haritası](rehberler/kaynaklar/index.md) |
| Yeni Mappet sürümünün özelliği | [Yeni sürüm](#yeni-sürüm) |
| Yapay zekâya verilecek bağlantı | [llms.txt](llms.txt), ayrıntısı [README](README.md#yapay-zekâ-ile-kullanma) sayfasında |

## Öğren

Anlatım ve alıştırma: önce rehberi oku, sonra çalışmayı çöz, takılınca sık sorulanlara bak. Hiç kod yazmadıysan Bootcamp'ten başla.

### Bootcamp

Tarayıcıda kod yazarak ilerlenen kurs; hiç kod bilmeyenler için, kurulum gerekmez. Dizin: [bootcamp/index.md](bootcamp/index.md) · kursun kendisi: [Mappet Bootcamp](https://mappet.bariskeser.com/bootcamp/)

Üç seviyesi var. Kolay seviye ilk scriptini çalıştırmaktan kendi şans kutunu yapmaya kadar gider. Orta seviyede komut, özel eşya, bölge, NPC ve görevle kendi köyünü kurarsın. Zor seviye sağlam ve hızlı kodu, yetenekleri ve arayüzleri anlatır. Kodu sayfadaki editöre yazar, taklit bir oyunda çalıştırırsın; görev kendiliğinden denetlenir. Dersler anlatımları hazır oldukça sırayla açılır: [ders listesi](bootcamp/index-2.md).

### Nasıl yapılır rehberleri

21 konuda 130 tarif. Her tarif tek bir işi anlatır: ne işe yarar, en kısa çalışan kod, dikkat edilecek yerler ve kaynak scriptler. Dizin: [rehberler/index.md](rehberler/index.md) · [kaynak script haritası](rehberler/kaynaklar/index.md)

| Grup | Konu | Neler var | Tarif |
|---|---|---|---|
| Temel bilgi | [Temeller](rehberler/temeller/index.md) | Script iskeleti, tetikleyiciler, ayar dosyası, yetki, hata yakalama, Nashorn kuralları, sürüm geçmişi, .js dosyası | 9 |
| Temel bilgi | [Zamanlama ve döngüler](rehberler/zamanlama/index.md) | scheduleScript, tick döngüsü, aç/kapa, bekleme süresi, Java Timer | 7 |
| Temel bilgi | [Veri saklama: state ve JSON](rehberler/veri-saklama/index.md) | Oyuncu ve sunucu state'i, JSON kayıt, geçici bellek, rekor, geçmiş listesi | 7 |
| Temel bilgi | [Sohbet ve komutlar](rehberler/sohbet-ve-komut/index.md) | Sohbet komutu, sohbeti değiştirme, komut çalıştırma, scriptten script ve olay çağırma | 5 |
| Temel bilgi | [İçeriği scriptle kurma](rehberler/icerik-kurulumu/index.md) | Event, fonksiyon ve sunucu tetiklerini scriptle oluşturma (Mappet 1.3.38 ve üstü) | 2 |
| Menü ve ekran | [Arayüz (UI)](rehberler/arayuz/index.md) | Menü açma, bileşenler, handler, canlı güncelleme, kayıtlı arayüz, HUD | 11 |
| Menü ve ekran | [Grafik katmanları ve tuşlar](rehberler/grafik/index.md) | Özel çizimli panel, renk yardımcıları, piksel yazı, tuş atama, tıklama alanı | 7 |
| Menü ve ekran | [Athena UI çizim ekranı](rehberler/athena-arayuz/index.md) | AthenaRP istemcisinde kendi temalı tuval: kaydırıcı, tuş görünümü, bağlantı, yedek menü | 8 |
| Menü ve ekran | [Video ve sinema](rehberler/video/index.md) | Oyuncunun ekranında video, video ekranı bloğu, sinema odaları, aile koruması (Mappet 1.3.38 ve üstü) | 4 |
| Oyuncu, savaş ve eşya | [Hedef bulma](rehberler/hedefleme/index.md) | Bakılan varlık ve blok, bakış konisi, yarıçap taraması, yön hesapları | 6 |
| Oyuncu, savaş ve eşya | [Hareket ve konum](rehberler/hareket/index.md) | Atılma, fırlatma, çekme, dondurma, ışınlanma, baktırma, hız ve uçuş | 6 |
| Oyuncu, savaş ve eşya | [Hasar, can ve ölüm](rehberler/hasar/index.md) | Hasar verme, hasarı yakalama, darbe biriktirme, kaçınma, ölüm sonrası akış | 5 |
| Oyuncu, savaş ve eşya | [Eşya ve envanter](rehberler/envanter/index.md) | Eşya oluşturma, envanter okuma, envanter arayüzü, eşya kaydetme, eşyayla ödeme | 5 |
| Oyuncu, savaş ve eşya | [Scriptli eşyalar](rehberler/esya-tetikleyici/index.md) | Tetikleyiciler ve gönderdikleri değerler, blok türleri, scripti bağlama, sağ tık, vuruş, tutma, sık hatalar | 8 |
| Görünüm ve efekt | [Morph ve görünüm](rehberler/morph/index.md) | Morph oluşturma, kopyalama, geçmiş, hologram, dönen resim, duruma göre animasyon | 6 |
| Görünüm ve efekt | [Efektler: parçacık, ses, iksir](rehberler/efektler/index.md) | Parçacık çizme, renk geçişi, ses çalma, iksir etkisi, patlama ve yıldırım | 6 |
| Dünya ve NPC | [Bloklar ve dünya](rehberler/bloklar/index.md) | Blok okuma ve koyma, kırıp onarma, küre ve dalga, blok taşıma, geçici blok izi, düşen sandık, yeni boyut | 7 |
| Dünya ve NPC | [NPC yönetimi](rehberler/npc/index.md) | NPC çağırma, davranış ayarları, koruma komutları, ordu yönetimi, süreli illüzyon | 5 |
| Büyük işler | [Mini oyunlar](rehberler/oyunlar/index.md) | Oyun iskeleti, ızgara oyunu, gerçek zamanlı döngü, fareyle tahta, oyun salonu | 5 |
| Büyük işler | [Büyük sistemler](rehberler/sistemler/index.md) | Panel iskeleti, eylem metinleri, bölge tablosu, bildirim ve taslak, büyük veri, yetenek ağacı, mağaza vitrini | 7 |
| Büyük işler | [Java sınıfları ve oyun içi nesneler](rehberler/java/index.md) | Java.type, izinli ve engelli sınıflar, Java koleksiyonları, Minecraft nesnelerine erişim, karışık adlar | 4 |

### Çalışmalar

90 çözümlü çalışma. Her sayfa bir görevle başlar; ipuçları, çalışan çözüm, çözümün gerekçesi ve ek görevlerle biter. Çözümler ES5 sözdizimi ve API adları bakımından denetlendi, tam çözümler Mappet'i taklit eden bir ortamda çalıştırıldı; oyunda denenmediler. Dizin: [calismalar/index.md](calismalar/index.md)

| Bölüm | Neler var | Sayı |
|---|---|---|
| [İlk adımlar](calismalar/ilk-adimlar/index.md) | Hiç kod yazmamış olanlar için sıfırdan yol: paneli açma, hatayı okuma, değişken, koşul, fonksiyon, döngü, state, eşyaya bağlama | 12 |
| [Başlangıç](calismalar/baslangic/index.md) | Tek kavramlık kısa çalışmalar: ilk script, zar, bayrak, bekleme süresi, geri sayım, ışın, ilk menü, tarama, ilk giriş, sohbete cevap | 14 |
| [Orta](calismalar/orta/index.md) | Birkaç kavramı birleştiren parçalar: atılma, dondurma, günlük ödül, ev komutu, ayar paneli, kalkan, sıralama, korumalı bölge, çekiliş, şifre, tpa | 14 |
| [İleri](calismalar/ileri/index.md) | Sistem parçaları: ortak kütüphane, canlı menü, tek döngü, NPC yaşam döngüsü, kayıt göçü, işi tick'lere bölme, durum makinesi | 9 |
| [Projeler](calismalar/projeler/index.md) | Adım adım kurulan tam sistemler: hafıza oyunu, yetenek seti, muhafız ekibi, seviye sistemi, bilgi yarışması, parkur, banka, günlük görevler | 8 |
| [Hata avı](calismalar/hata-avi/index.md) | Hatalı script ve belirtisi verilir; hatayı sen bulursun | 25 |
| [Kod okuma](calismalar/kod-okuma/index.md) | Wiki'deki gerçek scriptler üzerinde sorularla yönlendirilmiş okuma | 8 |

### Sık sorulanlar

Belirtiden çözüme giden kısa cevaplar; her biri ilgili rehbere ve hata avı çalışmasına gönderir. Dizin: [sss/index.md](sss/index.md)

| Grup | Konu | Sorular |
|---|---|---|
| Başlarken | [Başlarken](sss/baslarken.md) | Ne kurmak gerekir, dosyalar nerede durur, kim görebilir, ne kadar sürer, script nasıl paylaşılır; hiç kod yazmamış olanların soruları |
| Başlarken | [Nasıl yaparım](sss/nasil-yaparim.md) | Kırktan fazla "nasıl yapılır" sorusunun tek satırlık cevabı: çağrı ve ayrıntılı tarifin bağlantısı |
| Başlarken | [Dosya, yedek ve yapay zekâ](sss/dosya-yedek-yapay-zeka.md) | Scriptleri yedekleme, başka dünyaya taşıma, adını değiştirme, sürüm tutma; yapay zekâya script yazdırma ve yazdığını denetleme |
| Hatalar | [Script çalışmıyor](sss/script-calismiyor.md) | Hiçbir şey olmuyor, yalnızca bende çalışıyor, dün çalışıyordu; nereden başlanır |
| Hatalar | [Hata mesajları ne diyor](sss/hata-mesajlari.md) | Sık görülen hata mesajlarının anlamı, her birinde ilk bakılacak yer, yanıltan mesajlar ve hiç mesaj vermeyen hatalar |
| Hatalar | [Hatalı satır, doğru satır](sss/hatali-dogru.md) | En sık yazılan yirmi yedi hatalı satır, çıkan mesaj ve düzeltilmiş hali; örnekle hata mesajı sözlüğü |
| Belirtiye göre | [Tetikleyici ve sohbet sorunları](sss/tetikleyici-ve-sohbet-sorunlari.md) | Tetikleyici çalışmıyor, iki kez çalışıyor, mesaj boş geliyor, iptal işlemiyor; hangi iş için hangi tetikleyici |
| Belirtiye göre | [Menü sorunları](sss/arayuz-sorunlari.md) | Menü açılmıyor, buton tepki vermiyor, değer boş geliyor, yazı güncellenmiyor |
| Belirtiye göre | [Zamanlama ve döngü sorunları](sss/zamanlama-sorunlari.md) | Sunucu dondu, döngü durdu, döngü iki kat hızlı, zamanlanan çağrı değeri görmüyor |
| Belirtiye göre | [Performans ve takılma](sss/performans.md) | Sunucu ağırlaşınca ne ölçülür, hangi işler pahalıdır, döngü, tarama, parçacık, kayıt ve NPC sayısı nasıl azaltılır |
| Belirtiye göre | [Kayıt ve değer sorunları](sss/veri-sorunlari.md) | Kayıt kayboluyor, herkes aynı değeri görüyor, sayı 5.0 çıkıyor, karşılaştırma tutmuyor |
| Belirtiye göre | [Efekt ve komut sorunları](sss/efekt-ve-komut-sorunlari.md) | Parçacık görünmüyor, ses çalmıyor, iksir verilmiyor, başlık çıkmıyor, komut çalışmıyor |
| Belirtiye göre | [Eşya, hasar ve NPC sorunları](sss/esya-ve-npc-sorunlari.md) | Eşyadaki script çalışmıyor, vuruş bana işliyor, oyuncu kilitli kaldı, NPC bulunamıyor |

### Sözlük

Wiki'de ve scriptlerde geçen 103 terimin kısa tanımı (subject, state, tick, handler, tetikleyici ve ötekiler), her biri ilgili sayfaya bağlantılı: [sozluk/index.md](sozluk/index.md)

## Başvuru

Script yazarken bakılacak sayfalar: yöntem imzaları, ad listeleri, hazır kalıplar.

### Mappet API sınıfları

56 sınıf, 822 yöntem; ne işe yaradıklarına göre gruplu. Sınıf sayfası yöntemleri işe göre listeler; her yöntemin imzası, Türkçe açıklaması ve kısa örneği kendi sayfasındadır. Örnekler oyunda denenmedi. Yalnız yeni Mappet sürümünde olanlar sayfalarında işaretlidir. Giriş: [api/index.md](api/index.md) · tek dosyalık özet: [ai/api-turkce.txt](ai/api-turkce.txt)

#### Başlangıç nesneleri

| Sınıf | Ne işe yarar | Yöntem |
|---|---|---|
| [IScriptEvent](api/IScriptEvent/index.md) | `c`: script fonksiyonuna gelen olay. Özne, dünya, sunucu, tetikleyicinin değerleri, zamanlama, komut | 20 |
| [IScriptFactory](api/IScriptFactory/index.md) | `mappet`: her scriptte hazır duran nesne. Morph, eşya, menü, NBT, blok durumu oluşturma; ortak değişkenler | 40 |
| [IScriptServer](api/IScriptServer/index.md) | Sunucu: oyuncu ve varlık bulma, dünyalar, sunucu state'i, script çalıştırma | 29 |
| [IMappetLogger](api/IMappetLogger/index.md) | Mappet günlüğüne hata, uyarı ve bilgi yazma | 4 |
| [IScriptHttpResponse](api/IScriptHttpResponse/index.md) | `c.httpGet` ve `c.httpPost` isteğinin cevabı: durum kodu, gövde, hata (yeni sürüm) | 6 |

#### Varlıklar ve oyuncu

| Sınıf | Ne işe yarar | Yöntem |
|---|---|---|
| [IScriptEntity](api/IScriptEntity/index.md) | Bütün varlıklar: konum, bakış, hız, can, hasar, eşya, iksir, morph, kilitleme | 118 |
| [IScriptPlayer](api/IScriptPlayer/index.md) | Oyuncu: mesaj, başlık, oyun kipi, envanter, deneyim, görevler, menü açma, ses | 67 |
| [IScriptNpc](api/IScriptNpc/index.md) | Mappet NPC'si: kimlik, davranış ayarları, hız, hasar, takip, devriye | 46 |
| [IScriptEntityItem](api/IScriptEntityItem/index.md) | Yere düşmüş eşya: yaş, sahip, alınma gecikmesi | 16 |

#### Dünya ve bloklar

| Sınıf | Ne işe yarar | Yöntem |
|---|---|---|
| [IScriptWorld](api/IScriptWorld/index.md) | Dünya: blok okuma ve koyma, parçacık, ses, varlık arama, patlama, NPC çağırma, morph gösterme | 54 |
| [IScriptBlockState](api/IScriptBlockState/index.md) | Blok ve meta değeri; karşılaştırmak ya da yerleştirmek için | 8 |
| [IScriptTileEntity](api/IScriptTileEntity/index.md) | Sandık, fırın gibi veri taşıyan bloklar | 6 |
| [IMappetSchematic](api/IMappetSchematic/index.md) | Bir bölgeyi kopyalama, yapıştırma ve dosyaya kaydetme | 4 |
| [IScriptRayTrace](api/IScriptRayTrace/index.md) | Bakış ışınının sonucu: çarpılan blok, varlık ve nokta | 7 |
| [ScriptVector](api/ScriptVector/index.md) | Uzayda bir nokta ya da yön: `x`, `y`, `z` | 6 |
| [ScriptBox](api/ScriptBox/index.md) | Uzayda bir kutu: en küçük ve en büyük köşe | 4 |

#### Eşya ve envanter

| Sınıf | Ne işe yarar | Yöntem |
|---|---|---|
| [IScriptItemStack](api/IScriptItemStack/index.md) | Eşya yığını: adet, ad, açıklama, büyü, NBT, dayanıklılık | 36 |
| [IScriptItem](api/IScriptItem/index.md) | Eşyanın türü ve kimliği | 3 |
| [IScriptInventory](api/IScriptInventory/index.md) | Oyuncunun ya da bloğun envanteri: yuva okuma ve yazma | 10 |

#### Kayıt ve veri

| Sınıf | Ne işe yarar | Yöntem |
|---|---|---|
| [IMappetStates](api/IMappetStates/index.md) | Kalıcı kayıt: oyuncunun, NPC'nin ve sunucunun sayı ve yazı değerleri | 14 |
| [IScriptStorage](api/IScriptStorage/index.md) | Script'in kendi kalıcı deposu (`c.getStorage()`): metin, sayı, `true`/`false` (yeni sürüm) | 9 |
| [IMappetQuests](api/IMappetQuests/index.md) | Oyuncunun görevleri: ekleme, tamamlama, bırakma | 6 |
| [INBT](api/INBT/index.md) | Bütün NBT türlerinin ortak yöntemleri | 8 |
| [INBTCompound](api/INBTCompound/index.md) | Anahtarlı NBT: menü verisi, eşya ve morph ayarları | 29 |
| [INBTList](api/INBTList/index.md) | Sıralı NBT listesi | 34 |

#### İçerik ve sunucu ayarları (yeni sürüm)

| Sınıf | Ne işe yarar | Yöntem |
|---|---|---|
| [IMappetContent](api/IMappetContent/index.md) | Kayıtlı event, fonksiyon, arayüz, HUD, diyalog ve videolar (`c.getServer().getEvents()` gibi): okuma, kaydetme, kopyalama, silme, klasörler (yeni sürüm) | 14 |
| [IMappetEventBuilder](api/IMappetEventBuilder/index.md) | Eventi adım adım kuran nesne (`mappet.createEventBuilder`): komut, bekleme, koşul, script, iptal (yeni sürüm) | 11 |
| [IMappetFunctionBuilder](api/IMappetFunctionBuilder/index.md) | Paneldeki görsel fonksiyonu kuran nesne (`mappet.createFunctionBuilder`): girdiler, değişken, dönüş değeri (yeni sürüm) | 6 |
| [IMappetServerSettings](api/IMappetServerSettings/index.md) | Sunucu ve Forge tetikleri (`c.getServer().getSettings()`): tetiği adıyla alma, listeleme, script adımlarını temizleme (yeni sürüm) | 7 |
| [IMappetTrigger](api/IMappetTrigger/index.md) | Tek bir tetik: script, event, komut, ses, state, eşya adımı ekleme, değiştirme, silme (yeni sürüm) | 18 |

#### Menü kurma

| Sınıf | Ne işe yarar | Yöntem |
|---|---|---|
| [IMappetUIBuilder](api/IMappetUIBuilder/index.md) | Menüyü kuran nesne (`mappet.createUI`): bileşen ve yerleşim ekler | 27 |
| [IMappetUIContext](api/IMappetUIContext/index.md) | Açık menünün bilgisi: son dokunulan bileşen, girilen değerler, bileşene ulaşma | 8 |
| [UIComponent](api/UIComponent/index.md) | Bütün bileşenlerin ortak yöntemleri: kimlik, konum, boyut, ipucu, tuş | 32 |
| [UIParentComponent](api/UIParentComponent/index.md) | İçinde başka bileşen taşıyanların ortak sınıfı | 0 |
| [UILabelBaseComponent](api/UILabelBaseComponent/index.md) | Yazısı olan bileşenlerin ortak sınıfı: metin ve renk | 5 |
| [UILayoutComponent](api/UILayoutComponent/index.md) | Bileşenleri sütun, satır ya da ızgaraya dizen kutu; kaydırılabilir | 7 |
| [IScriptTextureInfo](api/IScriptTextureInfo/index.md) | Dokunun boyutu ve kare bilgisi; resmi doğru oranda çizmek için (yeni sürüm) | 5 |

#### Menü bileşenleri

| Sınıf | Ne işe yarar | Yöntem |
|---|---|---|
| [UIButtonComponent](api/UIButtonComponent/index.md) | Yazılı düğme | 2 |
| [UIIconButtonComponent](api/UIIconButtonComponent/index.md) | Simgeli düğme | 1 |
| [UILabelComponent](api/UILabelComponent/index.md) | Tek satır yazı | 2 |
| [UITextComponent](api/UITextComponent/index.md) | Çok satırlı yazı | 1 |
| [UITextboxComponent](api/UITextboxComponent/index.md) | Tek satırlık yazı kutusu | 2 |
| [UITextareaComponent](api/UITextareaComponent/index.md) | Çok satırlık yazı kutusu | 1 |
| [UIToggleComponent](api/UIToggleComponent/index.md) | Açık/kapalı anahtarı | 1 |
| [UITrackpadComponent](api/UITrackpadComponent/index.md) | Sayı girişi, alt ve üst sınırlı | 7 |
| [UIStringListComponent](api/UIStringListComponent/index.md) | Yazı listesinden seçim | 7 |
| [UIStackComponent](api/UIStackComponent/index.md) | Eşya yuvası | 1 |
| [UIMorphComponent](api/UIMorphComponent/index.md) | Morph önizleme ve düzenleme | 6 |
| [UIProgressComponent](api/UIProgressComponent/index.md) | İlerleme çubuğu: can, mana, yükleme, görev (yeni sürüm) | 5 |
| [UISoundComponent](api/UISoundComponent/index.md) | Yalnızca ekran açıkken çalan arayüz sesi (yeni sürüm) | 7 |
| [UIClickComponent](api/UIClickComponent/index.md) | Tıklama yerini bildiren görünmez alan | 0 |
| [UIGraphicsComponent](api/UIGraphicsComponent/index.md) | Özel çizim: dikdörtgen, renk geçişi, resim, yazı | 7 |
| [Graphic](api/Graphic/index.md) | Çizim alanındaki tek bir şeklin konumu ve boyutu | 16 |

#### Athena UI çizim ekranı (yeni sürüm)

| Sınıf | Ne işe yarar | Yöntem |
|---|---|---|
| [IAthenaUIBuilder](api/IAthenaUIBuilder/index.md) | Ekranı kuran nesne (`mappet.createAthenaUI`): boyut, başlık, dikdörtgen, yazı, düğme, kaydırıcı | 13 |
| [IAthenaUIElement](api/IAthenaUIElement/index.md) | Tuvaldeki tek öğe: kimlik, renk, ölçek, hizalama, değer | 10 |
| [IAthenaUIContext](api/IAthenaUIContext/index.md) | Açık ekranın bağlamı: son olay ve öğeleri güncelleme | 9 |

### Kopya kâğıtları

23 özet sayfa: çağrı tabloları, ad listeleri, çevirme tabloları ve kopyalanacak küçük kalıplar. Dizin: [kopya-kagidi/index.md](kopya-kagidi/index.md)

| Grup | Sayfa | Ne var |
|---|---|---|
| Dil | [JavaScript temelleri](kopya-kagidi/javascript-temelleri.md) | Değerler, işaretler, if ve döngüler, fonksiyon, dizi, nesne, yazı ve Math çağrıları; her satırın verdiği sonuç |
| Dil | [ES5 karşılıkları](kopya-kagidi/es5-karsiliklari.md) | Nashorn'da çalışmayan yeni JavaScript yazımları ve her birinin çalışan karşılığı |
| Dil | [Matematik ve yön](kopya-kagidi/matematik-ve-yon.md) | Yuvarlama, kalan, uzaklık, rastgelelik, yaw ve pitch çevirileri, çember, küre ve çizgi noktaları, yumuşatma |
| Dil | [Hazır küçük fonksiyonlar](kopya-kagidi/hazir-fonksiyonlar.md) | Kopyalanıp yapıştırılacak yardımcılar: sayı, yazı, konum, liste, oyuncu bulma, hata yakalama |
| Mappet çağrıları | [Olay nesnesi (c)](kopya-kagidi/olay-nesnesi.md) | c üzerindeki bütün çağrılar, tetikleyiciye göre subject ve object, her fonksiyonun ilk satırları |
| Mappet çağrıları | [Sunucu tetikleyicileri](kopya-kagidi/tetikleyiciler.md) | Her tetikleyicinin subject ve object'i, gönderdiği değerler, iptal edilip edilemediği, tipik kullanımı |
| Mappet çağrıları | [Tetik adımları](kopya-kagidi/tetik-adimlari.md) | Scriptle tetiğe eklenen adımların türleri, zorunlu ve isteğe bağlı alanları, varsayılanları (Mappet 1.3.38 ve üstü) |
| Mappet çağrıları | [Oyuncu ve varlık](kopya-kagidi/oyuncu-ve-varlik.md) | En çok kullanılan varlık ve oyuncu çağrıları: kimlik, konum, can, eşya, iksir, mesaj, ses, kilit |
| Mappet çağrıları | [NPC](kopya-kagidi/npc.md) | Çağırma ve bulma, davranış ayarları ve ne zaman işledikleri, takip ve devriye, hasar kuralları, temizlik |
| Mappet çağrıları | [Dünya ve blok](kopya-kagidi/dunya-ve-blok.md) | Dünya, blok durumu ve ışın çağrıları; koordinat yuvarlama, sessiz sınırlar, kutu gezme kalıbı |
| Mappet çağrıları | [Eşya ve envanter](kopya-kagidi/esya-ve-envanter.md) | Eşya üretme ve okuma çağrıları, yuva numaraları, sayma, alma, verme kalıpları, sessizce işlemeyen çağrılar |
| Mappet çağrıları | [NBT](kopya-kagidi/nbt.md) | Türler ve son ekleri, compound ve liste çağrıları, JSON çevirme, eşyada ve varlıkta sık kullanılan etiketler |
| Mappet çağrıları | [State](kopya-kagidi/state.md) | State çağrıları, var olmayan anahtarın davranışı, JSON saklama kalıbı, anahtar adlandırma |
| Mappet çağrıları | [Zamanlama](kopya-kagidi/zamanlama.md) | Tick çevirme tablosu, scheduleScript biçimleri, döngü ve bekleme süresi kalıpları, hangi saat ne zaman |
| Arayüz ve efekt | [Arayüz](kopya-kagidi/arayuz.md) | Bileşenler ve handler'da okunan değerleri, yerleşim çağrıları, handler iskeleti, canlı güncelleme |
| Arayüz ve efekt | [Athena UI](kopya-kagidi/athena-ui.md) | Açma, builder ve öğe çağrıları, renk adları, güncelleme, tuş adları, karakter eşlemesi |
| Arayüz ve efekt | [Renk kodları](kopya-kagidi/renk-kodlari.md) | Yazıdaki § kodları, biçim kodları, arayüzde kullanılan sayı renkleri ve aralarındaki karşılık |
| Adlar | [Efekt adları (1.12.2)](kopya-kagidi/efekt-adlari.md) | Parçacık, ses ve iksir adları; arşivde en çok kullanılanlar, sık yapılan yazım hataları |
| Adlar | [Blok ve eşya adları (1.12.2)](kopya-kagidi/blok-ve-esya-adlari.md) | Meta tabloları (yün, boya, tahta, taş), yeni sürümden farklı adlar, iksir, kafa, yumurta ve yön metaları |
| Adlar | [Varlık adları (1.12.2)](kopya-kagidi/varlik-adlari.md) | spawnEntity ve getEntityId için kimlikler, yeni sürümde değişen adlar, NBT ile çağırma örnekleri |
| Başvuru | [Komutlar](kopya-kagidi/komutlar.md) | Mappet'in /mp komutları, scriptlerde en çok kullanılan oyun komutlarının 1.12.2 yazımı, seçiciler |
| Başvuru | [Hata ayıklama](kopya-kagidi/hata-ayiklama.md) | Hatayı görünür yapma yolları, ara noktalar, değeri doğru yazdırma, tetikleyiciyi tek başına deneme, mesaj tablosu |
| Başvuru | [En çok kullanılan çağrılar](kopya-kagidi/en-cok-kullanilanlar.md) | Yüklenen 198 scriptte sayılan API çağrıları: önce hangilerini öğrenmeli, hangi komutun API karşılığı var |

### Teknikler ve kalıplar

Scriptlerden çıkarılmış 17 yeniden kullanılabilir kalıp. İlk kaynak: [dovus.js](root-scripts/dovus/index.md) ([analiz](root-scripts/dovus/_analiz.md)). Dizin: [teknikler/index.md](teknikler/index.md)

| Teknik | Ne işe yarar |
|---|---|
| [Kendini yeniden zamanlayan tick döngüsü](teknikler/tick-dongusu.md) | Birkaç saniye süren sahne ve efektler için tick döngüsü |
| [State ile kilit ve jetonla iptal](teknikler/iptal-jetonu.md) | Sahneyi dışarıdan durdurma, çifte başlatmayı engelleme |
| [Oyuncuyu sahnede yönetme](teknikler/oyuncu-yonetme.md) | Oyuncuyu her tick konum ve yönle sürme, koruma, geri alma |
| [Sahne ekseni ve alana göre ölçekleme](teknikler/sahne-ekseni.md) | Hareketi iki varlık arası eksene göre yazma; alan ve zemin |
| [Bakılan oyuncuyu seçme](teknikler/bakis-hedefi.md) | Bakış doğrusuna en yakın oyuncuyu hedef alma |
| [Anahtar kare koreografisi](teknikler/anahtar-kare.md) | Konum, yükseklik, yön ve poz için anahtar kareler |
| [Zaman çizelgesi: olaylar ve pencereler](teknikler/zaman-cizelgesi.md) | Efektleri tick'e bağlayan olay ve pencere listeleri |
| [CustomPose ile canlı poz animasyonu](teknikler/custompose-animasyon.md) | CustomPose bloğunu her tick yeniden yazarak poz verme |
| [Poz kütüphanesi ve modülatörler](teknikler/poz-kutuphanesi.md) | Parametreli poz tablosu ve salınım modülatörleri |
| [SNBT metnini elle ayrıştırma](teknikler/snbt-ayristirma.md) | Morph SNBT metninden bir bloğu çıkarıp gerisini koruma |
| [Morph'u yedekleme ve geri yükleme](teknikler/morph-yedekle.md) | Morph'u metin olarak saklama, sonunda geri verme |
| [Parçacık şekilleri](teknikler/parcacik-sekilleri.md) | Halka, dik halka, küre, çizgi, çatlak |
| [Renkli toz ve parçacık türleri](teknikler/renkli-toz.md) | reddust ile renkli nokta; kullanılan tür listesi |
| [Ekran sarsıntısı](teknikler/ekran-sarsintisi.md) | Konum ve bakışı titreterek kamera sarsıntısı |
| [Başlık, aksiyon çubuğu ve alan içi sohbet](teknikler/komutla-mesaj.md) | tellraw ve title ile replik, başlık, aksiyon çubuğu |
| [Savunmacı API çağrıları](teknikler/savunmaci-cagri.md) | try/catch sarmalayıcı, typeof denetimi, yedek zinciri |
| [Tuş bypass (Aralık 2026 Mappet)](teknikler/tus-bypass.md) | Tetikleyici tuşlarının Minecraft işlevini kapatma: setHotkeyOverride, isHotkeyOverride |

### Güvenlik: çalışmayacak sınıflar

Sunucudaki sınıf süzgeci bir izin listesidir: `Java.type` ile yalnız listedeki sınıflar alınır (`java.util.*`, temel `java.lang` türleri, bazı paket ve NBT sınıfları), kalanı kapalıdır. `java.net.URL` de kapalıdır; internet için `c.httpGet` kullanılır. Kodunda yasak ifade geçen script kaydedilmez ve çalışmaz. `mappet` ve `c` bu sınırlardan etkilenmez. Tam liste, komut ve dosya sınırları, etkilenen scriptler: [guvenlik/index.md](guvenlik/index.md)

### Modeller

OBJ ve Blockbuster modelleri: [model listesi](modeller/index.md), [OBJ parçalarına ayrı PNG](modeller/obj-doku.md), [3B modeli dünyada döndürme](modeller/3b-donme.md)

## Örnekler ve gerçek scriptler

İki tür script var. [Örnek scriptler](#örnek-scriptler) öğrenmek ve kopyalayıp değiştirmek için yazıldı. [Gerçek scriptler](#gerçek-scriptler) sunucuda kullanılan dosyalardır.

### Örnek scriptler

174 hazır örnek, konularına ve düzeylerine göre. Her sayfa örneğin ne yaptığını, nasıl kurulduğunu, kodunu ve değiştirilecek ayarlarını verir; biri dışında oyunda denenmediler. Bölümler ve başlangıç düzeyi örnekler: [ornekler/index.md](ornekler/index.md) · ham dosyalar: [raw/ornekler/](raw/ornekler/)

| Bölüm | Neler var | Örnek |
|---|---|---|
| [Güç ve efekt](ornekler/guc-efekt/index.md) | Vuruş ve mermi güçleri, alan büyüleri, hareket, dönüşüm ve destek güçleri, parçacık gösterileri | 36 |
| [NPC ve görev](ornekler/npc-gorev/index.md) | Konuşan NPC, diyalog, görev, boss savaşı, fraksiyon ve hikâye sahnesi | 33 |
| [Arayüz ve mini oyun](ornekler/arayuz-minioyun/index.md) | Menü, form, HUD, Athena UI ekranı; menüde ve dünyada oynanan mini oyunlar | 47 |
| [Sunucu ve RP](ornekler/sunucu-rp/index.md) | Para, meslek, ışınlanma, bölge, kapı, ödül, etkinlik, yönetim ve oyuncu verisi | 58 |

### Gerçek scriptler

Sunucuda kullanılan 262 gerçek script, yaptıkları işe göre gruplu. Script sayfası kodu fonksiyon fonksiyon gösterir ve ham dosyaya bağlanır. Bazıları deneme ya da eski sürümdür; açıklaması söyler.

Parça, scriptin kaç sayfaya bölündüğüdür ve büyüklüğünü gösterir. Java sütununda "evet" yazan script `Java.type` kullanır, [güvenlik süzgecinden](guvenlik/index.md) etkilenebilir.

| Grup | Script | Ne bulursun |
|---|---|---|
| [Güç setleri ve saldırılar](#güç-setleri-ve-saldırılar) | 53 | Tek yetenek ya da menüyle yönetilen güç setleri: ışın, yumruk, mermi, alan saldırısı, kalkan |
| [Patlama, alan ve blok etkileri](#patlama-alan-ve-blok-etkileri) | 27 | Alan büyüleri, kraterler, yarıklar, blok yayılması ve kırılan yeri geri getirme |
| [Kilitleme, tutma ve kontrol](#kilitleme-tutma-ve-kontrol) | 38 | Oyuncuyu dondurma, bir yöne baktırma, taşıma, telekinezi, zamanı durdurma |
| [Hareket ve ışınlanma](#hareket-ve-ışınlanma) | 16 | Uçuş, atılma, kaçınma, duvardan geçme, portal ve ışınlanma menüsü |
| [Morph, klon ve animasyon](#morph-klon-ve-animasyon) | 31 | Kılık değiştirme, skin uygulama, klon, hologram, emote ve sahne animasyonu |
| [Görünmezlik, gökyüzü ve ekran](#görünmezlik-gökyüzü-ve-ekran) | 23 | Oyuncunun gördüğünü değiştiren scriptler: gizlenme, gök dokusu, sis, korku efektleri, sinematik, seyirci kipi |
| [NPC ve muhafızlar](#npc-ve-muhafızlar) | 12 | Asker çağırma, takip ve koruma komutları, NPC'ye hedef verme |
| [Mini oyunlar](#mini-oyunlar) | 13 | Mappet arayüzünde oynanan oyunlar, düello arenası, çekiliş ve tıklama testi |
| [Eşya, envanter ve market](#eşya-envanter-ve-market) | 13 | Envanter okuyan ve yazan menüler, dükkân, pazar, mağaza vitrini, kaynak dağıtma |
| [Rol yapma sistemleri ve paneller](#rol-yapma-sistemleri-ve-paneller) | 21 | Bilgisayar, telsiz, talep merkezi, strateji haritası, yetenek ağacı, telepati ve benzeri büyük sistemler |
| [Yönetim ve yardımcı araçlar](#yönetim-ve-yardımcı-araçlar) | 15 | Yetkiliye yönelik kısa araçlar, bölge kopyalama, şaka paneli ve sohbet yardımcıları |

### Güç setleri ve saldırılar

Tek yetenek ya da menüyle yönetilen güç setleri: ışın, yumruk, mermi, alan saldırısı, kalkan. Kendin yazmak için: [Hedef bulma](rehberler/hedefleme/index.md), [Hasar, can ve ölüm](rehberler/hasar/index.md), [Scriptli eşyalar](rehberler/esya-tetikleyici/index.md).

#### Çok yetenekli güç setleri

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [bariskeser_skills.js](root-scripts/bariskeser_skills/index.md) | Hector_Tudors.js ile aynı 100 yetenekli setin daha yeni sürümü | 99 | evet |
| [doom.js](root-scripts/doom/index.md) | Doom güç seti: iki enerji havuzu, tuşsuz yetenek çubuğu, üç kademeli uçuş, resimli HUD ve ayar paneli | 289 | - |
| [ezoic_radyasyon.js](scripts/ezoic_radyasyon/index.md) | Lanetli güçler: sahte klon, kamera kilitleme, blok kaldırıp fırlatma; mermi dondurma yeni sürümde çalışmaz | 12 | - |
| [ezoic_radyasyon.js](root-scripts/ezoic_radyasyon/index.md) | Radyasyon güçleri: patlama, ışın, yere vurma, mermi çeviren kalkan ve süper hız; ortak şarjla başlar | 18 | - |
| [ezoic_viltrumite.js](scripts/ezoic_viltrumite/index.md) | Yakın dövüş gücü seti: yumruk, alkış dalgası, kafa atma, öfke, yere vurma, ışınlanarak vurma, savrulmama; her yetenek ayrı fonksiyon | 26 | - |
| [gojo_skills.js](scripts/gojo_skills/index.md) | Gojo güç seti: mavi, kırmızı, mor, alan ve sonsuzluk; menüden seçilir | 18 | - |
| [gojo_skills.js](root-scripts/gojo_skills/index.md) | Aynı güç setinin ikinci kopyası | 18 | - |
| [guas.js](root-scripts/guas/index.md) | On altı gücü üç sütunda toplayan Süperman tarzı güç menüsü: uçuş, hız, lazer gözler, buz nefesi ve şok dalgası | 13 | - |
| [guctasi.js](root-scripts/guctasi/index.md) | Güç Taşı: dev yumruk, mor ışın, yer parçalama, aşırı güçlenme ve büyük patlama olmak üzere beş güç | 103 | - |
| [Hector_Tudors.js](scripts/Hector_Tudors/index.md) | 100 yetenekli menülü güç seti: eğilip sağ tık menüyü açar, düz sağ tık seçili yeteneği kullanır; sunucudaki sürüm | 86 | - |
| [spawn.js](root-scripts/spawn/index.md) | Necroplasm küresi, cehennem ateşi sütunları, ölümcül ışın ve yeşil auradan oluşan Spawn güç seti | 79 | - |
| [spawnpelerin.js](root-scripts/spawnpelerin/index.md) | Spawn'ın yaşayan kostümü: zincirle çekme, diken patlaması, kanatla fırlama ve kol topu olmak üzere dört form | 83 | - |
| [teknolojiamasyali.js](root-scripts/teknolojiamasyali/index.md) | Çevredeki elektronik cihazları ve robotları tarayıp ele geçiren, uzaktan yöneten siber güç paneli | 96 | - |

#### Işın, mermi ve enerji topu

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [amasyalienerjiisini.js](root-scripts/amasyalienerjiisini/index.md) | En fazla beş hedef işaretleyip hepsine sırayla lazer ışını atan güç; ayrıca yaklaşan mermileri yok eden enerji kalkanı kurar | 73 | - |
| [commandhava.js](scripts/commandhava/index.md) | En yakın oyuncuda bir Mappet olayı tetikleyen hasarsız mermi | 1 | - |
| [commandparaly.js](scripts/commandparaly/index.md) | commandhava.js mermisinin felç olayını tetikleyen sürümü (en yakın oyuncu) | 1 | - |
| [ezo10.js](root-scripts/ezo10/index.md) | İki elin üstünde büyüyen dev yeşil enerji topunu bakılan bloğa fırlatır; alan patlar ve 10 saniye sonra onarılır | 37 | evet |
| [ezo3.js](root-scripts/ezo3/index.md) | "Green Cosmic Blast": bakılan oyuncuyu izleyen yeşil enerji topu fırlatan, kol pozlu ve şarj aşamalı saldırı | 45 | evet |
| [gojo_blue.js](scripts/gojo_blue/index.md) | Merkezine çeken mavi küre; 35 blok ilerler, bozduğu bloklar geri gelir | 1 | - |
| [gojo_purple.js](scripts/gojo_purple/index.md) | 30 blok ilerleyip menzil sonunda içine çöken mor küre; yeni sürüm bu hâliyle kabul etmez (kod taraması) | 4 | - |
| [GrimSlash.js](scripts/GrimSlash/index.md) | Animasyon olayından 3 saniye sonra 70 blok ilerleyen kılıç kesiği; kırdığı bloklar geri gelir | 1 | - |
| [hollow_purple.js](scripts/hollow_purple/index.md) | Bina boyunda mor küre; giderken her 20 blokta bir patlar | 2 | - |
| [hollow_purple.js](root-scripts/hollow_purple/index.md) | Aynı mor kürenin ikinci kopyası | 2 | - |
| [skull.js](root-scripts/skull/index.md) | Arkada yükselen beş dev kafatası, ağızlarından çıkan kırmızı ışınları bakılan noktada birleştirir | 54 | - |
| [testap.js](scripts/testap/index.md) | Oyuncuya tek bir lazer komutu çalıştırtır | 1 | - |
| [thanosay.js](root-scripts/thanosay/index.md) | Gökyüzünden dev bir ay çekip elde tutar, bakılan kişiye ya da yere fırlatıp büyük bir patlama yapar | 85 | - |
| [voidlarparcalama.js](scripts/voidlarparcalama/index.md) | Resimli mermi atar ve bakılan oyuncuda olay tetikler; voidlarspine.js kopyası, doku adresi bozuk | 1 | - |
| [voidlarspine.js](scripts/voidlarspine/index.md) | Resimli, 10 hasarlı mermi atar ve bakılan oyuncuda animasyon olayı tetikler | 1 | - |

#### Yakın dövüş ve tek hedef

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [AbstDmg.js](scripts/AbstDmg/index.md) | Bakılan oyuncunun canını yarıya indirir (32 blok) | 1 | - |
| [Atrainez.js](root-scripts/Atrainez/index.md) | Bakılan yöne çok hızlı atılır, 3 blok içindeki oyunculara zarar verir ve 30 blok içindekilere duyuru gösterir | 2 | - |
| [ezo4.js](root-scripts/ezo4/index.md) | Hedefin önünde belirip yeşil parçacıklı bir yumruk atar; hedef 100 hasar alıp geriye savrulur | 36 | evet |
| [ezo9.js](root-scripts/ezo9/index.md) | Hedefin içinden iskelet çekip çıkaran çok aşamalı pozlu saldırı; hedef fırlatılır ve bir süre izleyici modunda kalır | 44 | evet |
| [ezo_kiskac.js](root-scripts/ezo_kiskac/index.md) | "Yeşil Kıskaç": hedefi uzaktan enerjiyle kavrar, enerji bedenini kaplar ve patlayarak çevredeki blokları dağıtır | 54 | evet |
| [infablevurunca.js](scripts/infablevurunca/index.md) | Vuruş tetikleyicisi: olayın nesnesine kalıcıya yakın iksir etkileri verir (oyuncuya bağlandığında vuran etkilenebilir) | 2 | - |
| [kaosparcalama.js](root-scripts/kaosparcalama/index.md) | Hedefi kızıl kaos enerjisiyle kavrayıp havaya kaldıran ve parçalarına ayırıyormuş gibi gösteren büyü | 77 | - |
| [KaranlikKollar.js](root-scripts/KaranlikKollar/index.md) | Sırttan çıkan iki parçacık kolla vuruş yapar; vurulan kişi 10 blok fırlatılır ve 50 ek hasar alır | 34 | - |
| [Titanpoweramasyali.js](root-scripts/Titanpoweramasyali/index.md) | Açıkken her yumrukta seçilen komutu çalıştıran güç; paneli, ayarları ve vuruş olayını tanıyan kalibrasyonu vardır | 68 | - |

#### Alan saldırıları

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [GravitonCrush.js](root-scripts/GravitonCrush/index.md) | Bakılan hedefin üstüne art arda yerçekimi dalgaları indirir ve sonunda kendi kendine onarılan bir krater açar | 17 | - |
| [PhantomDesync.js](root-scripts/PhantomDesync/index.md) | Kullanıcıyı yaklaşık 4 saniye görünmez ve dokunulmaz yapar, her saniye yakındakilere hasar verir ve sonunda 10 blokluk bir şok dalgası yayar | 10 | - |
| [soldierboy.js](root-scripts/soldierboy/index.md) | Göğüste radyasyon biriktirip nükleer dalga olarak salan güç; dalgaya yakalananların güçleri ellerinden alınır | 89 | - |
| [sonsuzlukeldiveni.js](root-scripts/sonsuzlukeldiveni/index.md) | Altı taş takılınca parmak şaklatan eldiven: çevrimiçi oyuncuların yarısı toza dönüşür, sonra geri getirilebilir | 82 | - |
| [SyntaxCollapse.js](root-scripts/SyntaxCollapse/index.md) | Çevredeki alanı çökerten saldırı: bloklar sökülür, canlılar hasar alıp savrulur, alan sonra eski haline döner | 10 | - |
| [SystemPurge.js](root-scripts/SystemPurge/index.md) | Yarıçap içindeki canlıların bütün etkilerini siler, alan etkilerini temizler ve ardından yıkım dalgası bırakır | 10 | - |

#### Kalkan ve karşı saldırı

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [darbeemilimi.js](root-scripts/darbeemilimi/index.md) | Alınan ağır hasarı enerji olarak biriktirir ve tuşa basınca bakılan hedefe tek seferde geri verir | 6 | - |
| [enerjikalkanibypolat.js](root-scripts/enerjikalkanibypolat/index.md) | Çalıştırınca açılan, tekrar çalıştırınca kapanan enerji kalkanı; içeri girmek isteyenleri dışarı atar ve hasarı keser | 17 | - |
| [ezo6.js](root-scripts/ezo6/index.md) | Vurulunca hasarı iptal eden, saldırganın kolunu yakalayıp geriye fırlatan karşı saldırı | 37 | evet |
| [ezoickalkan.js](scripts/ezoickalkan/index.md) | İki yetenek: parçacıklı kalkan ve blokları içine çeken kara delik | 5 | - |
| [kalkan.js](scripts/kalkan/index.md) | Aç/kapa kalkan: yaklaşanı iter, gelen mermiyi geri çevirir | 6 | - |
| [YeniTanriGazabi.js](root-scripts/YeniTanriGazabi/index.md) | 8 saniyelik kalkan: kullananın kaybettiği can geri yüklenir, alınan hasar 10 blok içindeki en yakın varlığa yansıtılır | 14 | - |

#### Görsel güç efektleri

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [bifrost.js](root-scripts/bifrost/index.md) | Oyuncunun çevresinde 3,5 saniye dönen, renk değiştiren gökkuşağı ışık sütunu çizer | 7 | - |
| [ezo2.js](root-scripts/ezo2/index.md) | Yukarıdan inişe eşlik eden yoğun yeşil parçacık halkaları ve sütunları; yere değince 3,5 blok içindeki canlılara 60 hasar verip iter | 18 | - |
| [lati.js](root-scripts/lati/index.md) | Sırtta siyah kırmızı parçacık kanatları ve ayak altında dönen mor pentagramı aç kapa gösteren efekt | 9 | - |
| [pentagram.js](root-scripts/pentagram/index.md) | Oyuncunun ayağının altında 10 saniye dönen mor ve mavi parçacıklı pentagram çizer | 7 | - |

### Patlama, alan ve blok etkileri

Alan büyüleri, kraterler, yarıklar, blok yayılması ve kırılan yeri geri getirme. Kendin yazmak için: [Bloklar ve dünya](rehberler/bloklar/index.md), [Efektler](rehberler/efektler/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [alan.js](scripts/alan/index.md) | Genişleyen büyülü çember ve 25 blok yarıçaplı patlama; blok kırmaz | 7 | - |
| [alan2.js](scripts/alan2/index.md) | alan.js, hasarsız sürüm | 7 | - |
| [cekim_kuyusu.js](root-scripts/cekim_kuyusu/index.md) | Bakılan noktada karadelik açar; 20 blok içindeki varlıkları merkeze çeker, merkeze gelenleri ezer | 18 | - |
| [chroma_trail.js](root-scripts/chroma_trail/index.md) | Yürürken ayak altında bir süre sonra kaybolan renkli blok izi; ayar menülü | 35 | evet |
| [denem.js](scripts/denem/index.md) | alan.js, 30 hasarlı deneme sürümü; ilk hedeften sonra hata verir | 7 | - |
| [Grim2.js](scripts/Grim2/index.md) | Sohbet komutuyla çevredeki blokları halka halka başka bloğa çevirir, 3 dakika sonra geri alır | 19 | - |
| [havalinis.js](root-scripts/havalinis/index.md) | Ayağın altında patlama yapıp zeminde sığ yarıklar açar; çevredekilere hasar verir ve 10 saniye sonra onarır | 9 | - |
| [Jade.js](scripts/Jade/index.md) | Dönen siyah aura, çok hızlı mermi ve kendini onaran 15 blokluk krater; morph parçalanması | 9 | - |
| [Lal2.js](scripts/Lal2/index.md) | Grim2.js blok yayılmasının başka komut adıyla kullanılan sürümü | 19 | - |
| [Noctir22.js](scripts/Noctir22/index.md) | Oyuncunun durduğu yerde yukarı doğru 100 blokluk boşluk açar, 4 saniye sonra geri yükler | 1 | - |
| [patlamaduzelt.js](scripts/patlamaduzelt/index.md) | Alanı hafızaya kaydeder ve patlama kraterini katman katman geri yükler | 4 | - |
| [patlamakuvveti.js](root-scripts/patlamakuvveti/index.md) | Tetiklendikten 2 saniye sonra her yöne patlayan sonic clap: canlıları çok güçlü iter, blokları kaldırır ve geri koyar | 5 | - |
| [pirt.js](scripts/pirt/index.md) | Jade.js ile aynı büyü, daha düşük hasar | 9 | - |
| [pirt2.js](scripts/pirt2/index.md) | pirt.js, kraterin onarılması olmadan | 8 | - |
| [pirt3.js](scripts/pirt3/index.md) | pirt.js, morph parçalanması olmadan | 9 | - |
| [potion_rain.js](root-scripts/potion_rain/index.md) | Gökten seçilen türü yağdırır: iksir, örs, tavuk, resim, skin; menülü | 7 | - |
| [radiation_explosion.js](root-scripts/radiation_explosion/index.md) | Dalga dalga büyüyen radyasyon patlaması: 30 blokta yıkım, 50 blokta hasar; bloklar 1,5 dakika sonra geri gelir | 10 | - |
| [RadrasyonPatlamasiPolat.js](root-scripts/RadrasyonPatlamasiPolat/index.md) | Panelden girilen yarıçapta zehirli bir patlama yapar; çukur açılır, yeşil parçacıklar yükselir, bloklar 15 saniye sonra döner | 21 | - |
| [sasara.js](root-scripts/sasara/index.md) | Vurulan kişinin savrulup durduğu noktada yarık açar, çevresine hasar verir ve blokları geri koyar | 9 | - |
| [seismic.js](root-scripts/seismic/index.md) | Bakılan yöne doğru sütun sütun ilerleyen derin bir yarık açar; üstünde duranlar fırlar ve bloklar 15 saniye sonra döner | 4 | - |
| [seismic2.js](root-scripts/seismic2/index.md) | Oyuncunun bulunduğu noktada 20 blok yarıçaplı nükleer patlama yapar; ayak hizasındaki tek blok katmanını kaldırıp 2 dakika sonra geri koymak için yazılmıştır | 4 | - |
| [sentry_madde.js](root-scripts/sentry_madde/index.md) | Bakılan bloğu yerinden alıp hafızada tutar, ikinci kullanımda bakılan yere bırakır | 2 | - |
| [soniclap.js](root-scripts/soniclap/index.md) | 2 saniyelik güç toplamadan sonra yalnızca öndeki blokları ve oyuncu olmayan canlıları vuran, sonra blokları geri koyan alkış dalgası | 5 | - |
| [starr2.js](scripts/starr2/index.md) | Çevredeki ışığı emer, sarmal şarj olur, ışın atıp patlatır; bloklar geri yüklenir | 1 | - |
| [starrr.js](scripts/starrr/index.md) | Özel blokları emerek şarj olur, 10 saniye sonra büyük patlama yapar; alan geri yüklenir | 1 | - |
| [viltrumalt.js](root-scripts/viltrumalt/index.md) | Ayağın altında ağaç kökü gibi dallanan düzensiz bir çukur açar, çevreye hasar verir ve blokları geri koyar | 6 | - |
| [viltrumpat.js](root-scripts/viltrumpat/index.md) | Bakılan noktada tabanı rastgele derinleşen kare bir çukur açar, hasar verir ve 4 saniye sonra onarır | 5 | - |

### Kilitleme, tutma ve kontrol

Oyuncuyu dondurma, bir yöne baktırma, taşıma, telekinezi, zamanı durdurma. Kendin yazmak için: [Hareket ve konum](rehberler/hareket/index.md).

#### Dondurma ve felç

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [amasyalisakinelleme.js](root-scripts/amasyalisakinelleme/index.md) | Bakılan canlıyı tamamen felç eden "Sarı Gözler" gücü; donuk kişinin eşya, tuş ve saldırı olaylarını da iptal eder | 59 | - |
| [DeicideFreeze.js](scripts/DeicideFreeze/index.md) | Oyuncuyu olduğu yere kilitler | 1 | - |
| [DeicideUnFreeze.js](scripts/DeicideUnFreeze/index.md) | DeicideFreeze.js kilidini açar | 1 | - |
| [lae.js](root-scripts/lae/index.md) | 20 blok içindeki en yakın oyuncuyu etiketleyip sürekli yenilenen felç etkisiyle yerinde tutar | 2 | - |
| [laecoz.js](root-scripts/laecoz/index.md) | lae scriptinin felç ettiği oyuncuları çözer: etkiyi siler, parıltı gösterir ve etiketi kaldırır | 2 | - |
| [lsloospine.js](root-scripts/lsloospine/index.md) | 5 blok içinde bakılan hedefte bir Mappet olayı tetikler ve hedefi 10 saniye izleyici modunda tutar | 6 | - |
| [MercanRey3.js](scripts/MercanRey3/index.md) | Yere bırakılan işaret: içindekiler yavaşlar, çıkan yön algısını yitirir | 12 | - |
| [MercanRey5.js](scripts/MercanRey5/index.md) | Çevredeki herkesi 5 saniyeliğine dondurur, sonra serbest bırakır | 13 | - |
| [sylox.js](root-scripts/sylox/index.md) | 20 blok içindeki, kullanan dışındaki oyuncuları konumları ve bakışları sabit halde 10 saniye dondurur | 5 | - |

#### Baktırma ve baş eğdirme

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [BakBana.js](scripts/BakBana/index.md) | Bakılan oyuncuyu kendine baktırır ve bakışını kilitler | 1 | - |
| [BasEgdir.js](root-scripts/BasEgdir/index.md) | 30 blok içindeki oyuncuları ve diğer varlıkları script sahibine döndürüp başlarını eğdirir ve yavaşlatır; 10 saniye sonra ya da tekrar çalıştırınca biter | 13 | - |
| [DeicideLook.js](scripts/DeicideLook/index.md) | Bakılan oyuncuyu kendine çevirir, bakışını ve konumunu kilitler | 2 | - |
| [DeicideLookS.js](scripts/DeicideLookS/index.md) | Çalıştıran oyuncuyu belirli bir oyuncuya baktırıp kilitler | 2 | - |
| [DeicideUnLook.js](scripts/DeicideUnLook/index.md) | DeicideLook.js kilidini bakılan oyuncudan kaldırır | 1 | - |
| [DeicideUnlookS.js](scripts/DeicideUnlookS/index.md) | DeicideLookS.js kilidini açar | 1 | - |
| [Hipnoz.js](scripts/Hipnoz/index.md) | Oyuncunun önünde bir figür belirtir ve yarım saniye ona baktırır | 2 | - |
| [itaatamasyali.js](root-scripts/itaatamasyali/index.md) | Bakılan oyuncunun başını ve gövdesini eğip yerinde tutan gücün panelli sürümü; eğik kişiler listeden yönetilir | 51 | - |
| [KafaEyByPolat.js](root-scripts/KafaEyByPolat/index.md) | Bakılan oyuncunun kafasını yavaşça yere eğer ve tekrar çalıştırılana kadar o halde, yerinde sabit tutar | 7 | - |
| [NullObey.js](scripts/NullObey/index.md) | Bakılan oyuncuyu kilitler ve başını öne eğdirir | 2 | - |
| [Obey.js](scripts/Obey/index.md) | Oyuncuyu kilitleyip başını yavaş yavaş yere eğdirir, sonunda olay tetikler | 2 | - |
| [Obeys.js](scripts/Obeys/index.md) | Obey.js ile aynı dosya | 2 | - |
| [UnObey.js](scripts/UnObey/index.md) | Obey.js kilidini açar | 1 | - |
| [UnObeys.js](scripts/UnObeys/index.md) | UnObey.js ile aynı dosya | 1 | - |
| [ZorlaBakis.js](root-scripts/ZorlaBakis/index.md) | Üzerinde çalıştırılan oyuncunun kamerasını seçilen bir oyuncuya kilitler; tekrar çalıştırınca bırakır | 5 | - |

#### Tutma, taşıma ve telekinezi

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [ezo7.js](root-scripts/ezo7/index.md) | "Cosmic Chokehold": hedefi boğazından yakalayıp havada tutan pozlu kavrama; ezo8 ile bırakılır | 49 | evet |
| [ezo8.js](root-scripts/ezo8/index.md) | ezo7 ile tutulan oyuncuyu serbest bırakan ve iki tarafın eski morph'unu geri veren script | 38 | evet |
| [PolatCiftPortal.js](root-scripts/PolatCiftPortal/index.md) | Bakılan oyuncuyu üstünde ve altında açılan iki portal arasında, her geçişte hasar alacağı sonsuz bir döngüye sokar | 31 | - |
| [RuhDegistirmePolat.js](root-scripts/RuhDegistirmePolat/index.md) | Seçilen iki oyuncuyu birbirine yürütür ve yan yana gelince envanterlerini ve görünümlerini takas eder | 36 | - |
| [simbiyort.js](root-scripts/simbiyort/index.md) | İki oyuncuyu konak ve simbiyot olarak bağlar: konak güçlenir ya da simbiyot kontrolü alıp onu yanında sürükler | 38 | - |
| [TasimaByPolat.js](root-scripts/TasimaByPolat/index.md) | En yakın oyuncuyu kendi morph'unun taşıma noktasına ekler ve tekrar çalıştırılana kadar yanında taşır | 12 | - |
| [TelekinesiLal.js](scripts/TelekinesiLal/index.md) | Telekinezi: bakılan oyuncuyu havada tutar, tıklayınca blokları kırarak fırlatır | 47 | - |
| [TelekineziByPolat.js](root-scripts/TelekineziByPolat/index.md) | Bakılan oyuncuyu ya da NPC'yi havada tutup bakış yönüne taşıyan, kırmızı parçacık animasyonlu telekinezi gücü | 23 | - |
| [TelekineziByPolat2.js](root-scripts/TelekineziByPolat2/index.md) | Telekinezinin iki renkli sürümü: SHIFT ile açılan menüden 24 hazır renk ya da HEX koduyla parçacık renkleri seçilir | 31 | - |
| [Test (2).js](scripts/Test__2_/index.md) | Sessiz tuzaklar: üstünden zıplayanı ya da düşeni kilitler; menüden çek, yer değiştir, serbest bırak | 49 | - |
| [zincirkanca.js](root-scripts/zincirkanca/index.md) | Zincir kancası: 18 blok içindeki oyuncuyu kendine çeker; hedef eğilerek kurtulabilir | 8 | - |

#### Zaman ve zihin güçleri

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [zamankontrol.js](root-scripts/zamankontrol/index.md) | Zamanı durduran, geri saran, ileri alan ve hızını değiştiren panel; yakındaki oyuncu ve NPC hareketlerini kaydeder | 115 | evet |
| [zamantasi.js](root-scripts/zamantasi/index.md) | Zaman Taşı: varlıkları ve mermileri dondurma, yavaşlatma alanı, geri sarma, zaman döngüsü ve blok yaşlandırma | 91 | - |
| [zihintasi.js](root-scripts/zihintasi/index.md) | Zihin Taşı: kukla gibi yönetme, telepati, psişik ışın, telekinezi, yanılsama, zihin sesi ve kalkan olmak üzere yedi güç | 77 | - |

### Hareket ve ışınlanma

Uçuş, atılma, kaçınma, duvardan geçme, portal ve ışınlanma menüsü. Kendin yazmak için: [Hareket ve konum](rehberler/hareket/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [arkayatp.js](root-scripts/arkayatp/index.md) | 30 blok içinde bakılan oyuncunun hemen arkasına ışınlar ve kullananı ona dönük bırakır | 4 | - |
| [atraindash.js](root-scripts/atraindash/index.md) | 3 saniye bekleme süreli, bakılan yöne hızlı atılma; çevredekileri fırlatan ve ekrana yazı yazan kısım ise geçersiz bir çağrı yüzünden çalışmaz | 2 | - |
| [CircuitNoWayOut.js](scripts/CircuitNoWayOut/index.md) | Belirli bir oyuncudan 30 bloktan fazla uzaklaşanı geri çeker | 1 | - |
| [dashh.js](root-scripts/dashh/index.md) | Aç kapa çalışan hücum: açıkken oyuncuya sürekli hız etkisi verir, 2 blok yakınına giren canlılara hasar verip onları savurur; bunun için koşmak gerekmez | 11 | - |
| [denemeke.js](root-scripts/denemeke/index.md) | Vurulunca hasarı silip oyuncuyu yana ışınlayan, aç kapa çalışan kaçınma gücü | 9 | - |
| [ezoic_fly.js](scripts/ezoic_fly/index.md) | Süper kahraman uçuşu: süzülme, hızlı uçuş ve kraterli iniş | 6 | - |
| [ezoicportal.js](scripts/ezoicportal/index.md) | Parçacıkla çizilen portal görüntüsü: açılır, 30 saniye durur, sahibi yaklaşınca kapanır; ışınlamaz | 2 | - |
| [HasarAlmamaPolat.js](root-scripts/HasarAlmamaPolat/index.md) | Size nişan alan oyuncunun arkasına vurmadan önce ışınlar, üzerinize gelen mermilerden de yana kaçırır | 15 | - |
| [KaranlikPortalPolat.js](root-scripts/KaranlikPortalPolat/index.md) | Kafanın üstünde açılan portala değince seçilen yere ışınlayan, butonları oyun içinden düzenlenen portal menüsü | 63 | - |
| [m3rhaba.js](root-scripts/m3rhaba/index.md) | Vuruluş anında hasarı iptal edip oyuncuyu animasyonlu bir hamleyle yana kaçıran, Wesker tarzı kaçınma | 23 | evet |
| [phaseherobrinewhitegoku.js](root-scripts/phaseherobrinewhitegoku/index.md) | Duvara bakıp eğilince arkasındaki ilk boş noktaya geçiren mod | 12 | evet |
| [portalgunwhiteezoic.js](root-scripts/portalgunwhiteezoic/index.md) | Portal tabancası: seçilen iki nokta arasında iki yönlü ışınlanma | 18 | evet |
| [Saydam.js](scripts/Saydam/index.md) | Oyuncuya paketle uçuş ve hasar almama verir; görünmezlik vermez | 1 | evet |
| [sekmeasasiwhiteezoic.js](root-scripts/sekmeasasiwhiteezoic/index.md) | Sekme asası: bakış yönüne zıplatır, düşme hasarını önler | 8 | - |
| [TP.js](scripts/TP/index.md) | Işınlanma menüsü: ada göre ışınlanma, son 5 hedef, önceki konuma dönüş | 8 | - |
| [uzaytasi.js](root-scripts/uzaytasi/index.md) | Uzay Taşı: bakılan yere atlama, varlık çekme, yer değiştirme, süreli portal, çekim kuyusu, kafes ve boyut geçişi | 141 | evet |

### Morph, klon ve animasyon

Kılık değiştirme, skin uygulama, klon, hologram, emote ve sahne animasyonu. Kendin yazmak için: [Morph ve görünüm](rehberler/morph/index.md).

#### Kılık ve skin

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [codemanmorph.js](root-scripts/codemanmorph/index.md) | Zorunlu karakter seçimi: beden ve skin seçilir, her girişte geri giydirilir | 41 | - |
| [deneme3.js](root-scripts/deneme3/index.md) | 20 blok içinde bakılan canlının canını, niteliklerini, iksir etkilerini ve kuşandığı eşyaları kullanana kopyalar | 10 | - |
| [eldrixkilik.js](root-scripts/eldrixkilik/index.md) | Oyuncuları listeleyip morph'larını büyük bir canlı önizlemede döndüren ve seçileni uygulatan morph paneli | 22 | evet |
| [EyeHarvest.js](scripts/EyeHarvest/index.md) | Kullandıkça morph'un en yüksek canını 200 artırır (sınır 2000) | 1 | - |
| [fix_morphs.py](root-scripts/fix_morphs/index.md) | gojo_skills.js içindeki blok morph'larını model morph'larıyla değiştiren Python aracı | 1 | - |
| [Grim.js](scripts/Grim/index.md) | Bir oyuncunun skinini yalnızca kendi ekranında değiştirir; sohbet komutu ve menü | 37 | evet |
| [kilik.js](root-scripts/kilik/index.md) | Her oyuncunun son morph'unu kaydeder ve menüden seçilen kişinin görünümüne dönüştürür; çevrimdışı oyuncular da listede kalır | 24 | - |
| [KilikDegistirflex.js](scripts/KilikDegistirflex/index.md) | Kılık menüsü: başka oyuncunun morph'unu kopyalama, adresten skin uygulama | 2 | - |
| [kilikdegistirme.js](root-scripts/kilikdegistirme/index.md) | KilikDegistirflex.js kılık menüsünün, bir oyuncuyu koruyan yeni sürümü | 3 | - |
| [PolatElleme.js](root-scripts/PolatElleme/index.md) | Morph değiştirildiğinde eski morph'un can, hız ve yetenek ayarlarını yeni morph'a taşır; anlık can değişmez | 8 | - |
| [ResettingEllemeyinBozulur.js](root-scripts/ResettingEllemeyinBozulur/index.md) | Sunucudaki bütün oyuncuların morph geçmişini sürekli kaydeder; geri alma scriptinin (ResettingSword1) ilk yarısıdır | 18 | - |
| [ResettingSword1.js](root-scripts/ResettingSword1/index.md) | Kaydedilmiş morph geçmişini geriye sarar: scripti çalıştıran oyuncu her kullanımda bir önceki morph'una döner | 9 | - |
| [testo.js](scripts/testo/index.md) | Bakılan oyuncunun morph'unu kopyalar | 1 | - |

#### Klon, hologram ve resim

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [Hologram.js](scripts/Hologram/index.md) | Oyuncunun kendi skininden, olduğu yerde duran görüntüsünü bırakır; kodu karıştırılmış | 2 | - |
| [hologram2.js](root-scripts/hologram2/index.md) | İzleyici modunda gezerken oyuncunun yerinde onu izleyen bir hologram gösterir; tekrar çalıştırınca eski hale döner | 5 | - |
| [HologramByPolat.js](root-scripts/HologramByPolat/index.md) | Kullanıcının o anki görünümünden hologram bırakır; ayar ekranı vardır ve süre boyunca izleyici moduna geçirebilir | 16 | - |
| [impact_morph.js](root-scripts/impact_morph/index.md) | Merminin çarptığı yerde geçici resim morph'u gösterir | 3 | - |
| [impact_morph_block.js](root-scripts/impact_morph_block/index.md) | impact_morph.js işinin dönen resimli sürümü | 5 | - |
| [klon_siluet.js](root-scripts/klon_siluet/index.md) | Koşarken arkada kalan siluet izi; ayar menülü | 43 | - |
| [KlonlanmaLal.js](scripts/KlonlanmaLal/index.md) | Oyuncunun çevresinde onu taklit eden klonlar; sohbet komutuyla sayı, yenileme, temizleme | 47 | evet |
| [lokiiluzyon.js](root-scripts/lokiiluzyon/index.md) | Kullanıcının o anki görünümünü, bakış yönünü, canını ve elindeki eşyayı taşıyan bir NPC kopyası bırakır | 2 | - |
| [tft.js](scripts/tft/index.md) | Hologram.js ile aynı iş, satırlara bölünmüş | 3 | - |
| [VoidMultitoolPolat.js](root-scripts/VoidMultitoolPolat/index.md) | Kullanıcıyı izleyici moduna alıp yerine bir model bloğu koyar; blok kırılıp yeniden konunca oyuncu oraya döner | 18 | - |

#### Emote, poz ve sahne

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [animasyonamasyali.js](root-scripts/animasyonamasyali/index.md) | Kullanıcının morph'una Doctor Doom tarzı duruş, yürüyüş, koşu ve uçuş pozları ekleyen animasyon paketi | 58 | evet |
| [codemanemote.js](root-scripts/codemanemote/index.md) | Emote menüsü, gerçek butonlu ve tek listeden ayarlanan sürüm | 6 | - |
| [dovus.js](root-scripts/dovus/index.md) | İki oyunculu, 440 adımlık (yaklaşık 44 saniye) dövüş sahnesi: pozlar, replikler, yıldırımlı son yumruk | 68 | evet |
| [EmoteMenu.js](scripts/EmoteMenu/index.md) | Emote menüsü: listeden seçilen emote olayını tetikler | 4 | - |
| [EmoteMenu.js](root-scripts/EmoteMenu/index.md) | Tek panelli emote menüsü: çizilmiş butonlara basınca oturma, yatma, kalkma ve işaret olayları tetiklenir | 4 | - |
| [IstanbulBeyefendisi.js](root-scripts/IstanbulBeyefendisi/index.md) | Kullanıcının morph'una vakur bir beyefendinin durma, yürüme, koşma ve eğilme pozlarını ekleyen animasyon paketi | 60 | evet |
| [lokianimasyon.js](root-scripts/lokianimasyon/index.md) | Kullanıcının morph'una Loki tarzı kibirli duruş, kıvrak yürüyüş ve gösterişli koşu pozları ekleyen paket | 60 | evet |
| [lokipaket.js](root-scripts/lokipaket/index.md) | Morph'un kendi animasyonunu bozmadan yürüme, koşma, uçma ve yere iniş pozu ekleyen animasyon paketinin üçüncü sürümü | 54 | evet |

### Görünmezlik, gökyüzü ve ekran

Oyuncunun gördüğünü değiştiren scriptler: gizlenme, gök dokusu, sis, korku efektleri, sinematik, seyirci kipi. Kendin yazmak için: [Java sınıfları](rehberler/java/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [asdasdasdad.js](root-scripts/asdasdasdad/index.md) | Seçilen oyunculara korku efektleri gönderen "Kâbus Paneli": kararma, yüzler, gözler, kan, sesler ve siluetler | 83 | - |
| [eldrixkorku.js](root-scripts/eldrixkorku/index.md) | Hedefe yalnızca onun gördüğü sahte blok, morph, ses ve ekran bozulmaları gönderen büyük korku gösterisi paneli | 141 | - |
| [EzoicMask.js](scripts/EzoicMask/index.md) | Adı verilmiş maskeyi takanları belirli bir oyuncunun ekranından paketle siler | 12 | evet |
| [EzoicMask2.js](scripts/EzoicMask2/index.md) | EzoicMask.js, ayrı kayıtla çalışan ikinci maske | 12 | evet |
| [farawayekran.js](scripts/farawayekran/index.md) | Bakılan oyuncuda ekran olayını tetikler | 1 | - |
| [kanyamur.js](root-scripts/kanyamur/index.md) | 50 saniye boyunca oyuncunun çevresine kırmızı parçacık yağdırıp yakındakilere düzenli hasar veren kan yağmuru | 3 | - |
| [mask.js](root-scripts/mask/index.md) | Eşyaya mühür basıp maske yapan script: maskeyi takanları seçilen oyuncu göremez ve 20 saniyeliğine sersemletilebilir | 87 | - |
| [MercanElArosSky.js](scripts/MercanElArosSky/index.md) | 50 blok içindeki oyuncuların gökyüzünü özel dokuyla değiştirir | 12 | evet |
| [MercanElArosWorldFade.js](scripts/MercanElArosWorldFade/index.md) | 100 blokluk gri bölge: sis, birbirini görmeme ve ses kesilmesi | 29 | evet |
| [MercanMappetSkyChanger.js](scripts/MercanMappetSkyChanger/index.md) | Gökyüzü ve sis menüsü: doku adresi, renk, menzil, sıfırlama | 19 | evet |
| [sez.js](root-scripts/sez/index.md) | Bütün sunucuya aynı anda oynatılan sezon finali sinematiği: karakter konuşmaları, sesler, kamera ve yazılar | 64 | - |
| [simbiyotkubbe.js](root-scripts/simbiyotkubbe/index.md) | Gökyüzünü karartıp fırtına çıkaran kubbe: açıkken muaf olmayan herkes düzenli donma hasarı alır | 62 | - |
| [spatial_interference.js](root-scripts/spatial_interference/index.md) | Tanımlı bir bölgeye giren oyuncunun ekranında merkeze yaklaştıkça artan parazit, garip ses ve sahte kod hataları gösterir | 83 | - |
| [spectator-auto20s.js](scripts/spectator-auto20s/index.md) | Süreli seyirci kipi: menüden süre seçilir, bitince hayatta kalma kipine geçer | 8 | - |
| [spectator_timer.js](root-scripts/spectator_timer/index.md) | spectator-auto20s.js ile aynı script | 8 | - |
| [tepme.js](root-scripts/tepme/index.md) | Silah ateşlendiğinde bakışı 2 tick'te 6 derece yukarı kaldırıp sonraki 3 tick'te 2 derece geri indiren tepme efekti | 4 | - |
| [test.js](scripts/test/index.md) | Siyah sis, özel gökyüzü ve körlük döngüsü | 9 | evet |
| [test2.js](scripts/test2/index.md) | test.js, başka renk ve dokuyla | 9 | evet |
| [thevoidalan.js](root-scripts/thevoidalan/index.md) | 20 blok içindeki diğer oyuncuları karanlığa gömüp Void görünümüne çevirir; tekrar kullanınca çevrimiçi olanlar eski haline döner | 11 | - |
| [UnEzoicMask.js](scripts/UnEzoicMask/index.md) | EzoicMask.js etkisini kaldırır | 8 | evet |
| [UnEzoicMask2.js](scripts/UnEzoicMask2/index.md) | EzoicMask2.js etkisini kaldırır | 8 | evet |
| [untest.js](scripts/untest/index.md) | test.js etkisini sıfırlar | 7 | evet |
| [untest2.js](scripts/untest2/index.md) | untest.js ile aynı dosya | 7 | evet |

### NPC ve muhafızlar

Asker çağırma, takip ve koruma komutları, NPC'ye hedef verme. Kendin yazmak için: [NPC yönetimi](rehberler/npc/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [3NPC.js](scripts/3NPC/index.md) | NPC.js'in başka asker adlı, kısaltılmış hâli; bazı komutları eksik | 17 | - |
| [birak.js](root-scripts/birak/index.md) | Koruma NPC'lerini sohbetten yönetir: `.birak` saldırıyı bıraktırıp takip ettirir, `.koru` korumayı yeniden başlatır | 4 | - |
| [DwayneItem.js](root-scripts/DwayneItem/index.md) | Bakılan oyuncunun envanterinden bir eşya seçtirir, sonra o oyuncunun görünümünde ve o eşyayı tutan bir NPC getirir | 22 | - |
| [FarawayDusmanUI.js](scripts/FarawayDusmanUI/index.md) | Oyuncu adını yazıp NPC'nin düşman listesine ekleyen menü | 2 | - |
| [FarawayOrbAgg.js](scripts/FarawayOrbAgg/index.md) | NPC'yi 50 blok içindeki en yakın kayıtlı düşmana saldırtır | 2 | - |
| [knullarmy.js](root-scripts/knullarmy/index.md) | Ritüelle karanlıktan asker çağıran ordu scripti: üç asker tipi, takip ve saldırı emirleri, müttefikler ve parçacık ejderhası | 46 | - |
| [lokiiluzyontick.js](root-scripts/lokiiluzyontick/index.md) | Bağlandığı NPC'yi 200 tick (10 saniye) sonra kendiliğinden silen kısa tick scripti | 2 | - |
| [NPC.js](scripts/NPC/index.md) | Sohbet komutlarıyla yönetilen altı kişilik NPC ordusu: takip, koru, getir, sıraya gir | 17 | - |
| [npc.js](root-scripts/npc/index.md) | Zırh askısından muhafızlar: sohbetle çağır, takip ettir, saldırt, patlat | 8 | - |
| [npcherobrinewhitegoku.js](root-scripts/npcherobrinewhitegoku/index.md) | sessizbotgokuwhite.js komutanının başka NPC şablonlu, daha yavaş sürümü | 48 | - |
| [NPCPolat.js](root-scripts/NPCPolat/index.md) | Kendi bot ordunu kurduran büyük NPC scripti: menü, sohbet komutları, hedef ve takip emirleri, skin, yetki ve şifre ekranı | 101 | - |
| [sessizbotgokuwhite.js](root-scripts/sessizbotgokuwhite/index.md) | NPC birliği komutanı: dört asker; menü, sağ tık ve sohbetle takip, koruma, devriye, saldırı | 48 | - |

### Mini oyunlar

Mappet arayüzünde oynanan oyunlar, düello arenası, çekiliş ve tıklama testi. Kendin yazmak için: [Mini oyunlar](rehberler/oyunlar/index.md), [Arayüz](rehberler/arayuz/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [arcade.js](root-scripts/arcade/index.md) | Tek scriptte oyun salonu: Breakout, Tetris, 2048 ve bilgisayara karşı oynanan satranç aynı menüden açılır | 37 | - |
| [atari.js](root-scripts/atari/index.md) | Seviyeli Breakout oyunu: zırhlı tuğlalar, güç kapsülleri, kombo ve en yüksek puan kaydı vardır | 37 | - |
| [athenaarena.js](root-scripts/athenaarena/index.md) | Sıra tabanlı düello arenası: karakter gücüne göre can ve saldırı, RP zarı, savaş cephesi ve Elo sıralaması | 114 | - |
| [ceo_poster.js](root-scripts/ceo_poster/index.md) | Bütün oyunculara kasa açma animasyonlu ödül ruleti gösterir ve çıkan komik ödülü verir | 27 | - |
| [ceo_rulet_tek.js](root-scripts/ceo_rulet_tek/index.md) | Fişle çalışan on farklı eğlence makinesi: rulet, slot ve benzerleri; ödül kaydı bağlantı kopsa da korunur | 75 | - |
| [EBlackJack.js](scripts/EBlackJack/index.md) | Tek kişilik yirmi bir (blackjack) | 15 | - |
| [EPaints.js](scripts/EPaints/index.md) | Çizim programı: fırça ve tuval | 4 | - |
| [Mayintarlasi.js](scripts/Mayintarlasi/index.md) | Mayın tarlası: 10x10 alan, 15 mayın, bayrak düğmesi | 13 | - |
| [poker.js](scripts/poker/index.md) | Çok masalı poker: lobi, masa kurma, bahis, sıra; kazananı belirlemez | 18 | - |
| [Power.js](scripts/Power/index.md) | 10 saniyelik güç testi: tıklama sayısından vuruş gücü | 5 | - |
| [satranc.js](scripts/satranc/index.md) | Yapay zekâya karşı satranç | 20 | - |
| [Tetris.js](root-scripts/Tetris/index.md) | Tam özellikli Tetris: hayalet parça, saklama, sonraki üç parça, duvar itmesi, kombo puanı ve seviye hızlanması | 46 | - |
| [UnPowerTraining.js](scripts/UnPowerTraining/index.md) | Güç çalışması değerlerini sıfırlar | 1 | - |

### Eşya, envanter ve market

Envanter okuyan ve yazan menüler, dükkân, pazar, mağaza vitrini, kaynak dağıtma. Kendin yazmak için: [Eşya ve envanter](rehberler/envanter/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [athenaarena2.js](root-scripts/athenaarena2/index.md) | Model ve aksesuar mağazası vitrini (v3): kategoriler, favoriler, gömülü piksel resimler ve satıcıya fiyat sorma | 61 | - |
| [athenastore.js](root-scripts/athenastore/index.md) | Aksesuar ve model mağazası: ürün listesi, büyük önizleme, favoriler ve satıcıya fiyat sorma talebi | 44 | - |
| [codemankasilma.js](root-scripts/codemankasilma/index.md) | 5 dakikada bir kaynak paketi veren ocak menüsü; canlı geri sayım | 27 | - |
| [codemanmarket.js](root-scripts/codemanmarket/index.md) | Gece Pazarı: 10 yuvalı, stoklu dükkân; ödeme eşyayla yapılır | 36 | - |
| [codemanmarketyonetimpaneli.js](root-scripts/codemanmarketyonetimpaneli/index.md) | Gece Pazarı'nın yönetici paneli: ürün, fiyat ve stok | 31 | - |
| [EnventerCalByPolat.js](root-scripts/EnventerCalByPolat/index.md) | Bakılan oyuncunun envanterini panelde gösterir ve seçilen eşyayı oradan alıp kullanana verir | 6 | - |
| [enverisim.js](root-scripts/enverisim/index.md) | Vurulan oyuncunun envanterini vurana salt okunur bir pencerede gösterir | 4 | - |
| [itemcal.js](root-scripts/itemcal/index.md) | 50 blok içinde bakılan oyuncunun elindeki eşyayı alıp kullanana veren kısa script | 2 | - |
| [ladyitem.js](scripts/ladyitem/index.md) | Bakılan oyuncunun envanterini gösterir, seçilen eşyayı alır | 2 | - |
| [LeoEnv.js](scripts/LeoEnv/index.md) | Kendi envanterinden seçilen eşyayı çoğaltan menü | 3 | - |
| [sandikbypolat.js](root-scripts/sandikbypolat/index.md) | Bakılan bloğun üstüne gökten, içi önceden belirlenmiş eşyalarla dolu bir sandık düşürür | 11 | - |
| [yedekenvanterwhitegoku.js](root-scripts/yedekenvanterwhitegoku/index.md) | 27 yuvalık yedek çanta; içindekiler ölümde silinmez | 18 | - |
| [zumrutpazariv2amasyali.js](root-scripts/zumrutpazariv2amasyali/index.md) | Oyuncuların zümrütle eşya alıp sattığı kalıcı pazar: ilanlar, fiyat karşılaştırma, süre takibi ve satış geçmişi | 67 | - |

### Rol yapma sistemleri ve paneller

Bilgisayar, telsiz, talep merkezi, strateji haritası, yetenek ağacı, telepati ve benzeri büyük sistemler. Kendin yazmak için: [Büyük sistemler](rehberler/sistemler/index.md), [Veri saklama](rehberler/veri-saklama/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [Ae.js](scripts/Ae/index.md) | Sorgu alanı: hedefle alan açma, soru sorma, morph kilidi, yanına çağırma, bağ mesajı | 52 | evet |
| [amasyalimentalhistory.js](root-scripts/amasyalimentalhistory/index.md) | Bağlanan karakterin sunucudaki geçmişini film gibi gösteren hafıza makinesi: arama, arşiv, anı defteri ve analiz | 121 | - |
| [athenarpmerkezi2.js](root-scripts/athenarpmerkezi2/index.md) | Rol yapma sunucusu için talep merkezi: eşya, inşa, şikâyet ve destek talepleri, atama, notlar ve istatistikler | 91 | - |
| [codemanbilgisayar.js](root-scripts/codemanbilgisayar/index.md) | AthenaOS 3: masaüstü ve dokuz uygulamalı oyun içi bilgisayar | 254 | - |
| [codemandeath.js](root-scripts/codemandeath/index.md) | Ölüm hapsi: ölen oyuncuyu süreyle yukarıda, kör hâlde bekletir | 33 | - |
| [codemanskilltree.js](root-scripts/codemanskilltree/index.md) | Kanlı Ay yetenek ağacı: altı dal, puanla açılan düğümler, HUD, yönetici komutları | 138 | - |
| [Darklord.js](root-scripts/Darklord/index.md) | Kan gücü sistemi: göz komutları, telepati menüsü, kan havuzu, alan, zırh | 175 | evet |
| [evren.js](root-scripts/evren/index.md) | Birlik kurma, bölge fethetme, ittifak ve savaş ilanı içeren kalıcı strateji haritası paneli | 101 | - |
| [HologramMenu.js](scripts/HologramMenu/index.md) | Güvenlik paneli: altı kutulu menü ve bölgenin içindekileri dışarı atan kalkan | 9 | - |
| [keyroom.js](scripts/keyroom/index.md) | Şifre tuş takımı: doğru şifreyle açılan kapı menüsü | 3 | - |
| [KezarAda.js](root-scripts/KezarAda/index.md) | /ada komutuyla başlayan adak ritüeli: hedefi sahneye alır, sohbetten dilek bekler ve ritüeli aşama aşama yürütür | 62 | - |
| [MercanRey1.js](scripts/MercanRey1/index.md) | Olasılık okuma: çevredeki canlıların eşya ve hareketinden sınıf ve hamle tahmini | 26 | - |
| [MercanRey2.js](scripts/MercanRey2/index.md) | Bilgi hırsızı: bakılan oyuncuyu izleyip alışkanlık, bağ ve zayıflık profili çıkarır | 34 | - |
| [MercanRey4.js](scripts/MercanRey4/index.md) | Hedefi 10 saniye izler ve sıradaki hamlesini tahmin eder | 18 | - |
| [MercanRey6.js](scripts/MercanRey6/index.md) | Toplanan profilden hedefin yapabileceği hamleleri ve bağlarını yazar | 19 | - |
| [sdaw.js](root-scripts/sdaw/index.md) | Mana harcayan yetenek menüsü iskeleti: listedeki her yetenek ayrı bir scripti çağırır, mana yalnızca menü açıkken dolar | 25 | evet |
| [SuperDuyma.js](root-scripts/SuperDuyma/index.md) | 30 bloktan uzak, 248 bloktan yakın sohbet mesajlarını mesafe ve yön bilgisiyle kullanana ileten süper duyma gücü | 15 | - |
| [TelsizByPolat.js](root-scripts/TelsizByPolat/index.md) | Numara tabanlı mesajlaşma paneli: uzun mesajlar, kaydırılabilir sohbet geçmişi, son sohbetler listesi ve grup sohbetleri | 55 | - |
| [test.js](root-scripts/test/index.md) | codemanbilgisayar.js bilgisayarının eski sürümü (EZOIC OS v2.0) | 174 | - |
| [YaziStiliByPolat.js](root-scripts/YaziStiliByPolat/index.md) | Sohbet stili seçtiren script: mesaj ekran ortasında koyu kırmızı çıkabilir ya da sade beyaz satır olarak gidebilir | 12 | - |
| [zihingucu.js](root-scripts/zihingucu/index.md) | Telepati sistemi: yakındaki zihinleri radarda görme, kademeli zihin okuma, fısıldama, kalkan ve iki oyuncu arasında bağ | 102 | - |

### Yönetim ve yardımcı araçlar

Yetkiliye yönelik kısa araçlar, bölge kopyalama, şaka paneli ve sohbet yardımcıları. Kendin yazmak için: [Sohbet ve komutlar](rehberler/sohbet-ve-komut/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [amasyalihile.js](root-scripts/amasyalihile/index.md) | Uçuş, hız, radar gibi özellikleri tek menüden açıp kapatan, sunucu tarafında çalışan "Nova Client" menüsü | 19 | - |
| [amasyalikoordinat.js](root-scripts/amasyalikoordinat/index.md) | Çevrimiçi oyuncuları listeleyip seçilen oyuncunun koordinatını, boyutunu ve uzaklığını yalnızca kullanana yazan panel | 23 | - |
| [amasyalilokasyon.js](root-scripts/amasyalilokasyon/index.md) | Bulunulan noktanın çevresindeki küp bölgeyi sandık içleriyle birlikte kopyalayan ve başka yere yapıştıran panel | 19 | evet |
| [deneme.js](root-scripts/deneme/index.md) | Yeni başlayanlar için basit menü örneği: canı doldurma, gündüz yapma, elmas verme ve mesaj gönderme butonları | 4 | - |
| [deneme1.js](root-scripts/deneme1/index.md) | 10 blok içinde bakılan oyuncuda bir Mappet olayı tetikler ve o oyuncuyu belirlenen warp noktasına gönderir | 4 | - |
| [divide.js](scripts/divide/index.md) | Bakılan ya da adı yazılan oyuncuya yalnızca onun göreceği mesaj gönderir | 6 | - |
| [FarawayKick.js](scripts/FarawayKick/index.md) | Bakılan oyuncuyu sunucudan atar | 1 | - |
| [jumpscares.js](root-scripts/jumpscares/index.md) | 25 blok içinde bakılan oyuncuda seçilen korkutma olayını tetikleyen kısa script | 4 | - |
| [mahouasa.js](root-scripts/mahouasa/index.md) | Bakılan noktanın 5 blok çevresindeki her oyuncuda aynı Mappet olayını tetikler | 5 | - |
| [main.js](scripts/main/index.md) | Sohbette !ai ile açılan yapay zekâ penceresi; CustomNPCs scriptidir, Mappet'te çalışmaz | 18 | evet |
| [PolatKol.js](root-scripts/PolatKol/index.md) | Her çalıştırmada iki Mappet olayından yalnızca birini dönüşümlü tetikleyen kısa yardımcı: ilkinde birincisi, sonrakinde ikincisi, sonra yine birincisi | 3 | - |
| [RootKidHesabcal.js](scripts/RootKidHesabcal/index.md) | Oyuncuyu seyirci kipine alıp belirli bir oyuncuyu izletir, morph'unu ona verir | 2 | - |
| [RootkidHesabcaldur.js](scripts/RootkidHesabcaldur/index.md) | RootKidHesabcal.js ile başlayan izletmeyi bitirir | 2 | - |
| [States-Polat.js](root-scripts/States-Polat/index.md) | Kendi state'lerini ya da bulunulan boyuttaki oyuncuların state'lerini silen iki butonlu bakım menüsü | 5 | - |
| [trol.js](root-scripts/trol/index.md) | Seçilen oyuncuya zararsız şakalar yapan sekmeli panel: havaya fırlatma, dondurma, sahte sesler ve ekran etkileri | 28 | - |

### Sunucu scriptleri

Sunucu klasöründen alınan 98 scriptin alfabetik listesi: [scripts/index.md](scripts/index.md) · ham dosyalar: [raw/SUNUCU-SKRİPTLER/](raw/SUNUCU-SKR%C4%B0PTLER/)

### Kök scriptler

Ayrıca yüklenen 164 scriptin alfabetik listesi: [root-scripts/index.md](root-scripts/index.md) · ham dosyalar: [raw/](raw/)

## Yeni sürüm

Buradaki ayarlar, komutlar ve yöntemler yalnızca yeni Mappet sürümünde (v1.2.451 ve üstü) vardır; wiki'nin geri kalanı genel Mappet'i anlatır. "Mappet 1.3.38 ve üstü" ya da "1.3.41 ve üstü" yazan sayfalar en yenileridir. Son sürümde değişenler: [1.3.41 sürüm notları](yenilikler/surum-notlari.md). Yazılanlar Mappet 1.3.41 kaynak koduyla karşılaştırıldı; aksi yazmayan sayfalar oyunda denenmedi.

### Yeni sürüm: deneme rehberi

Özellikleri oyunda sırayla denemek için 10 sayfa. Dizin: [yeni-surum/index.md](yeni-surum/index.md)

| Sayfa | Ne var |
|---|---|
| [Hazırlık ve ayarlar](yeni-surum/hazirlik.md) | Sürüm, yedek, `gui.new_look` ve `gui.dialogue_typewriter`, ses ve doku sınırları |
| [Yeni arayüz (Stil A)](yeni-surum/arayuz.md) | Sol gezinme ve grupları, yol çubuğu, kayıt durumu |
| [Ses paneli ve sunucu senkronu](yeni-surum/ses-paneli.md) | Üç sekme, Dosya seç ile yükleme, senkron çubuğu |
| [Scriptte ses: playAudio ve hata kontrolü](yeni-surum/script-ses.md) | `playAudio`, `playStaticAudio`, `fadeAudio`, `mappet.getAudioError` |
| [Doku kütüphanesi (mp.tex)](yeni-surum/dokular.md) | Dokular paneli, `mp.tex:` adresi, sınırlar, scriptten doku |
| [Diyalog yazı efekti](yeni-surum/diyalog.md) | Harf harf metin, Boşluk ile tamamlama, 1-9 ile yanıt |
| [Üretim masası kategorileri](yeni-surum/uretim-kategorileri.md) | Tarif kategorisi ve masadaki sekmeler |
| [Güvenlik paneli sekmeleri](yeni-surum/guvenlik-paneli.md) | Üst çubuktaki sekmeler, ekle/sil, enforce kipi |
| [Paket dışa/içe aktarma ve script bütünlüğü](yeni-surum/paketler.md) | `/mp pack export/import`, onaysız script'ler, `/mp script dts` |
| [Kontrol listesi ve bilinen açıklar](yeni-surum/kontrol-listesi.md) | İşaretlenecek maddeler, bilinen hatalar, sorun bildirme |

### Özel alan

Oyuncunun kişisel çalışma yeri: kendi scriptleri, HUD'ları, arayüzleri, tuşları, eşya deposu ve morph yedekleri. `O` tuşuyla ya da `/alan` ile açılır; Mappet 1.3.38 ve üstü gerekir. Tek oyunculu dünyada ve iki oyunculu yerel ağda denendi. Dizin: [ozel-alan/index.md](ozel-alan/index.md)

| Sayfa | Ne var | Parça |
|---|---|---|
| [Giriş ve izinler](ozel-alan/giris.md) | Açmanın üç yolu, kime ait olduğu, hangi bölümün hangi izni istediği | 2 |
| [İlk script](ozel-alan/ilk-script.md) | Yazma, çalıştırma, `/alan calistir`, adın önce kendi alanında aranması | 3 |
| [Olaylar, tuşlar ve zamanlayıcı](ozel-alan/olaylar-ve-tuslar.md) | Script ayarları penceresi, 28 olay, tuş verme, `executeScript`, `scheduleScript` | 5 |
| [HUD editörü](ozel-alan/hud-editoru.md) | HUD'u ekrana koyma, scriptten `changeHUDMorph` ile değiştirme | 2 |
| [Arayüz editörü](ozel-alan/arayuz-editoru.md) | Oyunda açma, `mappet.getUI`, düğmeye kod bağlama | 2 |
| [Eşyaya, bloğa ve sunucu ayarına koyma](ozel-alan/esyaya-koyma.md) | Kişisel script adımı, gereken izinler, başkaları için çalışması | 2 |
| [Paylaşma](ozel-alan/paylasma.md) | Çalıştırabilir, Görebilir, Düzenleyebilir; süre, kabul etme | 3 |
| [Eşya deposu](ozel-alan/depo.md) | Taşıma, sınırlar, mesajlar, kilitli depo | 3 |
| [Morph yedekleri](ozel-alan/morph-yedekleri.md) | Morph'u ayarlarıyla yedekleme ve geri getirme | 2 |
| [İşlem limiti, sınırlar ve konsol](ozel-alan/sinirlar.md) | Süre hakkı, sayılar, konsol mesajlarının anlamı | 3 |
| [Kurucular için](ozel-alan/kurucular.md) | Sınırları değiştirme, hepsini durdurma, oyuncuların alanları, depo kilidini açma | 3 |

### Yeni sürüm başvurusu (Aralık 2026)

Aralık 2026'da eklenen ve değişen her şey, metot metot ve ayar ayar: 46 konu, 267 sayfa. Dizin: [yenilikler/index.md](yenilikler/index.md)

#### Script yenilikleri

Giriş: [yenilikler/script/index.md](yenilikler/script/index.md)

| Konu | Parça |
|---|---|
| [Script ile ses çalma (playAudio, playStaticAudio)](yenilikler/script/ses-calma.md) | 6 |
| [Çalan sesi script ile kontrol](yenilikler/script/ses-kontrol.md) | 6 |
| [Sesi atlatma, duraklatma ve konumunu okuma](yenilikler/script/ses-konum.md) | 2 |
| [Script ile ses hazırlama ve hata okuma (loadAudio, isAudioReady, getAudioError)](yenilikler/script/ses-hazirlama.md) | 7 |
| [Tuş bypass (hotkey override)](yenilikler/script/tus-bypass.md) | 5 |
| [Kısayol tuşlarını scriptten kurma (setHotkey)](yenilikler/script/kisayol-tuslari.md) | 3 |
| [Script kalıcı depolama (script storage)](yenilikler/script/depolama.md) | 5 |
| [Süreli durumlar (timed states)](yenilikler/script/sureli-durumlar.md) | 4 |
| [Tetikleyici: player_command (oyuncu komut çalıştırdı)](yenilikler/script/player-command.md) | 4 |
| [Oyuncu boyut değiştirdi tetikleyicisi (`player_dimension_change`)](yenilikler/script/player-dimension-change.md) | 3 |
| [Script modülleri: `require()`](yenilikler/script/require.md) | 6 |
| [Script'ten HTTP (c.httpGet, c.httpPost)](yenilikler/script/http.md) | 4 |
| [Zamanlanmış script çağrıları](yenilikler/script/zamanlama.md) | 6 |
| [TypeScript tanım dosyası (mappet.d.ts)](yenilikler/script/dts.md) | 5 |
| [Doku kütüphanesi ve script doku API'si](yenilikler/script/dokular.md) | 7 |
| [Toplu blok işlemleri (fill, fillTileEntities, replaceBlocks) ve hacim sınırı](yenilikler/script/toplu-blok.md) | 5 |
| [İlerleme çubuğu (progress bar) bileşeni](yenilikler/script/ui-ilerleme.md) | 5 |
| [Script arayüzü ses bileşeni (sound)](yenilikler/script/ui-ses.md) | 5 |
| [Script UI: bildirim (notify) ve kaydırma (scrollTo / scrollToEnd)](yenilikler/script/ui-bildirim-kaydirma.md) | 5 |
| [Arayüz editörü paneli (GuiUIPanel)](yenilikler/script/ui-editoru.md) | 8 |
| [/mp script komutları](yenilikler/script/mp-script-komutlari.md) | 5 |
| [Script bütünlüğü ve onay (Script Integrity)](yenilikler/script/script-butunlugu.md) | 4 |
| [Script sandbox (hangi sınıflara erişilir, dosya hapishanesi, komut koruması)](yenilikler/script/sandbox.md) | 10 |
| [Varlık, oyuncu ve NPC script API'si: Aralık 2026 değişiklikleri](yenilikler/script/varlik-degisiklikleri.md) | 5 |
| [Diğer script API değişiklikleri (Aralık 2026)](yenilikler/script/diger-degisiklikler.md) | 5 |
| [Script'ten event, arayüz ve tetik oluşturma](yenilikler/script/icerik-api.md) | 10 |

#### Arayüz ve paneller

Giriş: [yenilikler/arayuz/index.md](yenilikler/arayuz/index.md)

| Konu | Parça |
|---|---|
| [Yeni görünüm (Stil A)](yenilikler/arayuz/yeni-gorunum.md) | 6 |
| [Sunucu ayarları, Loglar, Bölgeler ve Koşul modelleri paneli (Aralık 2026 yenilemesi)](yenilikler/arayuz/ayarlar-loglar-bolgeler.md) | 8 |
| [Görev paneli ve görev takipçisi (HUD)](yenilikler/arayuz/gorevler-takipci.md) | 5 |
| [NPC paneli, NPC araç ve durum ekranları, fraksiyon paneli, durum düzenleyici (Aralık yeni görünümü)](yenilikler/arayuz/npc-fraksiyon-durumlar.md) | 6 |
| [Diyalog ekranı (GuiInteractionScreen): yazı efekti, tuşlar, yanıtlar](yenilikler/arayuz/diyalog-ekrani.md) | 5 |
| [Üretim masası tarif kategorileri](yenilikler/arayuz/uretim-kategorileri.md) | 4 |
| [Düğüm (node) editörleri: olay, fonksiyon ve diyalog](yenilikler/arayuz/dugum-editorleri.md) | 6 |
| [Tetikleyici ve koşul editörleri](yenilikler/arayuz/tetikleyici-kosul-editorleri.md) | 9 |
| [Script editöründe otomatik tamamlama](yenilikler/arayuz/otomatik-tamamlama.md) | 7 |
| [Script editörü: bul / değiştir ve satıra git](yenilikler/arayuz/bul-degistir.md) | 6 |
| [Script REPL, kütüphane ve belge pencereleri](yenilikler/arayuz/repl-belgeler.md) | 9 |
| [HUD sahneleri](yenilikler/arayuz/hud-sahneleri.md) | 4 |
| [Blok ekranları (tetikleyici, yayıcı, bölge, koşul modeli, özel işlevsellik, özel blok)](yenilikler/arayuz/blok-ekranlari.md) | 9 |
| [Panelde kaydetme, yedekler ve bozuk dosya kurtarma](yenilikler/arayuz/kaydetme-yedekler.md) | 8 |

#### İçerik paketi ve güvenlik

Giriş: [yenilikler/paket-guvenlik/index.md](yenilikler/paket-guvenlik/index.md)

| Konu | Parça |
|---|---|
| [İçerik paketi: /mp pack export ve /mp pack import](yenilikler/paket-guvenlik/icerik-paketi.md) | 4 |
| [Güvenlik sertleştirme ayarları (Hardening) ve hazır ayarlar (Presets)](yenilikler/paket-guvenlik/sertlestirme.md) | 7 |
| [Güvenlik paneli, izinler ve oturum onayı](yenilikler/paket-guvenlik/guvenlik-paneli.md) | 9 |
| [Doğrulanmış client ve güvenli bağlantı (sunucu sahibi)](yenilikler/paket-guvenlik/dogrulanmis-client.md) | 7 |
| [Lisans sistemi (sunucu sahibi)](yenilikler/paket-guvenlik/lisans.md) | 5 |
| [Script kilidi ve yaratıcı kipte eşya koruması](yenilikler/paket-guvenlik/script-kilidi.md) | 3 |

#### Nashorn script motoru

Motorun genel anlatımı her Mappet sürümü için geçerlidir. Giriş: [nashorn/index.md](nashorn/index.md)

| Konu | Parça |
|---|---|
| [Script motoru: Nashorn'a giriş](nashorn/motor.md) | 5 |
| [Script dosyası ve panel ayarları](nashorn/script-dosyasi.md) | 6 |
