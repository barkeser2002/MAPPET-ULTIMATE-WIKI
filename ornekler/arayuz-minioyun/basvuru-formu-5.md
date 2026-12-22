# Örnek: Başvuru formu

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/6 · [önceki](basvuru-formu-4.md) · [sonraki](basvuru-formu-6.md)

## Kod (devam)

```javascript
function incele(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer() || YETKILILER.indexOf(String(p.getName()).toLowerCase()) < 0) return;

    var bekleyen = bekleyenler(hepsi(c));

    if (bekleyen.length === 0) { p.closeUI(); p.send("§7Bekleyen başvuru yok."); return; }

    var ui = mappet.createUI(c, "inceleIsle").background();
    var adlar = bekleyen.map(function (b) { return b.ad; });

    pencere(ui, "BAŞVURULAR (" + bekleyen.length + ")");
    yer(ui.stringList(adlar, 0).id("secili").background(0xff141822), 12, 28, 90, 150);
    yer(ui.text(ozet(bekleyen[0])).id("ozet"), 112, 30, 158, 148);
    yer(ui.button("Onayla").id("onay").background(0x2e7d32), 12, 186, 126, 20);
    yer(ui.button("Reddet").id("red").background(0x9b2c2c), 142, 186, 126, 20);
    p.openUI(ui, true);
}

// Menü yazılarında "[" renk kodu işaretine döner; oyuncunun yazdığı "[" ters bölüyle korunur
function duz(t) { return t.replace(/\[/g, "\\["); }

function ozet(b)
{
    return "§f" + b.ad + " §7(" + b.yas + ")\n§9" + duz(b.discord) + "\n§7Deneyim: §f" + b.deneyim + "\n\n§7" + duz(b.neden);
}
```
