# Java'ya ne zaman inilir
slug: java-ve-minecraft
seviye: zor
bolum: Java ve dış dünya
sure: 15
simge: redstone
ozet: Mappet'in vermediği bir işi Java ile yap, ama yalnız gerektiğinde ve tek bir fonksiyonun içinde.
hedef: Hangi işin gerçekten Java istediğini ayıracak, o işi güncellemede elinde kalmayacak biçimde yazacaksın.

Lambayı yakmak için düğmeye basarsın. Duvarı açıp kablolara dokunmak da lambayı yakar ama kablonun yeri evden eve değişir, yanlışı da acıtır. Mappet'in emirleri **düğmedir**, Java **kablodur**.

Kablo bazen gerekir: Mappet'in düğme koymadığı işler vardır. Bu derste önce düğmeyi aramayı, sonra kabloya güvenle dokunmayı öğreneceksin.

## Önce düğmeyi ara
ortam: {"can": 6, "konum": [0.5, 0.5]}
bravo: On satır üç satıra indi, sürüm notu da kalktı. Bu script güncellemeden etkilenmez.

İnternette bulduğun bir script. Oyuncunun canını dolduruyor ve onu havaya zıplatıyor. Çalışıyor da. Ama okuyabiliyor musun?

`getMinecraftPlayer()` Mappet'in değil Minecraft'ın kendi oyuncu nesnesini verir: **ham nesne**. Onun üstündeki adlar **karışıktır**: `func_70606_e` "canı yaz", `field_70181_x` "yukarı hız" demektir. Böyle adlar yalnız 1.12.2 için geçerlidir.

Aynı işin Mappet'te düğmesi var: `setHp`, `getMaxHp`, `setMotion`.

```gorev
Scripti yalnız Mappet emirleriyle yeniden yaz, ham nesne kullanma:

- Can dolsun: `p.setHp(...)`, dolu can `p.getMaxHp()`.
- Oyuncu yukarı `0.6` hızla zıplasın: `p.setMotion(0, 0.6, 0)`.
```

```adimlar
1. `mc` satırlarının hepsini sil.
2. `p.setHp(p.getMaxHp());` yaz.
3. `p.setMotion(0, 0.6, 0);` yaz.
```

```baslangic
// Yalnız 1.12.2 adlarıyla çalışır.
function main(c)
{
    var p = c.getSubject(),
        mc = p.getMinecraftPlayer(),
        enCok = mc.func_110138_aP();

    mc.func_70606_e(enCok);
    mc.field_70159_w = 0;
    mc.field_70181_x = 0.6;
    mc.field_70179_y = 0;
    mc.field_70133_I = true;
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    p.setHp(p.getMaxHp());
    p.setMotion(0, 0.6, 0);
}
```

```ipucu
`main` içinde üç satır yeter: oyuncuyu al, canını doldur, hızını ver.
```

```denetim
dene("Can doluyor", function (d) { d.calistir(); d.olsun(d.ben.can === d.ben.enCok, "Oyuncunun canı " + d.ben.can + ", " + d.ben.enCok + " olmalı."); });
dene("Oyuncu zıplıyor", function (d) { d.calistir(); d.olsun(d.ben.vy > 0.3 || d.ben.y > 64.2, "Oyuncu yerinden kalkmadı. setMotion içinde ikinci sayı yukarı hızdır."); });
dene("Ham nesne kullanılmıyor", function (d) { d.calistir(); d.olsun(d.cagri("getMinecraftPlayer") + d.cagri("getMinecraftEntity") === 0, "Script hâlâ Minecraft'ın ham oyuncu nesnesini alıyor. Bu işin hepsi Mappet emirleriyle yapılır."); });
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        mc = p.getMinecraftPlayer();

    mc.setHealth(mc.getMaxHealth());
    p.setMotion(0, 0.6, 0);
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        mc = p.getMinecraftPlayer();

    p.setHp(p.getMaxHp());
    mc.field_70181_x = 0.6;
}
```

```baska
function main(c)
{
    var p = c.getSubject();

    p.setHp(p.getMaxHp());
    p.addMotion(0, 0.6, 0);
}
```

