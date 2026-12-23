# Athena menüsü ve yedeği
slug: athena-menu
seviye: zor
bolum: Athena UI
sure: 14
simge: lever
ozet: Kaydırıcı, düğme, bağlantı ve kapanış haberleri; Athena'sı olana tuval, olmayana aynı işi yapan panel.
hedef: Tuvalden gelen haberleri okuyacak, ekranı kapatmadan güncelleyecek ve iki menüyü tek iş koduyla çalıştıracaksın.

Tuval hazır, şimdi dinleme zamanı. Oyuncu bir şeye dokununca tuval sunucuya kısa bir haber yollar.

Haberi **kapı zili** gibi düşün. Zil sana üç şey söylüyor: hangi kapı (`id`), nasıl çalındı (`kind`) ve kaydırıcıysa kaçta durdu (`value`). Ne yapacağına sen karar verirsin.

## Zil çalınca
ortam: {"athena": true}
bravo: Dört çeşit haber var ve artık dördünü de tanıyorsun.

Tuvalde bir kaydırıcı, iki düğme ve bir bağlantı var. Haberler `handler` fonksiyonuna gelir, içindekini `c.getValue` ile okursun:

| Ad | İçinde ne var |
|---|---|
| `"id"` | Dokunulan öğenin id'si. Kapanışta boştur. |
| `"kind"` | `button`, `slider`, `link` ya da `close` |
| `"value"` | Kaydırıcının sayısı. Ötekilerde 0. |

Bağlantı (`link`) ilginçtir: basınca yazdığın metin **oyuncunun ağzından** sohbete düşer. `/` ile başlarsa komut olarak, oyuncunun kendi yetkisiyle çalışır.

`p.getAthenaUI()` açık tuvali verir. `close()` onu kapatır.

```gorev
1. Her haberde sohbete `kind`, `id` ve `value` yaz: `slider ses 40` gibi.
2. **Kapat** düğmesi tuvali kapatsın.
3. Çalıştır, hepsine dokun, sonra Esc'e bas. Gelen satırlara bak.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("ayar").title("Ayarlar").size(240, 104);

    ui.slider("ses", 20, 14, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 40, 95, 20);
    ui.button("kapat", "Kapat", 125, 40, 95, 20).primary();
    ui.link("yardim", "Yardım iste", "Ayarlarda takıldım, biri baksın!", 20, 78);

    p.openAthenaUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("ayar").title("Ayarlar").size(240, 104);

    ui.slider("ses", 20, 14, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 40, 95, 20);
    ui.button("kapat", "Kapat", 125, 40, 95, 20).primary();
    ui.link("yardim", "Yardım iste", "Ayarlarda takıldım, biri baksın!", 20, 78);

    p.openAthenaUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var id = String(c.getValue("id")), tur = String(c.getValue("kind"));

    p.send("§e" + tur + " §f" + id + " §7" + c.getValue("value"));

    if (id === "kapat")
    {
        p.getAthenaUI().close();
    }
}
```

```baska
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("ayar").title("Ayarlar").size(240, 104);

    ui.slider("ses", 20, 14, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 40, 95, 20);
    ui.button("kapat", "Kapat", 125, 40, 95, 20).primary();
    ui.link("yardim", "Yardım iste", "Ayarlarda takıldım, biri baksın!", 20, 78);

    p.openAthenaUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var ui = p.getAthenaUI();

    p.send(ui.getKind() + " " + ui.getLast() + " " + ui.getValue());

    if (ui.getLast() === "kapat")
    {
        p.closeAthenaUI();
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("ayar").title("Ayarlar").size(240, 104);

    ui.slider("ses", 20, 14, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 40, 95, 20);
    ui.button("kapat", "Kapat", 125, 40, 95, 20).primary();
    ui.link("yardim", "Yardım iste", "Ayarlarda takıldım, biri baksın!", 20, 78);

    p.openAthenaUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var id = String(p.getUIContext().getLast()), tur = String(c.getValue("kind"));

    p.send("§e" + tur + " §f" + id + " §7" + c.getValue("value"));

    if (id === "kapat")
    {
        p.getAthenaUI().close();
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("ayar").title("Ayarlar").size(240, 104);

    ui.slider("ses", 20, 14, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 40, 95, 20);
    ui.button("kapat", "Kapat", 125, 40, 95, 20).primary();
    ui.link("yardim", "Yardım iste", "Ayarlarda takıldım, biri baksın!", 20, 78);

    p.openAthenaUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var id = String(c.getValue("id")), tur = String(c.getValue("type"));

    p.send("§e" + tur + " §f" + id + " §7" + c.getValue("value"));

    if (id === "kapat")
    {
        p.getAthenaUI().close();
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("ayar").title("Ayarlar").size(240, 104);

    ui.slider("ses", 20, 14, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 40, 95, 20);
    ui.button("kapat", "Kapat", 125, 40, 95, 20).primary();
    ui.link("yardim", "Yardım iste", "Ayarlarda takıldım, biri baksın!", 20, 78);

    p.openAthenaUI(ui);
}

function handler(c)
{
    var p = c.getSubject();
    var id = String(c.getValue("id")), tur = String(c.getValue("kind"));

    p.send("§e" + tur + " §f" + id + " §7" + c.getValue("value"));

    if (id === "Kapat")
    {
        p.getAthenaUI().close();
    }
}
```

```ipucu
Önce kutulara al: `var id = String(c.getValue("id"));` Sonra tek satırda yaz: `p.send(tur + " " + id + " " + c.getValue("value"));` Kapatmak: `p.getAthenaUI().close();`
```

```denetim
dene("Düğme ve kaydırıcı haberi", function (d) { d.calistir(); d.tuvalBas("dene"); d.olsun(d.gordu("button dene 0"), "Sesi dene'ye basıldı. \"button dene 0\" yazmalıydı, " + (d.sonMesaj() ? "\"" + d.sonMesaj() + "\" yazdı." : "hiçbir şey yazmadı.")); d.tuvalKaydir("ses", 40); d.olsun(d.gordu("slider ses 40"), "Kaydırıcı 40'a çekildi. \"slider ses 40\" yazmalıydı, \"" + d.sonMesaj() + "\" yazdı."); });
dene("Bağlantı ve Esc haberi", function (d) { d.calistir(); d.tuvalBas("yardim"); d.olsun(d.gordu("link yardim"), "Bağlantıya basıldı. \"link yardim\" yazmalıydı, \"" + d.sonMesaj() + "\" yazdı."); d.tuvalKapat(); d.olsun(d.gordu("close"), "Esc'e basıldı. \"close\" yazmalıydı, \"" + d.sonMesaj() + "\" yazdı."); });
dene("Kapat düğmesi kapatıyor", function (d) { d.calistir(); d.tuvalBas("kapat"); d.olsun(!d.tuval(), "Kapat'a basıldı, tuval hâlâ açık. Düğmenin id'si \"kapat\", küçük harfle."); });
```

## Yüzde anında değişsin
ortam: {"athena": true, "defterGoster": true, "kontrol": [["athenaPaket", "Hileli: ses 9999", "slider", "ses", 9999]]}
bravo: Tuval açık kaldı, yalnız bir satırı değişti. Hileli paket de yüzde yüzde takıldı.

Kaydırıcı sürüklenirken üstündeki yazı da değişsin. Tuvali yeniden açmana gerek yok, id'si olan öğeyi yerinde değiştirirsin:

- `ui.text("sesYazi", "Ses: %40")` yazıyı,
- `ui.color("sesYazi", "red")` rengi,
- `ui.value("ses", 40)` kaydırıcının yerini değiştirir.

> Tuzak: Sürüklerken haber **yağar**, saniyede birkaç tane. Orada sohbete yazma, ses çalma. Tuvali de yeniden açma: oyuncunun elindeki kaydırıcı uçar.

