# Yakala ve sürdür
slug: yakala-ve-surdur
seviye: zor
bolum: Hata yönetimi
sure: 5
simge: shield
ozet: Bir satır bozulunca bütün script durmasın: try, catch ve finally.
hedef: Bir parçası bozulduğunda geri kalanını çalıştıran, hatayı da saklamayan kod yazacaksın.

Script çalışırken hata çıkarsa Mappet onu **o satırda bırakır**. Altındaki satırların hiçbiri çalışmaz. Üç ödül veren bir scriptte ikincisi bozuksa oyuncu üçüncüyü de alamaz.

`try` bloğuna "bunu dene" dersin. İçeride hata çıkarsa kalanını atlar ve `catch` bloğuna geçer. Script yaşamaya devam eder:

```javascript
try
{
    riskliIs();
}
catch (e)
{
    // e: hatanın kendisi. e.message ne olduğunu söyler
}
```

## Biri bozuksa ötekiler çalışsın
bravo: İkinci iş bozuldu, üçüncüsü yine de çalıştı. Hata da günlükte.

Listede üç efekt var ve ortadakinin adı yanlış yazılmış. Adı bilinmeyen parçacığın türü `null` gelir, `spawnParticles` hata verir ve üçüncü efekte sıra gelmez.

`try` döngünün **içinde** olmalı. Dışında olursa hata bütün döngüyü bitirir.

```gorev
Her efekti ayrı ayrı `try` içinde çalıştır. Hata çıkarsa `mappet.getLogger().error(...)` ile efektin adını ve `e.message` yazısını günlüğe yaz.
```

```baslangic
var EFEKTLER = ["flame", "yildizcik", "heart"];

function efekt(c, ad)
{
    var pos = c.getSubject().getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, pos.x, pos.y + 1, pos.z, 10, 0.3, 0.5, 0.3, 0.02);
}

function main(c)
{
    for (var i = 0; i < EFEKTLER.length; i++)
    {
        efekt(c, EFEKTLER[i]);
    }

    c.getSubject().send("§aEfektler bitti.");
}
```

```cozum
var EFEKTLER = ["flame", "yildizcik", "heart"];

function efekt(c, ad)
{
    var pos = c.getSubject().getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, pos.x, pos.y + 1, pos.z, 10, 0.3, 0.5, 0.3, 0.02);
}

function main(c)
{
    for (var i = 0; i < EFEKTLER.length; i++)
    {
        try
        {
            efekt(c, EFEKTLER[i]);
        }
        catch (e)
        {
            mappet.getLogger().error("Efekt bozuk: " + EFEKTLER[i] + " (" + e.message + ")");
        }
    }

    c.getSubject().send("§aEfektler bitti.");
}
```

```yanlis
var EFEKTLER = ["flame", "yildizcik", "heart"];

function efekt(c, ad)
{
    var pos = c.getSubject().getPosition();

    c.getWorld().spawnParticles(mappet.getParticleType(ad), true, pos.x, pos.y + 1, pos.z, 10, 0.3, 0.5, 0.3, 0.02);
}

function main(c)
{
    for (var i = 0; i < EFEKTLER.length; i++)
    {
        try { efekt(c, EFEKTLER[i]); } catch (e) { }
    }

    c.getSubject().send("§aEfektler bitti.");
}
```

```ipucu
`efekt(...)` satırını sar: `try { efekt(c, EFEKTLER[i]); } catch (e) { ... }`
```

```ipucu
Günlük satırı: `mappet.getLogger().error("Efekt bozuk: " + EFEKTLER[i] + " (" + e.message + ")");`
```

```denetim
dene("Sağlam iki efekt de çıkıyor", function (d) { d.calistir(); var l = d.olay("parcacik").map(function (e) { return e.ad; }); d.olsun(l.join() === "flame,heart", "Çıkan efektler: " + (l.join(", ") || "hiçbiri") + ". flame ve heart çıkmalı."); d.olsun(d.gordu("efektler bitti"), "Son satıra gelinmedi."); });
dene("Hata günlükte duruyor", function (d) { d.calistir(); var l = d.kayit("error"); d.olsun(l.length === 1, "Günlükte " + l.length + " hata kaydı var, 1 olmalı. Boş catch hatayı yok eder."); d.olsun(/yildizcik/.test(l[0]), "Kayıtta bozulan efektin adı geçmiyor: \"" + l[0] + "\""); });
```