## Günün indirimi
ortam: {"oyuncular": ["Ece"], "bas": 1790000000000}
bravo: Bütün oyuncular aynı indirimi görüyor, yarının ürününü ise kimse bilmiyor. Bu işin Mappet'te düğmesi yoktu.

Pazarcı her gün bir ürünü indirime koyuyor. `Math.random()` burada işe yaramaz: her basışta başka ürün çıkar.

İstediğin şey **tohumlu** rastgelelik: aynı tohumu verirsen hep aynı sayı gelir. JavaScript'in `Math.random()` emri de Mappet'in `mappet.random()` emri de tohum almaz. Java'nın `Random` sınıfı alır:

- `Java.type("java.util.Random")` sınıfı getirir. Dosyanın en üstüne bir kez yazılır.
- `new Random(gun)` o günün üretecini yapar.
- `nextInt(5)` 0 ile 4 arasında bir tam sayı verir.

**Küçük bir tuzak:** art arda gelen tohumlarda listenin uzunluğu 4 ya da 8 ise ilk sayı haftalarca aynı çıkar. Öyle bir listede önce `r.nextInt();` ile bir sayı çekip at.

```gorev
Günün ürünü Java'nın `java.util.Random` sınıfıyla, `new Random(gun)` ile seçilsin: aynı gün herkes aynı ürünü görsün, günler geçtikçe ürün değişsin. Sıra numarasını `r.nextInt(URUNLER.length)` verir.
```

```adimlar
1. En üste `var Random = Java.type("java.util.Random");` yaz.
2. `main` içinde `r = new Random(gun)` yap.
3. `Math.floor(Math.random() * URUNLER.length)` yerine `r.nextInt(URUNLER.length)` yaz.
```

```baslangic
var URUNLER = ["elma", "ekmek", "kılıç", "kalkan", "iksir"];

function main(c)
{
    var gun = Math.floor(Date.now() / 86400000),
        i = Math.floor(Math.random() * URUNLER.length);

    c.getSubject().send("§6Günün indirimi: §f" + URUNLER[i]);
}
```

```cozum
var Random = Java.type("java.util.Random"),
    URUNLER = ["elma", "ekmek", "kılıç", "kalkan", "iksir"];

function main(c)
{
    var gun = Math.floor(Date.now() / 86400000),
        r = new Random(gun),
        i = r.nextInt(URUNLER.length);

    c.getSubject().send("§6Günün indirimi: §f" + URUNLER[i]);
}
```

```ipucu
Parantezin içi tohumdur. `new Random()` diye boş bırakırsan tohum her seferinde başka olur, `Math.random()` ile aynı yere gelirsin.
```

```denetim
dene("Aynı gün herkese aynı", function (d) { for (var i = 0; i < 6; i++) { d.calistir(); d.bekle(200); } d._bak(d.ortam.tetikle("main", d.kisi("Ece"))); var l = d.sohbet().concat(d.sohbet(d.kisi("Ece"))), t = l.filter(function (x, i) { return l.indexOf(x) === i; }); d.olsun(l.length >= 7, "Her çalıştırmada bir \"Günün indirimi: ...\" satırı yazmalı."); d.olsun(t.length === 1, "Aynı gün içinde " + t.length + " ayrı ürün çıktı. Ürün yalnız güne bağlı olmalı."); });
dene("Ürün günden güne değişiyor", function (d) { var t = {}; for (var i = 0; i < 12; i++) { d.temizle(); d.calistir(); t[d.sonMesaj()] = 1; d.ortam.bas += 86400000; } d.olsun(Object.keys(t).length >= 3, "12 günde yalnız " + Object.keys(t).length + " ürün çıktı."); });
dene("Yarının ürünü tahmin edilmiyor", function (d) { var U = ["elma", "ekmek", "kılıç", "kalkan", "iksir"], l = [], f = {}; for (var i = 0; i < 12; i++) { d.temizle(); d.calistir(); var m = d.sonMesaj(); l.push(U.map(function (u) { return m.indexOf(u) >= 0; }).indexOf(true)); d.ortam.bas += 86400000; } for (i = 1; i < 12; i++) f[(l[i] - l[i - 1] + 5) % 5] = 1; d.olsun(Object.keys(f).length > 1, "Ürünler hep aynı sırayla geliyor. İki gün bakan oyuncu yarının ürününü bilir."); });
```