Asıl işi `ayarla(p, ad, deger)` yapar: sayıyı deftere yazar ve yazdığını geri verir. **Hileli** düğmesine bas ve deftere bak. Kaydırıcı 100'de bitiyor ama 9999 yazıldı. Demek ki sayıyı sunucuda da sınırlamak gerek.

```gorev
1. `ayarla` sayıyı yuvarlasın ve 0 ile 100 arasında tutsun.
2. Kaydırıcı değişince `ayarla`yı çağır, dönen sayıyla yazıyı `Ses: %40` gibi güncelle. Ses 0 ise `red`, değilse `green`.
```

```baslangic
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("ayar").title("Ayarlar").size(240, 90);

    ui.label("sesYazi", "Ses: %50", 20, 8).color("green");
    ui.slider("ses", 20, 22, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 52, 95, 20);
    ui.button("kapat", "Kapat", 125, 52, 95, 20).primary();

    p.openAthenaUI(ui);
}

function ayarla(p, ad, deger)
{
    var n = Number(deger);

    p.getStates().setNumber("ayar_" + ad, n);

    return n;
}

function handler(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var id = String(c.getValue("id")), tur = String(c.getValue("kind"));

    if (tur === "slider" && id === "ses")
    {
        ayarla(p, "ses", c.getValue("value"));
    }

    if (tur === "button" && id === "dene")
    {
        p.playStaticSound("minecraft:block.note.pling", p.getStates().getNumber("ayar_ses") / 100, 1);
    }

    if (tur === "button" && id === "kapat")
    {
        ui.close();
    }
}
```

```cozum
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("ayar").title("Ayarlar").size(240, 90);

    ui.label("sesYazi", "Ses: %50", 20, 8).color("green");
    ui.slider("ses", 20, 22, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 52, 95, 20);
    ui.button("kapat", "Kapat", 125, 52, 95, 20).primary();

    p.openAthenaUI(ui);
}

function ayarla(p, ad, deger)
{
    var n = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));

    p.getStates().setNumber("ayar_" + ad, n);

    return n;
}

function handler(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var id = String(c.getValue("id")), tur = String(c.getValue("kind"));

    if (tur === "slider" && id === "ses")
    {
        var yuzde = ayarla(p, "ses", c.getValue("value"));

        ui.text("sesYazi", "Ses: %" + yuzde);
        ui.color("sesYazi", yuzde === 0 ? "red" : "green");
    }

    if (tur === "button" && id === "dene")
    {
        p.playStaticSound("minecraft:block.note.pling", p.getStates().getNumber("ayar_ses") / 100, 1);
    }

    if (tur === "button" && id === "kapat")
    {
        ui.close();
    }
}
```

```baska
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("ayar").title("Ayarlar").size(240, 90);

    ui.label("sesYazi", "Ses: %50", 20, 8).color("green");
    ui.slider("ses", 20, 22, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 52, 95, 20);
    ui.button("kapat", "Kapat", 125, 52, 95, 20).primary();

    p.openAthenaUI(ui);
}

function ayarla(p, ad, deger)
{
    var n = Math.round(Number(deger) || 0);

    if (n < 0)
    {
        n = 0;
    }
    else if (n > 100)
    {
        n = 100;
    }

    p.getStates().setNumber("ayar_" + ad, n);

    return n;
}

function handler(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var id = String(c.getValue("id")), tur = String(c.getValue("kind"));

    if (tur === "slider" && id === "ses")
    {
        var yuzde = ayarla(p, "ses", c.getValue("value"));

        ui.text("sesYazi", "Ses: %" + yuzde);

        if (yuzde === 0)
        {
            ui.color("sesYazi", "red");
        }
        else
        {
            ui.color("sesYazi", "green");
        }
    }

    if (tur === "button" && id === "dene")
    {
        p.playStaticSound("minecraft:block.note.pling", p.getStates().getNumber("ayar_ses") / 100, 1);
    }

    if (tur === "button" && id === "kapat")
    {
        ui.close();
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("ayar").title("Ayarlar").size(240, 90);

    ui.label("sesYazi", "Ses: %50", 20, 8).color("green");
    ui.slider("ses", 20, 22, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 52, 95, 20);
    ui.button("kapat", "Kapat", 125, 52, 95, 20).primary();

    p.openAthenaUI(ui);
}

function ayarla(p, ad, deger)
{
    var n = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));

    p.getStates().setNumber("ayar_" + ad, n);

    return n;
}

function handler(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var id = String(c.getValue("id")), tur = String(c.getValue("kind"));

    if (tur === "slider" && id === "ses")
    {
        ayarla(p, "ses", c.getValue("value"));
        main(c);
    }

    if (tur === "button" && id === "dene")
    {
        p.playStaticSound("minecraft:block.note.pling", p.getStates().getNumber("ayar_ses") / 100, 1);
    }

    if (tur === "button" && id === "kapat")
    {
        ui.close();
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("ayar").title("Ayarlar").size(240, 90);

    ui.label("sesYazi", "Ses: %50", 20, 8).color("green");
    ui.slider("ses", 20, 22, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 52, 95, 20);
    ui.button("kapat", "Kapat", 125, 52, 95, 20).primary();

    p.openAthenaUI(ui);
}

function ayarla(p, ad, deger)
{
    var n = Math.round(Number(deger) || 0);

    p.getStates().setNumber("ayar_" + ad, n);

    return n;
}

function handler(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var id = String(c.getValue("id")), tur = String(c.getValue("kind"));

    if (tur === "slider" && id === "ses")
    {
        var yuzde = ayarla(p, "ses", c.getValue("value"));

        ui.text("sesYazi", "Ses: %" + yuzde);
        ui.color("sesYazi", yuzde === 0 ? "red" : "green");
    }

    if (tur === "button" && id === "dene")
    {
        p.playStaticSound("minecraft:block.note.pling", p.getStates().getNumber("ayar_ses") / 100, 1);
    }

    if (tur === "button" && id === "kapat")
    {
        ui.close();
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("ayar").title("Ayarlar").size(240, 90);

    ui.label("sesYazi", "Ses: %50", 20, 8).color("green");
    ui.slider("ses", 20, 22, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 52, 95, 20);
    ui.button("kapat", "Kapat", 125, 52, 95, 20).primary();

    p.openAthenaUI(ui);
}

function ayarla(p, ad, deger)
{
    var n = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));

    p.getStates().setNumber("ayar_" + ad, n);

    return n;
}

function handler(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var id = String(c.getValue("id")), tur = String(c.getValue("kind"));

    if (tur === "slider" && id === "ses")
    {
        var yuzde = ayarla(p, "ses", c.getValue("value"));

        ui.text("ses", "Ses: %" + yuzde);
        ui.color("sesYazi", yuzde === 0 ? "red" : "green");
    }

    if (tur === "button" && id === "dene")
    {
        p.playStaticSound("minecraft:block.note.pling", p.getStates().getNumber("ayar_ses") / 100, 1);
    }

    if (tur === "button" && id === "kapat")
    {
        ui.close();
    }
}
```

```yanlis
function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        p.send("§cBu menü Athena UI ister.");
        return;
    }

    var ui = mappet.createAthenaUI(c, "handler").id("ayar").title("Ayarlar").size(240, 90);

    ui.label("sesYazi", "Ses: %50", 20, 8).color("green");
    ui.slider("ses", 20, 22, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 52, 95, 20);
    ui.button("kapat", "Kapat", 125, 52, 95, 20).primary();

    p.openAthenaUI(ui);
}

function ayarla(p, ad, deger)
{
    var n = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));

    p.getStates().setNumber("ayar_" + ad, n);

    return n;
}

function handler(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var id = String(c.getValue("id")), tur = String(c.getValue("kind"));

    if (tur === "slider" && id === "ses")
    {
        var yuzde = ayarla(p, "ses", c.getValue("value"));

        ui.text("sesYazi", "Ses: %" + yuzde);
        if (yuzde === 0)
        {
            ui.color("sesYazi", "red");
        }
    }

    if (tur === "button" && id === "dene")
    {
        p.playStaticSound("minecraft:block.note.pling", p.getStates().getNumber("ayar_ses") / 100, 1);
    }

    if (tur === "button" && id === "kapat")
    {
        ui.close();
    }
}
```

