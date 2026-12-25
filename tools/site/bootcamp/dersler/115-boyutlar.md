# Boyutlar arası geçiş
slug: boyutlar
seviye: zor
bolum: Dünya işleri
sure: 15
simge: ender_eye
ozet: Kendi zindan boyutunu aç, oyuncuyu götür ve ölse de oyundan çıksa da kapının önüne geri getir.
hedef: Panelde bir boyut kuracak, oyuncuyu oraya götürecek ve her durumda sağ salim geri getireceksin.

Zindanın ana dünyada durursa oyuncular duvarını kazar, üstünden uçar, yan taraftan dolaşır. **Boyut** ayrı bir dünyadır: kapıdan geçmeyen oraya ulaşamaz.

Gitmek tek satırdır. Asıl iş **dönüştür**. Dönüşü vestiyer fişi gibi düşün: montunu bırakırken bir fiş alırsın. Fişi kullanınca biter, kaybedersen görevliye başka bir şekilde derdini anlatman gerekir. Bu derste fişin hangi durumlarda kaybolduğunu göreceksin.

## Zindanın dünyasını aç
bolumler: dimensions, scripts
ac: dimensions
ortam: {"kip": 0, "konum": [0.5, 1.5], "esyalar": ["iron_sword", ["bread", 5]], "kontrol": ["sohbet"]}
bravo: Boşlukta bir platform, dört bir yan karanlık. Bu dünya artık senin.

Panelde **Boyutlar** bölümü kendi dünyalarını tutar. Bir boyutun üç adı vardır, karıştırma:

- **Kayıt adı**: listede `+` ile verdiğin ad. Scriptte bunu yazarsın.
- **Başlık**: oyuncuya gösterilen ad.
- **Boyut kimliği**: Minecraft'ın kullandığı numara. Panel boştaki bir numarayı kendi verir. `-1`, `0` ve `1` Minecraft'ın kendi dünyalarıdır, kullanılamaz. İki boyuta aynı numarayı verirsen ikisi de aynı dünyaya açılır.

Çanta kuralı da buradadır: ölen oyuncu eşyalarını normalde yere saçar. Bir zindanda bunu istemiyorsan iki kutuyu **birlikte** işaretlersin.

Paneldeki **▶ Bu boyuta ışınlan** simgesi `/mp dimension tp` komutunu yollar: kurduğun yere tek tıkla gidip bakarsın. Mappet 1.3.38'den eski sürümlerde bu komut kayıtlı değildir, düğme yalnız hata yazar. Düğme yalnız senin içindir. Oyuncuyu boyuta script götürür; `kapi` scripti bunun için hazır.

```kurulum
{"dimensions": {"lobi": {"baslik": "Bekleme salonu", "kimlik": 7, "uretec": "flat"}}, "scripts": {"kapi": "function main(c)\n{\n    var p = c.getSubject();\n\n    if (!p.teleportToDimension(\"zindan\"))\n    {\n        p.send(\"§cZindan açılmadı.\");\n    }\n}\n"}}
```

```gorev
`zindan` adında bir boyut kur: **Üreteç** **Boşluk** olsun, ölen oyuncunun envanteri korunsun. Sonra `kapi` scriptini çalıştır.
```

```adimlar
1. **+** düğmesi, ad `zindan`, **Tamam**.
2. **Üreteç** kutusunda **Boşluk** seç. **Doğma platformu oluştur** işaretli kalsın, yoksa oyuncu düşer.
3. **Boyut kuralları** altında **keepInventory kuralını geçersiz kıl** ve **Envanteri koru** kutularını işaretle.
4. **Scriptler**, **kapi**, **Çalıştır**. Sonra **Kapat** ve etrafına bak: zindandasın.
```

```cozum
k.dimensions.zindan = { baslik: "Karanlık zindan", uretec: "void", koruGecersiz: true, koru: true };
yap("calistir:kapi");
```

```ipucu
**Envanteri koru** tek başına işe yaramaz. Üstündeki kutu "bu boyutta kuralı ben belirliyorum" demektir; o işaretli değilse sunucunun kendi kuralı geçerlidir.
```

```denetim
dene("zindan boyutu var", function (d) { d.olsun((d.k.dimensions || {}).zindan, "Boyutlar bölümünde zindan adında bir kayıt yok. Ad küçük harfle ve harfi harfine aynı olmalı."); d.olsun(d.k.dimensions.zindan.uretec === "void", "Üreteç alanında Boşluk seçili değil."); });
dene("Kapı zindana açılıyor", function (d) { d.script("kapi"); d.olsun(d.boyut() === "zindan", "kapi scripti çalıştı ama oyuncu zindana geçmedi. Etkin kutusuna ve Boyut kimliği alanına bak: -1, 0 ve 1 olmaz."); d.olsun(d.boyutBlok("zindan", 0, d.k.dimensions.zindan.y - 1, 0) === "stone", "Oyuncunun ayağının altında platform yok, boşluğa düşer. Doğma platformu oluştur işaretli olmalı."); });
dene("Ölünce çanta duruyor", function (d) { d.script("kapi"); d.oyuncu.giveItem(d.ortam.mappet.createItem("minecraft:diamond", 3)); d.ol(); d.olsun(d.esya("diamond") === 3, "Oyuncu zindanda ölünce 3 elması yere saçıldı. İki kutu birlikte işaretli olmalı: keepInventory kuralını geçersiz kıl ve Envanteri koru."); });
dene("Kapıyı kullandın", function (d) { d.olsun(d.yapti(/^calistir:kapi$|^komut:\/?mp script exec \S+ kapi/), "Scriptler bölümünde kapi'yi seç, Çalıştır'a bas."); });
```