```yanlis
var Random = Java.type("java.util.Random"),
    URUNLER = ["elma", "ekmek", "kılıç", "kalkan", "iksir"];

function main(c)
{
    var r = new Random();

    c.getSubject().send("§6Günün indirimi: §f" + URUNLER[r.nextInt(URUNLER.length)]);
}
```

```yanlis
var Random = Java.type("java.util.Random"),
    URUNLER = ["elma", "ekmek", "kılıç", "kalkan", "iksir"];

function main(c)
{
    var gun = Math.floor(Date.now() / 86400000);

    c.getSubject().send("§6Günün indirimi: §f" + URUNLER[Random.nextInt(gun)]);
}
```

```yanlis
var URUNLER = ["elma", "ekmek", "kılıç", "kalkan", "iksir"];

function main(c)
{
    var gun = Math.floor(Date.now() / 86400000);

    c.getSubject().send("§6Günün indirimi: §f" + URUNLER[gun % URUNLER.length]);
}
```

```baska
var URUNLER = ["elma", "ekmek", "kılıç", "kalkan", "iksir"];

function main(c)
{
    var Random = Java.type("java.util.Random"),
        r = new Random(Math.floor(Date.now() / 86400000));

    r.nextInt();
    c.getSubject().send("§6Günün indirimi: §f" + URUNLER[r.nextInt(URUNLER.length)]);
}
```

## Oyuncunun ekranı sunucuda yok
ortam: {"oyuncular": ["Ece"], "konum": [0.5, 0.5]}
bravo: Artık kim çalıştırırsa başlığı o görüyor. Sunucuda "ben" diye biri yok, olayı başlatan oyuncu var.

Bu script oyuncuya "Hoş geldin" başlığı gösterecekti. **Çalıştır**'a bas ve hatayı oku. `main` hiç başlamadı bile: hata en üst satırda çıktı.

`net.minecraft.client` ile başlayan sınıflar **istemci sınıflarıdır**: oyuncunun bilgisayarındaki pencere, tuşlar, ekran. Script ise **sunucuda** çalışır.

- Süzgeci olmayan bir Mappet'te bu kod kendi tek oyunculu dünyanda çalışır, çünkü orada oyun ve sunucu aynı programdır. Gerçek sunucuya koyunca script durur.
- Bu dersin anlattığı sürümde `Java.type` bir **sınıf süzgecinden** geçer. Listede olmayan sınıf her yerde `ClassNotFoundException` verir, konsola da `[Mappet-Guard] BLOCKED Java.type` satırı düşer. İstemci sınıfları, `net.minecraft.server`, `java.lang.System` ve dosyaya yazan sınıflar kapalıdır.

Yanlış yazdığın bir sınıf adı da aynı hatayı verir. İkisini konsoldaki o satır ayırır.

```gorev
İstemci sınıfını kaldır. Başlığı scripti çalıştıran oyuncu görsün, kim olursa olsun.
```

```adimlar
1. `Java.type` satırını sil.
2. Oyuncuyu `c.getSubject()` ile al.
3. Başlığı ona göster.
```

```baslangic
var Minecraft = Java.type("net.minecraft.client.Minecraft");

function main(c)
{
    var ben = Minecraft.func_71410_x().field_71439_g,
        p = c.getServer().getPlayer(ben.func_70005_c_());

    p.sendTitle("§6Hoş geldin");
}
```

```cozum
function main(c)
{
    c.getSubject().sendTitle("§6Hoş geldin");
}
```

```ipucu
"Bu bilgisayardaki oyuncu" sorusunun sunucuda karşılığı yoktur. Karşılığı "bu olayı başlatan oyuncu"dur: `c.getSubject()`.
```

