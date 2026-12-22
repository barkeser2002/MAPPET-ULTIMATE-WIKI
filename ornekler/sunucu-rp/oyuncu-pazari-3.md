# Örnek: Oyuncu pazarı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](oyuncu-pazari-2.md) · [sonraki](oyuncu-pazari-4.md)

## Kod (devam)

```javascript
function menuAc(c, p, not)
{
    var liste = ilanlar(c);
    var satirlar = liste.map(function (i)
    {
        return "#" + i.no + "  " + i.adet + "x " + i.ad + "  §a" + i.fiyat + " TL  §7" + i.saticiAd;
    });

    if (satirlar.length === 0) satirlar = ["(ilan yok)"];

    // Menüde görünen ilanların numaralarını sakla: liste bu arada değişebilir
    mappet.set("pazar." + p.getUniqueId(), liste.map(function (i) { return i.no; }).join(","));

    var ui = mappet.createUI(c, "handler").background();

    ui.label("§6§lOYUNCU PAZARI").rx(0.5, -150).ry(0.5, -110).wh(300, 14);
    ui.stringList(satirlar, 0).id("ilan").background(0x88000000).rx(0.5, -150).ry(0.5, -92).wh(300, 130);
    ui.button("Satın al").id("al").rx(0.5, -150).ry(0.5, 46).wh(146, 20);
    ui.button("İlanımı geri al").id("geri").rx(0.5, 4).ry(0.5, 46).wh(146, 20);
    ui.label(not).rx(0.5, -150).ry(0.5, 72).wh(300, 14);

    p.openUI(ui, true);
}

function handler(c)
{
    var p = c.getSubject(), ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast() || "");

    if (son !== "al" && son !== "geri") return;

    var nolar = String(mappet.get("pazar." + p.getUniqueId()) || "").split(",");
    var no = parseInt(nolar[ctx.getData().getInt("ilan.index")], 10);

    menuAc(c, p, islem(c, p, no, son));
}
```