```ipucu
Sınırlama tek satır: `Math.max(0, Math.min(100, Math.round(Number(deger) || 0)))`. İçteki `min` yukarıdan, dıştaki `max` aşağıdan keser. Handler'da dönen sayıyı kullan: `var yuzde = ayarla(p, "ses", c.getValue("value"));`
```

```denetim
function yazi(d) { return d.acikTuval().bul("sesYazi"); }
dene("Yazı kaydırıcıyı izliyor", function (d) { d.calistir(); var no = d.acikTuval().no; d.tuvalKaydir("ses", 40); d.olsun(yazi(d).yazi === "Ses: %40", "Kaydırıcı 40'ta ama üstünde \"" + yazi(d).yazi + "\" yazıyor."); d.olsun(d.acikTuval().no === no, "Kaydırınca tuval baştan açıldı. Oyuncu sürüklerken kaydırıcı elinden kaçar."); });
dene("Sıfırda kırmızı, sonra yine yeşil", function (d) { d.calistir(); d.tuvalKaydir("ses", 0); d.olsun(yazi(d).yazi === "Ses: %0" && yazi(d).renk === "red", "Ses 0 iken yazı \"" + yazi(d).yazi + "\", rengi " + yazi(d).renk + ". Kırmızı olmalıydı."); d.tuvalKaydir("ses", 25); d.olsun(yazi(d).renk === "green", "Ses yeniden 25 oldu ama yazı " + yazi(d).renk + " kaldı."); });
dene("Hileli sayı sınırda kalıyor", function (d) { d.calistir(); d.tuvalPaket("slider", "ses", 9999); var n = d.oyuncu.getStates().getNumber("ayar_ses"); d.olsun(n === 100, "9999 yollandı, deftere " + n + " yazıldı. En çok 100 olmalıydı."); d.tuvalPaket("slider", "ses", -50); n = d.oyuncu.getStates().getNumber("ayar_ses"); d.olsun(n === 0, "-50 yollandı, deftere " + n + " yazıldı. En az 0 olmalıydı."); });
dene("Kesirli sayı yuvarlanıyor", function (d) { d.calistir(); d.tuvalPaket("slider", "ses", 39.6); d.olsun(yazi(d).yazi === "Ses: %40" && d.oyuncu.getStates().getNumber("ayar_ses") === 40, "Kaydırıcı 39.6 yolladı, yazı \"" + yazi(d).yazi + "\" oldu. Math.round ile yuvarla."); });
```

## Neden bir daha denetledik?
bravo: Ekrandaki sınır oyuncuya yardım eder, sunucudaki sınır seni korur.

Kaydırıcıyı `0, 100` diye kurdun. Ekranda 100'ün ötesine geçilmiyor. Yine de `ayarla` sayıyı baştan sınırlıyor.

Kaydırıcının değeri neden sunucuda yeniden denetlenir?

```secenek
- [ ] Kaydırıcı bazen 101 yollar :: Kaydırıcı kurduğun aralığın dışına çıkmaz. Sorun kaydırıcı değil, onu taklit eden.
- [ ] Sayı yolda bozulabilir :: Paket ya sağlam gelir ya hiç gelmez.
- [x] İstemciden gelen her bilgi değiştirilmiş olabilir :: Hileli bir istemci tuvali hiç açmadan istediği sayıyı yollar. Sınırı bilen yer sunucu olmalı.
- [ ] `step(5)` kullanınca gerekir :: Adım yalnız ekranda işler, güvenlikle ilgisi yok.
```

## Tuvali olmayana aynı menü
ortam: {"defterGoster": true, "kontrol": ["athena"]}
bravo: İki yüz, tek beyin. Yarın sınırı değiştirirsen tek satır değişir.

Athena'sı olmayan oyuncuya da ayar menüsü gerek. Ona bildiğin Mappet panelini açacaksın. Buna **yedek menü** denir.

Bu kodda biri yedeği yazmaya başlamış ve ses kaydetmeyi **oraya da kopyalamış**. Kopya eski kalmış: başka ada yazıyor, sınır da yok.

> Tuzak: Aynı işi iki menüye ayrı ayrı yazarsan biri düzelir, öteki eski kalır. İşi fonksiyona koy, menüler yalnız onu çağırsın.

`tuvalden` kaydırıcıdan, `yedekten` sayı kutusundan haber alır. İkisi de `ayarla` ve `cal` çağırmalı.

```gorev
1. `main`: Athena varsa `tuval(c, p)`, yoksa `yedek(c, p)`.
2. `yedekten`: kopyayı sil, `ayarla`yı çağır. Dönen sayıyla `sesYazi` etiketini yenile.
3. Yedekteki **Sesi dene** düğmesi `cal(p)` çağırsın.
4. **Athena UI** düğmesiyle iki menüyü de aç, dene.
```

```baslangic
// İş: iki menü de bunları çağırır
function ayarla(p, ad, deger)
{
    var n = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));

    p.getStates().setNumber("ayar_" + ad, n);

    return n;
}

function cal(p)
{
    p.playStaticSound("minecraft:block.note.pling", p.getStates().getNumber("ayar_ses") / 100, 1);
}

function sesYazisi(n)
{
    return "Ses: %" + n;
}

function main(c)
{
    var p = c.getSubject();

    tuval(c, p);
}

// Athena tuvali
function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "tuvalden").id("ayar").title("Ayarlar").size(240, 90);

    ui.label("sesYazi", sesYazisi(50), 20, 8);
    ui.slider("ses", 20, 22, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 52, 95, 20);
    ui.button("kapat", "Kapat", 125, 52, 95, 20).primary();

    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var id = String(c.getValue("id")), tur = String(c.getValue("kind"));

    if (tur === "slider" && id === "ses")
    {
        ui.text("sesYazi", sesYazisi(ayarla(p, "ses", c.getValue("value"))));
    }

    if (tur === "button" && id === "dene")
    {
        cal(p);
    }

    if (tur === "button" && id === "kapat")
    {
        ui.close();
    }
}

// Yedek: Mappet paneli
function yedek(c, p)
{
    var ui = mappet.createUI(c, "yedekten").background();
    var kutu = ui.column(6);

    kutu.getCurrent().rxy(0.5, 0.5).wh(160, 80).anchor(0.5);
    kutu.label("§lAyarlar").h(14).labelAnchor(0.5, 0);
    kutu.label(sesYazisi(50)).id("sesYazi").h(10);
    kutu.trackpad(50).id("ses").limit(0, 100, true).h(20);
    kutu.button("Sesi dene").id("dene").h(20);

    p.openUI(ui);
}

function yedekten(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    if (son === "ses")
    {
        // tuvalden kopyalandı
        p.getStates().setNumber("ses", ctx.getData().getInt("ses"));
    }
}
```