```denetim
dene("Başlık görünüyor", function (d) { d.calistir(); d.olsun(d.baslik().length > 0, "Ekranda \"Hoş geldin\" başlığı çıkmalı."); });
dene("Ece çalıştırınca Ece görüyor", function (d) { var ece = d.kisi("Ece"); d._bak(d.ortam.tetikle("main", ece)); d.olsun(d.baslik(ece).length > 0, "Scripti Ece başlattı ama başlık ona gelmedi."); d.olsun(d.baslik().length === 0, "Scripti Ece başlattı, başlık başka bir oyuncuya da gitti."); });
```

```yanlis
var Minecraft = null;

try
{
    Minecraft = Java.type("net.minecraft.client.Minecraft");
}
catch (e)
{
}

function main(c)
{
    if (!Minecraft) return;

    var ben = Minecraft.func_71410_x().field_71439_g;

    c.getServer().getPlayer(ben.func_70005_c_()).sendTitle("§6Hoş geldin");
}
```

```yanlis
function main(c)
{
    c.getServer().getAllPlayers().get(0).sendTitle("§6Hoş geldin");
}
```

```yanlis
var Sunucu = Java.type("net.minecraft.server.MinecraftServer");

function main(c)
{
    c.getSubject().sendTitle("§6Hoş geldin");
}
```

## Üç vuruş, bir hasar
ortam: {"taze": "kod", "gercekHasar": true, "konum": [0.5, 0.5], "yaw": 0, "varliklar": [["zombie", 0.5, 3.5, {"can": 20}]]}
bravo: Üç vuruşun üçü de sayıldı. Karışık adı doğru yazdın, sessiz hatayı da gördün.

Üçlü kesik yeteneği: zombi aynı anda üç kez 4 hasar yemeli. **Çalıştır**'a bas: can 20'den yalnız 16'ya iniyor.

Vurulan yaratık 10 tick boyunca aynı güçteki yeni vuruşu saymaz. Bu bekleme `hurtResistantTime` alanında durur ve Mappet'te düğmesi **yoktur**. Vuruşları `scheduleScript` ile 11'er tick arayla yapmak bir yoldur; aynı anda istiyorsan ham nesneye inersin.

Script bunu denemiş ama **okunur** adı yazmış. O ad yalnız mod geliştirenlerin ortamında vardır:

| Okunur ad | Oyundaki ad |
| --- | --- |
| `hurtResistantTime` | `field_70172_ad` |
| `hurtTime` | `field_70737_aN` |
| `setHealth(can)` | `func_70606_e(can)` |

Olmayan bir **yöntemi** çağırmak hata verir. Olmayan bir **alana** yazmak ise hata vermez, değer sessizce kaybolur. Bu script o yüzden hatasız çalışıp işe yaramıyor.

```gorev
Üç vuruşun üçü de sayılsın: zombinin canı 20'den 8'e insin. `hurtResistantTime` adının 1.12.2'deki karşılığı `field_70172_ad`.
```

```adimlar
1. `mc.hurtResistantTime` yerine `mc.field_70172_ad` yaz.
2. Satır döngünün içinde kalsın: her vuruş beklemeyi yeniden başlatır.
```

```baslangic
function main(c)
{
    var p = c.getSubject(),
        v = p.rayTrace(8).getEntity();

    if (!v) return;

    var mc = v.getMinecraftEntity();

    for (var i = 0; i < 3; i++)
    {
        mc.hurtResistantTime = 0;
        v.damage(4);
    }

    p.send("§7Zombinin canı: §f" + v.getHp());
}
```

```cozum
function main(c)
{
    var p = c.getSubject(),
        v = p.rayTrace(8).getEntity();

    if (!v) return;

    var mc = v.getMinecraftEntity();

    for (var i = 0; i < 3; i++)
    {
        mc.field_70172_ad = 0;
        v.damage(4);
    }

    p.send("§7Zombinin canı: §f" + v.getHp());
}
```

```ipucu
`mc.field_70172_ad = 0;` Her vuruştan önce bir kez.
```

