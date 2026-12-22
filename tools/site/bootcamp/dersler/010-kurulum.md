# Mappet'i bilgisayarına kur
slug: kurulum
seviye: kolay
bolum: Gerçek oyunda
sure: 5
simge: anvil
ozet: Forge, McLib, Metamorph, Mappet. Hangi dosya nereye, hata ekranı ne diyor, deneme dünyası nasıl açılır.
hedef: Kendi Minecraft'ına Mappet kurup içinde güvenle deneme yapacağın bir dünya açacaksın.

Buraya kadar her şeyi tarayıcıda yaptın. Şimdi aynı scriptleri kendi oyununda çalıştırma zamanı.

Bilgisayarın yanında değilse sorun yok: bu dersi oku, alıştırmalarını yap, kurulumu sonra işaretlersin. Kursun geri kalanı tarayıcıda çalışmaya devam eder.

## Dört parça

Mappet tek başına çalışmaz. Dört parça üst üste durur ve biri eksikse oyun açılmaz:

- **Forge** Minecraft'a mod yüklemeyi öğretir.
- **McLib** öteki modların ortak kullandığı parçaları taşır.
- **Metamorph** görünüm değiştirmeyi (morph) ekler. Mappet NPC'leri onunla çizer.
- **Mappet** paneli, scriptleri ve bütün sistemi getirir.

Hepsinin **Minecraft 1.12.2** için olanı gerekir. Mappet başka sürümde yoktur; 1.20 için yapılmış bir Metamorph da işe yaramaz.

```gorev
Her işi, onu yapan parçaya taşı.
```

```tasi
- Panel açılınca gelen ekran => Mappet :: Panel, scriptler ve tetikleyiciler Mappet'indir.
- mods klasörünü okuyan parça => Forge :: Forge olmadan mods klasörüne koyduğun dosyalara kimse bakmaz.
- Oyuncunun ejderhaya dönüşmesi => Metamorph :: Görünüm değiştirmek Metamorph'un işidir.
- Öteki iki modun ortak kullandığı pencere ve düğmeler => McLib :: McLib kendi başına bir şey yapmaz ama öteki ikisi onsuz açılmaz.
```

## Hangi dosya nereye

Forge bir **kurulum programıdır**: indirir, çift tıklar, "Install client" seçip onaylarsın. Çift tıklayınca açılmıyorsa bilgisayarında Java yoktur; Java 8 kurunca açılır. Bittiğinde Minecraft başlatıcısında `forge` adlı yeni bir profil çıkar. Onu seç, oyunu bir kez aç ve kapat; `mods` klasörü o zaman oluşur.

Modlar ise **kurulmaz, konur**: `.jar` dosyasını olduğu gibi `mods` klasörüne bırakırsın. İçini açma, adını değiştirme.

- Windows: `Win + R` tuşlarına bas, `%appdata%\.minecraft\mods` yaz.
- Ya da başlatıcıda **Kurulumlar** bölümünde profilin yanındaki klasör simgesine tıkla.

```gorev
İndirdiğin altı dosya karşında. Her birini doğru yere taşı. Dosya adındaki sürüme dikkat et.
```

```tasi
- forge-1.12.2-installer.jar => Çift tıkla, kur :: Installer kurulum programı demektir. mods klasörüne konmaz.
- mclib-2.4.2-1.12.2.jar => mods klasörü :: Sürüm 1.12.2, doğru yer mods.
- metamorph-1.3.1-1.12.2.jar => mods klasörü :: Sürüm 1.12.2, doğru yer mods.
- mappet-1.12.2.jar => mods klasörü :: Üçüncü ve son mod da burada.
- metamorph-1.20.1.jar => Kullanma :: Bu dosya Minecraft 1.20.1 için. 1.12.2 onu açamaz.
- mappet-1.12.2 (içi açılmış klasör) => Kullanma :: Forge klasöre değil .jar dosyasına bakar. Dosyayı açmadan bırak.
```

## Hangi Mappet

İki Mappet vardır ve ikisi de 1.12.2 içindir:

