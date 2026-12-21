# MAPPET ULTIMATE WIKI

Tek giriş dosyası. Buradan her şeye gidilir. Yapı:
- `api/<Sınıf>/index.md` → sınıfın yöntem listesi; `api/<Sınıf>/<yöntem>.md` → imza + açıklama
- `scripts/<script>/index.md` ve `root-scripts/<script>/index.md` → scriptin parçaları; her fonksiyon ayrı dosya (kod örneği)
- `teknikler/<konu>.md` → scriptlerden çıkarılmış, yeniden kullanılabilir kalıplar (kısa açıklama + örnek fonksiyon bağlantıları)
- `rehberler/<konu>/<tarif>.md` → "nasıl yapılır" tarifleri: konu konu, kısa kod örnekleriyle; dizin `rehberler/index.md`
- `calismalar/<bölüm>/<çalışma>.md` → çözümlü alıştırmalar: başlangıç, orta, ileri, projeler, hata avı, kod okuma; dizin `calismalar/index.md`
- `kopya-kagidi/<sayfa>.md` → çağrı tabloları, ad listeleri, hazır küçük fonksiyonlar
- `sss/<konu>.md` → belirtiden çözüme sık sorulanlar; `sozluk/index.md` → terimler
- `yeni-surum/<sayfa>.md` → yeni Mappet sürümünün özelliklerini oyunda deneme rehberi; dizin `yeni-surum/index.md`
- `yenilikler/<bölüm>/<konu>.md` → yeni sürümün koddan yazılmış ayrıntılı başvurusu; dizin `yenilikler/index.md`. `nashorn/<konu>.md` → Nashorn script motoru
- `raw/` → orijinal tam kaynak dosyalar
- `llms.txt`, `llms-full.txt`, `ai/` → aynı içeriğin yapay zekâ asistanları için derlenmiş hâli (tek istekte okunan büyük dosyalar); asistana [llms.txt](llms.txt) bağlantısını ver, ayrıntı [README.md](README.md) içinde
- Alt dosyaların hepsi 2 KB altındadır; uzun olanlar `-2`, `-3` parçalarına bölünmüştür.