```denetim
dene("Üç vuruş üç hasar", function (d) { d.calistir(); var z = d.ortam.varliklar[0], h = d.hasarlar(z); d.olsun(h.length === 3 && h.every(function (n) { return Math.abs(n - 4) < 0.01; }), "Zombi " + h.length + " kez hasar aldı (" + (h.join(", ") || "yok") + "). Üç ayrı 4 hasar bekleniyordu; ötekileri dokunulmazlık yuttu."); });
dene("Can 8'e iniyor", function (d) { d.calistir(); var z = d.ortam.varliklar[0]; d.olsun(Math.abs(z.getHp() - 8) < 0.01, "Zombinin canı " + z.getHp() + ", 8 olmalı."); });
dene("Hemen ardından yine", function (d) { d.ortam.varliklar[0]._.can = 40; d.ortam.varliklar[0]._.enCok = 40; d.calistir(); d.calistir(); var z = d.ortam.varliklar[0]; d.olsun(Math.abs(z.getHp() - 16) < 0.01, "Yetenek iki kez kullanıldı: 40 canlı zombinin canı 16 olmalı, " + z.getHp() + " kaldı."); });
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        v = p.rayTrace(8).getEntity();

    if (!v) return;

    v.getMinecraftEntity().field_70172_ad = 0;

    for (var i = 0; i < 3; i++)
    {
        v.damage(4);
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject(),
        v = p.rayTrace(8).getEntity();

    if (!v) return;

    var mc = v.getMinecraftEntity();

    for (var i = 0; i < 3; i++)
    {
        mc.setHurtResistantTime(0);
        v.damage(4);
    }
}
```

```yanlis
function main(c)
{
    var v = c.getSubject().rayTrace(8).getEntity();

    if (!v) return;

    v.damage(12);
}
```

```baska
function main(c)
{
    var p = c.getSubject(),
        v = p.rayTrace(8).getEntity();

    if (!v) return;

    for (var i = 0; i < 3; i++)
    {
        v.damage(4);
        v.getMinecraftEntity().field_70172_ad = 0;
    }
}
```

## Neden tek fonksiyon?

Sunucunda on iki script var, yedisi `field_70172_ad` kullanıyor. Yedi script de bu işi `lib/ham` modülündeki tek bir `dokunulmazligiKaldir(v)` fonksiyonundan istiyor. Neden böyle yazılmış?

```secenek
- [ ] Java çağrısı fonksiyonun içinde daha hızlı çalışır. :: Hız aynıdır. Kazanç hızda değil bakımdadır.
- [x] Sürüm değişince yalnız orası düzeltilir. :: Doğru. Karışık ad değişirse tek satırı düzeltirsin, yedi scripti aramazsın.
- [ ] Ham nesneler yalnız modüllerde açılır. :: Her scriptte açılır. Modül kullanmak senin seçimin.
```

## Beş işten hangisi?

Listene beş iş düştü. Dördünün Mappet'te düğmesi var, birinin yok. Emin olamadığında wikinin arama kutusuna işin adını yaz: önce düğmeyi ara.

```gorev
Her işi doğru kutuya taşı. Java kutusuna yalnız biri gidecek. Yeni bir düğme: `p.setCooldown(eşya, tick)` eşyayı bir süre bekletir.
```

```tasi
- Oyuncuya 10 saniye hız iksiri ver => Mappet emri yeter :: p.applyPotion(mappet.getPotion("speed"), 200, 0, true)
- Kılıcı 3 saniye beklemeye al => Mappet emri yeter :: p.setCooldown(p.getMainItem(), 60)
- Vuruştan sonraki dokunulmazlığı sıfırla => Java gerekir :: Mappet'te bunun emri yok: field_70172_ad.
- Zombiyi yukarı fırlat => Mappet emri yeter :: v.setMotion(0, 1, 0)
- Oyuncuyu kendi boyutuna götür => Mappet emri yeter :: p.teleportToDimension("zindan")
```

## Zor hali: ad tutmazsa da çalışsın
ortam: {"gercekHasar": true, "konum": [0.5, 0.5], "yaw": 0, "varliklar": [["zombie", 0.5, 3.5, {"can": 20}]]}
bravo: Ad tutarsa üç vuruş, tutmazsa tek vuruş ve günlükte bir not. Oyuncu iki durumda da aynı hasarı veriyor.