```cozum
// İş: iki menü de bunları çağırır
function ayarla(p, ad, deger)
{
    var n = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));

    p.getStates().setNumber("ayar_" + ad, n);

    return n;
}

function cal(p)
{
    p.playStaticSound("minecraft:block.note.pling", p.getStates().getNumber("ayar_ses") / 100, 1);
}

function sesYazisi(n)
{
    return "Ses: %" + n;
}

function main(c)
{
    var p = c.getSubject();

    if (p.hasAthenaUI())
    {
        tuval(c, p);
    }
    else
    {
        yedek(c, p);
    }
}

// Athena tuvali
function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "tuvalden").id("ayar").title("Ayarlar").size(240, 90);

    ui.label("sesYazi", sesYazisi(50), 20, 8);
    ui.slider("ses", 20, 22, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 52, 95, 20);
    ui.button("kapat", "Kapat", 125, 52, 95, 20).primary();

    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var id = String(c.getValue("id")), tur = String(c.getValue("kind"));

    if (tur === "slider" && id === "ses")
    {
        ui.text("sesYazi", sesYazisi(ayarla(p, "ses", c.getValue("value"))));
    }

    if (tur === "button" && id === "dene")
    {
        cal(p);
    }

    if (tur === "button" && id === "kapat")
    {
        ui.close();
    }
}

// Yedek: Mappet paneli
function yedek(c, p)
{
    var ui = mappet.createUI(c, "yedekten").background();
    var kutu = ui.column(6);

    kutu.getCurrent().rxy(0.5, 0.5).wh(160, 80).anchor(0.5);
    kutu.label("§lAyarlar").h(14).labelAnchor(0.5, 0);
    kutu.label(sesYazisi(50)).id("sesYazi").h(10);
    kutu.trackpad(50).id("ses").limit(0, 100, true).h(20);
    kutu.button("Sesi dene").id("dene").h(20);

    p.openUI(ui);
}

function yedekten(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    if (son === "ses")
    {
        ctx.get("sesYazi").label(sesYazisi(ayarla(p, "ses", ctx.getData().getInt("ses"))));
    }

    if (son === "dene")
    {
        cal(p);
    }
}
```

```baska
// İş: iki menü de bunları çağırır
function ayarla(p, ad, deger)
{
    var n = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));

    p.getStates().setNumber("ayar_" + ad, n);

    return n;
}

function cal(p)
{
    p.playStaticSound("minecraft:block.note.pling", p.getStates().getNumber("ayar_ses") / 100, 1);
}

function sesYazisi(n)
{
    return "Ses: %" + n;
}

function main(c)
{
    var p = c.getSubject();

    if (!p.hasAthenaUI())
    {
        yedek(c, p);
        return;
    }

    tuval(c, p);
}

// Athena tuvali
function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "tuvalden").id("ayar").title("Ayarlar").size(240, 90);

    ui.label("sesYazi", sesYazisi(50), 20, 8);
    ui.slider("ses", 20, 22, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 52, 95, 20);
    ui.button("kapat", "Kapat", 125, 52, 95, 20).primary();

    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var id = String(c.getValue("id")), tur = String(c.getValue("kind"));

    if (tur === "slider" && id === "ses")
    {
        ui.text("sesYazi", sesYazisi(ayarla(p, "ses", c.getValue("value"))));
    }

    if (tur === "button" && id === "dene")
    {
        cal(p);
    }

    if (tur === "button" && id === "kapat")
    {
        ui.close();
    }
}

// Yedek: Mappet paneli
function yedek(c, p)
{
    var ui = mappet.createUI(c, "yedekten").background();
    var kutu = ui.column(6);

    kutu.getCurrent().rxy(0.5, 0.5).wh(160, 80).anchor(0.5);
    kutu.label("§lAyarlar").h(14).labelAnchor(0.5, 0);
    kutu.label(sesYazisi(50)).id("sesYazi").h(10);
    kutu.trackpad(50).id("ses").limit(0, 100, true).h(20);
    kutu.button("Sesi dene").id("dene").h(20);

    p.openUI(ui);
}

function yedekten(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    if (son === "ses")
    {
        var n = ayarla(p, "ses", ctx.getData().getInt("ses"));

        ctx.get("sesYazi").label(sesYazisi(n));
    }

    if (son === "dene")
    {
        cal(p);
    }
}
```

```yanlis
// İş: iki menü de bunları çağırır
function ayarla(p, ad, deger)
{
    var n = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));

    p.getStates().setNumber("ayar_" + ad, n);

    return n;
}

function cal(p)
{
    p.playStaticSound("minecraft:block.note.pling", p.getStates().getNumber("ayar_ses") / 100, 1);
}

function sesYazisi(n)
{
    return "Ses: %" + n;
}

function main(c)
{
    var p = c.getSubject();

    if (p.hasAthenaUI())
    {
        tuval(c, p);
    }
    else
    {
        yedek(c, p);
    }
}

// Athena tuvali
function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "tuvalden").id("ayar").title("Ayarlar").size(240, 90);

    ui.label("sesYazi", sesYazisi(50), 20, 8);
    ui.slider("ses", 20, 22, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 52, 95, 20);
    ui.button("kapat", "Kapat", 125, 52, 95, 20).primary();

    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var id = String(c.getValue("id")), tur = String(c.getValue("kind"));

    if (tur === "slider" && id === "ses")
    {
        ui.text("sesYazi", sesYazisi(ayarla(p, "ses", c.getValue("value"))));
    }

    if (tur === "button" && id === "dene")
    {
        cal(p);
    }

    if (tur === "button" && id === "kapat")
    {
        ui.close();
    }
}

// Yedek: Mappet paneli
function yedek(c, p)
{
    var ui = mappet.createUI(c, "yedekten").background();
    var kutu = ui.column(6);

    kutu.getCurrent().rxy(0.5, 0.5).wh(160, 80).anchor(0.5);
    kutu.label("§lAyarlar").h(14).labelAnchor(0.5, 0);
    kutu.label(sesYazisi(50)).id("sesYazi").h(10);
    kutu.trackpad(50).id("ses").limit(0, 100, true).h(20);
    kutu.button("Sesi dene").id("dene").h(20);

    p.openUI(ui);
}

function yedekten(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    if (son === "ses")
    {
        p.getStates().setNumber("ses", ctx.getData().getInt("ses"));
        ctx.get("sesYazi").label(sesYazisi(ctx.getData().getInt("ses")));
    }

    if (son === "dene")
    {
        cal(p);
    }
}
```

```yanlis
// İş: iki menü de bunları çağırır
function ayarla(p, ad, deger)
{
    var n = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));

    p.getStates().setNumber("ayar_" + ad, n);

    return n;
}

function cal(p)
{
    p.playStaticSound("minecraft:block.note.pling", p.getStates().getNumber("ayar_ses") / 100, 1);
}

function sesYazisi(n)
{
    return "Ses: %" + n;
}

function main(c)
{
    var p = c.getSubject();

    if (p.hasAthenaUI())
    {
        tuval(c, p);
    }
    else
    {
        yedek(c, p);
    }
}

// Athena tuvali
function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "tuvalden").id("ayar").title("Ayarlar").size(240, 90);

    ui.label("sesYazi", sesYazisi(50), 20, 8);
    ui.slider("ses", 20, 22, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 52, 95, 20);
    ui.button("kapat", "Kapat", 125, 52, 95, 20).primary();

    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var id = String(c.getValue("id")), tur = String(c.getValue("kind"));

    if (tur === "slider" && id === "ses")
    {
        ui.text("sesYazi", sesYazisi(ayarla(p, "ses", c.getValue("value"))));
    }

    if (tur === "button" && id === "dene")
    {
        cal(p);
    }

    if (tur === "button" && id === "kapat")
    {
        ui.close();
    }
}

// Yedek: Mappet paneli
function yedek(c, p)
{
    var ui = mappet.createUI(c, "yedekten").background();
    var kutu = ui.column(6);

    kutu.getCurrent().rxy(0.5, 0.5).wh(160, 80).anchor(0.5);
    kutu.label("§lAyarlar").h(14).labelAnchor(0.5, 0);
    kutu.label(sesYazisi(50)).id("sesYazi").h(10);
    kutu.trackpad(50).id("ses").limit(0, 100, true).h(20);
    kutu.button("Sesi dene").id("dene").h(20);

    p.openUI(ui);
}

function yedekten(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    if (son === "ses")
    {
        p.getStates().setNumber("ayar_ses", ctx.getData().getInt("ses"));
        ctx.get("sesYazi").label(sesYazisi(ctx.getData().getInt("ses")));
    }

    if (son === "dene")
    {
        cal(p);
    }
}
```

