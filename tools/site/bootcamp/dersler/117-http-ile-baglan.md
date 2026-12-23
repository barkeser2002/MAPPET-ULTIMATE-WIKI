# Dış servise bağlan
slug: http-ile-baglan
seviye: zor
bolum: Java ve dış dünya
sure: 15
simge: ender_pearl
ozet: Scriptin bir web adresinden bilgi okusun, başka bir adrese haber versin, adres çökse de oyun sürsün.
hedef: Günün ödülünü bir web dosyasından okuyacak, bossun düştüğünü dışarıya duyuracaksın.

Günün ödülünü değiştirmek için her sabah oyuna girmek istemiyorsun. Ödülün adı bir web sayfasında dursun, sunucu oradan okusun.

Bunu **mektup** gibi düşün. Mektubu atarsın ve işine dönersin, posta kutusunun başında beklemezsin. Cevap sonra gelir. Bazen hiç gelmez, bazen de "böyle bir adres yok" yazısıyla döner. İyi bir script üçüne de hazırdır.

Bu sayfa gerçek internete çıkmaz: `kasaba.example.com` burada taklit bir sitedir. `example.com` örnekler için ayrılmış bir addır, kendi oyununda kendi siteni yazarsın.

## Önce kapıdan izin
bolumler: scripts
ac: scripts/odul
ortam: {"kip": 0, "konum": [0.5, 0.5], "kontrol": ["mclib", "f6"], "http": {"cevap": {"https://kasaba.example.com/odul.json": {"govde": {"odul": "minecraft:diamond"}}}}}
bravo: Kapı yalnız bir adrese açık. İlk cevabın da geldi.

`c.httpGet(adres, fonksiyon)` bir web adresini okur. Ama Mappet'in kapısı baştan **kapalıdır**: sunucu sahibi hangi sitelere gidilebileceğini yazmadan hiçbir istek çıkmaz. Bu iyi bir şeydir, yüklediğin yabancı bir script oyuncu bilgilerini istediği yere yollayamaz.

Liste Mappet panelinde değil, **McLib** panelindedir. Oyunda `0` tuşuyla açılır.

```kurulum
{"ayar": {"http_allowed_hosts": ""}, "scripts": {"odul": "function main(c)\n{\n    c.httpGet(\"https://kasaba.example.com/odul.json\", function (cevap, c2)\n    {\n        c2.getSubject().send(\"§aSitenin cevabı: §f\" + cevap.getBody());\n    });\n}\n"}}
```

```gorev
`odul` scriptini çalıştır ve hatayı oku. Sonra McLib panelinde `kasaba.example.com` adresine izin ver ve scripti yeniden çalıştır.
```

