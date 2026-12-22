# Güvenli sarmalayıcı
slug: guvenli-sarmalayici
seviye: zor
bolum: Hata yönetimi
sure: 5
simge: iron_door
ozet: Hata yakalamayı her scripte yeniden yazma; bir kez yaz, her işin çevresine geçir.
hedef: Herhangi bir işi alıp onu hataya dayanıklı hale getiren tek bir fonksiyon yazacaksın.

`try` ve `catch` öğrendin. Şimdi her tetikleyicinin içine aynı sekiz satırı kopyalamak üzeresin. Dur: tekrar eden parça ortada, değişen parça **iş**. Bunu "İşi argüman olarak ver" dersinde çözmüştün.

Hedef: `var main = guvenli("market", function (c) { ... });`. İş bozulursa oyuncu nazik bir mesaj görsün, sen de günlükte nerede ne olduğunu gör.

## Sarmalayıcıyı yaz
bravo: Tek fonksiyon, bütün scriptlerine sigorta.

`guvenli(ad, is)` bir **fonksiyon döndürür**. Dönen fonksiyon işi `try` içinde çalıştırır. `main` artık o döndürülen fonksiyondur; Mappet `main` adında bir şey arar, nasıl doğduğuyla ilgilenmez.

```gorev
Dönen fonksiyon `is(c)` çalıştırsın. Hata çıkarsa oyuncuya `Bir sorun oldu, yöneticiye haber verildi.` yazsın ve günlüğe `error` olarak `[market] ` ile başlayan bir satır koysun.
```

```baslangic
function guvenli(ad, is)
{
    return function (c)
    {
        is(c);
    };
}

var main = guvenli("market", function (c)
{
    var urunler = null;

    c.getSubject().send("Ürün sayısı: " + urunler.length);
});
```

```cozum
function guvenli(ad, is)
{
    return function (c)
    {
        try
        {
            is(c);
        }
        catch (e)
        {
            c.getSubject().send("§cBir sorun oldu, yöneticiye haber verildi.");
            mappet.getLogger().error("[" + ad + "] " + e.message);
        }
    };
}

var main = guvenli("market", function (c)
{
    var urunler = null;

    c.getSubject().send("Ürün sayısı: " + urunler.length);
});
```

```ipucu
Dönen fonksiyonun içine `try { is(c); } catch (e) { ... }` yaz.
```

```denetim
dene("Oyuncu nazik mesaj görüyor", function (d) { d.calistir(); d.olsun(d.gordu("bir sorun oldu"), "Oyuncuya \"" + d.sonMesaj() + "\" yazıldı."); });
dene("Günlükte adıyla duruyor", function (d) { d.calistir(); var l = d.kayit("error"); d.olsun(l.length === 1 && l[0].indexOf("[market] ") === 0, "Günlükteki kayıt: \"" + (l[0] || "yok") + "\". [market] ile başlamalı; adı ad bilgisinden al."); d.olsun(l[0].length > 12, "Kayıtta hatanın kendisi (e.message) yok."); });
dene("Sağlam işe karışmıyor", function (d) { var n = 0, f = d.ortam.script.degisken("guvenli")("deneme", function () { n++; }); f(d.ortam.olay(d.oyuncu)); d.olsun(n === 1 && !d.sohbet().length && !d.kayit().length, "Hatasız işte mesaj ya da kayıt çıkmamalı, iş bir kez çalışmalı."); });
dene("Her işi sarıyor", function (d) { var gelen = null, o = d.ortam.olay(d.oyuncu), f = d.ortam.script.degisken("guvenli")("kapi", function (c) { gelen = c; throw new Error("bum"); }); try { f(o); } catch (e) { d.olsun(false, "guvenli ile sarılan başka bir iş bozulunca hata dışarı kaçtı. try ve catch, guvenli içindeki function (c) bloğunda durmalı."); } d.olsun(gelen === o, "is çalıştı ama c ona verilmedi. is(c) yaz."); d.olsun(d.kayit("error").some(function (k) { return k.indexOf("[kapi] ") === 0; }), "guvenli(\"kapi\", ...) bozulunca günlüğe [kapi] ile başlayan satır düşmedi. Adı ad bilgisinden al."); });
```

## Oyuncu yoksa da çalış
bravo: Sigortanın kendisi yanmıyor.

Şimdi en sinsi hata: **hata yakalayan kodun hata vermesi**. Script konsoldan ya da sunucu olayından çalışırsa `c.getSubject()` boştur. `catch` içindeki `send` patlar ve asıl hatanın yerine "null has no such function send" görürsün.

Kural: `catch` bloğu en sağlam kodundur. Önce günlüğe yaz, sonra oyuncu varsa ona söyle.

```gorev
`catch` bloğunu düzelt: önce günlük, sonra yalnızca oyuncu varsa mesaj. Kayda oyuncunun adını, yoksa `sunucu` yazısını ekle: `[market] sunucu: ...`
```

```baslangic
function guvenli(ad, is)
{
    return function (c)
    {
        try
        {
            is(c);
        }
        catch (e)
        {
            c.getSubject().send("§cBir sorun oldu, yöneticiye haber verildi.");
            mappet.getLogger().error("[" + ad + "] " + e.message);
        }
    };
}

var main = guvenli("market", function (c)
{
    var urunler = null;

    c.send("Ürün sayısı: " + urunler.length);
});
```