```yanlis
k.dimensions.zindan = { kimlik: 0, uretec: "void", koruGecersiz: true, koru: true };
yap("calistir:kapi");
```

```yanlis
k.dimensions.zindan = { uretec: "void", platform: false, koruGecersiz: true, koru: true };
yap("calistir:kapi");
```

```yanlis
k.dimensions.zindan = { uretec: "void", koru: true };
yap("calistir:kapi");
```

```yanlis
k.dimensions.Zindan = { baslik: "zindan", uretec: "void", koruGecersiz: true, koru: true };
yap("calistir:kapi");
```

## Kapı kapalıysa
ortam: {"doldur": [["obsidian", -1, 64, 5, 1, 67, 5], ["air", 0, 64, 5, 0, 66, 5]], "boyutlar": {"zindan": {"kimlik": 7, "uretec": "void", "x": 0, "y": 65, "z": 0, "doldur": [["stonebrick", -5, 64, -5, 5, 64, 5], ["stonebrick", -5, 65, 5, 5, 68, 5], ["stonebrick", -5, 65, -5, -5, 68, 5], ["stonebrick", 5, 65, -5, 5, 68, 5], ["glowstone", -4, 65, 4, -4, 65, 4], ["glowstone", 4, 65, 4, 4, 65, 4]]}}}
bravo: Oyuncu ya zindanda, ya da neden giremediğini biliyor. Arası yok.

`teleportToDimension` hata vermez. Olmazsa sessizce `false` döner ve oyuncu olduğu yerde kalır. Dört nedeni vardır:

- Bu adda bir boyut yok.
- Boyutun **Etkin** kutusu kapalı.
- Numarası ayrılmış numaralardan biri.
- Oyuncu boyutun **Kara liste** kutusunda yazılı.

Aşağıdaki script cevaba bakmıyor. Zindan kapalıyken de "hoş geldin" diyor.

```gorev
Geçiş olduysa `Zindana hoş geldin!`, olmadıysa `Zindan şu an kapalı.` yaz.
```

```adimlar
1. `p.teleportToDimension("zindan")` çağrısını bir `if` içine al: `if (!...)`.
2. İçinde kapalı mesajını yaz ve `return` et.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.teleportToDimension("zindan");
    p.send("§aZindana hoş geldin!");
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (!p.teleportToDimension("zindan"))
    {
        p.send("§cZindan şu an kapalı.");
        return;
    }

    p.send("§aZindana hoş geldin!");
}
```

```ipucu
`if (!p.teleportToDimension("zindan")) { p.send("§cZindan şu an kapalı."); return; }`
```

```denetim
dene("Zindana geçiyor", function (d) { d.calistir(); d.olsun(d.boyut() === "zindan", "Oyuncu zindana geçmedi."); d.olsun(d.gordu("hos geldin") && !d.gordu("kapali"), "Geçiş oldu, yalnız \"Zindana hoş geldin!\" yazmalı."); });
dene("Kapalıyken doğruyu söylüyor", function (d) { d.calistir(); d.olsun(!d.gordu("hos geldin"), "Boyutun Etkin kutusu kapalıydı, oyuncu yerinden kıpırdamadı; ama script \"hoş geldin\" dedi."); d.olsun(d.gordu("su an kapali"), "\"Zindan şu an kapalı.\" yazmalı."); }, { boyutlar: { zindan: { etkin: false } } });
dene("Boyut hiç yoksa", function (d) { d.calistir(); d.olsun(d.gordu("su an kapali") && !d.gordu("hos geldin"), "zindan adında bir boyut yokken de \"Zindan şu an kapalı.\" yazmalı."); }, { boyutlar: {} });
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    try
    {
        p.teleportToDimension("zindan");
        p.send("§aZindana hoş geldin!");
    }
    catch (e)
    {
        p.send("§cZindan şu an kapalı.");
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    p.send("§aZindana hoş geldin!");

    if (!p.teleportToDimension("zindan"))
    {
        p.send("§cZindan şu an kapalı.");
    }
}
```

```baska
function main(c)
{
    var p = c.getSubject();

    if (c.getServer().hasMappetDimension("zindan") && p.teleportToDimension("zindan"))
    {
        p.send("§aZindana hoş geldin!");
    }
    else
    {
        p.send("§cZindan şu an kapalı.");
    }
}
```

## Zombiler nerede doğdu?
ortam: {"doldur": [["obsidian", -1, 64, 5, 1, 67, 5], ["air", 0, 64, 5, 0, 66, 5]], "boyutlar": {"zindan": {"kimlik": 7, "uretec": "void", "x": 0, "y": 65, "z": 0, "doldur": [["stonebrick", -5, 64, -5, 5, 64, 5], ["stonebrick", -5, 65, 5, 5, 68, 5], ["stonebrick", -5, 65, -5, -5, 68, 5], ["stonebrick", 5, 65, -5, 5, 68, 5], ["glowstone", -4, 65, 4, -4, 65, 4], ["glowstone", 4, 65, 4, 4, 65, 4]]}}}
bravo: Zombiler oyuncunun yanında. Dünyayı ışınlandıktan sonra sordun.