## Boş catch
Bir arkadaşın "hata çıkmasın" diye bütün scriptini şöyle sarmış: `try { ... } catch (e) { }`. Bir hafta sonra ödüller verilmiyor ama hiçbir yerde hata yok. Ne oldu?

```secenek
- [ ] Hata düzeldi, sorun başka yerde. :: `catch` hatayı düzeltmez, yalnızca yakalar. Neden bozulduysa hâlâ bozuk.
- [x] Hata her seferinde oluyor ama boş catch onu yutuyor. :: Doğru. Artık ne olduğunu, nerede olduğunu, ne zamandır olduğunu kimse bilmiyor. Bozuk scriptten kötüsü, sessizce bozuk scripttir.
- [ ] `try` içindeki kod hiç çalışmıyor. :: Çalışır; hata çıkan satıra kadar her şey olur. İşin kötüsü de bu: iş yarım kalır ve kimse duymaz.
```

## Ne olursa olsun
ortam: {"taze": "kod", "defterGoster": true, "tetik": "sagtik", "elde": "clock"}
bravo: İş bozulsa da kilit açıldı. finally tam bunun için var.

Bazı satırlar iş başarılı da olsa, bozulsa da çalışmalıdır: açtığın kapıyı kapatmak, koyduğun kilidi kaldırmak. `finally` bloğu her iki durumda da çalışır.

Şu script `mesgul` kilidini koyup işi yapıyor. İş bozulunca kilit kalkmıyor ve oyuncu bir daha hiç kullanamıyor.

```gorev
Kilidi kaldıran satırı `finally` bloğuna al. Hata yine de günlüğe `error` olarak yazılsın.
```

```baslangic
function odulVer(p)
{
    var tablo = null;                      // ödül tablosu yüklenememiş

    p.giveItem(mappet.createItem(tablo.odul, 1));
}

function main(c)
{
    var p = c.getSubject(),
        s = p.getStates();

    if (s.has("mesgul"))
    {
        p.send("§cBiraz bekle.");
        return;
    }

    s.setNumber("mesgul", 1);
    odulVer(p);
    s.reset("mesgul");
}
```

```cozum
function odulVer(p)
{
    var tablo = null;                      // ödül tablosu yüklenememiş

    p.giveItem(mappet.createItem(tablo.odul, 1));
}

function main(c)
{
    var p = c.getSubject(),
        s = p.getStates();

    if (s.has("mesgul"))
    {
        p.send("§cBiraz bekle.");
        return;
    }

    s.setNumber("mesgul", 1);

    try
    {
        odulVer(p);
    }
    catch (e)
    {
        mappet.getLogger().error("Ödül verilemedi: " + e.message);
        p.send("§cBir sorun oldu, biraz sonra yeniden dene.");
    }
    finally
    {
        s.reset("mesgul");
    }
}
```

```ipucu
Sıra: `try { odulVer(p); } catch (e) { ... } finally { s.reset("mesgul"); }`
```

```denetim
dene("Bozulunca kilit kalkıyor", function (d) { d.calistir(); d.olsun(!d.oyuncu.getStates().has("mesgul"), "İş bozulduktan sonra mesgul sayfası defterde kaldı."); });
dene("İkinci deneme kilide takılmıyor", function (d) { d.calistir(); d.temizle(); d.calistir(); d.olsun(!d.gordu("biraz bekle."), "İkinci basışta \"Biraz bekle\" yazdı: kilit açılmamış."); });
dene("Hata günlükte, finally kullanılmış", function (d, kod) { d.calistir(); d.olsun(d.kayit("error").length === 1, "Hata günlüğe error olarak yazılmalı."); d.olsun(/finally/.test(kod.temiz), "Kilidi finally bloğunda kaldır; catch ya da try içindeki satır her durumda çalışmaz."); });
```

## Son

- `try` riskli işi sarar, `catch` hatayı alır, `finally` her durumda çalışır.
- Döngüde her elemanı ayrı sar ki biri bozulunca ötekiler sürsün.
- Boş `catch` yazma. En az bir satır günlük.

Her satırı `try` içine alma. Yalnız bozulması **beklenen** ve bozulunca ne yapacağını bildiğin yeri sar: başkasının verisi, yanlış yazılabilecek adlar, henüz yüklenmemiş şeyler.