```adimlar
1. **Çalıştır**'a bas. Kırmızı hata listenin boş olduğunu söyler. **Kapat**.
2. **McLib paneli ( 0 )** düğmesine bas.
3. **Script'lerin çağırabileceği adresler** kutusuna `kasaba.example.com` yaz. Yalnız alan adı: başında `https://`, sonunda sayfa adı yok.
4. **Kapat**, sonra **Son scripti çalıştır (F6)**. Cevap yarım saniye sonra sohbete düşer.
```

```cozum
k.ayar.http_allowed_hosts = "kasaba.example.com";
yap("calistir:odul");
```

```ipucu
Kapıdaki görevli yalnız sitenin adına bakar. Adresin `https://` ile `/` arasındaki parçasını yaz.
```

```denetim
dene("Site cevap veriyor", function (d) { d.script("odul"); d.bekle(40); d.olsun(d.gordu("sitenin cevabi"), "Script çalıştı ama siteden cevap yazısı gelmedi."); });
dene("Kapı yalnız gereken adrese açık", function (d) { var l = String(d.k.ayar.http_allowed_hosts || ""); d.olsun(l.indexOf("*") < 0 && l.split(",").filter(function (x) { return x.trim(); }).length === 1, "Listede tek bir satır olmalı: kasaba.example.com. Yıldız ya da fazladan adres kapıyı gereğinden çok açar. Şimdi yazan: " + (l || "boş")); });
dene("Scripti çalıştırdın", function (d) { d.olsun(d.yapti(/^(calistir|f6):odul$|^komut:\/?mp script exec \S+ odul/), "Scriptler bölümünde odul scriptini çalıştır ya da F6'ya bas."); });
dene("İzinden sonra yeniden çalıştırdın", function (d) { var y = d.k.yapilan || [], i = y.map(function (x) { return /^(calistir|f6):odul$|^komut:\/?mp script exec \S+ odul/.test(x); }).lastIndexOf(true); d.olsun(i > y.lastIndexOf("kaydet"), "İzin tamam ama script ondan önce çalışmıştı. Şimdi yeniden çalıştır, sitenin cevabını sohbette gör."); });
```

```yanlis
k.ayar.http_allowed_hosts = "https://kasaba.example.com/odul.json";
yap("calistir:odul");
```

```yanlis
k.ayar.http_allowed_hosts = "*.kasaba.example.com";
yap("calistir:odul");
```

```yanlis
k.ayar.http_allowed_hosts = "*.example.com";
yap("calistir:odul");
```

## Cevap sonra gelir
ortam: {"konum": [0.5, 0.5], "http": {"izin": "kasaba.example.com", "cevap": {"https://kasaba.example.com/odul.json": {"govde": {"odul": "minecraft:diamond"}}}}}
bravo: Cevabı geldiği yerde kullandın. Oyun bir an bile durmadı.

**Çalıştır**'a bas. Sohbete `undefined` yazıyor. Adres doğru, cevap da geliyor. Neden?

`c.httpGet` mektubu atar ve **hemen** döner. Bir alttaki satır çalıştığında cevap daha yoldadır. Kutu boştur.

Cevap, verdiğin fonksiyona gelir. Fonksiyon iki şey alır:

- `cevap`: gelen mektup. `cevap.getBody()` içindeki yazıdır.
- `c2`: ilk olayın kopyası. Oyuncu yine `c2.getSubject()` ile alınır.

Cevabı isteyen her satır bu fonksiyonun **içinde** durur. Beklemek için döngü yazma: script bitmeden sunucu cevabı sana veremez, oyun herkes için donar.

```gorev
Ödülün adı sohbete doğru yazılsın: `Günün ödülü: minecraft:diamond`. Cevap geç gelse de çalışsın.
```

```adimlar
1. `send` satırını `httpGet` fonksiyonunun içine taşı.
2. Orada oyuncuyu `c2.getSubject()` ile al.
3. Dışarıdaki `var odul;` satırını sil, içeride tanımla.
```

```baslangic
function main(c)
{
    var odul;

    c.httpGet("https://kasaba.example.com/odul.json", function (cevap, c2)
    {
        odul = JSON.parse(cevap.getBody()).odul;
    });

    c.getSubject().send("§aGünün ödülü: §f" + odul);
}
```

```cozum
function main(c)
{
    c.httpGet("https://kasaba.example.com/odul.json", function (cevap, c2)
    {
        var odul = JSON.parse(cevap.getBody()).odul;

        c2.getSubject().send("§aGünün ödülü: §f" + odul);
    });
}
```

```ipucu
Sitedeki yazı `{"odul": "minecraft:diamond"}`. `JSON.parse` onu nesneye çevirir, `.odul` içindeki adı verir.
```

```denetim
dene("Ödül yazılıyor", function (d) { d.calistir(); d.bekle(40); d.olsun(d.gordu("minecraft:diamond"), "Sohbete sitedeki ödül yazılmalı." + (d.gordu("undefined") ? " Şimdi undefined yazıyor: satır, cevap gelmeden çalıştı." : "")); d.olsun(!d.gordu("undefined"), "Ödül geldi ama öncesinde bir de undefined yazıldı."); });
dene("Geç gelen cevap da tamam", function (d) { d.calistir(); d.bekle(100); d.olsun(d.gordu("minecraft:golden_apple"), "Bu sefer cevap 70 tick sonra geldi ve ödül değişmişti: minecraft:golden_apple. Belli bir süre beklemek yetmez, cevabı geldiği yerde kullan."); d.olsun(!d.gordu("undefined"), "Cevap gelmeden undefined yazıldı."); }, {"http": {"izin": "kasaba.example.com", "cevap": {"https://kasaba.example.com/odul.json": {"gecikme": 70, "govde": {"odul": "minecraft:golden_apple"}}}}});
```

```yanlis
function main(c)
{
    var odul = null;

    c.httpGet("https://kasaba.example.com/odul.json", function (cevap, c2)
    {
        odul = JSON.parse(cevap.getBody()).odul;
    });

    while (odul === null)
    {
    }

    c.getSubject().send("§aGünün ödülü: §f" + odul);
}
```

```yanlis
function main(c)
{
    var odul;

    c.httpGet("https://kasaba.example.com/odul.json", function (cevap, c2)
    {
        odul = JSON.parse(cevap.getBody()).odul;
    });

    c.scheduleScript(20, function (c2)
    {
        c2.getSubject().send("§aGünün ödülü: §f" + odul);
    });
}
```

```yanlis
function cevapGeldi(cevap, c2)
{
    c2.getSubject().send("§aGünün ödülü: §f" + JSON.parse(cevap.getBody()).odul);
}