Script oyuncuyu zindana götürüyor, sonra üç zombi doğuruyor. Zindan bomboş. Zombiler **ana dünyada**, kapının oralarda geziyor.

Neden? `c.getWorld()` olayın **başladığı** dünyadır. Oyuncu ışınlanınca o değişmez. `scheduleScript` ile sonraya bıraktığın işte de aynı eski dünyadır.

Doğru dünyayı iki yerden alırsın:

- `p.getWorld()`: oyuncunun **şu an** bulunduğu dünya. Işınlandıktan sonra sor.
- `c.getServer().getWorld("zindan")`: adıyla istediğin boyut. Kimse içeride değilken de çalışır; boyut açılamıyorsa `null` döner.

```gorev
Üç zombi zindanda doğsun, ana dünyada tek zombi bile kalmasın.
```

```adimlar
1. **Çalıştır**'a bas: zindandasın ama zombi yok.
2. `dunya` satırını ışınlanmanın altına taşı.
3. `c.getWorld()` yerine `p.getWorld()` yaz.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        dunya = c.getWorld();

    if (!p.teleportToDimension("zindan")) return;

    for (var i = -1; i <= 1; i++)
    {
        dunya.spawnEntity("minecraft:zombie", 0.5 + i * 2, 65, 3.5);
    }
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (!p.teleportToDimension("zindan")) return;

    var dunya = p.getWorld();

    for (var i = -1; i <= 1; i++)
    {
        dunya.spawnEntity("minecraft:zombie", 0.5 + i * 2, 65, 3.5);
    }
}
```

```ipucu
Sıra önemlidir: önce ışınla, sonra `var dunya = p.getWorld();`
```

```denetim
dene("Zombiler zindanda", function (d) { d.calistir(); d.bekle(20); var z = d.boyutta("zombie", "zindan"), a = d.boyutta("zombie", ""); d.olsun(z === 3, "Zindanda " + z + " zombi var, ana dünyada " + a + ". Zombiler eski dünyada doğmuş."); });
dene("Ana dünya temiz", function (d) { d.calistir(); d.bekle(20); d.olsun(d.boyutta("zombie", "") === 0, "Ana dünyada " + d.boyutta("zombie", "") + " zombi dolaşıyor."); });
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        dunya = p.getWorld();

    if (!p.teleportToDimension("zindan")) return;

    for (var i = -1; i <= 1; i++)
    {
        dunya.spawnEntity("minecraft:zombie", 0.5 + i * 2, 65, 3.5);
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (!p.teleportToDimension("zindan")) return;

    c.scheduleScript(5, function (c2)
    {
        for (var i = -1; i <= 1; i++)
        {
            c2.getWorld().spawnEntity("minecraft:zombie", 0.5 + i * 2, 65, 3.5);
        }
    });
}
```

```baska
function main(c)
{
    var p = c.getSubject(),
        dunya = c.getServer().getWorld("zindan");

    if (!dunya) return;

    for (var i = -1; i <= 1; i++)
    {
        dunya.spawnEntity("minecraft:zombie", 0.5 + i * 2, 65, 3.5);
    }

    p.teleportToDimension("zindan");
}
```

## Dönüş fişi
ortam: {"doldur": [["obsidian", -1, 64, 5, 1, 67, 5], ["air", 0, 64, 5, 0, 66, 5]], "boyutlar": {"zindan": {"kimlik": 7, "uretec": "void", "x": 0, "y": 65, "z": 0, "doldur": [["stonebrick", -5, 64, -5, 5, 64, 5], ["stonebrick", -5, 65, 5, 5, 68, 5], ["stonebrick", -5, 65, -5, -5, 68, 5], ["stonebrick", 5, 65, -5, 5, 68, 5], ["glowstone", -4, 65, 4, -4, 65, 4], ["glowstone", 4, 65, 4, 4, 65, 4]]}}, "nerede": "zindan", "donus": [0.5, 64, 3.5]}
bravo: Fişi olan kapıya, fişi olmayan ana dünyaya döndü. Zindanda kalan yok.

Oyuncu bir Mappet boyutuna geçerken Mappet onun eski yerini kaydeder: **dönüş yeri**. `p.teleportBack()` onu oraya götürür. Bu fiş üç durumda **yoktur**:

- **Kullanıldı.** Dönünce silinir, ikinci kez kullanılamaz.
- **Oyuncu öldü.** Yeniden doğunca eski kaydı gelmez. Boyutta **Burada yeniden doğulabilir** açıksa zindanda doğar ve fişsiz kalır.
- **Üstüne yazıldı.** Zindandan başka bir boyuta geçerse yeni fiş "zindan" der, ilk kapı unutulur.

`teleportBack` fiş yoksa `false` döner. O zaman `p.teleportToOverworld()` oyuncuyu ana dünyanın doğma noktasına götürür.