```yanlis
// İş: iki menü de bunları çağırır
function ayarla(p, ad, deger)
{
    var n = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));

    p.getStates().setNumber("ayar_" + ad, n);

    return n;
}

function cal(p)
{
    p.playStaticSound("minecraft:block.note.pling", p.getStates().getNumber("ayar_ses") / 100, 1);
}

function sesYazisi(n)
{
    return "Ses: %" + n;
}

function main(c)
{
    var p = c.getSubject();

    tuval(c, p);
    yedek(c, p);
}

// Athena tuvali
function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "tuvalden").id("ayar").title("Ayarlar").size(240, 90);

    ui.label("sesYazi", sesYazisi(50), 20, 8);
    ui.slider("ses", 20, 22, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 52, 95, 20);
    ui.button("kapat", "Kapat", 125, 52, 95, 20).primary();

    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var id = String(c.getValue("id")), tur = String(c.getValue("kind"));

    if (tur === "slider" && id === "ses")
    {
        ui.text("sesYazi", sesYazisi(ayarla(p, "ses", c.getValue("value"))));
    }

    if (tur === "button" && id === "dene")
    {
        cal(p);
    }

    if (tur === "button" && id === "kapat")
    {
        ui.close();
    }
}

// Yedek: Mappet paneli
function yedek(c, p)
{
    var ui = mappet.createUI(c, "yedekten").background();
    var kutu = ui.column(6);

    kutu.getCurrent().rxy(0.5, 0.5).wh(160, 80).anchor(0.5);
    kutu.label("§lAyarlar").h(14).labelAnchor(0.5, 0);
    kutu.label(sesYazisi(50)).id("sesYazi").h(10);
    kutu.trackpad(50).id("ses").limit(0, 100, true).h(20);
    kutu.button("Sesi dene").id("dene").h(20);

    p.openUI(ui);
}

function yedekten(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    if (son === "ses")
    {
        ctx.get("sesYazi").label(sesYazisi(ayarla(p, "ses", ctx.getData().getInt("ses"))));
    }

    if (son === "dene")
    {
        cal(p);
    }
}
```

```yanlis
// İş: iki menü de bunları çağırır
function ayarla(p, ad, deger)
{
    var n = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));

    p.getStates().setNumber("ayar_" + ad, n);

    return n;
}

function cal(p)
{
    p.playStaticSound("minecraft:block.note.pling", p.getStates().getNumber("ayar_ses") / 100, 1);
}

function sesYazisi(n)
{
    return "Ses: %" + n;
}

function main(c)
{
    var p = c.getSubject();

    if (p.hasAthenaUI())
    {
        tuval(c, p);
    }
    else
    {
        yedek(c, p);
    }
}

// Athena tuvali
function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "tuvalden").id("ayar").title("Ayarlar").size(240, 90);

    ui.label("sesYazi", sesYazisi(50), 20, 8);
    ui.slider("ses", 20, 22, 170, 0, 100, 50).step(5);
    ui.button("dene", "Sesi dene", 20, 52, 95, 20);
    ui.button("kapat", "Kapat", 125, 52, 95, 20).primary();

    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var id = String(c.getValue("id")), tur = String(c.getValue("kind"));

    if (tur === "slider" && id === "ses")
    {
        ui.text("sesYazi", sesYazisi(ayarla(p, "ses", c.getValue("value"))));
    }

    if (tur === "button" && id === "dene")
    {
        cal(p);
    }

    if (tur === "button" && id === "kapat")
    {
        ui.close();
    }
}

// Yedek: Mappet paneli
function yedek(c, p)
{
    var ui = mappet.createUI(c, "yedekten").background();
    var kutu = ui.column(6);

    kutu.getCurrent().rxy(0.5, 0.5).wh(160, 80).anchor(0.5);
    kutu.label("§lAyarlar").h(14).labelAnchor(0.5, 0);
    kutu.label(sesYazisi(50)).id("sesYazi").h(10);
    kutu.trackpad(50).id("ses").limit(0, 100, true).h(20);
    kutu.button("Sesi dene").id("dene").h(20);

    p.openUI(ui);
}

function yedekten(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();
    var son = String(ctx.getLast());

    if (ctx.isClosed())
    {
        return;
    }

    if (son === "ses")
    {
        p.getAthenaUI().text("sesYazi", sesYazisi(ayarla(p, "ses", ctx.getData().getInt("ses"))));
    }

    if (son === "dene")
    {
        cal(p);
    }
}
```

```ipucu
Yedekte sayı `ctx.getData().getInt("ses")` ile gelir. İç içe yazmak zor geliyorsa böl: önce `var n = ayarla(p, "ses", ...);` sonra `ctx.get("sesYazi").label(sesYazisi(n));`
```

```denetim
function ses(d) { return d.oyuncu.getStates().getNumber("ayar_ses"); }
dene("Herkes kendi menüsünü görüyor", function (d) { d.calistir(); d.olsun(d.arayuz(), "Athena'sı olmayan oyuncuda hiçbir pencere açılmadı."); d.ortam.athena[d.ben.ad] = true; d.kapat(); d.calistir(); d.olsun(d.tuval(), "Athena'sı olan oyuncunun ekranında tuval yok."); d.bekle(1); d.olsun(!d.arayuz(), "Athena'sı olan oyuncuya bir de Mappet paneli açıldı. Biri yeter."); });
dene("Yedekten ayar kaydediliyor", function (d) { d.calistir(); d.doldur("ses", 30); d.olsun(ses(d) === 30, "Yedekte 30 yazıldı, defterde ayar_ses " + ses(d) + "." + (d.oyuncu.getStates().getNumber("ses") ? " Kopya kod sayıyı \"ses\" adına yazdı, onu kimse okumuyor." : "")); var y = d.pencere().bul("sesYazi").goz; d.olsun(y === "Ses: %30", "Etikette \"Ses: %30\" yazmalıydı, \"" + y + "\" yazıyor."); d.tikla("dene"); var s = d.olay("ses").pop(); d.olsun(s, "Yedekteki Sesi dene düğmesine basıldı, ses çıkmadı."); d.olsun(Math.abs(s.guc - 0.3) < 0.01, "Ses %30 iken " + s.guc + " güçle çalındı, 0.3 olmalıydı."); });
dene("Sınır yedekte de var", function (d) { d.calistir(); d.paket({ ses: 9999 }, "ses"); d.olsun(d.oyuncu.getStates().has("ayar_ses"), "Yedekten 9999 yollandı ama defterde ayar_ses diye bir kayıt yok."); d.olsun(ses(d) === 100, "Yedekten 9999 yollandı, deftere " + ses(d) + " yazıldı. Tuvalde sınır var, yedekte yok: ikisi de ayarla'yı çağırmalı."); });
dene("Tuval hâlâ çalışıyor", function (d) { d.calistir(); d.tuvalKaydir("ses", 70); d.olsun(ses(d) === 70, "Tuvalde 70'e çekildi, defterde " + ses(d) + " var."); d.tuvalBas("dene"); d.olsun(d.ses().length, "Tuvaldeki Sesi dene ses çıkarmadı."); }, { athena: true });
dene("Etiket de defter de aynı sayıyı söylüyor", function (d) { d.calistir(); d.paket({ ses: 9999 }, "ses"); var y = d.pencere().bul("sesYazi").goz; d.olsun(y === "Ses: %100", "Yedekten 9999 yollandı, deftere 100 yazıldı ama etikette \"" + y + "\" var. Etikete gelen sayıyı değil, ayarla'nın geri verdiği sayıyı yaz."); d.olsun(!d.oyuncu.getStates().has("ses"), "Defterde bir de \"ses\" adında kayıt oluştu. Tuvalden kopyalanan satırı sil, kaydı yalnız ayarla yapsın."); d.olsun(!d.olay("ses").length, "Sayı değişince ses çaldı, daha düğmeye basılmadı. cal(p) yalnız \"dene\" düğmesinin if'i içinde olsun."); });
```