function main(c)
{
    c.httpGet("https://kasaba.example.com/odul.json", cevapGeldi());
}
```

```baska
function cevapGeldi(cevap, c2)
{
    c2.getSubject().send("§aGünün ödülü: §f" + JSON.parse(cevap.getBody()).odul);
}

function main(c)
{
    c.httpGet("https://kasaba.example.com/odul.json", cevapGeldi);
}
```

## Kötü haber de cevaptır
ortam: {"konum": [0.5, 0.5], "kontrol": ["web"], "http": {"izin": "kasaba.example.com", "cevap": {"https://kasaba.example.com/odul.json": {"govde": {"odul": "minecraft:diamond"}}}}}
bravo: Sayfa yok, site kapalı, yazı bozuk: üçünde de oyuncu ne olduğunu biliyor, sebep günlükte.

**Web sunucusunu kapat** düğmesine bas, sonra **Çalıştır**'a. Script `JSON.parse` satırında hata verir, oyuncu hiçbir şey görmez.

Fonksiyonun her durumda çağrılır. Gelen dört şeyden biridir:

- **Sayfa geldi.** `isOk()` `true` döner.
- **Sayfa yok.** `getStatus()` `404`, `isOk()` `false`. `getError()` ise **boştur**: site cevap vermiştir.
- **Site kapalı ya da süre doldu.** `getStatus()` `0`, `isOk()` `false`. Sebep `getError()` içindedir.
- **Sayfa geldi ama içi bozuk.** `isOk()` yine `true` döner.

İlk üçünü `isOk()` ayırır. Dördüncüyü ayıramaz: `JSON.parse` hata verir, onu `try` / `catch` yakalar.

```gorev
Ödül okunamadığı her durumda oyuncuya `Ödül bugün öğrenilemedi.` yaz, sebebi `mappet.getLogger().warning(...)` ile günlüğe bırak. Script hata vermesin.
```

```adimlar
1. Fonksiyonun içini `try { ... } catch (e) { ... }` içine al.
2. `try` içinde önce `if (!cevap.isOk()) throw cevap.getError() || cevap.getStatus();`
3. `catch` içinde günlüğe ve oyuncuya yaz.
```

```baslangic
function main(c)
{
    c.httpGet("https://kasaba.example.com/odul.json", function (cevap, c2)
    {
        var p = c2.getSubject(),
            odul = JSON.parse(cevap.getBody()).odul;

        p.send("§aGünün ödülü: §f" + odul);
    });
}
```

```cozum
function main(c)
{
    c.httpGet("https://kasaba.example.com/odul.json", function (cevap, c2)
    {
        var p = c2.getSubject();

        try
        {
            if (!cevap.isOk()) throw cevap.getError() || cevap.getStatus();

            p.send("§aGünün ödülü: §f" + JSON.parse(cevap.getBody()).odul);
        }
        catch (e)
        {
            mappet.getLogger().warning("Günün ödülü alınamadı: " + e);
            p.send("§eÖdül bugün öğrenilemedi.");
        }
    });
}
```

```ipucu
`cevap.getError() || cevap.getStatus()` ikisinden dolu olanı verir: site kapalıysa sebebi, sayfa yoksa `404` sayısını.
```

```denetim
dene("İyi günde ödül yazıyor", function (d) { d.calistir(); d.bekle(40); d.olsun(d.gordu("minecraft:diamond") && !d.gordu("ogrenilemedi"), "Site cevap verdiğinde yalnız ödül yazmalı."); });
dene("Site kapalıyken haber veriyor", function (d) { d.webKapat(); d.calistir(); d.bekle(40); d.olsun(d.gordu("ogrenilemedi"), "Site kapalıydı, oyuncu \"Ödül bugün öğrenilemedi.\" yazısını görmeli."); d.olsun(d.kayit("warning").length > 0, "Sebep günlüğe yazılmadı."); });
dene("Sayfa silinmişse haber veriyor", function (d) { d.web("https://kasaba.example.com/odul.json", { durum: 404, govde: {} }); d.calistir(); d.bekle(40); d.olsun(!d.gordu("undefined"), "Durum 404 geldi, oyuncuya \"undefined\" yazıldı. Yalnız getError sormak yetmez, 404'te o boştur."); d.olsun(d.gordu("ogrenilemedi"), "Sayfa yoktu (404), oyuncu \"Ödül bugün öğrenilemedi.\" yazısını görmeli."); });
dene("Yazı bozuksa haber veriyor", function (d) { d.web("https://kasaba.example.com/odul.json", { govde: "<h1>Bakımdayız</h1>" }); d.calistir(); d.bekle(40); d.olsun(d.gordu("ogrenilemedi"), "Site 200 ile bir bakım sayfası yolladı, JSON değildi. Oyuncu yine haber almalı."); });
dene("Sebep günlükte okunuyor", function (d) { d.webKapat(); d.calistir(); d.bekle(40); d.olsun(!/null|undefined|true|false/.test(d.kayit("warning").join(" ")), "Site kapalıydı, günlükte \"" + d.kayit("warning").join(" ") + "\" yazıyor. Sebebi cevap.getError() verir."); d.webKapat(false); d.web("https://kasaba.example.com/odul.json", { durum: 404, govde: {} }); d.calistir(); d.bekle(40); d.olsun(/404/.test(d.kayit("warning").join(" ")), "Sayfa yoktu ama günlükte 404 yazmıyor. getError boşsa cevap.getStatus() yaz."); });
```

```yanlis
function main(c)
{
    c.httpGet("https://kasaba.example.com/odul.json", function (cevap, c2)
    {
        var p = c2.getSubject();

        if (cevap.getError())
        {
            mappet.getLogger().warning("Günün ödülü alınamadı: " + cevap.getError());
            p.send("§eÖdül bugün öğrenilemedi.");
            return;
        }

        p.send("§aGünün ödülü: §f" + JSON.parse(cevap.getBody()).odul);
    });
}
```

```yanlis
function main(c)
{
    c.httpGet("https://kasaba.example.com/odul.json", function (cevap, c2)
    {
        var p = c2.getSubject();

        if (!cevap.isOk())
        {
            mappet.getLogger().warning("Günün ödülü alınamadı: " + (cevap.getError() || cevap.getStatus()));
            p.send("§eÖdül bugün öğrenilemedi.");
            return;
        }

        p.send("§aGünün ödülü: §f" + JSON.parse(cevap.getBody()).odul);
    });
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    try
    {
        c.httpGet("https://kasaba.example.com/odul.json", function (cevap, c2)
        {
            p.send("§aGünün ödülü: §f" + JSON.parse(cevap.getBody()).odul);
        });
    }
    catch (e)
    {
        mappet.getLogger().warning("Günün ödülü alınamadı: " + e);
        p.send("§eÖdül bugün öğrenilemedi.");
    }
}
```

```baska
function oku(cevap)
{
    if (!cevap.isOk()) return null;

    try
    {
        return JSON.parse(cevap.getBody()).odul || null;
    }
    catch (e)
    {
        return null;
    }
}