## İçindekiler
- [Nasıl yapılır rehberleri](#nasıl-yapılır-rehberleri)
- [Çalışmalar](#çalışmalar)
- [Kopya kâğıtları](#kopya-kâğıtları)
- [Sık sorulanlar](#sık-sorulanlar)
- [Sözlük](#sözlük)
- [Mappet API sınıfları](#mappet-api-sınıfları)
- [Sunucu scriptleri](#sunucu-scriptleri)
- [Kök scriptler](#kök-scriptler)
- [Teknikler ve kalıplar](#teknikler-ve-kalıplar)
- [Güvenlik: çalışmayacak sınıflar](#güvenlik-çalışmayacak-sınıflar)
- [Yeni sürüm: deneme rehberi](#yeni-sürüm-deneme-rehberi)
- [Yeni sürüm başvurusu (Aralık 2026)](#yeni-sürüm-başvurusu-aralık-2026)
- [Modeller](#modeller)

## Nasıl yapılır rehberleri

Sunucunun scriptlerinden ve efsane setlerinin eşyalarından çıkarılan 120 tarif. Her tarif tek bir işi anlatır: ne işe yarar, en kısa çalışan kod, dikkat edilecek yerler ve kaynak scriptler. Tam kodu wikide olan scriptin adı tarifte bağlantıdır; o scriptin analiz sayfası da geçtiği tarifleri listeler. Dizin: [rehberler/index.md](rehberler/index.md) · [kaynak script haritası](rehberler/kaynaklar/index.md)

| Konu | Neler var | Tarif | Sayfa |
|---|---|---|---|
| Temeller | Script iskeleti, tetikleyiciler, ayar dosyası, yetki, hata yakalama, Nashorn kuralları | 7 | [rehberler/temeller/](rehberler/temeller/index.md) |
| Arayüz (UI) | Menü açma, bileşenler, handler, canlı güncelleme, HUD | 10 | [rehberler/arayuz/](rehberler/arayuz/index.md) |
| Athena UI çizim ekranı | AthenaRP istemcisinde kendi temalı tuval: kaydırıcı, tuş görünümü, bağlantı, yedek menü | 8 | [rehberler/athena-arayuz/](rehberler/athena-arayuz/index.md) |
| Grafik katmanları ve tuşlar | Özel çizimli panel, renk yardımcıları, piksel yazı, tuş atama, tıklama alanı | 7 | [rehberler/grafik/](rehberler/grafik/index.md) |
| Zamanlama ve döngüler | scheduleScript, tick döngüsü, aç/kapa, bekleme süresi, Java Timer | 7 | [rehberler/zamanlama/](rehberler/zamanlama/index.md) |
| Veri saklama: state ve JSON | Oyuncu ve sunucu state'i, JSON kayıt, geçici bellek, rekor, geçmiş listesi | 7 | [rehberler/veri-saklama/](rehberler/veri-saklama/index.md) |
| Hedef bulma | Bakılan varlık ve blok, bakış konisi, yarıçap taraması, yön hesapları | 6 | [rehberler/hedefleme/](rehberler/hedefleme/index.md) |
| Hareket ve konum | Atılma, fırlatma, çekme, dondurma, ışınlanma, baktırma, hız ve uçuş | 6 | [rehberler/hareket/](rehberler/hareket/index.md) |
| Morph ve görünüm | Morph oluşturma, kopyalama, geçmiş, hologram, dönen resim, duruma göre animasyon | 6 | [rehberler/morph/](rehberler/morph/index.md) |
| Efektler: parçacık, ses, iksir | Parçacık çizme, renk geçişi, ses çalma, iksir etkisi, patlama ve yıldırım | 6 | [rehberler/efektler/](rehberler/efektler/index.md) |
| Sohbet ve komutlar | Sohbet komutu, sohbeti değiştirme, komut çalıştırma, scriptten script ve olay çağırma | 5 | [rehberler/sohbet-ve-komut/](rehberler/sohbet-ve-komut/index.md) |
| Bloklar ve dünya | Blok okuma ve koyma, kırıp onarma, küre ve dalga, blok taşıma, geçici blok izi, düşen sandık | 6 | [rehberler/bloklar/](rehberler/bloklar/index.md) |
| Eşya ve envanter | Eşya oluşturma, envanter okuma, envanter arayüzü, eşya kaydetme, eşyayla ödeme | 5 | [rehberler/envanter/](rehberler/envanter/index.md) |
| Scriptli eşyalar | Tetikleyiciler ve gönderdikleri değerler, blok türleri, scripti bağlama, sağ tık, vuruş, tutma, sık hatalar | 8 | [rehberler/esya-tetikleyici/](rehberler/esya-tetikleyici/index.md) |
| Hasar, can ve ölüm | Hasar verme, hasarı yakalama, darbe biriktirme, kaçınma, ölüm sonrası akış | 5 | [rehberler/hasar/](rehberler/hasar/index.md) |
| NPC yönetimi | NPC çağırma, davranış ayarları, koruma komutları, ordu yönetimi, süreli illüzyon | 5 | [rehberler/npc/](rehberler/npc/index.md) |
| Mini oyunlar | Oyun iskeleti, ızgara oyunu, gerçek zamanlı döngü, fareyle tahta, oyun salonu | 5 | [rehberler/oyunlar/](rehberler/oyunlar/index.md) |
| Java sınıfları ve oyun içi nesneler | Java.type, izinli ve engelli sınıflar, Java koleksiyonları, Minecraft nesnelerine erişim, karışık adlar | 4 | [rehberler/java/](rehberler/java/index.md) |
| Büyük sistemler | Panel iskeleti, eylem metinleri, bölge tablosu, bildirim ve taslak, büyük veri, yetenek ağacı, mağaza vitrini | 7 | [rehberler/sistemler/](rehberler/sistemler/index.md) |

## Çalışmalar

Rehberlerde okunanı yaptıran çözümlü alıştırmalar. Her sayfa bir görevle başlar; ipuçları, çalışan çözüm, çözümün gerekçesi ve ek görevlerle biter. Çözümler ES5 sözdizimi ve API adları bakımından denetlendi, tam çözümler bir sınama ortamında çalıştırıldı. Dizin: [calismalar/index.md](calismalar/index.md)

| Bölüm | Neler var | Sayı | Sayfa |
|---|---|---|---|
| Başlangıç | Tek kavramlık kısa çalışmalar: ilk script, zar, bayrak, bekleme süresi, geri sayım, ışın, ilk menü, yarıçap taraması | 8 | [calismalar/baslangic/](calismalar/baslangic/index.md) |
| Orta | Oyunda kullanılacak parçalar: atılma, dondurma, günlük ödül, ev komutu, ayar paneli, şok dalgası, hasar kalkanı, sıralama tablosu | 8 | [calismalar/orta/](calismalar/orta/index.md) |
| İleri | Sistem parçaları: ortak kütüphane, veriyle yönetilen kurallar, canlı menü, tek döngü, nöbetçi NPC, veri göçü | 6 | [calismalar/ileri/](calismalar/ileri/index.md) |
| Projeler | Adım adım kurulan tam sistemler: hafıza oyunu, yetenek seti, muhafız ekibi, seviye sistemi | 4 | [calismalar/projeler/](calismalar/projeler/index.md) |
| Hata avı | Hatalı script ve belirtisi verilir, hata aranır: sözdizimi, özne, döngü, ortak değişken, Java listesi, boş kayıt, eşya ayarı | 13 | [calismalar/hata-avi/](calismalar/hata-avi/index.md) |
| Kod okuma | Wiki'deki gerçek scriptlerde sorularla yönlendirilmiş okuma: emote menüsü, ışınlanma menüsü, market, zincir kanca, ölüm hapsi | 5 | [calismalar/kod-okuma/](calismalar/kod-okuma/index.md) |

## Kopya kâğıtları

Script yazarken açık tutulacak özet sayfalar: çağrı tabloları, ad listeleri, çevirme tabloları ve kopyalanacak küçük kalıplar. Dizin: [kopya-kagidi/index.md](kopya-kagidi/index.md)

| Sayfa | Ne var | Bağlantı |
|---|---|---|
| Olay nesnesi (c) | c üzerindeki bütün çağrılar, tetikleyiciye göre subject ve object, her fonksiyonun ilk satırları | [kopya-kagidi/olay-nesnesi](kopya-kagidi/olay-nesnesi.md) |
| Oyuncu ve varlık | En çok kullanılan varlık ve oyuncu çağrıları: kimlik, konum, can, eşya, iksir, mesaj, ses, kilit | [kopya-kagidi/oyuncu-ve-varlik](kopya-kagidi/oyuncu-ve-varlik.md) |
| State | State çağrıları, var olmayan anahtarın davranışı, JSON saklama kalıbı, anahtar adlandırma | [kopya-kagidi/state](kopya-kagidi/state.md) |
| Zamanlama | Tick çevirme tablosu, scheduleScript biçimleri, döngü ve bekleme süresi kalıpları, hangi saat ne zaman | [kopya-kagidi/zamanlama](kopya-kagidi/zamanlama.md) |
| Arayüz | Bileşenler ve handler'da okunan değerleri, yerleşim çağrıları, handler iskeleti, canlı güncelleme | [kopya-kagidi/arayuz](kopya-kagidi/arayuz.md) |
| Athena UI | Açma, builder ve öğe çağrıları, renk adları, güncelleme, tuş adları, karakter eşlemesi | [kopya-kagidi/athena-ui](kopya-kagidi/athena-ui.md) |
| Renk kodları | Yazıdaki § kodları, biçim kodları, arayüzde kullanılan sayı renkleri ve aralarındaki karşılık | [kopya-kagidi/renk-kodlari](kopya-kagidi/renk-kodlari.md) |
| Efekt adları (1.12.2) | Parçacık, ses ve iksir adları; arşivde en çok kullanılanlar, sık yapılan yazım hataları | [kopya-kagidi/efekt-adlari](kopya-kagidi/efekt-adlari.md) |
| ES5 karşılıkları | Nashorn'da çalışmayan yeni JavaScript yazımları ve her birinin çalışan karşılığı | [kopya-kagidi/es5-karsiliklari](kopya-kagidi/es5-karsiliklari.md) |
| Komutlar | Mappet'in /mp komutları, scriptlerde en çok kullanılan oyun komutlarının 1.12.2 yazımı, seçiciler | [kopya-kagidi/komutlar](kopya-kagidi/komutlar.md) |
| Hazır küçük fonksiyonlar | Kopyalanıp yapıştırılacak yardımcılar: sayı, yazı, konum, liste, oyuncu bulma, hata yakalama | [kopya-kagidi/hazir-fonksiyonlar](kopya-kagidi/hazir-fonksiyonlar.md) |
| En çok kullanılan çağrılar | Yüklenen 198 scriptte sayılan API çağrıları: önce hangilerini öğrenmeli, hangi komutun API karşılığı var | [kopya-kagidi/en-cok-kullanilanlar](kopya-kagidi/en-cok-kullanilanlar.md) |

## Sık sorulanlar

Belirtiden çözüme giden kısa cevaplar; her biri ilgili rehbere ve hata avı çalışmasına gönderir. Dizin: [sss/index.md](sss/index.md)

| Konu | Sorular | Bağlantı |
|---|---|---|
| Script çalışmıyor | Hiçbir şey olmuyor, yalnızca bende çalışıyor, dün çalışıyordu; nereden başlanır | [sss/script-calismiyor](sss/script-calismiyor.md) |
| Hata mesajları ne diyor | En sık görülen hata mesajlarının anlamı ve her birinde ilk bakılacak yer | [sss/hata-mesajlari](sss/hata-mesajlari.md) |
| Menü sorunları | Menü açılmıyor, buton tepki vermiyor, değer boş geliyor, yazı güncellenmiyor | [sss/arayuz-sorunlari](sss/arayuz-sorunlari.md) |
| Zamanlama ve döngü sorunları | Sunucu dondu, döngü durdu, döngü iki kat hızlı, zamanlanan çağrı değeri görmüyor | [sss/zamanlama-sorunlari](sss/zamanlama-sorunlari.md) |
| Kayıt ve değer sorunları | Kayıt kayboluyor, herkes aynı değeri görüyor, sayı 5.0 çıkıyor, karşılaştırma tutmuyor | [sss/veri-sorunlari](sss/veri-sorunlari.md) |
| Efekt ve komut sorunları | Parçacık görünmüyor, ses çalmıyor, iksir verilmiyor, başlık çıkmıyor, komut çalışmıyor | [sss/efekt-ve-komut-sorunlari](sss/efekt-ve-komut-sorunlari.md) |
| Eşya, hasar ve NPC sorunları | Eşyadaki script çalışmıyor, vuruş bana işliyor, oyuncu kilitli kaldı, NPC bulunamıyor | [sss/esya-ve-npc-sorunlari](sss/esya-ve-npc-sorunlari.md) |

## Sözlük

Wiki'de ve scriptlerde geçen 48 terimin kısa tanımı (subject, state, tick, handler, tetikleyici ve ötekiler), her biri ilgili sayfaya bağlantılı: [sozluk/index.md](sozluk/index.md)

## Mappet API sınıfları

| Sınıf | Açıklama | Yöntem | Sayfa |
|---|---|---|---|
| `Graphic` | This is a base interface for all graphic elements that are being constructed by UIGraphicsComponent. Besides storing | 1 | [api/Graphic/](api/Graphic/index.md) |
| `IMappetLogger` | This interface represents Mappet logger. | 4 | [api/IMappetLogger/](api/IMappetLogger/index.md) |
| `IMappetQuests` | This interface represents Mappet player's quests. | 6 | [api/IMappetQuests/](api/IMappetQuests/index.md) |
| `IMappetSchematic` | All Methods Instance Methods Abstract Methods | 4 | [api/IMappetSchematic/](api/IMappetSchematic/index.md) |
| `IMappetStates` | This interface represents Mappet states. Server (IScriptServer), players (IScriptPlayer) and NPCs (IScriptNpc) can | 12 | [api/IMappetStates/](api/IMappetStates/index.md) |
| `IMappetUIBuilder` | This is user interface builder interface. You can create GUIs with this thing. | 15 | [api/IMappetUIBuilder/](api/IMappetUIBuilder/index.md) |
| `IMappetUIContext` | This interface represents an UI context, which is an object that stores UI data when player has opened custom GUI | 6 | [api/IMappetUIContext/](api/IMappetUIContext/index.md) |
| `INBT` | All Methods Instance Methods Abstract Methods | 8 | [api/INBT/](api/INBT/index.md) |
| `INBTCompound` | Interface that represents an NBT compound tag | 30 | [api/INBTCompound/](api/INBTCompound/index.md) |
| `INBTList` | Interface that represents an NBT list tag | 33 | [api/INBTList/](api/INBTList/index.md) |
| `IScriptBlockState` | This interface represents a block state that can be used to compare or place into the world. You can use | 8 | [api/IScriptBlockState/](api/IScriptBlockState/index.md) |
| `IScriptEntity` | IScriptEntityItem, IScriptNpc, IScriptPlayer | 78 | [api/IScriptEntity/](api/IScriptEntity/index.md) |
| `IScriptEntityItem` | This interface represents an item entity. | 16 | [api/IScriptEntityItem/](api/IScriptEntityItem/index.md) |
| `IScriptEvent` | This interface represent the event, the only argument that was passed into script's function. It contains many | 15 | [api/IScriptEvent/](api/IScriptEvent/index.md) |
| `IScriptFactory` | Scripting API factory that allows to initialize/create different stuff. | 27 | [api/IScriptFactory/](api/IScriptFactory/index.md) |
| `IScriptInventory` | See IScriptPlayer.getInventory() and IScriptWorld.getInventory(int, int, int) for ways to get inventories from player | 9 | [api/IScriptInventory/](api/IScriptInventory/index.md) |
| `IScriptItem` | All Methods Instance Methods Abstract Methods | 3 | [api/IScriptItem/](api/IScriptItem/index.md) |
| `IScriptItemStack` | All Methods Instance Methods Abstract Methods | 35 | [api/IScriptItemStack/](api/IScriptItemStack/index.md) |
| `IScriptNpc` | All Methods Instance Methods Abstract Methods | 8 | [api/IScriptNpc/](api/IScriptNpc/index.md) |
| `IScriptPlayer` | This interface represents a player entity. | 49 | [api/IScriptPlayer/](api/IScriptPlayer/index.md) |
| `IScriptRayTrace` | This interface represents a ray tracing result. | 6 | [api/IScriptRayTrace/](api/IScriptRayTrace/index.md) |
| `IScriptServer` | This interface represent the server passed in the event. | 10 | [api/IScriptServer/](api/IScriptServer/index.md) |
| `IScriptTileEntity` | This interface represents Minecraft tile entities, which are special kind of entities that exist within blocks (like crafting tables, chests | 6 | [api/IScriptTileEntity/](api/IScriptTileEntity/index.md) |
| `IScriptWorld` | This interface represent a world passed in the event. | 39 | [api/IScriptWorld/](api/IScriptWorld/index.md) |
| `ScriptBox` | Script box represents a box in the space | 5 | [api/ScriptBox/](api/ScriptBox/index.md) |
| `ScriptVector` | Script vector (position) represents a position in the space | 2 | [api/ScriptVector/](api/ScriptVector/index.md) |
| `UIButtonComponent` | This component displays a flat colored box with a label on top, which allows users to trigger the handler script. The | 3 | [api/UIButtonComponent/](api/UIButtonComponent/index.md) |
| `UIClickComponent` | This component doesn't display anything but rather acts as a special user input field. When an ID is assigned and | 1 | [api/UIClickComponent/](api/UIClickComponent/index.md) |
| `UIComponent` | UIClickComponent, UIGraphicsComponent, UIIconButtonComponent, UILabelBaseComponent, | 18 | [api/UIComponent/](api/UIComponent/index.md) |
| `UIGraphicsComponent` | This component allows drawing solid colored rectangles, gradient rectangles, images loaded through Minecraft's texture manager, text and McL | 7 | [api/UIGraphicsComponent/](api/UIGraphicsComponent/index.md) |
| `UIIconButtonComponent` | This component displays an icon, which allows users to trigger the handler script. The value that gets written to UI | 1 | [api/UIIconButtonComponent/](api/UIIconButtonComponent/index.md) |
| `UILabelBaseComponent` | UIButtonComponent, UILabelComponent, UITextareaComponent, UITextboxComponent, UITextComponent, UIToggleComponent | 1 | [api/UILabelBaseComponent/](api/UILabelBaseComponent/index.md) |
| `UILabelComponent` | This component allows you to input one line of text. You can use Minecraft's formatting using "(" symbol instead of | 2 | [api/UILabelComponent/](api/UILabelComponent/index.md) |
| `UILayoutComponent` | This UI component does nothing, beside managing placement of other components. Layout UI component have three different modes upon which chi | 5 | [api/UILayoutComponent/](api/UILayoutComponent/index.md) |
| `UIMorphComponent` | This component allows to display a morph. Users can inspect it, but it can also be edited, if configured. If you want disable users to turn  | 7 | [api/UIMorphComponent/](api/UIMorphComponent/index.md) |
| `UIParentComponent` | Fields inherited from class mchorse.mappet.api.ui.components.UIComponent | 1 | [api/UIParentComponent/](api/UIParentComponent/index.md) |
| `UIStackComponent` | This component allows users to input an item stack. The value that gets written to UI context's data (if ID is | 1 | [api/UIStackComponent/](api/UIStackComponent/index.md) |
| `UIStringListComponent` | This component allows users to pick a string out of a list of strings that you provided. | 1 | [api/UIStringListComponent/](api/UIStringListComponent/index.md) |
| `UITextComponent` | This component allows you to input lots of text. This text can have multiple lines and Minecraft's formatting using "(" symbol instead of se | 2 | [api/UITextComponent/](api/UITextComponent/index.md) |
| `UITextareaComponent` | This component allows users to input multiple lines of text (for single-line input use UITextboxComponent component). | 2 | [api/UITextareaComponent/](api/UITextareaComponent/index.md) |
| `UITextboxComponent` | This component allows users to input a text line (for multi-line input use UITextareaComponent component). This could | 1 | [api/UITextboxComponent/](api/UITextboxComponent/index.md) |
| `UIToggleComponent` | This component allows users to input boolean value (yes/no, true/false, 1/0). The value that gets written to UI | 1 | [api/UIToggleComponent/](api/UIToggleComponent/index.md) |
| `UITrackpadComponent` | This component allows users to input numerical values (integer and double), with optionally a limit range between | 5 | [api/UITrackpadComponent/](api/UITrackpadComponent/index.md) |

## Sunucu scriptleri

| Script | Açıklama | Mappet API (ilk 8) | Java.type | Parça | Sayfa |
|---|---|---|---|---|---|
| `3NPC.js` | var COMMANDERS     = ("Ezoic", "sad1k", "Player3"); var SOLDIER_NAME   = "Entity";  // NANO -> Entity olarak değiştirild | get, set, getEntity, playSound, getBlock | - | 17 | [scripts/3NPC/](scripts/3NPC/index.md) |
| `AbstDmg.js` | function main(c) { var source = c.getSubject(); if (!source) { return; } var result = source.rayTrace(32); if (!result / |  | - | 1 | [scripts/AbstDmg/](scripts/AbstDmg/index.md) |
| `Ae.js` | MappetToxido - Sorgu Alani Baglama: Player Chat trigger   -> this script -> main Player Damaged trigger -> this script - | get, set, toNBT, createMorph, getParticleType, spawnParticles, createCompound, getPotion | - | 52 | [scripts/Ae/](scripts/Ae/index.md) |
| `BakBana.js` | function main(c) { var source = c.getSubject(); var result = source.rayTrace(64); if (!result // !result.isEntity()) ret |  | - | 1 | [scripts/BakBana/](scripts/BakBana/index.md) |
| `CircuitNoWayOut.js` | function main(c) { var player = c.getSubject(); if (player == null // !player.isPlayer()) { return; } var shazd = c.getS |  | - | 1 | [scripts/CircuitNoWayOut/](scripts/CircuitNoWayOut/index.md) |
| `DeicideFreeze.js` | function main(c) { var s = c.getSubject(); var sp = s.getPosition(); s.lockPosition(sp.x, sp.y, sp.z) } |  | - | 1 | [scripts/DeicideFreeze/](scripts/DeicideFreeze/index.md) |
| `DeicideLook.js` | function calculateLookRotation(from, to) { var dx = to.x - from.x; var dy = to.y - from.y; var dz = to.z - from.z; var f |  | - | 2 | [scripts/DeicideLook/](scripts/DeicideLook/index.md) |
| `DeicideLookS.js` | function calculateLookRotation(from, to) { var dx = to.x - from.x; var dy = to.y - from.y; var dz = to.z - from.z; var f |  | - | 2 | [scripts/DeicideLookS/](scripts/DeicideLookS/index.md) |
| `DeicideUnFreeze.js` | function main(c) { var s = c.getSubject(); s.unlockPosition() } |  | - | 1 | [scripts/DeicideUnFreeze/](scripts/DeicideUnFreeze/index.md) |
| `DeicideUnLook.js` | function main(c) { var source = c.getSubject(); if (!source) { return; } var result = source.rayTrace(32); if (!result / |  | - | 1 | [scripts/DeicideUnLook/](scripts/DeicideUnLook/index.md) |
| `DeicideUnlookS.js` | function main(c) { var s = c.getSubject(); s.unlockPosition() s.unlockRotation() } |  | - | 1 | [scripts/DeicideUnlookS/](scripts/DeicideUnlookS/index.md) |
| `EBlackJack.js` | Ezoic var _BG     = 0xff0a1a0a; var _PANEL  = 0xff0f2a0f; var _PANEL2 = 0xff143514; var _LINE   = 0xff1a4a1a; var _TEXT  | getStates, createUI, openUI, getUIContext, closeUI | - | 15 | [scripts/EBlackJack/](scripts/EBlackJack/index.md) |
| `EPaints.js` | ===================== AYARLAR ===================== var CW = 520; var CH = 340; var TOP_H = 26; var TOOL_H = 32; var PAL | getStates, createUI, openUI, getUIContext, closeUI | - | 4 | [scripts/EPaints/](scripts/EPaints/index.md) |
| `EmoteMenu.js` | function menuCiz(uiContext, secili) { var g = uiContext.get("panel"); g.removeAll(); arka plan g.rect(0, 0, 420, 320, 0x | getStates, createUI, openUI, getUIContext, closeUI, getName | - | 4 | [scripts/EmoteMenu/](scripts/EmoteMenu/index.md) |
| `EyeHarvest.js` | function main(c) { var s = c.getSubject(); var morph = s.getMorph(); if (!morph) return; var nbt = mappet.toNBT(morph);  | toNBT, createMorph | - | 1 | [scripts/EyeHarvest/](scripts/EyeHarvest/index.md) |
| `EzoicMask.js` | EzoicMask.js var STATE_KEY = "ezoicmask_state"; var LOOP_INTERVAL = 10; var SPacketDestroyEntities = Java.type("net.mine | get, set, send | evet | 12 | [scripts/EzoicMask/](scripts/EzoicMask/index.md) |
| `EzoicMask2.js` | EzoicMask2.js var STATE_KEY = "ezoicmask2_state"; var LOOP_INTERVAL = 10; var SPacketDestroyEntities = Java.type("net.mi | get, set, send | evet | 12 | [scripts/EzoicMask2/](scripts/EzoicMask2/index.md) |
| `FarawayDusmanUI.js` | function main(c) { var player = c.getSubject(); if (player == null // !player.isPlayer()) { return; } var ui = mappet.cr | createUI | - | 2 | [scripts/FarawayDusmanUI/](scripts/FarawayDusmanUI/index.md) |
| `FarawayKick.js` | function main(c) { var source = c.getSubject(); if (!source) { return; } var result = source.rayTrace(32); if (!result / |  | - | 1 | [scripts/FarawayKick/](scripts/FarawayKick/index.md) |
| `FarawayOrbAgg.js` | function main(c) { var npc = c.getSubject(); if (npc == null // !npc.isNPC()) { return; } if (String(npc.getNpcId()).toL | getEntities | - | 2 | [scripts/FarawayOrbAgg/](scripts/FarawayOrbAgg/index.md) |
| `Grim.js` | Kisisel Skin Ayar - Mappet 1.12.2 / Nashorn Chat trigger: message event -> this script -> main Kullanici: sadece grimdlx | get, set, createUI, playSound, toNBT, createMorph, createCompound | evet | 37 | [scripts/Grim/](scripts/Grim/index.md) |
| `Grim2.js` | Acil Yayilim - Mappet 1.12.2 / Nashorn Chat trigger: message event -> this script -> main Komut: Acil Acil <block_id> (m | set, get, createUI, createBlockState, getBlock, hasTileEntity, getTileEntity, playSound | - | 19 | [scripts/Grim2/](scripts/Grim2/index.md) |
| `GrimSlash.js` | function main(c) { var player = c.getSubject(); var world = c.getWorld(); var pos = player.getPosition(); var look = pla | getParticleType, spawnParticles, getBlock, setBlock, createBlockState, playSound | - | 1 | [scripts/GrimSlash/](scripts/GrimSlash/index.md) |
| `Hector_Tudors.js` | BARIŞ KESER — 20 YETENEK KASTERİ  (Mappet 1.12.2) Gojo tarzı tıklanabilir menü, ama tamamen Barış Keser temalı. KULLANIM | createUI, createMorph, getParticleType, getPotion, playSound, createBlockState | - | 86 | [scripts/Hector_Tudors/](scripts/Hector_Tudors/index.md) |
| `Hipnoz.js` | function calculateLookRotation(from, to) { var dx = to.x - from.x; var dy = to.y - from.y; var dz = to.z - from.z; var f |  | - | 2 | [scripts/Hipnoz/](scripts/Hipnoz/index.md) |
| `Hologram.js` | function main(_0x2dd733){var _0x342c3a=_0x4243,_0x272686=_0x2dd733('getSubject')()(_0x342c3a(0x1a8))(),_0x4e8747=mappet( |  | - | 2 | [scripts/Hologram/](scripts/Hologram/index.md) |
| `HologramMenu.js` | ENS.js - Merged with Kalkan Fix var CONFIG = { yetkili: ("Ezoic", "jasb", "Player2"), Bölge koordinatları — kutunun iki  | getParticleType, spawnParticles, get, createUI, set, getEntities, playSound | - | 9 | [scripts/HologramMenu/](scripts/HologramMenu/index.md) |
| `Jade.js` | Mappet 1.12.2 - Black Smoke Morph Shatter Spell (Gelişmiş Büyü Scripti) Dosya Yolu: c:/Users/jasb/Desktop/mappet-arsiv/w | playSound, getParticleType, spawnParticles, vector, rayTrace, getBlock, removeBlock, spawnEntity | - | 9 | [scripts/Jade/](scripts/Jade/index.md) |
| `KilikDegistirflex.js` | function main(c){ var s=c.getSubject(); var ui=mappet.createUI(c,"handler").background(); mappet.set("__selectedPlayer__ | createUI, set, createMorph, toNBT, get | - | 2 | [scripts/KilikDegistirflex/](scripts/KilikDegistirflex/index.md) |
| `KlonlanmaLal.js` | Klonlanma - Mappet 1.12.2 / Nashorn Chat trigger: Player Chat -> this script -> main Komutlar: !klon             varsayi | get, set, playSound, createCompound, spawnEntity, getMinecraftWorld, createMorph, getBlock | evet | 47 | [scripts/KlonlanmaLal/](scripts/KlonlanmaLal/index.md) |
| `Lal2.js` | Kapla - Mappet 1.12.2 / Nashorn Chat trigger: message event -> this script -> main Komut: Kapla Kapla <block_id> (meta)  | set, get, createUI, createBlockState, getBlock, hasTileEntity, getTileEntity, playSound | - | 19 | [scripts/Lal2/](scripts/Lal2/index.md) |
| `LeoEnv.js` | function envanterCiz(uiContext, states, oyuncu) { var g = uiContext.get("panel"); g.removeAll(); g.rect(0, 0, 320, 280,  | createUI, getUIContext, createItemNBT | - | 3 | [scripts/LeoEnv/](scripts/LeoEnv/index.md) |
| `Mayintarlasi.js` | var COLS = 10; var ROWS = 10; var MINES = 15; var CELL = 22; var CW = COLS * CELL + 20; var CH = ROWS * CELL + 20; var T | getStates, createUI, openUI, getUIContext, closeUI | - | 13 | [scripts/Mayintarlasi/](scripts/Mayintarlasi/index.md) |
| `MercanElArosSky.js` | var CHANNEL_NAME = "skychanger_net"; var SKY_URL = "https://mutluresim.com/images/2026/05/23/XcF7GS.png"; var RANGE = 50 | set, get | evet | 12 | [scripts/MercanElArosSky/](scripts/MercanElArosSky/index.md) |
| `MercanElArosWorldFade.js` | var DIAMETER = 100; var RADIUS = DIAMETER / 2; var LOOP_INTERVAL = 5; var STATE_KEY = "grey_silence_zone_state"; var FOG | getPotion, get, set | evet | 29 | [scripts/MercanElArosWorldFade/](scripts/MercanElArosWorldFade/index.md) |
| `MercanMappetSkyChanger.js` | var CHANNEL_NAME = "skychanger_net"; var NetworkRegistry = Java.type("net.minecraftforge.fml.common.network.NetworkRegis | createUI | evet | 19 | [scripts/MercanMappetSkyChanger/](scripts/MercanMappetSkyChanger/index.md) |
| `MercanRey1.js` | var RANGE = 44; var DURATION = 80; var INTERVAL = 5; var STATE_KEY = "rey_perspectiva_probabilidad_state"; var LAST_KEY_ | getPotion, set, get | - | 26 | [scripts/MercanRey1/](scripts/MercanRey1/index.md) |
| `MercanRey2.js` | var RANGE = 32; var OBSERVE_TICKS = 40; var INTERVAL = 5; var STATE_KEY = "rey_ladron_informacion_state"; var KNOWLEDGE_ | get, getTotalTime, set | - | 34 | [scripts/MercanRey2/](scripts/MercanRey2/index.md) |
| `MercanRey3.js` | var RADIUS = 5.5; var DURATION = 600; var INTERVAL = 5; var KEY_PREFIX = "rey_insignia_caballero_"; function requirePlay | getPotion, random, getEntities, get, set | - | 12 | [scripts/MercanRey3/](scripts/MercanRey3/index.md) |
| `MercanRey4.js` | var RANGE = 36; var DURATION = 200; var INTERVAL = 5; var KNOWLEDGE_KEY = "rey_knowledge_v2"; var OLD_KNOWLEDGE_KEY = "r | get, getPotion, set | - | 18 | [scripts/MercanRey4/](scripts/MercanRey4/index.md) |
| `MercanRey5.js` | var RANGE = 28; var DURATION = 100; var INTERVAL = 2; var STATE_KEY = "rey_jaque_mate_state"; function requirePlayer(c)  | getPotion, set, get | - | 13 | [scripts/MercanRey5/](scripts/MercanRey5/index.md) |
| `MercanRey6.js` | var RANGE = 44; var KNOWLEDGE_KEY = "rey_knowledge_v2"; var OLD_KNOWLEDGE_KEY = "rey_knowledge_v1"; var LAST_KEY_PREFIX  | get, set | - | 19 | [scripts/MercanRey6/](scripts/MercanRey6/index.md) |
| `NPC.js` | NANO ORDU SİSTEMİ  (npc.js) "NANO" adlı Mappet NPC askerleri spawn eder ve yönetir. Doğal Mappet Yapay Zekası (AI) kulla | get, set, getEntity, playSound, getBlock | - | 17 | [scripts/NPC/](scripts/NPC/index.md) |
| `Noctir22.js` | function main(c) { var player = c.getPlayer(); if (!player) return; var world = c.getWorld(); var pPos = player.getPosit | createBlockState, getBlock, setBlock | - | 1 | [scripts/Noctir22/](scripts/Noctir22/index.md) |
| `NullObey.js` | function calculateLookRotation(from, to) { var dx = to.x - from.x; var dy = to.y - from.y; var dz = to.z - from.z; var f |  | - | 2 | [scripts/NullObey/](scripts/NullObey/index.md) |
| `Obey.js` | function main(c) { var s = c.getSubject(); var pos = s.getPosition(); var yaw = s.getYaw(); s.lockPosition(pos.x, pos.y, | executeScript | - | 2 | [scripts/Obey/](scripts/Obey/index.md) |
| `Obeys.js` | function main(c) { var s = c.getSubject(); var pos = s.getPosition(); var yaw = s.getYaw(); s.lockPosition(pos.x, pos.y, | executeScript | - | 2 | [scripts/Obeys/](scripts/Obeys/index.md) |
| `Power.js` | function main(c) { var p = c.getSubject(); if (p.getName() !== "Sylox") return; var s = p.getStates(); s.setString("cps_ | createUI, getStates, getUIContext | - | 5 | [scripts/Power/](scripts/Power/index.md) |
| `RootKidHesabcal.js` | flex function main(c){var a=c.getSubject();if(!a.isPlayer()){return;}var b=a.getMorph();var d=c.getServer().getPlayer("m |  | - | 2 | [scripts/RootKidHesabcal/](scripts/RootKidHesabcal/index.md) |
| `RootkidHesabcaldur.js` | flex function main(c){var a=c.getSubject();if(!a.isPlayer()){return;}if(a.getName()!=="mappetazerbaijan"){a.send("Bu scr |  | - | 2 | [scripts/RootkidHesabcaldur/](scripts/RootkidHesabcaldur/index.md) |
| `Saydam.js` | function main(c) { var p = c.getSubject(); var mc = p.getMinecraftPlayer(); var cap = mc.field_71075_bZ; allowFlying */  |  | evet | 1 | [scripts/Saydam/](scripts/Saydam/index.md) |
| `TP.js` | var HISTORY_KEY  = "athena.tp.history"; var LASTPOS_KEY  = "athena.tp.lastpos"; var MAX_HISTORY  = 5; function main(c) { | createUI | - | 8 | [scripts/TP/](scripts/TP/index.md) |
| `TelekinesiLal.js` | Kisil Telekinezi - Mappet 1.12.2 / Nashorn Direct execute: this script -> main Click trigger: Scripted item interact/att | get, set, createBlockState, createCompound, getParticleType | - | 47 | [scripts/TelekinesiLal/](scripts/TelekinesiLal/index.md) |
| `Test (2).js` | Lal1.sk -> Mappet 1.12.2 / Nashorn conversion Main entry: main Useful direct entries: start, kur, kaldir, yok, allbreak, | get, set, createUI, playSound, getParticleType | - | 49 | [scripts/Test__2_/](scripts/Test__2_/index.md) |
| `UnEzoicMask.js` | UnEzoicMask.js var STATE_KEY = "ezoicmask_state"; var SPacketSpawnPlayer = Java.type("net.minecraft.network.play.server. | get, send, set | evet | 8 | [scripts/UnEzoicMask/](scripts/UnEzoicMask/index.md) |
| `UnEzoicMask2.js` | UnEzoicMask2.js var STATE_KEY = "ezoicmask2_state"; var SPacketSpawnPlayer = Java.type("net.minecraft.network.play.serve | get, send, set | evet | 8 | [scripts/UnEzoicMask2/](scripts/UnEzoicMask2/index.md) |
| `UnObey.js` | function main(c) { var s = c.getSubject(); s.unlockPosition(); s.unlockRotation(); s.getStates().setString("obey_pitch", |  | - | 1 | [scripts/UnObey/](scripts/UnObey/index.md) |
| `UnObeys.js` | function main(c) { var s = c.getSubject(); s.unlockPosition(); s.unlockRotation(); s.getStates().setString("obey_pitch", |  | - | 1 | [scripts/UnObeys/](scripts/UnObeys/index.md) |
| `UnPowerTraining.js` | function main(c) { var s = c.getSubject().getStates(); s.setString("power", "0"); s.setString("power_max", "10"); s.setS | getStates | - | 1 | [scripts/UnPowerTraining/](scripts/UnPowerTraining/index.md) |
| `alan.js` | Mappet 1.12.2 - Gelişmiş Büyülü Çember Alan Büyüsü (Dönen Daire AoE - Zararsız Krater) Dosya Yolu: c:/Users/jasb/Desktop | playSound, getParticleType, spawnParticles, spawnEntity, getEntities | - | 7 | [scripts/alan/](scripts/alan/index.md) |
| `alan2.js` | Mappet 1.12.2 - Gelişmiş Büyülü Çember Alan Büyüsü (Dönen Daire AoE - Zararsız Krater) Dosya Yolu: c:/Users/jasb/Desktop | playSound, getParticleType, spawnParticles, spawnEntity, getEntities | - | 7 | [scripts/alan2/](scripts/alan2/index.md) |
| `commandhava.js` | function main(c) {     c.getSubject().shootBBGunProjectile('{Gun:{Speed:2.0f,ImpactEntityCommand:"mp event trigger @p ny | shootBBGunProjectile | - | 1 | [scripts/commandhava/](scripts/commandhava/index.md) |
| `commandparaly.js` | function main(c) {     c.getSubject().shootBBGunProjectile('{Gun:{Speed:2.0f,ImpactEntityCommand:"mp event trigger @p co | shootBBGunProjectile | - | 1 | [scripts/commandparaly/](scripts/commandparaly/index.md) |
| `denem.js` | Mappet 1.12.2 - Gelişmiş Büyülü Çember Alan Büyüsü (Dönen Daire AoE - Zararsız Krater) Dosya Yolu: c:/Users/jasb/Desktop | playSound, getParticleType, spawnParticles, spawnEntity, getEntities | - | 7 | [scripts/denem/](scripts/denem/index.md) |
| `divide.js` | divide.js — Mappet 1.12.2 "Vali" komutu: baktığın oyuncuya, SADECE onun göreceği mavi bir sohbet mesajı yollar. Kurulum: | getEntities | - | 6 | [scripts/divide/](scripts/divide/index.md) |
| `ezoic_fly.js` | EZOIC FLY — Süper Kahraman Uçuş Sistemi (Mappet 1.12.2) Toggle script: 1. çalıştır → aktif, 2. çalıştır → deaktif Duruml | createCompound, createBlockState, getParticleType, spawnParticles | - | 6 | [scripts/ezoic_fly/](scripts/ezoic_fly/index.md) |
| `ezoic_radyasyon.js` | var Config = { Sadece bu isme sahip olan oyuncu güçleri kullanabilir AllowedPlayer: "Ezoic", Klon yetenekleri CloneDista | spawnNpc, createMorph, spawnParticles, getBlockState, setBlock, createBlockState | - | 12 | [scripts/ezoic_radyasyon/](scripts/ezoic_radyasyon/index.md) |
| `ezoic_viltrumite.js` | EZOIC VILTRUMITE — Invincible Güç Sistemi (Mappet 1.12.2) 6 yetenek, tek script, ayrı entry function'lar: 1) antiknockba | getParticleType, spawnParticles, createCompound, createBlockState, playSound, getPotion | - | 26 | [scripts/ezoic_viltrumite/](scripts/ezoic_viltrumite/index.md) |
| `ezoickalkan.js` | EZOBE YETENEKLERI (KALKAN & KARA DELIK) --- AYARLAR (CONFIG) --- var CONFIG = { 1) Kalkan Ayarları kalkan_yaricap: 2.0,  | getParticleType, createCompound, createBlockState | - | 5 | [scripts/ezoickalkan/](scripts/ezoickalkan/index.md) |
| `ezoicportal.js` | function main(c) { var subject = c.getSubject(); if (!subject) { c.getServer().sendTitleToAll("", "Subject bulunamadi!", | playSound, getParticleType, spawnParticles | - | 2 | [scripts/ezoicportal/](scripts/ezoicportal/index.md) |
| `farawayekran.js` | function main(c) { var player = c.getSubject(); var target = player.rayTrace(40); if (target == null) return; if (target |  | - | 1 | [scripts/farawayekran/](scripts/farawayekran/index.md) |
| `gojo_blue.js` | function main(c) { var player = c.getPlayer(); if (!player) return; var world = c.getWorld(); var look = player.getLook( | getParticleType, spawnParticles, getEntities, getBlock, setBlock, createBlockState, playSound | - | 1 | [scripts/gojo_blue/](scripts/gojo_blue/index.md) |
| `gojo_purple.js` | HOLLOW PURPLE (Kyoshiki: Murasaki) — Graphical Extravaganza Edition Mappet Item Trigger -> "Right Click" (Air Interactio | createMorph, createBlockState, getPotion, getParticleType, spawnParticles, displayMorph, playSound, getBlock | - | 4 | [scripts/gojo_purple/](scripts/gojo_purple/index.md) |
| `gojo_skills.js` | GOJO SATORU — UNIFIED LIMITLESS CASTER (Mappet 1.12.2) Tek Mappet item ile Gojo'nun tüm tekniklerini kullan. • Sağ tık - | createUI, getParticleType, spawnParticles, createMorph, displayMorph, playSound, createBlockState, getBlock | - | 18 | [scripts/gojo_skills/](scripts/gojo_skills/index.md) |
| `hollow_purple.js` | HOLLOW PURPLE (Kyoshiki: Murasaki) — DEV TRAIL EDITION Tetikleyici: Right Click (Air Interaction) + Entity Interact + On | createMorph, createBlockState, getParticleType, spawnParticles, displayMorph, getBlock, setBlock, playSound | - | 2 | [scripts/hollow_purple/](scripts/hollow_purple/index.md) |
| `infablevurunca.js` | flexxxxxxxxxxxxxxxxxxxxxxxxx function main(c){var a=c.getSubject();var b=c.getObject();if(!a//!b)return;if(a.getName()== |  | - | 2 | [scripts/infablevurunca/](scripts/infablevurunca/index.md) |
| `kalkan.js` | TOGGLE SHIELD var EZOIC_NAME = "Ezoic"; var OMNI_NAME  = "NANO"; var SHIELD_DURATION = 999999; Entry function main(c) {  |  | - | 6 | [scripts/kalkan/](scripts/kalkan/index.md) |
| `keyroom.js` | function panelCiz(uiContext, girilen, mesaj, mesajRenk) { var g = uiContext.get("panel"); g.removeAll(); g.rect(0, 0, 20 | getStates, createUI, openUI, getUIContext, closeUI, getName | - | 3 | [scripts/keyroom/](scripts/keyroom/index.md) |
| `ladyitem.js` | function main(c) { var source = c.getSubject(); var result = source.rayTrace(64); if (!result // !result.isEntity()) ret | createUI, getUIContext, createItemNBT, createItem | - | 2 | [scripts/ladyitem/](scripts/ladyitem/index.md) |
| `main.js` | Athena AI Chat - CustomNPCs 1.12.2 Script Kullanım: Oyuncu chat'e !ai yazar -> sadece kendisine özel bir GUI açılır, AI  |  | evet | 18 | [scripts/main/](scripts/main/index.md) |
| `patlamaduzelt.js` | Mappet 1.12.2 - Sihirli Krater Onarma Büyüsü (Mend/Repair Spell) Dosya Yolu: c:/Users/jasb/Desktop/mappet-arsiv/patlat.j | playSound, getBlock, getParticleType, spawnParticles, createBlockState, setBlock | - | 4 | [scripts/patlamaduzelt/](scripts/patlamaduzelt/index.md) |
| `pirt.js` | Mappet 1.12.2 - Black Smoke Morph Shatter Spell (Gelişmiş Büyü Scripti) Dosya Yolu: c:/Users/jasb/Desktop/mappet-arsiv/w | playSound, getParticleType, spawnParticles, vector, rayTrace, getBlock, removeBlock, spawnEntity | - | 9 | [scripts/pirt/](scripts/pirt/index.md) |
| `pirt2.js` | Mappet 1.12.2 - Black Smoke Morph Shatter Spell (Gelişmiş Büyü Scripti) Dosya Yolu: c:/Users/jasb/Desktop/mappet-arsiv/w | playSound, getParticleType, spawnParticles, vector, rayTrace, getBlock, removeBlock, spawnEntity | - | 8 | [scripts/pirt2/](scripts/pirt2/index.md) |
| `pirt3.js` | Mappet 1.12.2 - Siyah Duman Kasırga Lazer Büyüsü (Hiper Lazer - Otomatik Onarılan Krater) Dosya Yolu: c:/Users/jasb/Desk | playSound, getParticleType, spawnParticles, vector, rayTrace, getBlock, removeBlock, spawnEntity | - | 9 | [scripts/pirt3/](scripts/pirt3/index.md) |
| `poker.js` | --- POKER MULTI-TABLE LOBBY SYSTEM --- Lobi verilerini sunucu durumundan çeker (Multi-table yapısı için) function getLob | createUI | - | 18 | [scripts/poker/](scripts/poker/index.md) |
| `satranc.js` | ==== SABİTLER ==== var CELL = 36; var CW = 8 * CELL + 20; var CH = 8 * CELL + 20; var TOP_H = 28; var GAP = 4; var BG    | getStates, createUI, openUI, getUIContext, closeUI | - | 20 | [scripts/satranc/](scripts/satranc/index.md) |
| `spectator-auto20s.js` | KAYBOL — Spectator timer (Mappet 1.12.2) Sag tik        : Ayar menusunu ac (sure sec + basla) Egilerek sag tik: Kaydet e | getParticleType, spawnParticles, createUI | - | 8 | [scripts/spectator-auto20s/](scripts/spectator-auto20s/index.md) |
| `starr2.js` | function main(c) { var player = c.getPlayer(); if (!player) return; var world = c.getWorld(); var look = player.getLook( | getParticleType, createBlockState, getBlock, setBlock, playSound | - | 1 | [scripts/starr2/](scripts/starr2/index.md) |
| `starrr.js` | function main(c) { var player = c.getPlayer(); if (!player) return; var world = c.getWorld(); var cx = Math.floor(player | getParticleType, createBlockState, getBlock, setBlock, playSound, getEntities | - | 1 | [scripts/starrr/](scripts/starrr/index.md) |
| `test.js` | var LOOP_DELAY = 20; var SKY_URL = "https://mutluresim.com/images/2026/05/26/Xcq93E.png"; var FOG_CHANNEL = "skychanger_ | getPotion, get, set | evet | 9 | [scripts/test/](scripts/test/index.md) |
| `test2.js` | var LOOP_DELAY = 20; var SKY_URL = "https://mutluresim.com/images/2026/05/26/Xc5AJr.png"; var FOG_CHANNEL = "skychanger_ | getPotion, get, set | evet | 9 | [scripts/test2/](scripts/test2/index.md) |
| `testap.js` | function main(c) { var player = c.getSubject(); if (!player) return; player.executeCommand("homelanderlazer"); } |  | - | 1 | [scripts/testap/](scripts/testap/index.md) |
| `testo.js` | function main(c) { var source = c.getSubject(); var result = source.rayTrace(64); if (!result // !result.isEntity()) ret |  | - | 1 | [scripts/testo/](scripts/testo/index.md) |
| `tft.js` | function main(_0x2dd733) { var _0x342c3a = _0x4243, _0x272686 = _0x2dd733('getSubject')()(_0x342c3a(0x1a8))(), _0x4e8747 |  | - | 3 | [scripts/tft/](scripts/tft/index.md) |
| `untest.js` | var FOG_CHANNEL = "skychanger_net"; var NetworkRegistry = Java.type("net.minecraftforge.fml.common.network.NetworkRegist | getPotion, set | evet | 7 | [scripts/untest/](scripts/untest/index.md) |
| `untest2.js` | var FOG_CHANNEL = "skychanger_net"; var NetworkRegistry = Java.type("net.minecraftforge.fml.common.network.NetworkRegist | getPotion, set | evet | 7 | [scripts/untest2/](scripts/untest2/index.md) |
| `voidlarparcalama.js` | function main(c) { c.getSubject().shootBBGunProjectile('{Gun:{Speed:10.0f,FireCommand:"playsound athenastudios:spine mas | shootBBGunProjectile | - | 1 | [scripts/voidlarparcalama/](scripts/voidlarparcalama/index.md) |
| `voidlarspine.js` | function main(c) { c.getSubject().shootBBGunProjectile('{Gun:{Speed:10.0f,FireCommand:"playsound athenastudios:spine mas | shootBBGunProjectile | - | 1 | [scripts/voidlarspine/](scripts/voidlarspine/index.md) |

## Kök scriptler

| Script | Açıklama | Mappet API (ilk 8) | Java.type | Parça | Sayfa |
|---|---|---|---|---|---|
| `Darklord.js` | DarkBlood.js Chat: !BloodBound_eye, !CrimsonShade_eye, !BloodBearer_eye Scripted item right click: opens Dark Blood tele | get, set, createUI, createBlockState, getBlock, hasTileEntity, getTileEntity, setTileEntity | evet | 175 | [root-scripts/Darklord/](root-scripts/Darklord/index.md) |
| `bariskeser_skills.js` | BARIŞ KESER — 20 YETENEK KASTERİ  (Mappet 1.12.2) Gojo tarzı tıklanabilir menü, ama tamamen Barış Keser temalı. KULLANIM | createUI, createMorph, getParticleType, getPotion, playSound, createBlockState | evet | 99 | [root-scripts/bariskeser_skills/](root-scripts/bariskeser_skills/index.md) |
| `chroma_trail.js` | CHROMA IZ — ayak alti blok izi (Mappet 1.12.2) Sag tik          : Izi ac / kapat Egilerek sag tik : Ayar menusu (blok, m | get, set, createBlockState, getLogger, createUI | evet | 35 | [root-scripts/chroma_trail/](root-scripts/chroma_trail/index.md) |
| `codemanbilgisayar.js` | AthenaOS 3: oyun içi rol yapma bilgisayarı. Masaüstü ve dokuz uygulama (posta, dosyalar, çizim, galeri, haberler, hesap, | getStates, get, set, createItem, createCompound, closeUI, getLogger, createUI | - | 254 | [root-scripts/codemanbilgisayar/](root-scripts/codemanbilgisayar/index.md) |
| `codemandeath.js` | Ölüm hapsi: ölen oyuncuyu öldüğü yerin 1000 blok üstünde kör halde bekletir. Her ölüm 1 dakika ekler, en çok 10; süre ya | getStates, getPotion, playSound, getParticleType, spawnParticles | - | 33 | [root-scripts/codemandeath/](root-scripts/codemandeath/index.md) |
| `codemanemote.js` | Emote menüsü: listedeki her buton bir Mappet olayını tetikler (mp event trigger). Gerçek butonlar, tek listeden ayarlana | createUI, openUI, getUIContext, closeUI | - | 6 | [root-scripts/codemanemote/](root-scripts/codemanemote/index.md) |
| `codemankasilma.js` | Kadim Cevher Ocağı: 5 dakikada bir kaynak paketi (odun, taş, kömür, demir, elmas) veren menü. Bekleme süresi sunucu stat | getStates, createUI, createItem, openUI, getUIContext, closeUI, playSound | - | 27 | [root-scripts/codemankasilma/](root-scripts/codemankasilma/index.md) |
| `codemanmarket.js` | Gece Pazarı: 10 yuvalı, stoklu eşya dükkânı. Oyuncu envanterindeki para eşyasıyla satın alır; ürün, stok, para ve yer de | getStates, createItemNBT, createItem, createCompoundFromJS, createUI, openUI, getUIContext, closeUI | - | 36 | [root-scripts/codemanmarket/](root-scripts/codemanmarket/index.md) |
| `codemanmarketyonetimpaneli.js` | Gece Pazarı yönetim paneli: yetkili oyuncu elindeki eşyayı tam NBT'siyle yuvaya koyar, fiyat ve stoğu butonlarla ayarlar | getStates, createItemNBT, createItem, createCompoundFromJS, createUI, openUI, getUIContext, closeUI | - | 31 | [root-scripts/codemanmarketyonetimpaneli/](root-scripts/codemanmarketyonetimpaneli/index.md) |
| `codemanmorph.js` | Zorunlu karakter seçimi: oyuncu beden modelini ve kendi skin adresini seçer; morph kaydedilir, her girişte ve boyut deği | createMorph, getStates, createUI, openUI, getUIContext, closeUI, playSound, getParticleType | - | 41 | [root-scripts/codemanmorph/](root-scripts/codemanmorph/index.md) |
| `codemanskilltree.js` | Kanlı Ayın yetenek ağacı: altı dal, dokuzar kademe, kadim mühürler ve zirve. Puanla açılan düğümler can, hasar ve hızı n | getStates, getUIContext, playSound, createCompound, toNBT, createMorph, getPotion, get | - | 138 | [root-scripts/codemanskilltree/](root-scripts/codemanskilltree/index.md) |
| `doom.js` | Doom güç seti: Tech ve Magic adlı iki enerji havuzu, 11 yetenek, üç kademeli uçuş, resimli HUD ve ayar paneli. Güncel Ma | getLogger, getParticleType, spawnParticles, playSound, getStates, createCompound, getBlock, getEntities | - | 289 | [root-scripts/doom/](root-scripts/doom/index.md) |
| `dovus.js` | EZOIC — EPİK DÖVÜŞ ANİMASYONU  (Mappet 1.12.2 Script) KULLANIM: 1) Bir oyuncuya BAK (veya item'in "Interact With Entity" | getLogger, getParticleType, spawnParticles, playSound, getPotion, createMorph, getBlock, getEntities | evet | 68 | [root-scripts/dovus/](root-scripts/dovus/index.md) |
| `ezoic_radyasyon.js` | EZOIC RADYASYON — 5 ability'lik unified script (Mappet 1.12.2) Hepsi 3 saniyelik (60 tick) shared CHARGING ile başlar. 1 | getParticleType, spawnParticles, createCompound, createBlockState, createMorph, displayMorph, playSound, getPotion | - | 18 | [root-scripts/ezoic_radyasyon/](root-scripts/ezoic_radyasyon/index.md) |
| `fix_morphs.py` | with open(r"C:\Users\bkese\Desktop\mappet-arsiv\gojo_skills.js", encoding="utf-8-sig") as f: c = f.read() subs = { 'Name |  | - | 1 | [root-scripts/fix_morphs/](root-scripts/fix_morphs/index.md) |
| `gojo_skills.js` | GOJO SATORU — UNIFIED LIMITLESS CASTER (Mappet 1.12.2) Tek Mappet item ile Gojo'nun tüm tekniklerini kullan. • Sağ tık - | createUI, getParticleType, spawnParticles, createMorph, displayMorph, playSound, createBlockState, getBlock | - | 18 | [root-scripts/gojo_skills/](root-scripts/gojo_skills/index.md) |
| `hollow_purple.js` | HOLLOW PURPLE (Kyoshiki: Murasaki) — DEV TRAIL EDITION Tetikleyici: Right Click (Air Interaction) + Entity Interact + On | createMorph, createBlockState, getParticleType, spawnParticles, displayMorph, getBlock, setBlock, playSound | - | 2 | [root-scripts/hollow_purple/](root-scripts/hollow_purple/index.md) |
| `impact_morph.js` | IMPACT MORPH  (Blockbuster gun -> çarpma noktasında resim morph'u göster) setblock/summon YERİNE Mappet displayMorph kul | createMorph, displayMorph | - | 3 | [root-scripts/impact_morph/](root-scripts/impact_morph/index.md) |
| `impact_morph_block.js` | IMPACT MORPH (SPIN via displayMorph) — player'a bakan + dönen resim Senin ÇALIŞAN scriptlerindeki (ezoic_radyasyon.js /  | createMorph, getEntities, displayMorph | - | 5 | [root-scripts/impact_morph_block/](root-scripts/impact_morph_block/index.md) |
| `kilikdegistirme.js` | SKIN UI & MORPH COPY SYSTEM (Mappet 1.12.2) Astro isimli oyuncuda çalışmaz ve Astro'nun morphunu korur. function main(c) | createUI, set, createMorph, toNBT, get | - | 3 | [root-scripts/kilikdegistirme/](root-scripts/kilikdegistirme/index.md) |
| `klon_siluet.js` | KOSMA SILUETI / KLON IZI  +  ITEM MENUSU   (Mappet 1.12.2 - Nashorn) ITEM KULLANIMI (Gojo item'i gibi): • SAG TIK        | createUI, createMorph, toNBT, getParticleType, spawnParticles | - | 43 | [root-scripts/klon_siluet/](root-scripts/klon_siluet/index.md) |
| `npc.js` | HECTOR BODYGUARD SYSTEM  (npc.js) "HectorBodyGuard" armor-stand muhafızlarını spawn eder ve hedef oyuncuyu (Hector_Tudor | set, get, getParticleType, createBlockState, explode, getBlock, hasTileEntity, getTileEntity | - | 8 | [root-scripts/npc/](root-scripts/npc/index.md) |
| `npcherobrinewhitegoku.js` | NPC birliği komutanının Herobrine sürümü: sessizbotgokuwhite.js ile aynı kod, farklı NPC şablonu, daha yavaş hızlar ve m | getTotalTime, get, set, getStates, createUI, openUI, getUIContext, getEntity | - | 48 | [root-scripts/npcherobrinewhitegoku/](root-scripts/npcherobrinewhitegoku/index.md) |
| `phaseherobrinewhitegoku.js` | Phase Mod: açıkken oyuncu duvara bakıp eğilince duvarın arkasındaki ilk boş noktaya geçer. Küçük menü, özel pozlu morph, | getStates, get, createUI, openUI, getUIContext, closeUI, createMorph, set | evet | 12 | [root-scripts/phaseherobrinewhitegoku/](root-scripts/phaseherobrinewhitegoku/index.md) |
| `portalgunwhiteezoic.js` | Portal tabancası: oyuncu iki zemin noktası seçer (A ve B), aralarında iki yönlü ışınlanma kurulur. Menü, parçacık halkal | getTotalTime, getBlock, get, set, getStates, createUI, openUI, getUIContext | evet | 18 | [root-scripts/portalgunwhiteezoic/](root-scripts/portalgunwhiteezoic/index.md) |
| `potion_rain.js` | TROL YAGMURU — gokten iksir, Pepsi, ors, tavuk, skin... (Mappet 1.12.2) Sag tik          : Secili turu yagdir Egilerek s | get, set, getParticleType, createCompound, playSound, createUI, createMorph | - | 7 | [root-scripts/potion_rain/](root-scripts/potion_rain/index.md) |
| `radiation_explosion.js` | RADYASYON PATLAMASI  (Mappet 1.12.2) - Merkezden dalga dalga (fill DEĞİL, efektli) bloklar patlayarak yok olur - 50 blok | getParticleType, createBlockState, playSound, spawnParticles, getEntities, getBlock, hasTileEntity, getTileEntity | - | 10 | [root-scripts/radiation_explosion/](root-scripts/radiation_explosion/index.md) |
| `sekmeasasiwhiteezoic.js` | Sekme asası: yerdeyken kullanılınca oyuncuyu bakış yönüne zıplatır; yukarı bakıldıkça daha dik sıçrar. 5 saniye bekleme, | get, set, playSound, getParticleType, spawnParticles | - | 8 | [root-scripts/sekmeasasiwhiteezoic/](root-scripts/sekmeasasiwhiteezoic/index.md) |
| `sessizbotgokuwhite.js` | NPC birliği komutanı: dört askerlik birlik çağırır ve menü, sağ tık ya da sohbet komutuyla yönetir. Takip, koru, dur, to | getTotalTime, get, set, getStates, createUI, openUI, getUIContext, getEntity | - | 48 | [root-scripts/sessizbotgokuwhite/](root-scripts/sessizbotgokuwhite/index.md) |
| `spectator_timer.js` | KAYBOL — Spectator timer (Mappet 1.12.2) Sag tik        : Ayar menusunu ac (sure sec + basla) Egilerek sag tik: Kaydet e | getParticleType, spawnParticles, createUI | - | 8 | [root-scripts/spectator_timer/](root-scripts/spectator_timer/index.md) |
| `test.js` | EZOIC OS v2.0: rol yapma bilgisayarının eski sürümü (yenisi codemanbilgisayar.js). Masaüstü, posta, dosyalar, çizim, gal | getStates, closeUI, getUIContext, createUI, openUI | - | 174 | [root-scripts/test/](root-scripts/test/index.md) |
| `yedekenvanterwhitegoku.js` | Yedek envanter çantası: 27 yuvalık ikinci envanter. Eşyalar oyuncunun kalıcı NBT verisinde (PlayerPersisted) saklanır, ö | createCompound, createItemNBT, createUI, openUI, set, getUIContext, get, closeUI | - | 18 | [root-scripts/yedekenvanterwhitegoku/](root-scripts/yedekenvanterwhitegoku/index.md) |
| `zincirkanca.js` | Zincir kancası: 18 blok içindeki oyuncuya nişan alınca onu 40 tick boyunca kendine çeker. Görüş hattı ve takılma denetim | get, rayTrace, getEntity, set, playSound, getParticleType, spawnParticles | - | 8 | [root-scripts/zincirkanca/](root-scripts/zincirkanca/index.md) |

## Teknikler ve kalıplar

Scriptlerden çıkarılmış, başka scriptlerde yeniden kullanılabilecek kalıplar. İlk kaynak: [`dovus.js`](root-scripts/dovus/index.md) ([analiz](root-scripts/dovus/_analiz.md)). Dizin: [teknikler/index.md](teknikler/index.md)

| Teknik | Ne işe yarar | Sayfa |
|---|---|---|
| Kendini yeniden zamanlayan tick döngüsü | Birkaç saniye süren sahne ve efektler için tick döngüsü | [teknikler/tick-dongusu](teknikler/tick-dongusu.md) |
| State ile kilit ve jetonla iptal | Sahneyi dışarıdan durdurma, çifte başlatmayı engelleme | [teknikler/iptal-jetonu](teknikler/iptal-jetonu.md) |
| Oyuncuyu sahnede yönetme | Oyuncuyu her tick konum ve yönle sürme, koruma, geri alma | [teknikler/oyuncu-yonetme](teknikler/oyuncu-yonetme.md) |
| Sahne ekseni ve alana göre ölçekleme | Hareketi iki varlık arası eksene göre yazma; alan ve zemin | [teknikler/sahne-ekseni](teknikler/sahne-ekseni.md) |
| Bakılan oyuncuyu seçme | Bakış doğrusuna en yakın oyuncuyu hedef alma | [teknikler/bakis-hedefi](teknikler/bakis-hedefi.md) |
| Anahtar kare koreografisi | Konum, yükseklik, yön ve poz için anahtar kareler | [teknikler/anahtar-kare](teknikler/anahtar-kare.md) |
| Zaman çizelgesi: olaylar ve pencereler | Efektleri tick'e bağlayan olay ve pencere listeleri | [teknikler/zaman-cizelgesi](teknikler/zaman-cizelgesi.md) |
| CustomPose ile canlı poz animasyonu | CustomPose bloğunu her tick yeniden yazarak poz verme | [teknikler/custompose-animasyon](teknikler/custompose-animasyon.md) |
| Poz kütüphanesi ve modülatörler | Parametreli poz tablosu ve salınım modülatörleri | [teknikler/poz-kutuphanesi](teknikler/poz-kutuphanesi.md) |
| SNBT metnini elle ayrıştırma | Morph SNBT metninden bir bloğu çıkarıp gerisini koruma | [teknikler/snbt-ayristirma](teknikler/snbt-ayristirma.md) |
| Morph'u yedekleme ve geri yükleme | Morph'u metin olarak saklama, sonunda geri verme | [teknikler/morph-yedekle](teknikler/morph-yedekle.md) |
| Parçacık şekilleri | Halka, dik halka, küre, çizgi, çatlak | [teknikler/parcacik-sekilleri](teknikler/parcacik-sekilleri.md) |
| Renkli toz ve parçacık türleri | reddust ile renkli nokta; kullanılan tür listesi | [teknikler/renkli-toz](teknikler/renkli-toz.md) |
| Ekran sarsıntısı | Konum ve bakışı titreterek kamera sarsıntısı | [teknikler/ekran-sarsintisi](teknikler/ekran-sarsintisi.md) |
| Başlık, aksiyon çubuğu ve alan içi sohbet | tellraw ve title ile replik, başlık, aksiyon çubuğu | [teknikler/komutla-mesaj](teknikler/komutla-mesaj.md) |
| Savunmacı API çağrıları | try/catch sarmalayıcı, typeof denetimi, yedek zinciri | [teknikler/savunmaci-cagri](teknikler/savunmaci-cagri.md) |
| Tuş bypass (Aralık 2026 Mappet) | Tetikleyici tuşlarının Minecraft işlevini kapatma: setHotkeyOverride, isHotkeyOverride | [teknikler/tus-bypass](teknikler/tus-bypass.md) |

## Güvenlik: çalışmayacak sınıflar

Kaynak: paste.bariskeser.com paste'i ve `pasted_content_2026-11-01_19-27-44-728_ce2b81.txt`.

### Ne çalışmaz hâle gelir
Yama uygulanırsa `Java.type` ile şu sınıflar engellenir (ClassNotFoundException):

- Bukkit / sunucu: `org.bukkit.*`, `org.spigotmc.*`, `net.md_5.*`, `net.minecraft.server.*`
- OS / süreç: `java.lang.Runtime`, `ProcessBuilder`, `Process`, `System`, `Shutdown`, `Thread`, `ThreadGroup`
- Reflection / yükleme: `java.lang.Class`, `ClassLoader`, `java.lang.reflect.*`, `java.lang.invoke.*`
- Dosya / ağ: `java.io.FileOutputStream`, `FileWriter`, `PrintWriter`, `PrintStream`, `RandomAccessFile`, `Object*Stream`, `java.nio.file.*`, `java.nio.channels.*`, `java.net.*`
- Motor kaçışı: `javax.script.*`, `jdk.nashorn.api.*`, `jdk.nashorn.internal.*`
- Sunucu iç: `com.athena.guard.*`, `sun.*`, `com.sun.*`, `jdk.internal.*`, `org.mohistmc.*`, `com.mohistmc.*`, `red.mohist.*`

### Hâlâ çalışması beklenen
- `mappet.*` ve `mchorse.mappet.*` API'si
- `java.util.*`, `java.lang.String/Math/Integer/Long/Double/Float/Boolean/...`
- ALLOW_EXACT: `java.io.File`, `NetworkRegistry`, `FMLProxyPacket`

### Riskli scriptler (kaynak paste'e göre)
`Hector_Tudors.js`, `Saydam.js`, `test2.js`, `untest2.js`, `restore.js`, `kilik.js`, `EmoteMenu.js`, `spectator-auto20s.js`, `a-train.js`: `Java.type` kullanıyor; yamada sınıf engellenirse ClassNotFoundException alırlar.

### Not
Yama Kotlin (kts) ve Python (py) motorlarını kapsamıyor.

### dovus.js notu
`dovus.js` (kök script) `Java.type("net.minecraft.nbt.NBTTagCompound")` çağrısını yalnızca morph NBT'sini okurken yedek yol olarak, try/catch içinde yapar; `net.minecraft.nbt.*` yukarıdaki engel listesinde yok. `nowMs()` yardımcısı `java.lang.System`'e (engel listesinde) dokunur ama hata olursa `Date.now()`'a düşer ve scriptte hiç çağrılmaz.

Ayrıntı: [guvenlik/index.md](guvenlik/index.md)

## Yeni sürüm: deneme rehberi

Yeni Mappet sürümündeki (v1.2.451 ve üstü) arayüz, ses, doku, diyalog, üretim ve güvenlik değişikliklerini oyunda sırayla denemek için 10 sayfa. Bu özellikler genel Mappet'te yoktur; wiki'nin geri kalanı genel Mappet'i anlatır. Ad, komut ve imzalar Mappet kaynak koduyla karşılaştırıldı, oyunda denenmedi. Dizin: [yeni-surum/index.md](yeni-surum/index.md)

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

## Yeni sürüm başvurusu (Aralık 2026)

Yeni Mappet sürümünde Aralık 2026'da eklenen ve değişen her şey, Mappet kaynak kodundan (v1.2.483) metot metot ve ayar ayar yazıldı; oyunda denenmedi. Deneme rehberi aynı konuları oyunda adım adım gösterir, bu bölüm ayrıntıyı verir. Bu özellikler genel Mappet'te yoktur; Nashorn bölümündeki motor anlatımı ise her sürüm için geçerlidir. 44 konu, 246 sayfa. Dizin: [yenilikler/index.md](yenilikler/index.md)

| Bölüm | Konu | Parça |
|---|---|---|
| [Script yenilikleri](yenilikler/script/index.md) | [Script ile ses çalma (playAudio, playStaticAudio)](yenilikler/script/ses-calma.md) | 5 |
| [Script yenilikleri](yenilikler/script/index.md) | [Çalan sesi script ile kontrol](yenilikler/script/ses-kontrol.md) | 6 |
| [Script yenilikleri](yenilikler/script/index.md) | [Script ile ses hazırlama ve hata okuma (loadAudio, isAudioReady, getAudioError)](yenilikler/script/ses-hazirlama.md) | 6 |
| [Script yenilikleri](yenilikler/script/index.md) | [Tuş bypass (hotkey override)](yenilikler/script/tus-bypass.md) | 5 |
| [Script yenilikleri](yenilikler/script/index.md) | [Script kalıcı depolama (script storage)](yenilikler/script/depolama.md) | 4 |
| [Script yenilikleri](yenilikler/script/index.md) | [Süreli durumlar (timed states)](yenilikler/script/sureli-durumlar.md) | 4 |
| [Script yenilikleri](yenilikler/script/index.md) | [Tetikleyici: player_command (oyuncu komut çalıştırdı)](yenilikler/script/player-command.md) | 4 |
| [Script yenilikleri](yenilikler/script/index.md) | [Oyuncu boyut değiştirdi tetikleyicisi (`player_dimension_change`)](yenilikler/script/player-dimension-change.md) | 3 |
| [Script yenilikleri](yenilikler/script/index.md) | [Script modülleri: `require()`](yenilikler/script/require.md) | 5 |
| [Script yenilikleri](yenilikler/script/index.md) | [Script'ten HTTP (c.httpGet, c.httpPost)](yenilikler/script/http.md) | 4 |
| [Script yenilikleri](yenilikler/script/index.md) | [Zamanlanmış script çağrıları](yenilikler/script/zamanlama.md) | 5 |
| [Script yenilikleri](yenilikler/script/index.md) | [TypeScript tanım dosyası (mappet.d.ts)](yenilikler/script/dts.md) | 4 |
| [Script yenilikleri](yenilikler/script/index.md) | [Doku kütüphanesi ve script doku API'si](yenilikler/script/dokular.md) | 7 |
| [Script yenilikleri](yenilikler/script/index.md) | [Toplu blok işlemleri (fill, fillTileEntities, replaceBlocks) ve hacim sınırı](yenilikler/script/toplu-blok.md) | 5 |
| [Script yenilikleri](yenilikler/script/index.md) | [İlerleme çubuğu (progress bar) bileşeni](yenilikler/script/ui-ilerleme.md) | 5 |
| [Script yenilikleri](yenilikler/script/index.md) | [Script arayüzü ses bileşeni (sound)](yenilikler/script/ui-ses.md) | 5 |
| [Script yenilikleri](yenilikler/script/index.md) | [Script UI: bildirim (notify) ve kaydırma (scrollTo / scrollToEnd)](yenilikler/script/ui-bildirim-kaydirma.md) | 5 |
| [Script yenilikleri](yenilikler/script/index.md) | [Arayüz editörü paneli (GuiUIPanel)](yenilikler/script/ui-editoru.md) | 7 |
| [Script yenilikleri](yenilikler/script/index.md) | [/mp script komutları](yenilikler/script/mp-script-komutlari.md) | 4 |
| [Script yenilikleri](yenilikler/script/index.md) | [Script bütünlüğü ve onay (Script Integrity)](yenilikler/script/script-butunlugu.md) | 4 |
| [Script yenilikleri](yenilikler/script/index.md) | [Script sandbox (hangi sınıflara erişilir, dosya hapishanesi, komut koruması)](yenilikler/script/sandbox.md) | 9 |
| [Script yenilikleri](yenilikler/script/index.md) | [Varlık, oyuncu ve NPC script API'si: Aralık 2026 değişiklikleri](yenilikler/script/varlik-degisiklikleri.md) | 5 |
| [Script yenilikleri](yenilikler/script/index.md) | [Diğer script API değişiklikleri (Aralık 2026)](yenilikler/script/diger-degisiklikler.md) | 5 |
| [Arayüz ve paneller](yenilikler/arayuz/index.md) | [Yeni görünüm (Stil A)](yenilikler/arayuz/yeni-gorunum.md) | 6 |
| [Arayüz ve paneller](yenilikler/arayuz/index.md) | [Sunucu ayarları, Loglar, Bölgeler ve Koşul modelleri paneli (Aralık 2026 yenilemesi)](yenilikler/arayuz/ayarlar-loglar-bolgeler.md) | 7 |
| [Arayüz ve paneller](yenilikler/arayuz/index.md) | [Görev paneli ve görev takipçisi (HUD)](yenilikler/arayuz/gorevler-takipci.md) | 5 |
| [Arayüz ve paneller](yenilikler/arayuz/index.md) | [NPC paneli, NPC araç ve durum ekranları, fraksiyon paneli, durum düzenleyici (Aralık yeni görünümü)](yenilikler/arayuz/npc-fraksiyon-durumlar.md) | 6 |
| [Arayüz ve paneller](yenilikler/arayuz/index.md) | [Diyalog ekranı (GuiInteractionScreen): yazı efekti, tuşlar, yanıtlar](yenilikler/arayuz/diyalog-ekrani.md) | 5 |
| [Arayüz ve paneller](yenilikler/arayuz/index.md) | [Üretim masası tarif kategorileri](yenilikler/arayuz/uretim-kategorileri.md) | 4 |
| [Arayüz ve paneller](yenilikler/arayuz/index.md) | [Düğüm (node) editörleri: olay, fonksiyon ve diyalog](yenilikler/arayuz/dugum-editorleri.md) | 5 |
| [Arayüz ve paneller](yenilikler/arayuz/index.md) | [Tetikleyici ve koşul editörleri](yenilikler/arayuz/tetikleyici-kosul-editorleri.md) | 9 |
| [Arayüz ve paneller](yenilikler/arayuz/index.md) | [Script editöründe otomatik tamamlama](yenilikler/arayuz/otomatik-tamamlama.md) | 7 |
| [Arayüz ve paneller](yenilikler/arayuz/index.md) | [Script editörü: bul / değiştir ve satıra git](yenilikler/arayuz/bul-degistir.md) | 6 |
| [Arayüz ve paneller](yenilikler/arayuz/index.md) | [Script REPL, kütüphane ve belge pencereleri](yenilikler/arayuz/repl-belgeler.md) | 7 |
| [Arayüz ve paneller](yenilikler/arayuz/index.md) | [HUD sahneleri](yenilikler/arayuz/hud-sahneleri.md) | 4 |
| [Arayüz ve paneller](yenilikler/arayuz/index.md) | [Blok ekranları (tetikleyici, yayıcı, bölge, koşul modeli, özel işlevsellik, özel blok)](yenilikler/arayuz/blok-ekranlari.md) | 8 |
| [Arayüz ve paneller](yenilikler/arayuz/index.md) | [Panelde kaydetme, yedekler ve bozuk dosya kurtarma](yenilikler/arayuz/kaydetme-yedekler.md) | 8 |
| [İçerik paketi ve güvenlik](yenilikler/paket-guvenlik/index.md) | [İçerik paketi: /mp pack export ve /mp pack import](yenilikler/paket-guvenlik/icerik-paketi.md) | 4 |
| [İçerik paketi ve güvenlik](yenilikler/paket-guvenlik/index.md) | [Güvenlik sertleştirme ayarları (Hardening) ve hazır ayarlar (Presets)](yenilikler/paket-guvenlik/sertlestirme.md) | 7 |
| [İçerik paketi ve güvenlik](yenilikler/paket-guvenlik/index.md) | [Güvenlik paneli, izinler ve oturum onayı](yenilikler/paket-guvenlik/guvenlik-paneli.md) | 9 |
| [İçerik paketi ve güvenlik](yenilikler/paket-guvenlik/index.md) | [Doğrulanmış client ve güvenli bağlantı (sunucu sahibi)](yenilikler/paket-guvenlik/dogrulanmis-client.md) | 7 |
| [İçerik paketi ve güvenlik](yenilikler/paket-guvenlik/index.md) | [Lisans sistemi (sunucu sahibi)](yenilikler/paket-guvenlik/lisans.md) | 5 |
| [Nashorn script motoru](nashorn/index.md) | [Script motoru: Nashorn'a giriş](nashorn/motor.md) | 5 |
| [Nashorn script motoru](nashorn/index.md) | [Script dosyası ve panel ayarları](nashorn/script-dosyasi.md) | 6 |

## Modeller

[modeller/index.md](modeller/index.md)