## Zor hali: menü seni hatırlasın
ortam: {"athena": true, "defter": {"ayar_ses": 0}, "defterGoster": true, "kontrol": ["athena"]}
bravo: Sıfır da bir seçim. Sessizliği seçen oyuncu geri gelince yine sessizlik buluyor.

Ayarı 20 yapıp kapat, yeniden aç: menü yine 50 gösteriyor. Kayıt var ama açılırken kimse bakmıyor.

Ayarlar artık bir tablodan geliyor, iki menü de onu geziyor. Eksik olan `oku(p, a)`: oyuncunun kayıtlı sayısı, hiç seçmediyse `a.ilk`.

> Tuzak: `getNumber(...) || a.ilk` yazma. Kayıt yoksa `getNumber` 0 verir, ama sesi bilerek 0 yapan oyuncunun kaydı da 0'dır. Kaydın olup olmadığını `has` söyler.

```gorev
1. `oku` fonksiyonunu yaz.
2. İki menü de kayıtlı sayıyla açılsın: yazı, renk, kaydırıcı, sayı kutusu.
```

```baslangic
var AYARLAR = [
    { id: "ses", ad: "Ses", ilk: 50 },
    { id: "muzik", ad: "Müzik", ilk: 80 }
];

function bul(id)
{
    return AYARLAR.filter(function (a)
    {
        return a.id === id;
    })[0];
}

function oku(p, a)
{
    return a.ilk;
}

function ayarla(p, a, deger)
{
    var n = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));

    p.getStates().setNumber("ayar_" + a.id, n);

    return n;
}

function yazi(a, n)
{
    return a.ad + ": %" + n;
}

function renk(n)
{
    return n === 0 ? "red" : "green";
}

function main(c)
{
    var p = c.getSubject();

    if (p.hasAthenaUI())
    {
        tuval(c, p);
    }
    else
    {
        yedek(c, p);
    }
}

function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "tuvalden").id("ayar").title("Ayarlar").size(240, 40 + AYARLAR.length * 34);

    AYARLAR.forEach(function (a, i)
    {
        var n = a.ilk;

        ui.label(a.id + "Yazi", yazi(a, n), 20, 8 + i * 34).color(renk(n));
        ui.slider(a.id, 20, 20 + i * 34, 170, 0, 100, n).step(5);
    });

    ui.button("kapat", "Kapat", 70, 12 + AYARLAR.length * 34, 100, 20).primary();
    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var a = bul(String(c.getValue("id"))), tur = String(c.getValue("kind"));

    if (tur === "slider" && a)
    {
        var n = ayarla(p, a, c.getValue("value"));

        ui.text(a.id + "Yazi", yazi(a, n));
        ui.color(a.id + "Yazi", renk(n));
    }

    if (tur === "button")
    {
        ui.close();
    }
}

function yedek(c, p)
{
    var ui = mappet.createUI(c, "yedekten").background();
    var kutu = ui.column(6);

    kutu.getCurrent().rxy(0.5, 0.5).wh(160, 100).anchor(0.5);

    AYARLAR.forEach(function (a)
    {
        var n = a.ilk;

        kutu.label(yazi(a, n)).id(a.id + "Yazi").h(10);
        kutu.trackpad(n).id(a.id).limit(0, 100, true).h(20);
    });

    p.openUI(ui);
}

function yedekten(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();
    var a = bul(String(ctx.getLast()));

    if (!ctx.isClosed() && a)
    {
        ctx.get(a.id + "Yazi").label(yazi(a, ayarla(p, a, ctx.getData().getInt(a.id))));
    }
}
```

```cozum
var AYARLAR = [
    { id: "ses", ad: "Ses", ilk: 50 },
    { id: "muzik", ad: "Müzik", ilk: 80 }
];

function bul(id)
{
    return AYARLAR.filter(function (a)
    {
        return a.id === id;
    })[0];
}

function oku(p, a)
{
    var defter = p.getStates();

    return defter.has("ayar_" + a.id) ? defter.getNumber("ayar_" + a.id) : a.ilk;
}

function ayarla(p, a, deger)
{
    var n = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));

    p.getStates().setNumber("ayar_" + a.id, n);

    return n;
}

function yazi(a, n)
{
    return a.ad + ": %" + n;
}

function renk(n)
{
    return n === 0 ? "red" : "green";
}

function main(c)
{
    var p = c.getSubject();

    if (p.hasAthenaUI())
    {
        tuval(c, p);
    }
    else
    {
        yedek(c, p);
    }
}

function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "tuvalden").id("ayar").title("Ayarlar").size(240, 40 + AYARLAR.length * 34);

    AYARLAR.forEach(function (a, i)
    {
        var n = oku(p, a);

        ui.label(a.id + "Yazi", yazi(a, n), 20, 8 + i * 34).color(renk(n));
        ui.slider(a.id, 20, 20 + i * 34, 170, 0, 100, n).step(5);
    });

    ui.button("kapat", "Kapat", 70, 12 + AYARLAR.length * 34, 100, 20).primary();
    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var a = bul(String(c.getValue("id"))), tur = String(c.getValue("kind"));

    if (tur === "slider" && a)
    {
        var n = ayarla(p, a, c.getValue("value"));

        ui.text(a.id + "Yazi", yazi(a, n));
        ui.color(a.id + "Yazi", renk(n));
    }

    if (tur === "button")
    {
        ui.close();
    }
}

function yedek(c, p)
{
    var ui = mappet.createUI(c, "yedekten").background();
    var kutu = ui.column(6);

    kutu.getCurrent().rxy(0.5, 0.5).wh(160, 100).anchor(0.5);

    AYARLAR.forEach(function (a)
    {
        var n = oku(p, a);

        kutu.label(yazi(a, n)).id(a.id + "Yazi").h(10);
        kutu.trackpad(n).id(a.id).limit(0, 100, true).h(20);
    });

    p.openUI(ui);
}

function yedekten(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();
    var a = bul(String(ctx.getLast()));

    if (!ctx.isClosed() && a)
    {
        ctx.get(a.id + "Yazi").label(yazi(a, ayarla(p, a, ctx.getData().getInt(a.id))));
    }
}
```

```baska
var AYARLAR = [
    { id: "ses", ad: "Ses", ilk: 50 },
    { id: "muzik", ad: "Müzik", ilk: 80 }
];

function bul(id)
{
    return AYARLAR.filter(function (a)
    {
        return a.id === id;
    })[0];
}

function oku(p, a)
{
    if (!p.getStates().has("ayar_" + a.id))
    {
        p.getStates().setNumber("ayar_" + a.id, a.ilk);
    }

    return p.getStates().getNumber("ayar_" + a.id);
}

function ayarla(p, a, deger)
{
    var n = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));

    p.getStates().setNumber("ayar_" + a.id, n);

    return n;
}

function yazi(a, n)
{
    return a.ad + ": %" + n;
}

function renk(n)
{
    return n === 0 ? "red" : "green";
}

function main(c)
{
    var p = c.getSubject();

    if (p.hasAthenaUI())
    {
        tuval(c, p);
    }
    else
    {
        yedek(c, p);
    }
}

function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "tuvalden").id("ayar").title("Ayarlar").size(240, 40 + AYARLAR.length * 34);

    AYARLAR.forEach(function (a, i)
    {
        var n = oku(p, a);

        ui.label(a.id + "Yazi", yazi(a, n), 20, 8 + i * 34).color(renk(n));
        ui.slider(a.id, 20, 20 + i * 34, 170, 0, 100, n).step(5);
    });

    ui.button("kapat", "Kapat", 70, 12 + AYARLAR.length * 34, 100, 20).primary();
    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var a = bul(String(c.getValue("id"))), tur = String(c.getValue("kind"));

    if (tur === "slider" && a)
    {
        var n = ayarla(p, a, c.getValue("value"));

        ui.text(a.id + "Yazi", yazi(a, n));
        ui.color(a.id + "Yazi", renk(n));
    }

    if (tur === "button")
    {
        ui.close();
    }
}

function yedek(c, p)
{
    var ui = mappet.createUI(c, "yedekten").background();
    var kutu = ui.column(6);

    kutu.getCurrent().rxy(0.5, 0.5).wh(160, 100).anchor(0.5);

    AYARLAR.forEach(function (a)
    {
        var n = oku(p, a);

        kutu.label(yazi(a, n)).id(a.id + "Yazi").h(10);
        kutu.trackpad(n).id(a.id).limit(0, 100, true).h(20);
    });

    p.openUI(ui);
}

function yedekten(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();
    var a = bul(String(ctx.getLast()));

    if (!ctx.isClosed() && a)
    {
        ctx.get(a.id + "Yazi").label(yazi(a, ayarla(p, a, ctx.getData().getInt(a.id))));
    }
}
```