```gorev
Çıkış kapısını tamamla: dönüş yeri varsa oraya, yoksa ana dünyaya gitsin ve `Kapını bulamadım, meydandasın.` yazsın.
```

```adimlar
1. `teleportBack` çağrısının cevabına bak.
2. `false` ise `p.teleportToOverworld()` çağır ve mesajı yaz.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    p.teleportBack();
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (p.hasDimensionReturnPoint())
    {
        p.teleportBack();
        return;
    }

    p.teleportToOverworld();
    p.send("§eKapını bulamadım, meydandasın.");
}
```

```ipucu
`setPosition` oyuncuyu yalnız **bulunduğu** dünyada taşır. Dünya değiştirmek için `teleportToOverworld` gerekir.
```

```denetim
dene("Fişi olan kapıya dönüyor", function (d) { d.calistir(); d.olsun(d.boyut() === "" && Math.abs(d.ben.z - 3.5) < 0.1, "Dönüş yeri kayıtlıydı; oyuncu ana dünyada kapının önünde (z 3.5) olmalı."); d.olsun(!d.gordu("bulamadim"), "Dönüş yeri vardı, \"bulamadım\" mesajı yazmamalı."); });
dene("Fişsiz oyuncu içeride kalmıyor", function (d) { d.calistir(); d.olsun(d.boyut() === "", "Dönüş yeri olmayan oyuncu hâlâ zindanda. Onu ana dünyaya teleportToOverworld götürür; setPosition yalnız aynı dünyada taşır."); d.olsun(d.gordu("bulamadim"), "\"Kapını bulamadım, meydandasın.\" yazmalı."); }, {"nerede": "zindan", "donus": null});
dene("Ölen oyuncu da çıkıyor", function (d) { d.ol(); d.calistir(); d.olsun(d.boyut() === "", "Oyuncu zindanda öldü, orada yeniden doğdu ve dönüş yeri silindi. Çıkış kapısı onu yine de ana dünyaya götürmeli."); });
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (p.hasDimensionReturnPoint())
    {
        p.teleportBack();
        return;
    }

    p.setPosition(0.5, 65, 0.5);
    p.send("§eKapını bulamadım, meydandasın.");
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    p.teleportToOverworld();
    p.send("§eKapını bulamadım, meydandasın.");
}
```

```baska
function main(c)
{
    var p = c.getSubject();

    if (!p.teleportBack())
    {
        p.teleportToOverworld();
        p.send("§eKapını bulamadım, meydandasın.");
    }
}
```

## Dönüş yeri her zaman var mıdır?

Oyuncu kapıdan zindana girdi, boss onu öldürdü, zindanda yeniden doğdu ve çıkış kapısına bastı. Kapı yalnız `p.teleportBack()` çağırıyor. Ne olur?

```secenek
- [ ] Kapının önüne döner. :: Dönüş yeri ölünce silindi, gidecek yer yok.
- [ ] Script hata verir. :: Hata çıkmaz. teleportBack sessizce false döndürür; bu yüzden sorun günlükte de görünmez.
- [x] Hiçbir şey olmaz, içeride kalır. :: Doğru. Önce hasDimensionReturnPoint() sorulur ya da teleportBack cevabına bakılır; yoksa oyuncu güvenli bir yere götürülür.
```

## Gidiş dönüşlü zindan kapısı
ortam: {"doldur": [["obsidian", -1, 64, 5, 1, 67, 5], ["air", 0, 64, 5, 0, 66, 5]], "boyutlar": {"zindan": {"kimlik": 7, "uretec": "void", "x": 0, "y": 65, "z": 0, "doldur": [["stonebrick", -5, 64, -5, 5, 64, 5], ["stonebrick", -5, 65, 5, 5, 68, 5], ["stonebrick", -5, 65, -5, -5, 68, 5], ["stonebrick", 5, 65, -5, 5, 68, 5], ["glowstone", -4, 65, 4, -4, 65, 4], ["glowstone", 4, 65, 4, 4, 65, 4]]}}, "konum": [0.5, 2.5], "can": 9, "defterGoster": true, "kontrol": ["fonk:giris:Oyundan çıkıp gir"]}
bravo: Öldü, çıktı girdi, yine de kapısının önünde. Zindanın artık kimseyi yutmuyor.

Fiş kaybolabiliyorsa kendi yedeğini tut. Oyuncunun **durumları** ölümde silinmez, oyundan çıkınca da silinmez. Kapının yerini oraya yazarsan her zaman doğru yere dönersin. Defterde bir de `mappet.dimension.visited.zindan` satırı göreceksin: onu Mappet yazar, ilk girişi tanımak için.

Bir durum daha var: oyuncu zindandayken oyundan **çıkar**. Geri girince yine zindandadır, ama savaş çoktan bitmiş, zombiler dağılmıştır. `giris` fonksiyonu **Sunucu ayarları** içindeki **Oyuncu: giriş yaptı** tetikleyicisine bağlı; içeride kalanı o çıkaracak.

