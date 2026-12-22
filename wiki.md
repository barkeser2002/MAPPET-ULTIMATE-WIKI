# MAPPET ULTIMATE WIKI

Minecraft 1.12.2 Mappet modunda script yazmak için Türkçe bilgi bankasının ana sayfası. Wiki'deki her sayfaya buradan gidilir.

## Nereden başlamalı

- **Yeni başlıyorum:** önce [Temeller](rehberler/temeller/index.md) rehberini oku, sonra [başlangıç çalışmalarını](calismalar/baslangic/index.md) B1'den sırayla yap. Bilmediğin terim için [sözlük](sozluk/index.md).
- **Script yazıyorum:** işini [yapmak istediğin iş](#yapmak-istediğin-iş) tablosunda bul; her satır rehberi, kopya kâğıdını ve benzer gerçek scriptleri gösterir.
- **Bir şey arıyorum:** yöntem, hata mesajı, komut ya da ses adı için [aradığın bilgi](#aradığın-bilgi) tablosuna bak.
- **Scriptim çalışmıyor:** [script çalışmıyor](sss/script-calismiyor.md) sayfasından başla, sonra [hata mesajları](sss/hata-mesajlari.md).

### Yapmak istediğin iş

| Yapmak istediğin | Rehber | Açık tut | Gerçek scriptler |
|---|---|---|---|
| İlk scripti yazmak, tetikleyiciye bağlamak | [Temeller](rehberler/temeller/index.md) | [Olay nesnesi](kopya-kagidi/olay-nesnesi.md) | [Yönetim ve yardımcı araçlar](#yönetim-ve-yardımcı-araçlar) |
| Menü, panel ya da HUD yapmak | [Arayüz](rehberler/arayuz/index.md), [Grafik](rehberler/grafik/index.md) | [Arayüz](kopya-kagidi/arayuz.md) | [Rol yapma sistemleri ve paneller](#rol-yapma-sistemleri-ve-paneller) |
| AthenaRP istemcisinde özel tuval çizmek | [Athena UI](rehberler/athena-arayuz/index.md) | [Athena UI](kopya-kagidi/athena-ui.md) | - |
| Saldırı ya da yetenek yazmak | [Hedef bulma](rehberler/hedefleme/index.md), [Hasar](rehberler/hasar/index.md), [Efektler](rehberler/efektler/index.md) | [Efekt adları](kopya-kagidi/efekt-adlari.md) | [Güç setleri ve saldırılar](#güç-setleri-ve-saldırılar) |
| Yeteneği bir eşyaya bağlamak | [Scriptli eşyalar](rehberler/esya-tetikleyici/index.md) | [Olay nesnesi](kopya-kagidi/olay-nesnesi.md) | [Güç setleri ve saldırılar](#güç-setleri-ve-saldırılar) |
| Patlama, krater, geri gelen blok yapmak | [Bloklar ve dünya](rehberler/bloklar/index.md) | [Efekt adları](kopya-kagidi/efekt-adlari.md) | [Patlama, alan ve blok etkileri](#patlama-alan-ve-blok-etkileri) |
| Oyuncuyu dondurmak, çekmek, uçurmak, ışınlamak | [Hareket ve konum](rehberler/hareket/index.md) | [Oyuncu ve varlık](kopya-kagidi/oyuncu-ve-varlik.md) | [Kilitleme, tutma ve kontrol](#kilitleme-tutma-ve-kontrol), [Hareket ve ışınlanma](#hareket-ve-ışınlanma) |
| Kılık, skin, klon ya da animasyon yapmak | [Morph ve görünüm](rehberler/morph/index.md), [teknikler](teknikler/index.md) | [Oyuncu ve varlık](kopya-kagidi/oyuncu-ve-varlik.md) | [Morph, klon ve animasyon](#morph-klon-ve-animasyon) |
| NPC çağırmak ve yönetmek | [NPC yönetimi](rehberler/npc/index.md) | [Oyuncu ve varlık](kopya-kagidi/oyuncu-ve-varlik.md) | [NPC ve muhafızlar](#npc-ve-muhafızlar) |
| Sohbet komutu yazmak | [Sohbet ve komutlar](rehberler/sohbet-ve-komut/index.md) | [Komutlar](kopya-kagidi/komutlar.md) | [Yönetim ve yardımcı araçlar](#yönetim-ve-yardımcı-araçlar) |
| Veri saklamak: puan, seviye, ayar | [Veri saklama](rehberler/veri-saklama/index.md) | [State](kopya-kagidi/state.md) | [Rol yapma sistemleri ve paneller](#rol-yapma-sistemleri-ve-paneller) |
| Bekleme süresi, döngü, geri sayım kurmak | [Zamanlama](rehberler/zamanlama/index.md) | [Zamanlama](kopya-kagidi/zamanlama.md) | [Güç setleri ve saldırılar](#güç-setleri-ve-saldırılar) |
| Market, çanta ya da ödül menüsü yapmak | [Eşya ve envanter](rehberler/envanter/index.md), [Büyük sistemler](rehberler/sistemler/index.md) | [Arayüz](kopya-kagidi/arayuz.md) | [Eşya, envanter ve market](#eşya-envanter-ve-market) |
| Oyun içinde oyun yapmak | [Mini oyunlar](rehberler/oyunlar/index.md) | [Arayüz](kopya-kagidi/arayuz.md) | [Mini oyunlar](#mini-oyunlar) |

### Aradığın bilgi

| Aradığın | Bak |
|---|---|
| Bir yöntemin imzası | [Mappet API sınıfları](#mappet-api-sınıfları); hepsi tek dosyada: [ai/api.txt](ai/api.txt) |
| Tetikleyicinin gönderdiği değerler | [Olay nesnesi](kopya-kagidi/olay-nesnesi.md), eşyalar için [tetikleyici değerleri](rehberler/esya-tetikleyici/tetikleyici-degerleri.md) |
| Parçacık, ses, iksir adı | [Efekt adları](kopya-kagidi/efekt-adlari.md) |
| Renk kodu | [Renk kodları](kopya-kagidi/renk-kodlari.md) |
| Komut yazımı | [Komutlar](kopya-kagidi/komutlar.md) |
| Hata mesajının anlamı | [Hata mesajları ne diyor](sss/hata-mesajlari.md) |
| Bir terimin anlamı | [Sözlük](sozluk/index.md) |
| `let`, `=>`, `class` neden çalışmıyor | [ES5 karşılıkları](kopya-kagidi/es5-karsiliklari.md) |
| Bir Java sınıfı engelli mi | [Güvenlik](guvenlik/index.md) |
| Bir işi yapan gerçek script | [Örnekler ve gerçek scriptler](#örnekler-ve-gerçek-scriptler) |
| Bir script hangi rehberde geçiyor | [Kaynak script haritası](rehberler/kaynaklar/index.md) |
| Yeni Mappet sürümünün özelliği | [Yeni sürüm](#yeni-sürüm) |
| Yapay zekâya verilecek bağlantı | [llms.txt](llms.txt), ayrıntısı [README](README.md#yapay-zekâ-ile-kullanma) sayfasında |

## Öğren

Anlatım ve alıştırma: önce rehberi oku, sonra çalışmayı çöz, takılınca sık sorulanlara bak.

### Nasıl yapılır rehberleri

19 konuda 120 tarif. Her tarif tek bir işi anlatır: ne işe yarar, en kısa çalışan kod, dikkat edilecek yerler ve kaynak scriptler. Dizin: [rehberler/index.md](rehberler/index.md) · [kaynak script haritası](rehberler/kaynaklar/index.md)

| Grup | Konu | Neler var | Tarif |
|---|---|---|---|
| Temel bilgi | [Temeller](rehberler/temeller/index.md) | Script iskeleti, tetikleyiciler, ayar dosyası, yetki, hata yakalama, Nashorn kuralları | 7 |
| Temel bilgi | [Zamanlama ve döngüler](rehberler/zamanlama/index.md) | scheduleScript, tick döngüsü, aç/kapa, bekleme süresi, Java Timer | 7 |
| Temel bilgi | [Veri saklama: state ve JSON](rehberler/veri-saklama/index.md) | Oyuncu ve sunucu state'i, JSON kayıt, geçici bellek, rekor, geçmiş listesi | 7 |
| Temel bilgi | [Sohbet ve komutlar](rehberler/sohbet-ve-komut/index.md) | Sohbet komutu, sohbeti değiştirme, komut çalıştırma, scriptten script ve olay çağırma | 5 |
| Menü ve ekran | [Arayüz (UI)](rehberler/arayuz/index.md) | Menü açma, bileşenler, handler, canlı güncelleme, HUD | 10 |
| Menü ve ekran | [Grafik katmanları ve tuşlar](rehberler/grafik/index.md) | Özel çizimli panel, renk yardımcıları, piksel yazı, tuş atama, tıklama alanı | 7 |
| Menü ve ekran | [Athena UI çizim ekranı](rehberler/athena-arayuz/index.md) | AthenaRP istemcisinde kendi temalı tuval: kaydırıcı, tuş görünümü, bağlantı, yedek menü | 8 |
| Oyuncu, savaş ve eşya | [Hedef bulma](rehberler/hedefleme/index.md) | Bakılan varlık ve blok, bakış konisi, yarıçap taraması, yön hesapları | 6 |
| Oyuncu, savaş ve eşya | [Hareket ve konum](rehberler/hareket/index.md) | Atılma, fırlatma, çekme, dondurma, ışınlanma, baktırma, hız ve uçuş | 6 |
| Oyuncu, savaş ve eşya | [Hasar, can ve ölüm](rehberler/hasar/index.md) | Hasar verme, hasarı yakalama, darbe biriktirme, kaçınma, ölüm sonrası akış | 5 |
| Oyuncu, savaş ve eşya | [Eşya ve envanter](rehberler/envanter/index.md) | Eşya oluşturma, envanter okuma, envanter arayüzü, eşya kaydetme, eşyayla ödeme | 5 |
| Oyuncu, savaş ve eşya | [Scriptli eşyalar](rehberler/esya-tetikleyici/index.md) | Tetikleyiciler ve gönderdikleri değerler, blok türleri, scripti bağlama, sağ tık, vuruş, tutma, sık hatalar | 8 |
| Görünüm ve efekt | [Morph ve görünüm](rehberler/morph/index.md) | Morph oluşturma, kopyalama, geçmiş, hologram, dönen resim, duruma göre animasyon | 6 |
| Görünüm ve efekt | [Efektler: parçacık, ses, iksir](rehberler/efektler/index.md) | Parçacık çizme, renk geçişi, ses çalma, iksir etkisi, patlama ve yıldırım | 6 |
| Dünya ve NPC | [Bloklar ve dünya](rehberler/bloklar/index.md) | Blok okuma ve koyma, kırıp onarma, küre ve dalga, blok taşıma, geçici blok izi, düşen sandık | 6 |
| Dünya ve NPC | [NPC yönetimi](rehberler/npc/index.md) | NPC çağırma, davranış ayarları, koruma komutları, ordu yönetimi, süreli illüzyon | 5 |
| Büyük işler | [Mini oyunlar](rehberler/oyunlar/index.md) | Oyun iskeleti, ızgara oyunu, gerçek zamanlı döngü, fareyle tahta, oyun salonu | 5 |
| Büyük işler | [Büyük sistemler](rehberler/sistemler/index.md) | Panel iskeleti, eylem metinleri, bölge tablosu, bildirim ve taslak, büyük veri, yetenek ağacı, mağaza vitrini | 7 |
| Büyük işler | [Java sınıfları ve oyun içi nesneler](rehberler/java/index.md) | Java.type, izinli ve engelli sınıflar, Java koleksiyonları, Minecraft nesnelerine erişim, karışık adlar | 4 |

### Çalışmalar

44 çözümlü çalışma. Her sayfa bir görevle başlar; ipuçları, çalışan çözüm, çözümün gerekçesi ve ek görevlerle biter. Çözümler ES5 sözdizimi ve API adları bakımından denetlendi, 26 tam çözüm bir sınama ortamında çalıştırıldı. Dizin: [calismalar/index.md](calismalar/index.md)

| Bölüm | Neler var | Sayı |
|---|---|---|
| [Başlangıç](calismalar/baslangic/index.md) | Tek kavramlık kısa çalışmalar: ilk script, zar, bayrak, bekleme süresi, geri sayım, ışın, ilk menü, yarıçap taraması | 8 |
| [Orta](calismalar/orta/index.md) | Oyunda kullanılacak parçalar: atılma, dondurma, günlük ödül, ev komutu, ayar paneli, şok dalgası, hasar kalkanı, sıralama tablosu | 8 |
| [İleri](calismalar/ileri/index.md) | Sistem parçaları: ortak kütüphane, veriyle yönetilen kurallar, canlı menü, tek döngü, nöbetçi NPC, veri göçü | 6 |
| [Projeler](calismalar/projeler/index.md) | Adım adım kurulan tam sistemler: hafıza oyunu, yetenek seti, muhafız ekibi, seviye sistemi | 4 |
| [Hata avı](calismalar/hata-avi/index.md) | Hatalı script ve belirtisi verilir, hata aranır: sözdizimi, özne, döngü, ortak değişken, Java listesi, boş kayıt, eşya ayarı | 13 |
| [Kod okuma](calismalar/kod-okuma/index.md) | Wiki'deki gerçek scriptlerde sorularla yönlendirilmiş okuma: emote menüsü, ışınlanma menüsü, market, zincir kanca, ölüm hapsi | 5 |

### Sık sorulanlar

Belirtiden çözüme giden kısa cevaplar; her biri ilgili rehbere ve hata avı çalışmasına gönderir. Dizin: [sss/index.md](sss/index.md)

| Konu | Sorular |
|---|---|
| [Script çalışmıyor](sss/script-calismiyor.md) | Hiçbir şey olmuyor, yalnızca bende çalışıyor, dün çalışıyordu; nereden başlanır |
| [Hata mesajları ne diyor](sss/hata-mesajlari.md) | En sık görülen hata mesajlarının anlamı ve her birinde ilk bakılacak yer |
| [Menü sorunları](sss/arayuz-sorunlari.md) | Menü açılmıyor, buton tepki vermiyor, değer boş geliyor, yazı güncellenmiyor |
| [Zamanlama ve döngü sorunları](sss/zamanlama-sorunlari.md) | Sunucu dondu, döngü durdu, döngü iki kat hızlı, zamanlanan çağrı değeri görmüyor |
| [Kayıt ve değer sorunları](sss/veri-sorunlari.md) | Kayıt kayboluyor, herkes aynı değeri görüyor, sayı 5.0 çıkıyor, karşılaştırma tutmuyor |
| [Efekt ve komut sorunları](sss/efekt-ve-komut-sorunlari.md) | Parçacık görünmüyor, ses çalmıyor, iksir verilmiyor, başlık çıkmıyor, komut çalışmıyor |
| [Eşya, hasar ve NPC sorunları](sss/esya-ve-npc-sorunlari.md) | Eşyadaki script çalışmıyor, vuruş bana işliyor, oyuncu kilitli kaldı, NPC bulunamıyor |

### Sözlük

Wiki'de ve scriptlerde geçen 48 terimin kısa tanımı (subject, state, tick, handler, tetikleyici ve ötekiler), her biri ilgili sayfaya bağlantılı: [sozluk/index.md](sozluk/index.md)

## Başvuru

Script yazarken bakılacak sayfalar: yöntem imzaları, ad listeleri, hazır kalıplar.

### Mappet API sınıfları

43 sınıf, ne işe yaradıklarına göre gruplu. Sınıf sayfası yöntemleri listeler; her yöntemin imzası ve açıklaması kendi sayfasındadır. Giriş: [api/index.md](api/index.md) · tek dosyalık özet: [ai/api.txt](ai/api.txt)

#### Başlangıç nesneleri

| Sınıf | Ne işe yarar | Yöntem |
|---|---|---|
| [IScriptEvent](api/IScriptEvent/index.md) | `c`: script fonksiyonuna gelen olay. Özne, dünya, sunucu, tetikleyicinin değerleri, zamanlama, komut | 15 |
| [IScriptFactory](api/IScriptFactory/index.md) | `mappet`: her scriptte hazır duran nesne. Morph, eşya, menü, NBT, blok durumu oluşturma; ortak değişkenler | 27 |
| [IScriptServer](api/IScriptServer/index.md) | Sunucu: oyuncu ve varlık bulma, dünyalar, sunucu state'i, script çalıştırma | 10 |
| [IMappetLogger](api/IMappetLogger/index.md) | Mappet günlüğüne hata, uyarı ve bilgi yazma | 4 |

#### Varlıklar ve oyuncu

| Sınıf | Ne işe yarar | Yöntem |
|---|---|---|
| [IScriptEntity](api/IScriptEntity/index.md) | Bütün varlıklar: konum, bakış, hız, can, hasar, eşya, iksir, morph, kilitleme | 78 |
| [IScriptPlayer](api/IScriptPlayer/index.md) | Oyuncu: mesaj, başlık, oyun kipi, envanter, deneyim, görevler, menü açma, ses | 49 |
| [IScriptNpc](api/IScriptNpc/index.md) | Mappet NPC'si: kimlik, davranış ayarları, hız, hasar, takip, devriye | 8 |
| [IScriptEntityItem](api/IScriptEntityItem/index.md) | Yere düşmüş eşya: yaş, sahip, alınma gecikmesi | 16 |

#### Dünya ve bloklar

| Sınıf | Ne işe yarar | Yöntem |
|---|---|---|
| [IScriptWorld](api/IScriptWorld/index.md) | Dünya: blok okuma ve koyma, parçacık, ses, varlık arama, patlama, NPC çağırma, morph gösterme | 39 |
| [IScriptBlockState](api/IScriptBlockState/index.md) | Blok ve meta değeri; karşılaştırmak ya da yerleştirmek için | 8 |
| [IScriptTileEntity](api/IScriptTileEntity/index.md) | Sandık, fırın gibi veri taşıyan bloklar | 6 |
| [IMappetSchematic](api/IMappetSchematic/index.md) | Bir bölgeyi kopyalama, yapıştırma ve dosyaya kaydetme | 4 |
| [IScriptRayTrace](api/IScriptRayTrace/index.md) | Bakış ışınının sonucu: çarpılan blok, varlık ve nokta | 6 |
| [ScriptVector](api/ScriptVector/index.md) | Uzayda bir nokta ya da yön: `x`, `y`, `z` | 2 |
| [ScriptBox](api/ScriptBox/index.md) | Uzayda bir kutu: en küçük ve en büyük köşe | 5 |

#### Eşya ve envanter

| Sınıf | Ne işe yarar | Yöntem |
|---|---|---|
| [IScriptItemStack](api/IScriptItemStack/index.md) | Eşya yığını: adet, ad, açıklama, büyü, NBT, dayanıklılık | 35 |
| [IScriptItem](api/IScriptItem/index.md) | Eşyanın türü ve kimliği | 3 |
| [IScriptInventory](api/IScriptInventory/index.md) | Oyuncunun ya da bloğun envanteri: yuva okuma ve yazma | 9 |

#### Kayıt ve veri

| Sınıf | Ne işe yarar | Yöntem |
|---|---|---|
| [IMappetStates](api/IMappetStates/index.md) | Kalıcı kayıt: oyuncunun, NPC'nin ve sunucunun sayı ve yazı değerleri | 12 |
| [IMappetQuests](api/IMappetQuests/index.md) | Oyuncunun görevleri: ekleme, tamamlama, bırakma | 6 |
| [INBT](api/INBT/index.md) | Bütün NBT türlerinin ortak yöntemleri | 8 |
| [INBTCompound](api/INBTCompound/index.md) | Anahtarlı NBT: menü verisi, eşya ve morph ayarları | 30 |
| [INBTList](api/INBTList/index.md) | Sıralı NBT listesi | 33 |

#### Menü kurma

| Sınıf | Ne işe yarar | Yöntem |
|---|---|---|
| [IMappetUIBuilder](api/IMappetUIBuilder/index.md) | Menüyü kuran nesne (`mappet.createUI`): bileşen ve yerleşim ekler | 15 |
| [IMappetUIContext](api/IMappetUIContext/index.md) | Açık menünün bilgisi: son dokunulan bileşen, girilen değerler, bileşene ulaşma | 6 |
| [UIComponent](api/UIComponent/index.md) | Bütün bileşenlerin ortak yöntemleri: kimlik, konum, boyut, ipucu, tuş | 18 |
| [UIParentComponent](api/UIParentComponent/index.md) | İçinde başka bileşen taşıyanların ortak sınıfı | 1 |
| [UILabelBaseComponent](api/UILabelBaseComponent/index.md) | Yazısı olan bileşenlerin ortak sınıfı: metin ve renk | 1 |
| [UILayoutComponent](api/UILayoutComponent/index.md) | Bileşenleri sütun, satır ya da ızgaraya dizen kutu; kaydırılabilir | 5 |

#### Menü bileşenleri

| Sınıf | Ne işe yarar | Yöntem |
|---|---|---|
| [UIButtonComponent](api/UIButtonComponent/index.md) | Yazılı düğme | 3 |
| [UIIconButtonComponent](api/UIIconButtonComponent/index.md) | Simgeli düğme | 1 |
| [UILabelComponent](api/UILabelComponent/index.md) | Tek satır yazı | 2 |
| [UITextComponent](api/UITextComponent/index.md) | Çok satırlı yazı | 2 |
| [UITextboxComponent](api/UITextboxComponent/index.md) | Tek satırlık yazı kutusu | 1 |
| [UITextareaComponent](api/UITextareaComponent/index.md) | Çok satırlık yazı kutusu | 2 |
| [UIToggleComponent](api/UIToggleComponent/index.md) | Açık/kapalı anahtarı | 1 |
| [UITrackpadComponent](api/UITrackpadComponent/index.md) | Sayı girişi, alt ve üst sınırlı | 5 |
| [UIStringListComponent](api/UIStringListComponent/index.md) | Yazı listesinden seçim | 1 |
| [UIStackComponent](api/UIStackComponent/index.md) | Eşya yuvası | 1 |
| [UIMorphComponent](api/UIMorphComponent/index.md) | Morph önizleme ve düzenleme | 7 |
| [UIClickComponent](api/UIClickComponent/index.md) | Tıklama yerini bildiren görünmez alan | 1 |
| [UIGraphicsComponent](api/UIGraphicsComponent/index.md) | Özel çizim: dikdörtgen, renk geçişi, resim, yazı | 7 |
| [Graphic](api/Graphic/index.md) | Çizim alanındaki tek bir şeklin konumu ve boyutu | 1 |

### Kopya kâğıtları

12 özet sayfa: çağrı tabloları, ad listeleri, çevirme tabloları ve kopyalanacak küçük kalıplar. Dizin: [kopya-kagidi/index.md](kopya-kagidi/index.md)

| Sayfa | Ne var |
|---|---|
| [Olay nesnesi (c)](kopya-kagidi/olay-nesnesi.md) | c üzerindeki bütün çağrılar, tetikleyiciye göre subject ve object, her fonksiyonun ilk satırları |
| [Oyuncu ve varlık](kopya-kagidi/oyuncu-ve-varlik.md) | En çok kullanılan varlık ve oyuncu çağrıları: kimlik, konum, can, eşya, iksir, mesaj, ses, kilit |
| [State](kopya-kagidi/state.md) | State çağrıları, var olmayan anahtarın davranışı, JSON saklama kalıbı, anahtar adlandırma |
| [Zamanlama](kopya-kagidi/zamanlama.md) | Tick çevirme tablosu, scheduleScript biçimleri, döngü ve bekleme süresi kalıpları, hangi saat ne zaman |
| [Arayüz](kopya-kagidi/arayuz.md) | Bileşenler ve handler'da okunan değerleri, yerleşim çağrıları, handler iskeleti, canlı güncelleme |
| [Athena UI](kopya-kagidi/athena-ui.md) | Açma, builder ve öğe çağrıları, renk adları, güncelleme, tuş adları, karakter eşlemesi |
| [Renk kodları](kopya-kagidi/renk-kodlari.md) | Yazıdaki § kodları, biçim kodları, arayüzde kullanılan sayı renkleri ve aralarındaki karşılık |
| [Efekt adları (1.12.2)](kopya-kagidi/efekt-adlari.md) | Parçacık, ses ve iksir adları; arşivde en çok kullanılanlar, sık yapılan yazım hataları |
| [ES5 karşılıkları](kopya-kagidi/es5-karsiliklari.md) | Nashorn'da çalışmayan yeni JavaScript yazımları ve her birinin çalışan karşılığı |
| [Komutlar](kopya-kagidi/komutlar.md) | Mappet'in /mp komutları, scriptlerde en çok kullanılan oyun komutlarının 1.12.2 yazımı, seçiciler |
| [Hazır küçük fonksiyonlar](kopya-kagidi/hazir-fonksiyonlar.md) | Kopyalanıp yapıştırılacak yardımcılar: sayı, yazı, konum, liste, oyuncu bulma, hata yakalama |
| [En çok kullanılan çağrılar](kopya-kagidi/en-cok-kullanilanlar.md) | Yüklenen 198 scriptte sayılan API çağrıları: önce hangilerini öğrenmeli, hangi komutun API karşılığı var |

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

Sunucudaki Nashorn sınıf süzgeci `Java.type` ile dosya, ağ, süreç, iş parçacığı, yansıma ve Bukkit sınıflarını engeller; `mappet` API'si, `java.util.*` ve temel `java.lang` türleri çalışır. Tam liste ve etkilenen scriptler: [guvenlik/index.md](guvenlik/index.md)

### Modeller

OBJ ve Blockbuster modelleri: [model listesi](modeller/index.md), [OBJ parçalarına ayrı PNG](modeller/obj-doku.md), [3B modeli dünyada döndürme](modeller/3b-donme.md)

## Örnekler ve gerçek scriptler

Sunucuda kullanılan 131 gerçek script, yaptıkları işe göre gruplu. Script sayfası kodu fonksiyon fonksiyon gösterir ve ham dosyaya bağlanır. Bazıları deneme ya da eski sürümdür; açıklaması söyler.

Parça, scriptin kaç sayfaya bölündüğüdür ve büyüklüğünü gösterir. Java sütununda "evet" yazan script `Java.type` kullanır, [güvenlik süzgecinden](guvenlik/index.md) etkilenebilir.

| Grup | Script | Ne bulursun |
|---|---|---|
| [Güç setleri ve saldırılar](#güç-setleri-ve-saldırılar) | 22 | Tek yetenek ya da menüyle yönetilen güç setleri: ışın, yumruk, kesik, mermi, kalkan |
| [Patlama, alan ve blok etkileri](#patlama-alan-ve-blok-etkileri) | 16 | Alan büyüleri, kraterler, blok yayılması ve kırılan yeri geri getirme |
| [Kilitleme, tutma ve kontrol](#kilitleme-tutma-ve-kontrol) | 18 | Oyuncuyu dondurma, bir yöne baktırma, çekme, taşıma ve tuzağa düşürme |
| [Hareket ve ışınlanma](#hareket-ve-ışınlanma) | 8 | Uçuş, zıplama, duvardan geçme, portal ve ışınlanma menüsü |
| [Morph, klon ve animasyon](#morph-klon-ve-animasyon) | 16 | Kılık değiştirme, skin uygulama, klon, hologram, emote ve sahne animasyonu |
| [Görünmezlik, gökyüzü ve ekran](#görünmezlik-gökyüzü-ve-ekran) | 14 | Oyuncunun gördüğünü değiştiren scriptler: gizlenme, gök dokusu, sis, seyirci kipi |
| [NPC ve muhafızlar](#npc-ve-muhafızlar) | 7 | Asker çağırma, takip ve koruma komutları, NPC'ye hedef verme |
| [Mini oyunlar](#mini-oyunlar) | 7 | Mappet arayüzünde oynanan oyunlar ve tıklama testi |
| [Eşya, envanter ve market](#eşya-envanter-ve-market) | 6 | Envanter okuyan ve yazan menüler, dükkân, kaynak dağıtma |
| [Rol yapma sistemleri ve paneller](#rol-yapma-sistemleri-ve-paneller) | 12 | Bilgisayar, yetenek ağacı, şifreli kapı, telepati, kişi okuma ve benzeri büyük sistemler |
| [Yönetim ve yardımcı araçlar](#yönetim-ve-yardımcı-araçlar) | 5 | Yetkiliye yönelik kısa araçlar ve sohbet yardımcıları |

### Güç setleri ve saldırılar

Tek yetenek ya da menüyle yönetilen güç setleri: ışın, yumruk, kesik, mermi, kalkan. Kendin yazmak için: [Hedef bulma](rehberler/hedefleme/index.md), [Hasar, can ve ölüm](rehberler/hasar/index.md), [Scriptli eşyalar](rehberler/esya-tetikleyici/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [AbstDmg.js](scripts/AbstDmg/index.md) | Bakılan oyuncunun canını yarıya indirir (32 blok) | 1 | - |
| [GrimSlash.js](scripts/GrimSlash/index.md) | Animasyon olayından 3 saniye sonra 70 blok ilerleyen kılıç kesiği; kırdığı bloklar geri gelir | 1 | - |
| [Hector_Tudors.js](scripts/Hector_Tudors/index.md) | 20 yetenekli menülü güç seti: eğilip sağ tık menüyü açar, düz sağ tık seçili yeteneği kullanır; sunucudaki sürüm | 86 | - |
| [bariskeser_skills.js](root-scripts/bariskeser_skills/index.md) | Aynı 20 yetenekli setin daha yeni sürümü | 99 | evet |
| [commandhava.js](scripts/commandhava/index.md) | Çarptığı oyuncuda bir Mappet olayı tetikleyen hasarsız mermi | 1 | - |
| [commandparaly.js](scripts/commandparaly/index.md) | Aynı merminin felç olayını tetikleyen sürümü | 1 | - |
| [doom.js](root-scripts/doom/index.md) | Doom güç seti: iki enerji havuzu, tuşsuz yetenek çubuğu, üç kademeli uçuş, resimli HUD ve ayar paneli | 289 | - |
| [ezoic_radyasyon.js](scripts/ezoic_radyasyon/index.md) | Lanetli güçler: sahte klon, kamera kilitleme, blok kaldırıp fırlatma, mermi dondurma | 12 | - |
| [ezoic_radyasyon.js](root-scripts/ezoic_radyasyon/index.md) | Radyasyon güçleri: patlama, ışın, yere vurma, yansıtıcı kalkan ve süper hız; ortak 3 saniyelik şarj | 18 | - |
| [ezoic_viltrumite.js](scripts/ezoic_viltrumite/index.md) | Yakın dövüş gücü seti: yumruk, alkış dalgası, kafa atma, öfke, yere vurma, savrulmama; her yetenek ayrı fonksiyon | 26 | - |
| [ezoickalkan.js](scripts/ezoickalkan/index.md) | İki yetenek: mermileri geri sektiren kalkan ve blokları içine çeken kara delik | 5 | - |
| [gojo_blue.js](scripts/gojo_blue/index.md) | Yatay girdapla çeken mavi küre; 35 blok ilerler, bozduğu bloklar geri gelir | 1 | - |
| [gojo_purple.js](scripts/gojo_purple/index.md) | 30 blok ilerleyip menzil sonunda içine çöken mor küre | 4 | - |
| [gojo_skills.js](scripts/gojo_skills/index.md) | Gojo güç seti: mavi, kırmızı, mor, alan ve sonsuzluk; menüden seçilir | 18 | - |
| [gojo_skills.js](root-scripts/gojo_skills/index.md) | Aynı setin ikinci kopyası | 18 | - |
| [hollow_purple.js](scripts/hollow_purple/index.md) | Bina boyunda mor küre; giderken her 20 blokta bir patlar | 2 | - |
| [hollow_purple.js](root-scripts/hollow_purple/index.md) | Aynı mor kürenin ikinci kopyası | 2 | - |
| [infablevurunca.js](scripts/infablevurunca/index.md) | Vuruş tetikleyicisi: vurulan oyuncuya kalıcıya yakın iksir etkileri verir | 2 | - |
| [kalkan.js](scripts/kalkan/index.md) | Aç/kapa kalkan: yaklaşanı iter, gelen mermiyi geri çevirir | 6 | - |
| [testap.js](scripts/testap/index.md) | Oyuncuya tek bir lazer komutu çalıştırtır | 1 | - |
| [voidlarparcalama.js](scripts/voidlarparcalama/index.md) | Resimli mermi atar ve bakılan oyuncuda olay tetikler; voidlarspine.js kopyası, doku adresi bozuk | 1 | - |
| [voidlarspine.js](scripts/voidlarspine/index.md) | Resimli, 10 hasarlı mermi atar ve bakılan oyuncuda animasyon olayı tetikler | 1 | - |

### Patlama, alan ve blok etkileri

Alan büyüleri, kraterler, blok yayılması ve kırılan yeri geri getirme. Kendin yazmak için: [Bloklar ve dünya](rehberler/bloklar/index.md), [Efektler](rehberler/efektler/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [Grim2.js](scripts/Grim2/index.md) | Sohbet komutuyla çevredeki blokları halka halka başka bloğa çevirir, 3 dakika sonra geri alır | 19 | - |
| [Lal2.js](scripts/Lal2/index.md) | Aynı blok yayılmasının başka komut adıyla kullanılan sürümü | 19 | - |
| [Jade.js](scripts/Jade/index.md) | Dönen siyah aura, çok hızlı mermi ve kendini onaran 15 blokluk krater; morph parçalanması | 9 | - |
| [pirt.js](scripts/pirt/index.md) | Jade.js ile aynı büyü, daha düşük hasar | 9 | - |
| [pirt2.js](scripts/pirt2/index.md) | pirt.js, kraterin onarılması olmadan | 8 | - |
| [pirt3.js](scripts/pirt3/index.md) | pirt.js, morph parçalanması olmadan | 9 | - |
| [Noctir22.js](scripts/Noctir22/index.md) | Oyuncunun durduğu yerde yukarı doğru 100 blokluk boşluk açar, 4 saniye sonra geri yükler | 1 | - |
| [alan.js](scripts/alan/index.md) | Genişleyen büyülü çember ve 25 blok yarıçaplı patlama; blok kırmaz | 7 | - |
| [alan2.js](scripts/alan2/index.md) | alan.js, hasarsız sürüm | 7 | - |
| [denem.js](scripts/denem/index.md) | alan.js, 30 hasarlı deneme sürümü | 7 | - |
| [chroma_trail.js](root-scripts/chroma_trail/index.md) | Yürürken ayak altında bir süre sonra kaybolan renkli blok izi; ayar menülü | 35 | evet |
| [patlamaduzelt.js](scripts/patlamaduzelt/index.md) | Alanı hafızaya kaydeder ve patlama kraterini katman katman geri yükler | 4 | - |
| [potion_rain.js](root-scripts/potion_rain/index.md) | Gökten seçilen türü yağdırır: iksir, örs, tavuk, resim, skin; menülü | 7 | - |
| [radiation_explosion.js](root-scripts/radiation_explosion/index.md) | Dalga dalga büyüyen 50 blokluk radyasyon patlaması; bloklar 1,5 dakika sonra geri gelir | 10 | - |
| [starr2.js](scripts/starr2/index.md) | Çevredeki ışığı emer, sarmal şarj olur, ışın atıp patlatır; bloklar geri yüklenir | 1 | - |
| [starrr.js](scripts/starrr/index.md) | Özel blokları emerek şarj olur, 10 saniye sonra büyük patlama yapar; alan geri yüklenir | 1 | - |

### Kilitleme, tutma ve kontrol

Oyuncuyu dondurma, bir yöne baktırma, çekme, taşıma ve tuzağa düşürme. Kendin yazmak için: [Hareket ve konum](rehberler/hareket/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [BakBana.js](scripts/BakBana/index.md) | Bakılan oyuncuyu kendine baktırır ve bakışını kilitler | 1 | - |
| [DeicideFreeze.js](scripts/DeicideFreeze/index.md) | Oyuncuyu olduğu yere kilitler | 1 | - |
| [DeicideUnFreeze.js](scripts/DeicideUnFreeze/index.md) | DeicideFreeze.js kilidini açar | 1 | - |
| [DeicideLook.js](scripts/DeicideLook/index.md) | Bakılan oyuncuyu kendine çevirir, bakışını ve konumunu kilitler | 2 | - |
| [DeicideUnLook.js](scripts/DeicideUnLook/index.md) | DeicideLook.js kilidini bakılan oyuncudan kaldırır | 1 | - |
| [DeicideLookS.js](scripts/DeicideLookS/index.md) | Çalıştıran oyuncuyu belirli bir oyuncuya baktırıp kilitler | 2 | - |
| [DeicideUnlookS.js](scripts/DeicideUnlookS/index.md) | DeicideLookS.js kilidini açar | 1 | - |
| [Hipnoz.js](scripts/Hipnoz/index.md) | Oyuncunun önünde bir figür belirtir ve yarım saniye ona baktırır | 2 | - |
| [NullObey.js](scripts/NullObey/index.md) | Bakılan oyuncuyu kilitler ve başını öne eğdirir | 2 | - |
| [Obey.js](scripts/Obey/index.md) | Oyuncuyu kilitleyip başını yavaş yavaş yere eğdirir, sonunda olay tetikler | 2 | - |
| [Obeys.js](scripts/Obeys/index.md) | Obey.js ile aynı dosya | 2 | - |
| [UnObey.js](scripts/UnObey/index.md) | Obey.js kilidini açar | 1 | - |
| [UnObeys.js](scripts/UnObeys/index.md) | UnObey.js ile aynı dosya | 1 | - |
| [MercanRey3.js](scripts/MercanRey3/index.md) | Yere bırakılan işaret: içindekiler yavaşlar, çıkan yön algısını yitirir | 12 | - |
| [MercanRey5.js](scripts/MercanRey5/index.md) | Çevredeki herkesi 5 saniyeliğine dondurur, sonra serbest bırakır | 13 | - |
| [TelekinesiLal.js](scripts/TelekinesiLal/index.md) | Telekinezi: bakılan oyuncuyu havada tutar, tıklayınca blokları kırarak fırlatır | 47 | - |
| [Test (2).js](scripts/Test__2_/index.md) | Sessiz tuzaklar: basanı kilitler; menüden çek, yer değiştir, serbest bırak | 49 | - |
| [zincirkanca.js](root-scripts/zincirkanca/index.md) | Zincir kancası: 18 blok içindeki oyuncuyu kendine çeker; hedef eğilerek kurtulabilir | 8 | - |

### Hareket ve ışınlanma

Uçuş, zıplama, duvardan geçme, portal ve ışınlanma menüsü. Kendin yazmak için: [Hareket ve konum](rehberler/hareket/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [CircuitNoWayOut.js](scripts/CircuitNoWayOut/index.md) | Belirli bir oyuncudan 30 bloktan fazla uzaklaşanı geri çeker | 1 | - |
| [Saydam.js](scripts/Saydam/index.md) | Oyuncuya paketle uçuş, hasar almama ve bloktan geçme verir | 1 | evet |
| [TP.js](scripts/TP/index.md) | Işınlanma menüsü: ada göre ışınlanma, son 5 hedef, önceki konuma dönüş | 8 | - |
| [ezoic_fly.js](scripts/ezoic_fly/index.md) | Süper kahraman uçuşu: süzülme, hızlı uçuş ve kraterli iniş | 6 | - |
| [ezoicportal.js](scripts/ezoicportal/index.md) | Parçacıkla çizilen portal görüntüsü: açılır, 30 saniye durur, sahibi yaklaşınca kapanır; ışınlamaz | 2 | - |
| [phaseherobrinewhitegoku.js](root-scripts/phaseherobrinewhitegoku/index.md) | Duvara bakıp eğilince arkasındaki ilk boş noktaya geçiren mod | 12 | evet |
| [portalgunwhiteezoic.js](root-scripts/portalgunwhiteezoic/index.md) | Portal tabancası: seçilen iki nokta arasında iki yönlü ışınlanma | 18 | evet |
| [sekmeasasiwhiteezoic.js](root-scripts/sekmeasasiwhiteezoic/index.md) | Sekme asası: bakış yönüne zıplatır, düşme hasarını önler | 8 | - |

### Morph, klon ve animasyon

Kılık değiştirme, skin uygulama, klon, hologram, emote ve sahne animasyonu. Kendin yazmak için: [Morph ve görünüm](rehberler/morph/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [EmoteMenu.js](scripts/EmoteMenu/index.md) | Emote menüsü: listeden seçilen emote olayını tetikler | 4 | - |
| [codemanemote.js](root-scripts/codemanemote/index.md) | Emote menüsü, gerçek butonlu ve tek listeden ayarlanan sürüm | 6 | - |
| [EyeHarvest.js](scripts/EyeHarvest/index.md) | Kullandıkça morph'un en yüksek canını 200 artırır (sınır 2000) | 1 | - |
| [Grim.js](scripts/Grim/index.md) | Bir oyuncunun skinini yalnızca kendi ekranında değiştirir; sohbet komutu ve menü | 37 | evet |
| [Hologram.js](scripts/Hologram/index.md) | Oyuncunun kendi skininden, olduğu yerde duran görüntüsünü bırakır; kodu karıştırılmış | 2 | - |
| [tft.js](scripts/tft/index.md) | Hologram.js ile aynı iş, satırlara bölünmüş; tırnak hatası var | 3 | - |
| [KilikDegistirflex.js](scripts/KilikDegistirflex/index.md) | Kılık menüsü: başka oyuncunun morph'unu kopyalama, adresten skin uygulama | 2 | - |
| [kilikdegistirme.js](root-scripts/kilikdegistirme/index.md) | Aynı kılık menüsünün, bir oyuncuyu koruyan yeni sürümü | 3 | - |
| [KlonlanmaLal.js](scripts/KlonlanmaLal/index.md) | Oyuncunun çevresinde onu taklit eden klonlar; sohbet komutuyla sayı, yenileme, temizleme | 47 | evet |
| [klon_siluet.js](root-scripts/klon_siluet/index.md) | Koşarken arkada kalan siluet izi; ayar menülü | 43 | - |
| [codemanmorph.js](root-scripts/codemanmorph/index.md) | Zorunlu karakter seçimi: beden ve skin seçilir, her girişte geri giydirilir | 41 | - |
| [dovus.js](root-scripts/dovus/index.md) | İki oyunculu, 22 saniyelik dövüş sahnesi: pozlar, replikler, yıldırımlı son yumruk | 68 | evet |
| [fix_morphs.py](root-scripts/fix_morphs/index.md) | gojo_skills.js içindeki blok morph'larını model morph'larıyla değiştiren Python aracı | 1 | - |
| [impact_morph.js](root-scripts/impact_morph/index.md) | Merminin çarptığı yerde geçici resim morph'u gösterir | 3 | - |
| [impact_morph_block.js](root-scripts/impact_morph_block/index.md) | Aynı işin, oyuncuya bakan ve dönen resimli sürümü | 5 | - |
| [testo.js](scripts/testo/index.md) | Bakılan oyuncunun morph'unu kopyalar | 1 | - |

### Görünmezlik, gökyüzü ve ekran

Oyuncunun gördüğünü değiştiren scriptler: gizlenme, gök dokusu, sis, seyirci kipi. Kendin yazmak için: [Java sınıfları](rehberler/java/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [EzoicMask.js](scripts/EzoicMask/index.md) | Adı verilmiş maskeyi takanları belirli bir oyuncunun ekranından paketle siler | 12 | evet |
| [UnEzoicMask.js](scripts/UnEzoicMask/index.md) | EzoicMask.js etkisini kaldırır | 8 | evet |
| [EzoicMask2.js](scripts/EzoicMask2/index.md) | EzoicMask.js, ayrı kayıtla çalışan ikinci maske | 12 | evet |
| [UnEzoicMask2.js](scripts/UnEzoicMask2/index.md) | EzoicMask2.js etkisini kaldırır | 8 | evet |
| [MercanElArosSky.js](scripts/MercanElArosSky/index.md) | 50 blok içindeki oyuncuların gökyüzünü özel dokuyla değiştirir | 12 | evet |
| [MercanElArosWorldFade.js](scripts/MercanElArosWorldFade/index.md) | 100 blokluk gri bölge: sis, birbirini görmeme, ses ve sohbet kesilmesi | 29 | evet |
| [MercanMappetSkyChanger.js](scripts/MercanMappetSkyChanger/index.md) | Gökyüzü ve sis menüsü: doku adresi, renk, menzil, sıfırlama | 19 | evet |
| [farawayekran.js](scripts/farawayekran/index.md) | Bakılan oyuncuda ekran olayını tetikler | 1 | - |
| [spectator-auto20s.js](scripts/spectator-auto20s/index.md) | Süreli seyirci kipi: menüden süre seçilir, bitince eski kipe döner | 8 | - |
| [spectator_timer.js](root-scripts/spectator_timer/index.md) | spectator-auto20s.js ile aynı script | 8 | - |
| [test.js](scripts/test/index.md) | Siyah sis, özel gökyüzü ve körlük döngüsü | 9 | evet |
| [test2.js](scripts/test2/index.md) | test.js, başka renk ve dokuyla | 9 | evet |
| [untest.js](scripts/untest/index.md) | test.js etkisini sıfırlar | 7 | evet |
| [untest2.js](scripts/untest2/index.md) | untest.js ile aynı dosya | 7 | evet |

### NPC ve muhafızlar

Asker çağırma, takip ve koruma komutları, NPC'ye hedef verme. Kendin yazmak için: [NPC yönetimi](rehberler/npc/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [NPC.js](scripts/NPC/index.md) | Sohbet komutlarıyla yönetilen üç kişilik NPC ordusu: takip, koru, getir, sıraya gir | 17 | - |
| [3NPC.js](scripts/3NPC/index.md) | NPC.js, başka asker adıyla ve daha kısa hâliyle | 17 | - |
| [FarawayDusmanUI.js](scripts/FarawayDusmanUI/index.md) | Oyuncu adını yazıp NPC'nin düşman listesine ekleyen menü | 2 | - |
| [FarawayOrbAgg.js](scripts/FarawayOrbAgg/index.md) | NPC'yi 50 blok içindeki en yakın kayıtlı düşmana saldırtır | 2 | - |
| [npc.js](root-scripts/npc/index.md) | Zırh askısından muhafızlar: sohbetle çağır, takip ettir, saldırt, patlat | 8 | - |
| [sessizbotgokuwhite.js](root-scripts/sessizbotgokuwhite/index.md) | NPC birliği komutanı: dört asker; menü, sağ tık ve sohbetle takip, koruma, devriye, saldırı | 48 | - |
| [npcherobrinewhitegoku.js](root-scripts/npcherobrinewhitegoku/index.md) | Aynı komutanın başka NPC şablonlu, daha yavaş sürümü | 48 | - |

### Mini oyunlar

Mappet arayüzünde oynanan oyunlar ve tıklama testi. Kendin yazmak için: [Mini oyunlar](rehberler/oyunlar/index.md), [Arayüz](rehberler/arayuz/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [EBlackJack.js](scripts/EBlackJack/index.md) | Tek kişilik yirmi bir (blackjack) | 15 | - |
| [EPaints.js](scripts/EPaints/index.md) | Çizim programı: fırça, palet, tuval | 4 | - |
| [Mayintarlasi.js](scripts/Mayintarlasi/index.md) | Mayın tarlası: 10x10 alan, 15 mayın, bayrak düğmesi | 13 | - |
| [Power.js](scripts/Power/index.md) | 10 saniyelik güç testi: tıklama sayısından vuruş gücü | 5 | - |
| [UnPowerTraining.js](scripts/UnPowerTraining/index.md) | Güç çalışması değerlerini sıfırlar | 1 | - |
| [poker.js](scripts/poker/index.md) | Çok masalı poker: lobi, masa kurma, bahis, sıra | 18 | - |
| [satranc.js](scripts/satranc/index.md) | Yapay zekâya karşı satranç | 20 | - |

### Eşya, envanter ve market

Envanter okuyan ve yazan menüler, dükkân, kaynak dağıtma. Kendin yazmak için: [Eşya ve envanter](rehberler/envanter/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [LeoEnv.js](scripts/LeoEnv/index.md) | Kendi envanterinden seçilen eşyayı çoğaltan menü | 3 | - |
| [ladyitem.js](scripts/ladyitem/index.md) | Bakılan oyuncunun envanterini gösterir, seçilen eşyayı alır | 2 | - |
| [codemankasilma.js](root-scripts/codemankasilma/index.md) | 5 dakikada bir kaynak paketi veren ocak menüsü; canlı geri sayım | 27 | - |
| [codemanmarket.js](root-scripts/codemanmarket/index.md) | Gece Pazarı: 10 yuvalı, stoklu dükkân; ödeme eşyayla yapılır | 36 | - |
| [codemanmarketyonetimpaneli.js](root-scripts/codemanmarketyonetimpaneli/index.md) | Gece Pazarı'nın yönetici paneli: ürün, fiyat ve stok | 31 | - |
| [yedekenvanterwhitegoku.js](root-scripts/yedekenvanterwhitegoku/index.md) | 27 yuvalık yedek çanta; içindekiler ölümde silinmez | 18 | - |

### Rol yapma sistemleri ve paneller

Bilgisayar, yetenek ağacı, şifreli kapı, telepati, kişi okuma ve benzeri büyük sistemler. Kendin yazmak için: [Büyük sistemler](rehberler/sistemler/index.md), [Veri saklama](rehberler/veri-saklama/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [Ae.js](scripts/Ae/index.md) | Sorgu alanı: hedefle alan açma, soru sorma, morph kilidi, yanına çağırma, bağ mesajı | 52 | - |
| [Darklord.js](root-scripts/Darklord/index.md) | Kan gücü sistemi: göz komutları, telepati menüsü, kan havuzu, alan, zırh | 175 | evet |
| [HologramMenu.js](scripts/HologramMenu/index.md) | Güvenlik paneli: altı kutulu menü ve bölgeyi dışarıdan koruyan kalkan | 9 | - |
| [MercanRey1.js](scripts/MercanRey1/index.md) | Olasılık okuma: çevredeki oyuncuların eşya ve hareketinden sınıf ve hamle tahmini | 26 | - |
| [MercanRey2.js](scripts/MercanRey2/index.md) | Bilgi hırsızı: bakılan oyuncuyu izleyip alışkanlık, bağ ve zayıflık profili çıkarır | 34 | - |
| [MercanRey4.js](scripts/MercanRey4/index.md) | Hedefi 10 saniye izler ve sıradaki hamlesini tahmin eder | 18 | - |
| [MercanRey6.js](scripts/MercanRey6/index.md) | Toplanan profilden hedefin yapabileceği hamleleri ve bağlarını yazar | 19 | - |
| [codemanbilgisayar.js](root-scripts/codemanbilgisayar/index.md) | AthenaOS 3: masaüstü ve dokuz uygulamalı oyun içi bilgisayar | 254 | - |
| [test.js](root-scripts/test/index.md) | Aynı bilgisayarın eski sürümü (EZOIC OS v2.0) | 174 | - |
| [codemandeath.js](root-scripts/codemandeath/index.md) | Ölüm hapsi: ölen oyuncuyu süreyle yukarıda, kör hâlde bekletir | 33 | - |
| [codemanskilltree.js](root-scripts/codemanskilltree/index.md) | Kanlı Ay yetenek ağacı: altı dal, puanla açılan düğümler, HUD, yönetici komutları | 138 | - |
| [keyroom.js](scripts/keyroom/index.md) | Şifre tuş takımı: doğru şifreyle açılan kapı menüsü | 3 | - |

### Yönetim ve yardımcı araçlar

Yetkiliye yönelik kısa araçlar ve sohbet yardımcıları. Kendin yazmak için: [Sohbet ve komutlar](rehberler/sohbet-ve-komut/index.md).

| Script | Ne yapar | Parça | Java |
|---|---|---|---|
| [FarawayKick.js](scripts/FarawayKick/index.md) | Bakılan oyuncuyu sunucudan atar | 1 | - |
| [RootKidHesabcal.js](scripts/RootKidHesabcal/index.md) | Oyuncuyu seyirci kipine alıp belirli bir oyuncuyu izletir, morph'unu ona verir | 2 | - |
| [RootkidHesabcaldur.js](scripts/RootkidHesabcaldur/index.md) | RootKidHesabcal.js ile başlayan izletmeyi bitirir | 2 | - |
| [divide.js](scripts/divide/index.md) | Bakılan ya da adı yazılan oyuncuya yalnızca onun göreceği mesaj gönderir | 6 | - |
| [main.js](scripts/main/index.md) | Sohbette !ai ile açılan yapay zekâ penceresi; CustomNPCs scriptidir, Mappet'te çalışmaz | 18 | evet |

### Sunucu scriptleri

Sunucu klasöründen alınan 98 scriptin alfabetik listesi: [scripts/index.md](scripts/index.md) · ham dosyalar: [raw/SUNUCU-SKRİPTLER/](raw/SUNUCU-SKR%C4%B0PTLER/)

### Kök scriptler

Ayrıca yüklenen 33 scriptin alfabetik listesi: [root-scripts/index.md](root-scripts/index.md) · ham dosyalar: [raw/](raw/)

## Yeni sürüm

Buradaki ayarlar, komutlar ve yöntemler yalnızca yeni Mappet sürümünde (v1.2.451 ve üstü) vardır; wiki'nin geri kalanı genel Mappet'i anlatır. Yazılanlar Mappet kaynak koduyla (v1.2.483) karşılaştırıldı, oyunda denenmedi.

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

### Yeni sürüm başvurusu (Aralık 2026)

Aralık 2026'da eklenen ve değişen her şey, metot metot ve ayar ayar: 44 konu, 246 sayfa. Dizin: [yenilikler/index.md](yenilikler/index.md)

#### Script yenilikleri

Giriş: [yenilikler/script/index.md](yenilikler/script/index.md)

| Konu | Parça |
|---|---|
| [Script ile ses çalma (playAudio, playStaticAudio)](yenilikler/script/ses-calma.md) | 5 |
| [Çalan sesi script ile kontrol](yenilikler/script/ses-kontrol.md) | 6 |
| [Script ile ses hazırlama ve hata okuma (loadAudio, isAudioReady, getAudioError)](yenilikler/script/ses-hazirlama.md) | 6 |
| [Tuş bypass (hotkey override)](yenilikler/script/tus-bypass.md) | 5 |
| [Script kalıcı depolama (script storage)](yenilikler/script/depolama.md) | 4 |
| [Süreli durumlar (timed states)](yenilikler/script/sureli-durumlar.md) | 4 |
| [Tetikleyici: player_command (oyuncu komut çalıştırdı)](yenilikler/script/player-command.md) | 4 |
| [Oyuncu boyut değiştirdi tetikleyicisi (`player_dimension_change`)](yenilikler/script/player-dimension-change.md) | 3 |
| [Script modülleri: `require()`](yenilikler/script/require.md) | 5 |
| [Script'ten HTTP (c.httpGet, c.httpPost)](yenilikler/script/http.md) | 4 |
| [Zamanlanmış script çağrıları](yenilikler/script/zamanlama.md) | 5 |
| [TypeScript tanım dosyası (mappet.d.ts)](yenilikler/script/dts.md) | 4 |
| [Doku kütüphanesi ve script doku API'si](yenilikler/script/dokular.md) | 7 |
| [Toplu blok işlemleri (fill, fillTileEntities, replaceBlocks) ve hacim sınırı](yenilikler/script/toplu-blok.md) | 5 |
| [İlerleme çubuğu (progress bar) bileşeni](yenilikler/script/ui-ilerleme.md) | 5 |
| [Script arayüzü ses bileşeni (sound)](yenilikler/script/ui-ses.md) | 5 |
| [Script UI: bildirim (notify) ve kaydırma (scrollTo / scrollToEnd)](yenilikler/script/ui-bildirim-kaydirma.md) | 5 |
| [Arayüz editörü paneli (GuiUIPanel)](yenilikler/script/ui-editoru.md) | 7 |
| [/mp script komutları](yenilikler/script/mp-script-komutlari.md) | 4 |
| [Script bütünlüğü ve onay (Script Integrity)](yenilikler/script/script-butunlugu.md) | 4 |
| [Script sandbox (hangi sınıflara erişilir, dosya hapishanesi, komut koruması)](yenilikler/script/sandbox.md) | 9 |
| [Varlık, oyuncu ve NPC script API'si: Aralık 2026 değişiklikleri](yenilikler/script/varlik-degisiklikleri.md) | 5 |
| [Diğer script API değişiklikleri (Aralık 2026)](yenilikler/script/diger-degisiklikler.md) | 5 |

#### Arayüz ve paneller

Giriş: [yenilikler/arayuz/index.md](yenilikler/arayuz/index.md)

| Konu | Parça |
|---|---|
| [Yeni görünüm (Stil A)](yenilikler/arayuz/yeni-gorunum.md) | 6 |
| [Sunucu ayarları, Loglar, Bölgeler ve Koşul modelleri paneli (Aralık 2026 yenilemesi)](yenilikler/arayuz/ayarlar-loglar-bolgeler.md) | 7 |
| [Görev paneli ve görev takipçisi (HUD)](yenilikler/arayuz/gorevler-takipci.md) | 5 |
| [NPC paneli, NPC araç ve durum ekranları, fraksiyon paneli, durum düzenleyici (Aralık yeni görünümü)](yenilikler/arayuz/npc-fraksiyon-durumlar.md) | 6 |
| [Diyalog ekranı (GuiInteractionScreen): yazı efekti, tuşlar, yanıtlar](yenilikler/arayuz/diyalog-ekrani.md) | 5 |
| [Üretim masası tarif kategorileri](yenilikler/arayuz/uretim-kategorileri.md) | 4 |
| [Düğüm (node) editörleri: olay, fonksiyon ve diyalog](yenilikler/arayuz/dugum-editorleri.md) | 5 |
| [Tetikleyici ve koşul editörleri](yenilikler/arayuz/tetikleyici-kosul-editorleri.md) | 9 |
| [Script editöründe otomatik tamamlama](yenilikler/arayuz/otomatik-tamamlama.md) | 7 |
| [Script editörü: bul / değiştir ve satıra git](yenilikler/arayuz/bul-degistir.md) | 6 |
| [Script REPL, kütüphane ve belge pencereleri](yenilikler/arayuz/repl-belgeler.md) | 7 |
| [HUD sahneleri](yenilikler/arayuz/hud-sahneleri.md) | 4 |
| [Blok ekranları (tetikleyici, yayıcı, bölge, koşul modeli, özel işlevsellik, özel blok)](yenilikler/arayuz/blok-ekranlari.md) | 8 |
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

#### Nashorn script motoru

Motorun genel anlatımı her Mappet sürümü için geçerlidir. Giriş: [nashorn/index.md](nashorn/index.md)

| Konu | Parça |
|---|---|
| [Script motoru: Nashorn'a giriş](nashorn/motor.md) | 5 |
| [Script dosyası ve panel ayarları](nashorn/script-dosyasi.md) | 6 |