function main(c)
{
    c.httpGet("https://kasaba.example.com/odul.json", function (cevap, c2)
    {
        var p = c2.getSubject(),
            odul = oku(cevap);

        if (odul)
        {
            p.send("§aGünün ödülü: §f" + odul);
            return;
        }

        mappet.getLogger().warning("Günün ödülü okunamadı, durum " + cevap.getStatus());
        p.send("§eÖdül bugün öğrenilemedi.");
    });
}
```

## Gizli adres nereye yazılır?

Bazı adreslerin kendisi anahtardır: bir sohbet kanalının duyuru adresini bilen herkes o kanala yazabilir. Arkadaşın scriptini istedi, sen de dosyayı yolladın. Adres `var ADRES = "https://..."` diye scriptin içindeydi. Sorun ne?

```secenek
- [ ] Sorun yok, script sunucuda çalışır, oyuncular göremez. :: Oyuncular göremez ama scripti açan herkes görür: yardımcın, arkadaşın, paketi indiren.
- [ ] Adres zamanla eskir. :: Eskimez, asıl sorun da budur. Sızan adres sen değiştirene kadar çalışır.
- [x] Scripti gören, paketi alan herkes o adresi kullanabilir. :: Doğru. Script yalnız "adresi defterden al" der. Adresi bir kez sunucu konsolundan deftere yazarsın, script paylaşılınca adres sende kalır.
```

## Günün ödülü
ortam: {"konum": [0.5, 0.5], "kontrol": ["fonk:yenile:Listeyi yenile", "web"], "defterGoster": true, "http": {"izin": "kasaba.example.com", "cevap": {"https://kasaba.example.com/odul.json": {"govde": {"odul": "minecraft:diamond"}}}}}
bravo: Oyuncu hiç beklemiyor. Site çökse de herkes ödülünü alıyor.

Ödülü her oyuncu için yeniden sormak iki kez yanlıştır. Oyuncu bekler. Üstelik bütün sunucuda aynı anda en çok **10 istek** olur, on birincisi hata verir.

Doğrusu işi ikiye bölmek:

- `yenile(c)` arada bir siteyi okur, ödülün adını sunucunun defterine yazar: `gunun_odulu`.
- `main(c)` siteye hiç gitmez. Defterde ne varsa onu verir, defter boşsa ekmek verir.

**Tuzak:** site çökünce deftere "ekmek" yazma. Dünkü ödül duruyorsa o daha iyidir. Bozuk cevapta deftere hiç dokunma.

```gorev
`yenile` yalnız sağlam bir cevapta `gunun_odulu` satırını yazsın, değilse günlüğe uyarı bıraksın. `main` defterdeki ödülden bir tane versin, defter boşsa `minecraft:bread` versin.
```

```adimlar
1. `yenile` içinde `isOk()` denetle, `JSON.parse` ile oku, hepsini `try` içine al.
2. `odul` gerçekten bir yazı mı diye bak: `typeof odul !== "string"` ise `throw`.
3. Sağlamsa `c2.getServer().getStates().setString("gunun_odulu", odul);`
4. `main` içinde defteri oku: `getString("gunun_odulu") || "minecraft:bread"`.
```

```baslangic
var ADRES = "https://kasaba.example.com/odul.json";