```gorev
`gir`: kapının yerini `kapi.x`, `kapi.y`, `kapi.z` durumlarına yaz, zindana götür, canı doldur; zindan açılmazsa `Zindan şu an kapalı.` yaz. `cik`: fiş yoksa ana dünyaya götür, sonra o yere koy; `Kapının önündesin.` yaz. `giris`: oyuncu zindandaysa çıkar, değilse dokunma.
```

```adimlar
1. `gir` içinde ışınlamadan **önce** `p.getPosition()` değerlerini üç duruma yaz.
2. Işınlama `false` dönerse `Zindan şu an kapalı.` yazıp `return` et. Olduysa `p.setHp(p.getMaxHp());`
3. `cik` içinde `teleportBack` `false` ise `teleportToOverworld()` çağır, sonra `setPosition` ile kapıya koy.
4. `giris` içinde `zindandaMi(p)` ise `cik(p)` çağır.
```

```baslangic
var ZINDAN = "zindan";

function zindandaMi(p)
{
    return p.getWorld().getMappetDimensionId() === ZINDAN;
}

function gir(p)
{
    p.teleportToDimension(ZINDAN);
}

function cik(p)
{
    p.teleportBack();
}

function main(c)
{
    var p = c.getSubject();

    if (zindandaMi(p)) cik(p);
    else gir(p);
}

function giris(c)
{
}
```

```cozum
var ZINDAN = "zindan";

function zindandaMi(p)
{
    return p.getWorld().getMappetDimensionId() === ZINDAN;
}

function gir(p)
{
    var k = p.getPosition(),
        st = p.getStates();

    st.setNumber("kapi.x", k.x);
    st.setNumber("kapi.y", k.y);
    st.setNumber("kapi.z", k.z);

    if (!p.teleportToDimension(ZINDAN))
    {
        p.send("§cZindan şu an kapalı.");
        return;
    }

    p.setHp(p.getMaxHp());
}

function cik(p)
{
    var st = p.getStates();

    if (!p.teleportBack())
    {
        p.teleportToOverworld();
        p.setPosition(st.getNumber("kapi.x"), st.getNumber("kapi.y"), st.getNumber("kapi.z"));
    }

    p.send("§aKapının önündesin.");
}

function main(c)
{
    var p = c.getSubject();

    if (zindandaMi(p)) cik(p);
    else gir(p);
}

function giris(c)
{
    var p = c.getSubject();

    if (zindandaMi(p)) cik(p);
}
```

```ipucu
Yedekten dönmek iki adımdır: `p.teleportToOverworld();` dünyayı değiştirir, `p.setPosition(...)` o dünyada kapıya koyar. İkincisi tek başına oyuncuyu zindanın içinde gezdirir.
```

```ipucu
Yeri ışınlandıktan sonra okursan kapıyı değil zindanın girişini yazmış olursun.
```

```denetim
dene("Gidiş ve dönüş aynı yere", function (d) { d.ben.x = 3.5; d.calistir(); d.olsun(d.boyut() === "zindan", "İlk basışta oyuncu zindana geçmeli."); d.calistir(); d.olsun(d.boyut() === "" && Math.abs(d.ben.x - 3.5) < 0.1 && Math.abs(d.ben.z - 2.5) < 0.1, "İkinci basışta oyuncu ana dünyada çıktığı noktaya dönmeli."); });
dene("Girişte can doluyor", function (d) { d.calistir(); d.olsun(d.ben.can === d.ben.enCok, "Zindana " + d.ben.can + " canla girdi, " + d.ben.enCok + " olmalı."); });
dene("Ölen oyuncu kapıya dönüyor", function (d) { d.ben.x = 3.5; d.calistir(); d.ol(); d.olsun(d.boyut() === "zindan", "Oyuncu zindanda yeniden doğmalıydı."); d.calistir(); d.olsun(d.boyut() === "", "Ölünce dönüş yeri silindi ve oyuncu zindanda kaldı. teleportBack cevabına bak, yoksa teleportToOverworld çağır."); d.olsun(Math.abs(d.ben.x - 3.5) < 0.1 && Math.abs(d.ben.z - 2.5) < 0.1, "Oyuncu ana dünyaya döndü ama kapının önünde değil. Kapının yerini ışınlamadan önce durumlara yaz."); });
dene("Oyundan çıkıp giren dışarı alınıyor", function (d) { d.calistir(); d.calistir("giris"); d.olsun(d.boyut() === "", "Oyuncu yeniden girdi ve hâlâ zindanda. giris fonksiyonu onu çıkarmalı."); });
dene("Dışarıdaki oyuncuya dokunulmuyor", function (d) { d.ben.x = 7.5; d.calistir("giris"); d.olsun(Math.abs(d.ben.x - 7.5) < 0.1 && d.sohbet().length === 0, "Ana dünyada giren oyuncu yerinden oynatıldı ya da ona mesaj yazıldı. giris önce zindandaMi diye sormalı."); });
dene("Yüksekteki kapıya dönüş", function (d) { d.ben.y = 80; d.calistir(); d.ol(); d.calistir(); d.olsun(d.boyut() === "" && d.ben.y > 78, "Kapı 80. yükseklikteydi, ölüp çıkan oyuncu " + Math.round(d.ben.y) + ". yüksekliğe kondu. kapi.y durumunu da yaz."); }, { doldur: [["obsidian", -1, 79, 0, 1, 79, 4]] });
dene("Çıkınca haber veriyor", function (d) { d.calistir(); d.calistir(); d.olsun(d.gordu("kapinin onundesin"), "Oyuncu zindandan çıktı, sohbette \"Kapının önündesin.\" yazmalı."); });
dene("Zindan kapalıysa söylüyor", function (d) { d.calistir(); d.olsun(d.gordu("su an kapali"), "Zindan kapalıydı, oyuncu yerinde kaldı. \"Zindan şu an kapalı.\" yazmalı: teleportToDimension cevabına bak."); }, { boyutlar: { zindan: { etkin: false } } });
```

