# Çalışma İ3: Canlı güncellenen menü: kronometre

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](canli-menu.md) · [sonraki](canli-menu-3.md)

```javascript
function main(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var ad = String(p.getName()), d = oku(ad);
    var ui = mappet.createUI(c, "handler").background().paused(false);
    var yazi = ui.label("").id("sure").rx(0.5, -60).ry(0.5, -40).wh(120, 20).labelAnchor(0.5, 0.5);
    var cubuk = ui.graphics().id("cubuk").rx(0.5, -60).ry(0.5, -16).wh(120, 6);

    ciz(yazi, cubuk, d);
    ui.button(d.calisiyor ? "Durdur" : "Başlat").id("basdur").rx(0.5, -60).ry(0.5, 0).wh(58, 20);
    ui.button("Sıfırla").id("sifir").rx(0.5, 2).ry(0.5, 0).wh(58, 20);
    p.openUI(ui, true);

    d.jeton += 1;                          // önceki açılışın döngüsünü geçersiz kıl
    yaz(ad, d);
    dongu(c, ad, d.jeton);
}

function handler(c)
{
    var p = c.getSubject();
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var ad = String(p.getName()), d = oku(ad), son = String(ctx.getLast());

    if (son === "basdur")
    {
        if (d.calisiyor) { d.birikmis = gecen(d); d.calisiyor = false; }
        else { d.baslangic = Date.now(); d.calisiyor = true; }

        ctx.get("basdur").label(d.calisiyor ? "Durdur" : "Başlat");
    }
    else if (son === "sifir") { d.birikmis = 0; d.baslangic = Date.now(); }
    else return;

    yaz(ad, d);
    ciz(ctx.get("sure"), ctx.get("cubuk"), d);       // handler bitince kendiliğinden gider
}
```