function yenile(c)
{
}

function main(c)
{
    c.httpGet(ADRES, function (cevap, c2)
    {
        var p = c2.getSubject(),
            odul = JSON.parse(cevap.getBody()).odul;

        p.giveItem(mappet.createItem(odul, 1));
        p.send("§aGünün ödülü çantanda.");
    });
}
```

```cozum
var ADRES = "https://kasaba.example.com/odul.json";

function yenile(c)
{
    c.httpGet(ADRES, function (cevap, c2)
    {
        try
        {
            if (!cevap.isOk()) throw cevap.getError() || cevap.getStatus();

            var odul = JSON.parse(cevap.getBody()).odul;

            if (typeof odul !== "string") throw "odul satırı yok";

            c2.getServer().getStates().setString("gunun_odulu", odul);
        }
        catch (e)
        {
            mappet.getLogger().warning("Günün ödülü alınamadı: " + e);
        }
    });
}

function main(c)
{
    var p = c.getSubject(),
        odul = c.getServer().getStates().getString("gunun_odulu") || "minecraft:bread";

    p.giveItem(mappet.createItem(odul, 1));
    p.send("§aGünün ödülü çantanda.");
}
```

```ipucu
Defterde olmayan bir yazı satırı boş yazı döner. Boş yazı `||` ile yedeğe düşer.
```

```ipucu
Önce oku, sonra denetle, **en son** deftere yaz. Aradaki her sorun `catch` satırına atlar ve defter olduğu gibi kalır.
```

```denetim
dene("Sitedeki ödül hemen veriliyor", function (d) { d.calistir("yenile"); d.bekle(40); d.temizle(); d.calistir(); d.olsun(d.esya("diamond") === 1, "Defterde minecraft:diamond vardı; main çalışır çalışmaz 1 elmas vermeli, şimdi çantada " + d.esya("diamond") + " var."); });
dene("main siteye gitmiyor", function (d) { d.calistir(); d.olsun(d.istekler().length === 0, "main bir web isteği attı. Yüz oyuncu tıklayınca yüz istek çıkar, on birincisi hata verir."); });
dene("Site hiç açılmadıysa ekmek", function (d) { d.webKapat(); d.calistir("yenile"); d.bekle(40); d.calistir(); d.olsun(d.esya("bread") === 1, "Site kapalıydı ve defter boştu. Oyuncu 1 ekmek almalı."); });
dene("Site çökünce son ödül kalıyor", function (d) { d.calistir("yenile"); d.bekle(40); d.webKapat(); d.calistir("yenile"); d.bekle(40); d.webKapat(false); d.web("https://kasaba.example.com/odul.json", { govde: { not: "yarın" } }); d.calistir("yenile"); d.bekle(40); d.calistir(); d.olsun(d.esya("diamond") === 1, "İlk okumada ödül elmastı, sonra site bir kez çöktü, bir kez de içinde odul olmayan bir cevap yolladı. Son bilinen ödül elmas kalmalıydı, çantada elmas yok."); });
dene("404 cevabındaki ödül sayılmıyor", function (d) { d.web("https://kasaba.example.com/odul.json", { durum: 404, govde: { odul: "minecraft:dirt" } }); d.calistir("yenile"); d.bekle(40); d.calistir(); d.olsun(d.esya("dirt") === 0 && d.esya("bread") === 1, "Site 404 dedi ama gövdesindeki yazı ödül sayıldı. Önce cevap.isOk() sor."); d.olsun(d.kayit("warning").length > 0, "Kötü cevapta günlüğe uyarı yazılmadı."); });
```

```yanlis
var ADRES = "https://kasaba.example.com/odul.json";