```yanlis
var ZINDAN = "zindan";

function zindandaMi(p)
{
    return p.getWorld().getMappetDimensionId() === ZINDAN;
}

function gir(p)
{
    var k = p.getPosition(),
        st = p.getStates();

    st.setNumber("kapi.x", k.x);
    st.setNumber("kapi.y", k.y);
    st.setNumber("kapi.z", k.z);

    if (!p.teleportToDimension(ZINDAN))
    {
        p.send("§cZindan şu an kapalı.");
        return;
    }

    p.setHp(p.getMaxHp());
}

function cik(p)
{
    var st = p.getStates();

    if (!p.teleportBack())
    {
        p.setPosition(st.getNumber("kapi.x"), st.getNumber("kapi.y"), st.getNumber("kapi.z"));
    }

    p.send("§aKapının önündesin.");
}

function main(c)
{
    var p = c.getSubject();

    if (zindandaMi(p)) cik(p);
    else gir(p);
}

function giris(c)
{
    var p = c.getSubject();

    if (zindandaMi(p)) cik(p);
}
```

```yanlis
var ZINDAN = "zindan";

function zindandaMi(p)
{
    return p.getWorld().getMappetDimensionId() === ZINDAN;
}

function gir(p)
{
    if (!p.teleportToDimension(ZINDAN))
    {
        p.send("§cZindan şu an kapalı.");
        return;
    }

    var k = p.getPosition(),
        st = p.getStates();

    st.setNumber("kapi.x", k.x);
    st.setNumber("kapi.y", k.y);
    st.setNumber("kapi.z", k.z);
    p.setHp(p.getMaxHp());
}

function cik(p)
{
    var st = p.getStates();

    if (!p.teleportBack())
    {
        p.teleportToOverworld();
        p.setPosition(st.getNumber("kapi.x"), st.getNumber("kapi.y"), st.getNumber("kapi.z"));
    }

    p.send("§aKapının önündesin.");
}

function main(c)
{
    var p = c.getSubject();

    if (zindandaMi(p)) cik(p);
    else gir(p);
}

function giris(c)
{
    var p = c.getSubject();

    if (zindandaMi(p)) cik(p);
}
```

```yanlis
var ZINDAN = "zindan";

function zindandaMi(p)
{
    return p.getWorld().getMappetDimensionId() === ZINDAN;
}

function gir(p)
{
    var k = p.getPosition(),
        st = p.getStates();

    st.setNumber("kapi.x", k.x);
    st.setNumber("kapi.y", k.y);
    st.setNumber("kapi.z", k.z);

    if (!p.teleportToDimension(ZINDAN))
    {
        p.send("§cZindan şu an kapalı.");
        return;
    }

    p.setHp(p.getMaxHp());
}

function cik(p)
{
    var st = p.getStates();

    if (!p.teleportBack())
    {
        p.teleportToOverworld();
        p.setPosition(st.getNumber("kapi.x"), st.getNumber("kapi.y"), st.getNumber("kapi.z"));
    }

    p.send("§aKapının önündesin.");
}

function main(c)
{
    var p = c.getSubject();

    if (zindandaMi(p)) cik(p);
    else gir(p);
}

function giris(c)
{
    cik(c.getSubject());
}
```

## Zor hali: her gruba ayrı zindan
ortam: {"doldur": [["obsidian", -1, 64, 5, 1, 67, 5], ["air", 0, 64, 5, 0, 66, 5]], "boyutlar": {"zindan_1": {"kimlik": 7, "uretec": "void", "x": 0, "y": 65, "z": 0, "doldur": [["stonebrick", -5, 64, -5, 5, 64, 5], ["stonebrick", -5, 65, 5, 5, 68, 5], ["stonebrick", -5, 65, -5, -5, 68, 5], ["stonebrick", 5, 65, -5, 5, 68, 5], ["glowstone", -4, 65, 4, -4, 65, 4], ["glowstone", 4, 65, 4, 4, 65, 4]]}, "zindan_2": {"kimlik": 8, "uretec": "void", "x": 0, "y": 65, "z": 0, "doldur": [["stonebrick", -5, 64, -5, 5, 64, 5], ["stonebrick", -5, 65, 5, 5, 68, 5], ["stonebrick", -5, 65, -5, -5, 68, 5], ["stonebrick", 5, 65, -5, 5, 68, 5], ["glowstone", -4, 65, 4, -4, 65, 4], ["glowstone", 4, 65, 4, 4, 65, 4]]}}, "konum": [0.5, 2.5], "oyuncular": [{"ad": "Ada", "x": 2.5, "z": 2.5}]}
bravo: İki grup, iki zindan, birbirini görmeden. Zindan boşalınca sıradaki gruba kendiliğinden açılıyor.