| Sürüm | Nereden | Bu kursta |
| --- | --- | --- |
| Herkese açık sürüm (0.7) | [CurseForge](https://www.curseforge.com/minecraft/mc-mods/mappet/) | Script dersleri çalışır; panelin görünüşü ve bazı düğmeler farklıdır |
| Yeni sürüm (1.3) | Sunucunun sahibinden | Kurs bunu anlatır |

[McLib](https://www.curseforge.com/minecraft/mc-mods/mchorses-mclib) ve [Metamorph](https://www.curseforge.com/minecraft/mc-mods/metamorph) ikisinde de aynı yerden iner.

Bir sunucuya gireceksen sendeki dosya sunucudakiyle **aynı sürüm** olmalı. Kendi dünyanda denerken lisans anahtarı istemez; anahtar yalnızca ayrı kurulan sunucularda gerekir.

Arkadaşının sunucusunda Mappet 1.3 var, sen CurseForge'dan 0.7 indirdin. Ne olur?

```secenek
- [x] Sunucuya giremem; onun kullandığı dosyayı ondan almalıyım. :: Aynı modun farklı sürümleri birbirini anlamaz. Dosyayı sunucu sahibinden al.
- [ ] Girerim, eksik özellikler görünmez. :: Forge girişte sürümleri karşılaştırır ve uyuşmazsa almaz.
- [ ] Oyun kendisi günceller. :: Minecraft modları güncellemez; dosyayı sen değiştirirsin.
```

## Hata ekranını oku

Oyun açılırken durup bir liste gösterirse korkma: Forge neyin eksik olduğunu **adıyla** söyler. Ekran İngilizcedir ama hep aynı üç şeyi yazar: hangi mod, ne istiyor, sende ne var.

```text
Mappet  (mappet)
   requires   metamorph   1.3.1 or above
   you have   metamorph   missing
```

`requires` "şunu istiyor", `you have` "sende olan", `missing` "yok" demektir.

Bu ekranı gören kişi ne yapmalı?

```secenek
- [x] metamorph dosyasını mods klasörüne koyup oyunu yeniden açmalı. :: İsteyen Mappet, eksik olan metamorph. Tek dosya eksik.
- [ ] Mappet'i silip yeniden indirmeli. :: Mappet yerinde; hatta eksiğini söyleyen o. Eksik olan metamorph.
- [ ] Minecraft'ı baştan kurmalı. :: Oyunda sorun yok, yalnızca bir mod dosyası eksik.
```

## Deneme dünyası

Asla sevdiğin dünyada deneme yapma. Kurstaki her şey için ayrı, boş bir dünya aç:

1. **Tek oyunculu** ekranında yeni dünya oluştur.
2. Oyun modu: **Yaratıcı** (Creative).
3. Dünya seçeneklerinde (More World Options) **hilelere izin ver** (Allow Cheats) açık, dünya tipi **süper düz** (Superflat).

Mappet'in paneli yalnızca **yetkili** olana açılır. Tek oyunculuda yetki, hilelerin açık olması demektir; sunucuda ise `op` olmandır.

Dünya açılınca `=` tuşuna bas. Panel gelirse kurulum bitti.

`=` tuşuna bastın, hiçbir şey olmadı. İlk hangi ikisine bakarsın?

```secenek
- [x] Hileler açık mı ve = tuşu başka bir moda atanmış mı. :: Yetkin yoksa panel açılmaz; tuş başka modun olduysa Ayarlar, Kontroller içinde kırmızı görünür.
- [ ] Ekran kartım güncel mi ve internetim var mı. :: Panel ikisini de istemez.
- [ ] Forge'u iki kez kurmuş muyum. :: Oyun açıldıysa Forge çalışıyordur.
```

## Kendi oyununda yap

Sıra sende. Yaptıkça işaretle; işaretlerin bu tarayıcıda saklanır, yarın kaldığın yerden sürersin.

```liste
- Forge'u kurdum, `forge` profiliyle oyunu bir kez açıp kapattım :: [files.minecraftforge.net](https://files.minecraftforge.net/net/minecraftforge/forge/index_1.12.2.html) sayfasında 1.12.2 seçiliyken **Installer** düğmesine bas. Kurulumda **Install client** seçili kalsın.
- McLib, Metamorph ve Mappet dosyalarını `mods` klasörüne koydum :: Klasörde üç `.jar` görmelisin. Eski bir sürüm de duruyorsa onu sil: aynı moddan iki tane olunca oyun açılmaz.
- Ana menüde **Modlar** listesinde üçünü de gördüm :: Listede `McLib`, `Metamorph` ve `Mappet` yazmalı. Yoksa yanlış profille açmışsındır; başlatıcıda `forge` profilini seç.
- Yaratıcı modda, hileleri açık, süper düz bir deneme dünyası açtım :: Hileleri açmayı unuttuysan: **Esc**, dünyayı yerel ağa açma düğmesi (Open to LAN), hileler **açık**. Bu ayar dünyayı kapatınca sıfırlanır; kalıcı olsun istersen dünyayı yeniden kur.
- `=` tuşuyla paneli açtım :: Koyu renkli, solunda simgeler olan bir ekran gelir. **Esc** ile kapanır.
- Dünya klasöründeki `mappet` klasörünü buldum :: `.minecraft/saves/<dünyanın adı>/mappet`. Yazacağın bütün scriptler burada `scripts` klasörüne dosya olarak düşer.
- Dünyanın kopyasını yedek olarak sakladım :: Oyun kapalıyken `saves` içindeki dünya klasörünü kopyala, adına tarih ekle. Büyük bir değişiklikten önce hep böyle yap.
```

## Son

- Dört parça: Forge kurulur; McLib, Metamorph ve Mappet `mods` klasörüne konur.
- Hepsi **1.12.2** için olmalı.
- Hata ekranı eksik modun adını söyler.
- Denemeler ayrı bir dünyada, yaratıcı modda ve hileler açık yapılır.
- `=` tuşu paneli açar.