function yenile(c)
{
    c.httpGet(ADRES, function (cevap, c2)
    {
        var odul = "minecraft:bread";

        if (cevap.isOk()) odul = JSON.parse(cevap.getBody()).odul || odul;

        c2.getServer().getStates().setString("gunun_odulu", odul);
    });
}function main(c)
{
    var p = c.getSubject(),
        odul = c.getServer().getStates().getString("gunun_odulu") || "minecraft:bread";

    p.giveItem(mappet.createItem(odul, 1));
    p.send("§aGünün ödülü çantanda.");
}
```

```yanlis
var ADRES = "https://kasaba.example.com/odul.json";

function yenile(c)
{
    c.httpGet(ADRES, function (cevap, c2)
    {
        c2.getServer().getStates().setString("gunun_odulu", JSON.parse(cevap.getBody()).odul);
    });
}function main(c)
{
    var p = c.getSubject(),
        odul = c.getServer().getStates().getString("gunun_odulu") || "minecraft:bread";

    p.giveItem(mappet.createItem(odul, 1));
    p.send("§aGünün ödülü çantanda.");
}
```

```yanlis
var ADRES = "https://kasaba.example.com/odul.json";

function yenile(c)
{
    c.httpGet(ADRES, function (cevap, c2)
    {
        try
        {
            if (!cevap.isOk()) throw cevap.getError() || cevap.getStatus();

            var odul = JSON.parse(cevap.getBody()).odul;

            if (typeof odul !== "string") throw "odul satırı yok";

            c2.getServer().getStates().setString("gunun_odulu", odul);
        }
        catch (e)
        {
            mappet.getLogger().warning("Günün ödülü alınamadı: " + e);
        }
    });
}

function main(c)
{
    var p = c.getSubject(),
        odul = c.getServer().getStates().getString("gunun_odulu");

    p.giveItem(mappet.createItem(odul, 1));
    p.send("§aGünün ödülü çantanda.");
}
```

## Zor hali: boss düştü, herkes duysun
ortam: {"konum": [0.5, 0.5], "tetik": "oldur", "varliklar": [["zombie", 0.5, 4, {"ad": "Kara \"Pençe\""}], ["zombie", 2.5, 4, {"ad": "Buz Dişi"}], ["zombie", -1.5, 4, {"ad": "Kök Kıran"}]], "kontrol": ["web"], "defterGoster": true, "sunucuDefter": {"gizli.duyuru": "https://kasaba.example.com/duyuru/7f3a"}, "http": {"izin": "kasaba.example.com", "cevap": {"https://kasaba.example.com/duyuru/7f3a": {"durum": 204}}}}
bravo: Duyuru gitse de gitmese de ödül çantada, adres scriptin dışında, kanal da dakikada bir haberle sakin.

`c.httpPost(adres, gövde, tür, fonksiyon)` bir yere bilgi **yollar**. Boss ölünce sohbet kanalına haber gidecek. Şimdiki script gönderiyor ama dört kusuru var:

- Gizli adres scriptin içinde. Sunucunun defterinde `gizli.duyuru` satırı hazır, oradan oku.
- JSON elle yazılmış. İlk bossun adı `Kara "Pençe"`: içindeki tırnak yazıyı bozar. `JSON.stringify` bozmaz.
- Üç boss peş peşe düşerse kanal üç kez çalar. **Dakikada en çok bir** duyuru gitsin.
- Listede olmayan adres, dolu sıra, bozuk adres `httpPost` satırında **hemen** hata verir ve altındaki satırlar çalışmaz: oyuncu ödülünü alamaz.

```gorev
`duyur` fonksiyonunu düzelt. Adres sunucunun defterindeki `gizli.duyuru` satırından okunsun, JSON'u `JSON.stringify` yazsın (alanın adı yine `content`), dakikada en çok bir duyuru gitsin. Son duyurunun saatini sunucunun defterine `duyuru.son` adıyla yaz. Duyuru hangi sebeple gitmezse gitmesin oyuncu 5 elmasını alsın.
```

```adimlar
1. Adresi `getStates().getString("gizli.duyuru")` ile al; boşsa `return`.
2. `Date.now()` ile `duyuru.son` arasında 60000 milisaniyeden az varsa `return`.
3. Yeni saati **istekten önce** deftere yaz.
4. Gövdeyi `JSON.stringify({ content: yazi })` ile yap, `httpPost` çağrısını `try` içine al.
```

```baslangic
function duyur(c, yazi)
{
    c.httpPost("https://kasaba.example.com/duyuru/7f3a", '{"content": "' + yazi + '"}', "application/json", function (cevap, c2)
    {
    });
}