```yanlis
var AYARLAR = [
    { id: "ses", ad: "Ses", ilk: 50 },
    { id: "muzik", ad: "Müzik", ilk: 80 }
];

function bul(id)
{
    return AYARLAR.filter(function (a)
    {
        return a.id === id;
    })[0];
}

function oku(p, a)
{
    var defter = p.getStates();

    return defter.getNumber("ayar_" + a.id) || a.ilk;
}

function ayarla(p, a, deger)
{
    var n = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));

    p.getStates().setNumber("ayar_" + a.id, n);

    return n;
}

function yazi(a, n)
{
    return a.ad + ": %" + n;
}

function renk(n)
{
    return n === 0 ? "red" : "green";
}

function main(c)
{
    var p = c.getSubject();

    if (p.hasAthenaUI())
    {
        tuval(c, p);
    }
    else
    {
        yedek(c, p);
    }
}

function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "tuvalden").id("ayar").title("Ayarlar").size(240, 40 + AYARLAR.length * 34);

    AYARLAR.forEach(function (a, i)
    {
        var n = oku(p, a);

        ui.label(a.id + "Yazi", yazi(a, n), 20, 8 + i * 34).color(renk(n));
        ui.slider(a.id, 20, 20 + i * 34, 170, 0, 100, n).step(5);
    });

    ui.button("kapat", "Kapat", 70, 12 + AYARLAR.length * 34, 100, 20).primary();
    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var a = bul(String(c.getValue("id"))), tur = String(c.getValue("kind"));

    if (tur === "slider" && a)
    {
        var n = ayarla(p, a, c.getValue("value"));

        ui.text(a.id + "Yazi", yazi(a, n));
        ui.color(a.id + "Yazi", renk(n));
    }

    if (tur === "button")
    {
        ui.close();
    }
}

function yedek(c, p)
{
    var ui = mappet.createUI(c, "yedekten").background();
    var kutu = ui.column(6);

    kutu.getCurrent().rxy(0.5, 0.5).wh(160, 100).anchor(0.5);

    AYARLAR.forEach(function (a)
    {
        var n = oku(p, a);

        kutu.label(yazi(a, n)).id(a.id + "Yazi").h(10);
        kutu.trackpad(n).id(a.id).limit(0, 100, true).h(20);
    });

    p.openUI(ui);
}

function yedekten(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();
    var a = bul(String(ctx.getLast()));

    if (!ctx.isClosed() && a)
    {
        ctx.get(a.id + "Yazi").label(yazi(a, ayarla(p, a, ctx.getData().getInt(a.id))));
    }
}
```

```yanlis
var AYARLAR = [
    { id: "ses", ad: "Ses", ilk: 50 },
    { id: "muzik", ad: "Müzik", ilk: 80 }
];

function bul(id)
{
    return AYARLAR.filter(function (a)
    {
        return a.id === id;
    })[0];
}

function oku(p, a)
{
    var defter = p.getStates();

    return defter.getNumber("ayar_" + a.id);
}

function ayarla(p, a, deger)
{
    var n = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));

    p.getStates().setNumber("ayar_" + a.id, n);

    return n;
}

function yazi(a, n)
{
    return a.ad + ": %" + n;
}

function renk(n)
{
    return n === 0 ? "red" : "green";
}

function main(c)
{
    var p = c.getSubject();

    if (p.hasAthenaUI())
    {
        tuval(c, p);
    }
    else
    {
        yedek(c, p);
    }
}

function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "tuvalden").id("ayar").title("Ayarlar").size(240, 40 + AYARLAR.length * 34);

    AYARLAR.forEach(function (a, i)
    {
        var n = oku(p, a);

        ui.label(a.id + "Yazi", yazi(a, n), 20, 8 + i * 34).color(renk(n));
        ui.slider(a.id, 20, 20 + i * 34, 170, 0, 100, n).step(5);
    });

    ui.button("kapat", "Kapat", 70, 12 + AYARLAR.length * 34, 100, 20).primary();
    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var a = bul(String(c.getValue("id"))), tur = String(c.getValue("kind"));

    if (tur === "slider" && a)
    {
        var n = ayarla(p, a, c.getValue("value"));

        ui.text(a.id + "Yazi", yazi(a, n));
        ui.color(a.id + "Yazi", renk(n));
    }

    if (tur === "button")
    {
        ui.close();
    }
}

function yedek(c, p)
{
    var ui = mappet.createUI(c, "yedekten").background();
    var kutu = ui.column(6);

    kutu.getCurrent().rxy(0.5, 0.5).wh(160, 100).anchor(0.5);

    AYARLAR.forEach(function (a)
    {
        var n = oku(p, a);

        kutu.label(yazi(a, n)).id(a.id + "Yazi").h(10);
        kutu.trackpad(n).id(a.id).limit(0, 100, true).h(20);
    });

    p.openUI(ui);
}

function yedekten(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();
    var a = bul(String(ctx.getLast()));

    if (!ctx.isClosed() && a)
    {
        ctx.get(a.id + "Yazi").label(yazi(a, ayarla(p, a, ctx.getData().getInt(a.id))));
    }
}
```

```yanlis
var AYARLAR = [
    { id: "ses", ad: "Ses", ilk: 50 },
    { id: "muzik", ad: "Müzik", ilk: 80 }
];

function bul(id)
{
    return AYARLAR.filter(function (a)
    {
        return a.id === id;
    })[0];
}

function oku(p, a)
{
    var defter = p.getStates();

    return defter.has("ayar_" + a.id) ? defter.getNumber("ayar_" + a.id) : a.ilk;
}

function ayarla(p, a, deger)
{
    var n = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));

    p.getStates().setNumber("ayar_" + a.id, n);

    return n;
}

function yazi(a, n)
{
    return a.ad + ": %" + n;
}

function renk(n)
{
    return n === 0 ? "red" : "green";
}

function main(c)
{
    var p = c.getSubject();

    if (p.hasAthenaUI())
    {
        tuval(c, p);
    }
    else
    {
        yedek(c, p);
    }
}

function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "tuvalden").id("ayar").title("Ayarlar").size(240, 40 + AYARLAR.length * 34);

    AYARLAR.forEach(function (a, i)
    {
        var n = oku(p, a);

        ui.label(a.id + "Yazi", yazi(a, n), 20, 8 + i * 34).color(renk(n));
        ui.slider(a.id, 20, 20 + i * 34, 170, 0, 100, a.ilk).step(5);
    });

    ui.button("kapat", "Kapat", 70, 12 + AYARLAR.length * 34, 100, 20).primary();
    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var a = bul(String(c.getValue("id"))), tur = String(c.getValue("kind"));

    if (tur === "slider" && a)
    {
        var n = ayarla(p, a, c.getValue("value"));

        ui.text(a.id + "Yazi", yazi(a, n));
        ui.color(a.id + "Yazi", renk(n));
    }

    if (tur === "button")
    {
        ui.close();
    }
}

function yedek(c, p)
{
    var ui = mappet.createUI(c, "yedekten").background();
    var kutu = ui.column(6);

    kutu.getCurrent().rxy(0.5, 0.5).wh(160, 100).anchor(0.5);

    AYARLAR.forEach(function (a)
    {
        var n = oku(p, a);

        kutu.label(yazi(a, n)).id(a.id + "Yazi").h(10);
        kutu.trackpad(n).id(a.id).limit(0, 100, true).h(20);
    });

    p.openUI(ui);
}

function yedekten(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();
    var a = bul(String(ctx.getLast()));

    if (!ctx.isClosed() && a)
    {
        ctx.get(a.id + "Yazi").label(yazi(a, ayarla(p, a, ctx.getData().getInt(a.id))));
    }
}
```