Karışık ad bir gün tutmayabilir: script başka bir Minecraft sürümüne ya da geliştirme ortamına taşınır. O gün yetenek durmasın, sebebi de günlüğe düşsün.

`try` / `catch` tek başına **yetmez**. Olmayan alana yazmak hata vermiyordu, yakalayacak bir şey yoktur. Önce alanın orada olduğunu sor: `typeof mc.field_70172_ad === "number"`.

```gorev
`dokunulmazligiKaldir(v)` işi yapabildiyse `true`, yapamadıysa günlüğe uyarı yazıp `false` döndürsün. Hiçbir durumda hata fırlatmasın.
```

```adimlar
1. Gövdeyi `try { ... } catch (e) { ... }` içine al.
2. `try` içinde alan sayı değilse `throw "alan yok";` yaz.
3. Sayıysa sıfırla ve `true` döndür.
4. `catch` içinde `mappet.getLogger().warning(...)` yaz ve `false` döndür.
```

```baslangic
function dokunulmazligiKaldir(v)
{
    v.getMinecraftEntity().field_70172_ad = 0;

    return true;
}

function main(c)
{
    var v = c.getSubject().rayTrace(8).getEntity();

    if (!v) return;

    if (!dokunulmazligiKaldir(v))
    {
        v.damage(12);
        return;
    }

    for (var i = 0; i < 3; i++)
    {
        dokunulmazligiKaldir(v);
        v.damage(4);
    }
}
```

```cozum
function dokunulmazligiKaldir(v)
{
    try
    {
        var mc = v.getMinecraftEntity();

        if (typeof mc.field_70172_ad !== "number") throw "alan yok";

        mc.field_70172_ad = 0;

        return true;
    }
    catch (e)
    {
        mappet.getLogger().warning("dokunulmazligiKaldir çalışmadı: " + e);

        return false;
    }
}

function main(c)
{
    var v = c.getSubject().rayTrace(8).getEntity();

    if (!v) return;

    if (!dokunulmazligiKaldir(v))
    {
        v.damage(12);
        return;
    }

    for (var i = 0; i < 3; i++)
    {
        dokunulmazligiKaldir(v);
        v.damage(4);
    }
}
```

```ipucu
`if (typeof mc.field_70172_ad !== "number") throw "alan yok";` satırı kendi hatanı üretir, `catch` de onu yakalar.
```

```denetim
dene("Ad tutunca üç vuruş", function (d) { d.calistir(); var z = d.ortam.varliklar[0]; d.olsun(d.hasarlar(z).length === 3 && Math.abs(z.getHp() - 8) < 0.01, "Alan yerindeyken üç ayrı 4 hasar bekleniyordu; zombinin canı " + z.getHp() + "."); d.olsun(d.kayit("warning").length === 0, "Her şey yolundayken günlüğe uyarı yazılmamalı."); });
dene("Ad tutmayınca yedek yol", function (d) { d.calistir(); var z = d.ortam.varliklar[0]; d.olsun(Math.abs(z.getHp() - 8) < 0.01, "Alanın adı bu ortamda başka. Zombinin canı " + z.getHp() + " kaldı, 8 olmalı: fonksiyon false döndürmeli ki yedek vuruş çalışsın."); }, {"java": {"adlar": "okunur"}});
dene("Sebep günlükte", function (d) { d.calistir(); d.olsun(d.kayit("warning").length > 0, "Yedek yola geçildi ama günlükte uyarı yok. mappet.getLogger().warning(...) yaz."); }, {"java": {"adlar": "okunur"}});
dene("Yapamayınca false dönüyor", function (d) { var v = d.fonk("dokunulmazligiKaldir", d.ortam.varliklar[0]); d.olsun(v === false, "Alanın adı bu ortamda başka, dokunulmazligiKaldir " + (v === undefined ? "hiçbir şey döndürmedi" : String(v) + " döndürdü") + ". Yapamadığında return false; yaz."); }, {"java": {"adlar": "okunur"}});
```