function main(c)
{
    var boss = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer()) return;

    duyur(c, p.getName() + " bossu devirdi: " + boss.getName());
    p.giveItem(mappet.createItem("minecraft:diamond", 5));
    p.send("§6Boss düştü, ödülün çantanda.");
}
```

```cozum
function duyur(c, yazi)
{
    var st = c.getServer().getStates(),
        adres = st.getString("gizli.duyuru"),
        simdi = Date.now();

    if (!adres || simdi - st.getNumber("duyuru.son") < 60000) return;

    st.setNumber("duyuru.son", simdi);

    try
    {
        c.httpPost(adres, JSON.stringify({ content: yazi }), "application/json", function (cevap, c2)
        {
            if (!cevap.isOk()) mappet.getLogger().warning("Duyuru gitmedi: " + (cevap.getError() || cevap.getStatus()));
        });
    }
    catch (e)
    {
        mappet.getLogger().warning("Duyuru yollanamadı: " + e);
    }
}

function main(c)
{
    var boss = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer()) return;

    duyur(c, p.getName() + " bossu devirdi: " + boss.getName());
    p.giveItem(mappet.createItem("minecraft:diamond", 5));
    p.send("§6Boss düştü, ödülün çantanda.");
}
```

```ipucu
Saati cevap gelince yazarsan, aynı anda düşen iki boss ikisi de "daha duyuru yok" görür.
```

```ipucu
Günlüğe hatayı yaz ama adresi yazma. Günlük de başkasının okuyabildiği bir yerdir.
```

```denetim
dene("Duyuru düzgün gidiyor", function (d) { d.oldur("zombie", undefined, "Kara \"Pençe\""); var l = d.istekler("POST"), v = null; d.olsun(l.length === 1, "Boss öldü, siteye " + l.length + " duyuru gitti; 1 olmalı."); try { v = JSON.parse(l[0].govde); } catch (e) { } d.olsun(v, "Giden yazı bozuk JSON: " + l[0].govde); d.olsun(String(v.content).indexOf("Kara \"Pençe\"") >= 0, "content satırında bossun adı geçmeli."); d.olsun(/json/.test(l[0].tur), "Tür application/json olmalı."); });
dene("Dakikada en çok bir", function (d) { d.oldur(); d.oldur(); d.bekle(600); d.oldur(); var n = d.istekler("POST").length; d.olsun(n === 1, "Yarım dakikada üç boss düştü ve " + n + " duyuru gitti."); d.bekle(700); d.oldur(); d.olsun(d.istekler("POST").length === 2, "Bir dakikadan fazla geçti, yeni duyuru gitmeliydi."); });
dene("Duyuru gitmese de ödül var", function (d) { d.ortam.ag.ayar.izin = ""; d.oldur(); d.olsun(d.esya("diamond") === 5, "Oyuncunun çantasında " + d.esya("diamond") + " elmas var, 5 olmalı."); });
dene("Adres scriptte yazmıyor", function (d, kod) { d.olsun(!/https?:/.test(kod.metin), "Scriptin içinde bir web adresi duruyor. Scripti paylaşınca adres de gider."); });
```

```yanlis
function duyur(c, yazi)
{
    var st = c.getServer().getStates(),
        adres = "https://kasaba.example.com/duyuru/7f3a",
        simdi = Date.now();

    if (!adres || simdi - st.getNumber("duyuru.son") < 60000) return;

    st.setNumber("duyuru.son", simdi);

    try
    {
        c.httpPost(adres, JSON.stringify({ content: yazi }), "application/json", function (cevap, c2)
        {
            if (!cevap.isOk()) mappet.getLogger().warning("Duyuru gitmedi: " + (cevap.getError() || cevap.getStatus()));
        });
    }
    catch (e)
    {
        mappet.getLogger().warning("Duyuru yollanamadı: " + e);
    }
}