```yanlis
var AYARLAR = [
    { id: "ses", ad: "Ses", ilk: 50 },
    { id: "muzik", ad: "Müzik", ilk: 80 }
];

function bul(id)
{
    return AYARLAR.filter(function (a)
    {
        return a.id === id;
    })[0];
}

function oku(p, a)
{
    var defter = p.getStates();

    return defter.has("ayar_" + a.id) ? defter.getNumber("ayar_" + a.id) : a.ilk;
}

function ayarla(p, a, deger)
{
    var n = Math.max(0, Math.min(100, Math.round(Number(deger) || 0)));

    p.getStates().setNumber("ayar_" + a.id, n);

    return n;
}

function yazi(a, n)
{
    return a.ad + ": %" + n;
}

function renk(n)
{
    return n === 0 ? "red" : "green";
}

function main(c)
{
    var p = c.getSubject();

    if (p.hasAthenaUI())
    {
        tuval(c, p);
    }
    else
    {
        yedek(c, p);
    }
}

function tuval(c, p)
{
    var ui = mappet.createAthenaUI(c, "tuvalden").id("ayar").title("Ayarlar").size(240, 40 + AYARLAR.length * 34);

    AYARLAR.forEach(function (a, i)
    {
        var n = oku(p, a);

        ui.label(a.id + "Yazi", yazi(a, n), 20, 8 + i * 34).color(renk(n));
        ui.slider(a.id, 20, 20 + i * 34, 170, 0, 100, n).step(5);
    });

    ui.button("kapat", "Kapat", 70, 12 + AYARLAR.length * 34, 100, 20).primary();
    p.openAthenaUI(ui);
}

function tuvalden(c)
{
    var p = c.getSubject(), ui = p.getAthenaUI();
    var a = bul(String(c.getValue("id"))), tur = String(c.getValue("kind"));

    if (tur === "slider" && a)
    {
        var n = ayarla(p, a, c.getValue("value"));

        ui.text(a.id + "Yazi", yazi(a, n));
        ui.color(a.id + "Yazi", renk(n));
    }

    if (tur === "button")
    {
        ui.close();
    }
}

function yedek(c, p)
{
    var ui = mappet.createUI(c, "yedekten").background();
    var kutu = ui.column(6);

    kutu.getCurrent().rxy(0.5, 0.5).wh(160, 100).anchor(0.5);

    AYARLAR.forEach(function (a)
    {
        var n = oku(p, a);

        kutu.label(yazi(a, a.ilk)).id(a.id + "Yazi").h(10);
        kutu.trackpad(a.ilk).id(a.id).limit(0, 100, true).h(20);
    });

    p.openUI(ui);
}

function yedekten(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();
    var a = bul(String(ctx.getLast()));

    if (!ctx.isClosed() && a)
    {
        ctx.get(a.id + "Yazi").label(yazi(a, ayarla(p, a, ctx.getData().getInt(a.id))));
    }
}
```

```ipucu
`oku` tek soru sorar: `defter.has("ayar_" + a.id)` ise `getNumber`, değilse `a.ilk`. Sonra iki menüde de `var n = oku(p, a);` yaz ve sayının geçtiği her yerde `n` kullan.
```

```denetim
dene("Tuval son seçimle açılıyor", function (d) { d.calistir(); d.tuvalKaydir("ses", 20); d.tuvalKapat(); d.calistir(); var t = d.acikTuval(); d.olsun(t.bul("ses").deger === 20, "Ses 20 yapılıp kapatıldı. Yeniden açınca kaydırıcı " + t.bul("ses").deger + " noktasında."); d.olsun(t.bul("sesYazi").yazi === "Ses: %20", "Kaydırıcı 20'de ama üstünde \"" + t.bul("sesYazi").yazi + "\" yazıyor."); }, { athena: true, defter: {} });
dene("Yedek de aynı kaydı okuyor", function (d) { d.calistir(); var u = d.pencere(); d.olsun(u.bul("muzik").deger === 35, "Müzik 35 olarak kayıtlı, yedekteki sayı kutusunda " + u.bul("muzik").deger + " var."); d.olsun(u.bul("muzikYazi").goz === "Müzik: %35", "Yedekte \"Müzik: %35\" yazmalıydı, \"" + u.bul("muzikYazi").goz + "\" yazıyor."); }, { athena: false, defter: { ayar_muzik: 35 } });
dene("Sıfır da hatırlanıyor", function (d) { d.calistir(); var t = d.acikTuval(); d.olsun(t.bul("ses").deger === 0, "Oyuncu sesi 0 yapmıştı, menü " + t.bul("ses").deger + " ile açıldı."); d.olsun(t.bul("sesYazi").renk === "red", "Ses 0 iken yazı " + t.bul("sesYazi").renk + " açıldı, kırmızı olmalıydı."); }, { athena: true, defter: { ayar_ses: 0 } });
dene("İlk gelen başlangıç değerini görüyor", function (d) { d.calistir(); var t = d.acikTuval(); d.olsun(t.bul("ses").deger === 50 && t.bul("muzik").deger === 80, "Hiç kaydı olmayan oyuncuda ses 50, müzik 80 olmalıydı; " + t.bul("ses").deger + " ve " + t.bul("muzik").deger + " var."); }, { athena: true, defter: {} });
```

## Kendi oyununda yap

Yedek menü tek oyunculu dünyada da çalışır. Tuval tarafı için adanmış sunucu ve athena-ui 1.6.0 ya da üstü gerekir.

```liste
- **Zor hali** adımındaki scripti kaydet, kendine çalıştır. :: `/mp script exec @s <script adı>` yaz. Tek oyunculuda yedek panel gelir.
- Sesi değiştir, kapat, yeniden aç. :: Kapatmadan önce bir an bekle: sayı kutusunun değeri sunucuya biraz gecikmeyle gider.
- Ayarı gerçekten kullan. :: Kendi sesini çalan scriptte güç yerine `p.getStates().getNumber("ayar_ses") / 100` yaz.
- Tabloya üçüncü bir ayar ekle. :: `AYARLAR` tablosuna bir satır yaz, iki menüde de kendiliğinden çıkmalı. Yedekteki kutunun yüksekliğini büyütmen gerekir.
- Sunucunda biri Athena'lı, biri Athena'sız iki oyuncuyla dene. :: Aynı ayarı ikisi de değiştirebilmeli, kimse ötekinin sayısını görmemeli.
```

## Son

- Haberde üç bilgi var: `id`, `kind`, `value`. Önce `kind` sor.
- `text`, `color`, `value` açık tuvali yerinde değiştirir. Öğenin id'si olmalı.
- Kaydırıcı sürüklenirken haber yağar: orada yalnız hafif iş yap.
- Sen kapatınca haber gelmez, oyuncu Esc'e basınca `close` gelir.
- İş bir fonksiyonda, menüler onun yüzünde. İstemciden gelen sayıyı o fonksiyon sınırlar.

Menü sakin bir iştir, oyuncu acele etmez. Sıradaki derste tuval seni bekletmeyecek: süreli bir **balık tutma** oyunu yapacaksın.