```cozum
function guvenli(ad, is)
{
    return function (c)
    {
        try
        {
            is(c);
        }
        catch (e)
        {
            var p = c.getSubject(),
                kim = p ? p.getName() : "sunucu";

            mappet.getLogger().error("[" + ad + "] " + kim + ": " + e.message);

            if (p && p.isPlayer()) p.send("§cBir sorun oldu, yöneticiye haber verildi.");
        }
    };
}

var main = guvenli("market", function (c)
{
    var urunler = null;

    c.send("Ürün sayısı: " + urunler.length);
});
```

```ipucu
Kısa karar: `kim = p ? p.getName() : "sunucu"`
```

```ipucu
`send` yalnız oyuncularda vardır: `if (p && p.isPlayer()) p.send(...)`
```

```denetim
dene("Konsoldan çalışınca kayıt var", function (d) { d.konsol(); var l = d.kayit("error"); d.olsun(l.length === 1 && /\[market\] sunucu: /.test(l[0]), "Günlükteki kayıt: \"" + (l[0] || "yok") + "\""); });
dene("Oyuncuyla adı yazıyor", function (d) { d.calistir(); var l = d.kayit("error"); d.olsun(l.length === 1 && l[0].indexOf(d.oyuncu.getName()) > 0, "Kayıtta oyuncunun adı yok: \"" + (l[0] || "yok") + "\""); d.olsun(d.gordu("bir sorun oldu"), "Oyuncuya mesaj gitmedi."); });
dene("İnek tetikleyince de sağlam", function (d) { d.varlikla("cow"); d.olsun(d.kayit("error").length === 1, "Özne bir inekken kayıt düşmedi."); });
dene("Önce günlük, sonra mesaj", function (d) { d.calistir(); var s = d.ortam.olaylar.map(function (e) { return e.t; }); d.olsun(s.indexOf("kayit") < s.indexOf("sohbet"), "Mesaj günlükten önce gitti. Mesaj bozulursa kayıt hiç yazılmaz: önce mappet.getLogger().error(...)."); });
```

## Sonraya bıraktığın iş
ortam: {"kontrol": ["ilerlet"]}
bravo: Zamanlanmış iş de sigortalı. Artık hiçbir hata sessizce kaybolmuyor.

`try` yalnızca **o an** çalışan satırları korur. `scheduleScript` ile kurduğun iş üç saniye sonra çalışır; o sırada `try` bloğu çoktan bitmiştir.

Neyse ki sarmalayıcı bir fonksiyon verir ve zamanlayıcı da bir fonksiyon ister. İkisi birbirine geçer.

```gorev
İkinci iş 40 tick sonra bozuluyor ve oyuncu hiçbir şey duymuyor. Zamanlanan fonksiyonu da `guvenli("market-odul", ...)` ile sar.
```

```baslangic
function guvenli(ad, is)
{
    return function (c)
    {
        try
        {
            is(c);
        }
        catch (e)
        {
            var p = c.getSubject();

            mappet.getLogger().error("[" + ad + "] " + e.message);

            if (p && p.isPlayer()) p.send("§cBir sorun oldu, yöneticiye haber verildi.");
        }
    };
}

var main = guvenli("market", function (c)
{
    c.getSubject().send("§eÖdülün hazırlanıyor...");

    c.scheduleScript(40, function (c2)
    {
        var odul = null;

        c2.getSubject().giveItem(mappet.createItem(odul.id, 1));
    });
});
```

```cozum
function guvenli(ad, is)
{
    return function (c)
    {
        try
        {
            is(c);
        }
        catch (e)
        {
            var p = c.getSubject();

            mappet.getLogger().error("[" + ad + "] " + e.message);

            if (p && p.isPlayer()) p.send("§cBir sorun oldu, yöneticiye haber verildi.");
        }
    };
}

var main = guvenli("market", function (c)
{
    c.getSubject().send("§eÖdülün hazırlanıyor...");

    c.scheduleScript(40, guvenli("market-odul", function (c2)
    {
        var odul = null;

        c2.getSubject().giveItem(mappet.createItem(odul.id, 1));
    }));
});
```

```ipucu
`function (c2) { ... }` kısmının tamamını `guvenli("market-odul", ...)` içine al. Parantezleri say: sonda `}));` olur.
```

```denetim
dene("Zamanlanan hata yakalanıyor", function (d) { d.calistir(); d.bekle(50); var l = d.kayit("error"); d.olsun(l.length === 1 && /\[market-odul\]/.test(l[0]), "Günlükteki kayıt: \"" + (l[0] || "yok") + "\""); d.olsun(d.gordu("bir sorun oldu"), "Oyuncu hâlâ bir şey duymadı."); });
```

## Son

- `guvenli(ad, is)`: bir kez yaz, her tetikleyicinin çevresine geçir.
- `catch` bloğu en sağlam kodun: önce günlük, sonra oyuncu varsa mesaj.
- Zamanlanan iş ayrı bir çalışmadır, ayrı sarılır.

Oyuncuya hatanın kendisini gösterme. `java.lang.NullPointerException` ona bir şey söylemez, kötü niyetliye ise sistemin hakkında ipucu verir.