İki grup aynı zindana girerse biri ötekinin bossunu çalar. Panelde iki boyut hazır: `zindan_1` ve `zindan_2`. Script gelen grubu boş olana yollasın.

"Dolu" bilgisini bir duruma yazmak kolay görünür ama tuzaktır: grup ölür, oyundan çıkar, kapıya hiç uğramaz ve zindan sonsuza kadar dolu görünür. Durumu yazmak yerine **sor**: şu an içinde oyuncu var mı?

`ekip` fonksiyonu hazır: kapıya basanın 5 blok yakınındaki oyuncuları toplar.

```gorev
`bosZindan` içinde kimsenin olmadığı ilk zindanın adını döndürsün, hepsi doluysa `null`. Dolu bilgisini hiçbir yere yazma, çevrimiçi oyuncuların dünyasına bak.
```

```adimlar
1. `icerde(c, ad)` yaz: `c.getServer().getAllPlayers()` listesini gez, birinin `getWorld().getMappetDimensionId()` değeri `ad` ise `true` döndür.
2. `bosZindan` içinde `ZINDANLAR` listesini gez, `icerde` olmayan ilk adı döndür.
3. Döngü bitince `null` döndür; `main` o zaman dolu mesajını yazar.
```

```baslangic
var ZINDANLAR = ["zindan_1", "zindan_2"];

function bosZindan(c)
{
    return ZINDANLAR[0];
}

function ekip(c, p)
{
    var k = p.getPosition(),
        yakin = c.getWorld().getEntities(k.x, k.y, k.z, 5),
        sonuc = [];

    for (var i = 0; i < yakin.size(); i++)
    {
        if (yakin.get(i).isPlayer()) sonuc.push(yakin.get(i));
    }

    return sonuc;
}

function main(c)
{
    var p = c.getSubject(),
        kisiler = ekip(c, p),
        ad = bosZindan(c);

    if (!ad)
    {
        p.send("§eBütün zindanlar dolu, biraz bekle.");
        return;
    }

    for (var i = 0; i < kisiler.length; i++)
    {
        kisiler[i].teleportToDimension(ad);
    }
}
```

```cozum
var ZINDANLAR = ["zindan_1", "zindan_2"];

function icerde(c, ad)
{
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        if (liste.get(i).getWorld().getMappetDimensionId() === ad) return true;
    }

    return false;
}

function bosZindan(c)
{
    for (var i = 0; i < ZINDANLAR.length; i++)
    {
        if (!icerde(c, ZINDANLAR[i])) return ZINDANLAR[i];
    }

    return null;
}

function ekip(c, p)
{
    var k = p.getPosition(),
        yakin = c.getWorld().getEntities(k.x, k.y, k.z, 5),
        sonuc = [];

    for (var i = 0; i < yakin.size(); i++)
    {
        if (yakin.get(i).isPlayer()) sonuc.push(yakin.get(i));
    }

    return sonuc;
}

function main(c)
{
    var p = c.getSubject(),
        kisiler = ekip(c, p),
        ad = bosZindan(c);

    if (!ad)
    {
        p.send("§eBütün zindanlar dolu, biraz bekle.");
        return;
    }

    for (var i = 0; i < kisiler.length; i++)
    {
        kisiler[i].teleportToDimension(ad);
    }
}
```

```ipucu
Bir oyuncunun boyutu: `liste.get(i).getWorld().getMappetDimensionId()`. Ana dünyada boş yazıdır.
```

```ipucu
`bosZindan`: `for (var i = 0; i < ZINDANLAR.length; i++) { if (!icerde(c, ZINDANLAR[i])) return ZINDANLAR[i]; } return null;`
```

```denetim
dene("Grup birlikte geçiyor", function (d) { d.calistir(); var ada = d.ortam.oyuncular[1]; d.olsun(d.boyut() !== "" && d.boyut() === d.boyut(ada), "Yan yana duran iki oyuncu aynı zindana geçmeli."); });
dene("İkinci grup ayrı zindana", function (d) { var ece = d.baskasi("Ece", 20, 64, 0); d.calistir(); d._bak(d.ortam.tetikle("main", ece)); d.olsun(d.boyut(ece) !== "", "İkinci grup hiçbir zindana geçemedi."); d.olsun(d.boyut(ece) !== d.boyut(), "İkinci grup da " + d.boyut() + " boyutuna düştü, orada birinci grup vardı."); });
dene("Hepsi doluyken bekletiyor", function (d) { var ece = d.baskasi("Ece", 20, 64, 0), can = d.baskasi("Can", -20, 64, 0); d.calistir(); d._bak(d.ortam.tetikle("main", ece)); d._bak(d.ortam.tetikle("main", can)); d.olsun(d.boyut(can) === "", "İki zindan da doluydu ama üçüncü grup " + d.boyut(can) + " içine girdi."); });
dene("Boşalan zindan yeniden açılıyor", function (d) { var ece = d.baskasi("Ece", 20, 64, 0), can = d.baskasi("Can", -20, 64, 0); d.calistir(); d._bak(d.ortam.tetikle("main", ece)); d.ortam.oyuncular.slice(0, 2).forEach(function (p) { p.teleportToOverworld(); }); d._bak(d.ortam.tetikle("main", can)); d.olsun(d.boyut(can) !== "" && d.boyut(can) !== d.boyut(ece), "Birinci grup zindandan ayrıldı; yeni gelen grup boşalan zindana girmeli, " + (d.boyut(can) ? "dolu olana girdi." : "kapıda kaldı.")); });
```