```yanlis
function dokunulmazligiKaldir(v)
{
    try
    {
        v.getMinecraftEntity().field_70172_ad = 0;

        return true;
    }
    catch (e)
    {
        mappet.getLogger().warning("dokunulmazligiKaldir çalışmadı: " + e);

        return false;
    }
}

function main(c)
{
    var v = c.getSubject().rayTrace(8).getEntity();

    if (!v) return;

    if (!dokunulmazligiKaldir(v))
    {
        v.damage(12);
        return;
    }

    for (var i = 0; i < 3; i++)
    {
        dokunulmazligiKaldir(v);
        v.damage(4);
    }
}
```

```yanlis
function dokunulmazligiKaldir(v)
{
    var mc = v.getMinecraftEntity();

    if (typeof mc.field_70172_ad !== "number") throw "alan yok";

    mc.field_70172_ad = 0;

    return true;
}

function main(c)
{
    var v = c.getSubject().rayTrace(8).getEntity();

    if (!v) return;

    if (!dokunulmazligiKaldir(v))
    {
        v.damage(12);
        return;
    }

    for (var i = 0; i < 3; i++)
    {
        dokunulmazligiKaldir(v);
        v.damage(4);
    }
}
```

```yanlis
function dokunulmazligiKaldir(v)
{
    try
    {
        var mc = v.getMinecraftEntity();

        if (typeof mc.field_70172_ad !== "number") throw "alan yok";

        mc.field_70172_ad = 0;

        return true;
    }
    catch (e)
    {
    }

    return false;
}

function main(c)
{
    var v = c.getSubject().rayTrace(8).getEntity();

    if (!v) return;

    if (!dokunulmazligiKaldir(v))
    {
        v.damage(12);
        return;
    }

    for (var i = 0; i < 3; i++)
    {
        dokunulmazligiKaldir(v);
        v.damage(4);
    }
}
```

```baska
function dokunulmazligiKaldir(v)
{
    var mc = v.getMinecraftEntity();

    if (typeof mc.field_70172_ad !== "number")
    {
        mappet.getLogger().warning("dokunulmazligiKaldir: field_70172_ad bulunamadı");

        return false;
    }

    mc.field_70172_ad = 0;

    return true;
}

function main(c)
{
    var v = c.getSubject().rayTrace(8).getEntity();

    if (!v) return;

    if (!dokunulmazligiKaldir(v))
    {
        v.damage(12);
        return;
    }

    for (var i = 0; i < 3; i++)
    {
        dokunulmazligiKaldir(v);
        v.damage(4);
    }
}
```

## Kendi oyununda yap

```liste
- `Java.type("java.lang.System")` yazan bir script çalıştır, hatayı oku :: Script hata verir; sunucu konsolunda `[Mappet-Guard] BLOCKED Java.type: java.lang.System` satırı çıkar.
- `lib/ham` adında bir modül aç, `dokunulmazligiKaldir` fonksiyonunu oraya koy :: Kullanan script `var ham = require("lib/ham");` yazar.
- Sunucu konsoluna `mp security rawusage` yaz :: Hangi script hangi ham nesneyi kaç kez almış, listeler. Güncellemede ilk bakacağın yer burasıdır. Yalnız konsoldan çalışır.
- Kendi scriptlerinde `getMinecraft` kelimesini ara :: Her sonuçta aynı soruyu sor: bu işin Mappet'te düğmesi var mı?
```

## Son

- Önce Mappet'in emrini ara. Varsa Java'ya inme.
- `Java.type` bir süzgeçten geçer; istemci sınıfları sunucuda yoktur.
- Ham nesnede adlar karışıktır. Yanlış alan adı hata vermez, sessizce boşa gider.
- Ham nesneye dokunan her satır tek bir fonksiyonda, `typeof` denetimi ve yedek yoluyla dursun.

Java ile oyunun içine indin. Sıradaki derste yönünü dışarı çevireceksin: scriptin bir web adresinden bilgi okuyacak, adres çökse de oyun sürecek.