function main(c)
{
    var boss = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer()) return;

    duyur(c, p.getName() + " bossu devirdi: " + boss.getName());
    p.giveItem(mappet.createItem("minecraft:diamond", 5));
    p.send("§6Boss düştü, ödülün çantanda.");
}
```

```yanlis
function duyur(c, yazi)
{
    var st = c.getServer().getStates(),
        adres = st.getString("gizli.duyuru"),
        simdi = Date.now();

    if (!adres || simdi - st.getNumber("duyuru.son") < 60000) return;

    st.setNumber("duyuru.son", simdi);

    c.httpPost(adres, JSON.stringify({ content: yazi }), "application/json", function (cevap, c2)
    {
        if (!cevap.isOk()) mappet.getLogger().warning("Duyuru gitmedi: " + (cevap.getError() || cevap.getStatus()));
    });
}

function main(c)
{
    var boss = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer()) return;

    duyur(c, p.getName() + " bossu devirdi: " + boss.getName());
    p.giveItem(mappet.createItem("minecraft:diamond", 5));
    p.send("§6Boss düştü, ödülün çantanda.");
}
```

```yanlis
function duyur(c, yazi)
{
    var st = c.getServer().getStates(),
        adres = st.getString("gizli.duyuru"),
        simdi = Date.now();

    if (!adres || simdi - st.getNumber("duyuru.son") < 60000) return;

    try
    {
        c.httpPost(adres, JSON.stringify({ content: yazi }), "application/json", function (cevap, c2)
        {
            if (cevap.isOk()) c2.getServer().getStates().setNumber("duyuru.son", simdi);
            else mappet.getLogger().warning("Duyuru gitmedi: " + (cevap.getError() || cevap.getStatus()));
        });
    }
    catch (e)
    {
        mappet.getLogger().warning("Duyuru yollanamadı: " + e);
    }
}

function main(c)
{
    var boss = c.getSubject(),
        p = c.getObject();

    if (!p || !p.isPlayer()) return;

    duyur(c, p.getName() + " bossu devirdi: " + boss.getName());
    p.giveItem(mappet.createItem("minecraft:diamond", 5));
    p.send("§6Boss düştü, ödülün çantanda.");
}
```

## Kendi oyununda yap

```liste
- `0` tuşuyla McLib panelini aç, **Mappet** ayarlarında **Scriptler** altına in :: **Script'lerin çağırabileceği adresler** oradadır. Ayrı bir sunucudaysan önce sunucunun ayarlarına geç; kendi bilgisayarındaki liste sunucuyu etkilemez.
- `yenile` fonksiyonunu **Sunucu ayarları** içinde **Sunucu: tik** tetikleyicisine bağla, **Sıklık** `12000` olsun :: 12000 tick on dakikadır. Her tick istek atma.
- Gizli adresi sunucu konsolundan bir kez yaz: `mp state set ~ gizli.duyuru https://...` :: Defter `world/mappet` klasöründedir. Script paketinde gitmez ama o klasörün yedeğini paylaşma.
- Kötü günü dene: listeden adresi sil, ödülü yine iste :: Oyuncu farkı görmemeli, uyarı **Loglar** bölümünde durmalı.
- İnternette `java.net.URL` ile yazılmış bir script bulursan çevir :: Mappet bu adı içeren scripti çalıştırmaz. Aynı iş `c.httpGet` ile üç satırdır.
```

## Son

- İstek mektuptur: `httpGet` hemen döner, cevap fonksiyona sonra gelir.
- Cevabı kullanmadan önce `isOk()`, `JSON.parse` ve beklenen satır.
- Oyuncu siteyi beklemez: site deftere, oyuncu defterden.
- Gizli adres scriptte durmaz, izin listesi dar tutulur.

Sunucun artık dışarıyla konuşuyor. Geriye onu kaybetmemek kaldı. Sıradaki derste yedeğin nerede durduğunu ve bozulan bir günü nasıl geri alacağını öğreneceksin.