```yanlis
var ZINDANLAR = ["zindan_1", "zindan_2"];

var sira = 0;

function bosZindan(c)
{
    var ad = ZINDANLAR[sira % ZINDANLAR.length];

    sira++;

    return ad;
}

function ekip(c, p)
{
    var k = p.getPosition(),
        yakin = c.getWorld().getEntities(k.x, k.y, k.z, 5),
        sonuc = [];

    for (var i = 0; i < yakin.size(); i++)
    {
        if (yakin.get(i).isPlayer()) sonuc.push(yakin.get(i));
    }

    return sonuc;
}

function main(c)
{
    var p = c.getSubject(),
        kisiler = ekip(c, p),
        ad = bosZindan(c);

    if (!ad)
    {
        p.send("§eBütün zindanlar dolu, biraz bekle.");
        return;
    }

    for (var i = 0; i < kisiler.length; i++)
    {
        kisiler[i].teleportToDimension(ad);
    }
}
```

```yanlis
var ZINDANLAR = ["zindan_1", "zindan_2"];

function bosZindan(c)
{
    var st = c.getServer().getStates();

    for (var i = 0; i < ZINDANLAR.length; i++)
    {
        if (st.getNumber("dolu." + ZINDANLAR[i]) === 0)
        {
            st.setNumber("dolu." + ZINDANLAR[i], 1);
            return ZINDANLAR[i];
        }
    }

    return null;
}

function ekip(c, p)
{
    var k = p.getPosition(),
        yakin = c.getWorld().getEntities(k.x, k.y, k.z, 5),
        sonuc = [];

    for (var i = 0; i < yakin.size(); i++)
    {
        if (yakin.get(i).isPlayer()) sonuc.push(yakin.get(i));
    }

    return sonuc;
}

function main(c)
{
    var p = c.getSubject(),
        kisiler = ekip(c, p),
        ad = bosZindan(c);

    if (!ad)
    {
        p.send("§eBütün zindanlar dolu, biraz bekle.");
        return;
    }

    for (var i = 0; i < kisiler.length; i++)
    {
        kisiler[i].teleportToDimension(ad);
    }
}
```

```yanlis
var ZINDANLAR = ["zindan_1", "zindan_2"];

function icerde(c, ad)
{
    var liste = c.getServer().getAllPlayers();

    for (var i = 0; i < liste.size(); i++)
    {
        if (liste.get(i).getWorld().getMappetDimensionId() === ad) return true;
    }

    return false;
}

function bosZindan(c)
{
    for (var i = 0; i < ZINDANLAR.length; i++)
    {
        if (!icerde(c, ZINDANLAR[i])) return ZINDANLAR[i];
    }

    return null;
}

function main(c)
{
    var p = c.getSubject(),
        ad = bosZindan(c);

    if (!ad)
    {
        p.send("§eBütün zindanlar dolu, biraz bekle.");
        return;
    }

    p.teleportToDimension(ad);
}
```

## Kendi oyununda yap

```liste
- **Boyutlar** bölümünde boyutunu kur, kaydet ve `teleportToDimension` çağıran küçük bir scriptle git :: İlk girişte dünya oluşturulur, kısa bir takılma olağandır. İstemiyorsan **Sunucu açılışında başlat** açık kalsın.
- İçeriyi yaratıcı modda inşa et, ama doğma noktasının iki blok çevresine bir şey koyma :: **Doğma platformu oluştur** açıkken platform her girişte yeniden konur ve üstündeki iki blok boşaltılır.
- `giris` fonksiyonunu **Sunucu ayarları** içinde **Oyuncu: giriş yaptı** tetikleyicisine bağla :: Zindandayken oyundan çık, geri gir; kapının önünde olmalısın.
- İçeride öl :: **Burada yeniden doğulabilir** açıksa zindanda, kapalıysa ana dünyada doğarsın. Çantanın kaldığına da bak.
- `p.setDimension(7)` deneme :: Bu fonksiyon yalnız `-1`, `0` ve `1` kabul eder, ötekinde hata verir. Kendi boyutuna adıyla gidilir.
```

## Son

- Boyuta kayıt adıyla gidilir; olmazsa hata çıkmaz, `false` gelir.
- Işınlandıktan sonra dünyayı yeniden sor: `p.getWorld()`.
- Dönüş yeri tek kullanımlıktır, ölümde silinir. Yedeğini oyuncunun durumlarına yaz.
- "İçeride kim var" bilgisini saklama, sor.

Dünyalar arasında rahatça gidip geliyorsun. Buraya kadar her işi Mappet'in kendi fonksiyonlarıyla yaptın. Sıradaki derste Mappet'in yetmediği yerde **Java'ya** inmenin ne zaman doğru olduğunu öğreneceksin.
