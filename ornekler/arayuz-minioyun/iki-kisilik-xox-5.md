# Örnek: İki kişilik XOX

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](iki-kisilik-xox-4.md) · [sonraki](iki-kisilik-xox-6.md)

## Kod (devam)

```javascript
/* ---- Ortak tahta ---- */

function tahtaAc(c, p, o)
{
    var ui = mappet.createUI(c, "tahtaIsle").background();

    ui.graphics().rxy(0.5, 0.5).wh(170, 214).anchor(0.5).rect(0, 0, 170, 214, 0xf0171b24);
    ui.label("").id("skor").rx(0.5, -80).ry(0.5, -100).wh(160, 12).labelAnchor(0.5, 0.5).color(0xaab2c4);
    ui.label("").id("bilgi").rx(0.5, -80).ry(0.5, -86).wh(160, 14).labelAnchor(0.5, 0.5);

    for (var i = 0; i < 9; i++) ui.button("").id("k_" + i).rx(0.5, -75 + (i % 3) * 51).ry(0.5, -66 + Math.floor(i / 3) * 49).wh(48, 46);

    ui.button("Bir el daha").id("yeni").rx(0.5, -75).ry(0.5, 84).wh(150, 16).background(0x2f6fde).visible(false);
    mappet.set("xox2.oyuncu." + p.getName(), o.no);
    p.openUI(ui);
}

// İki oyuncunun da ekranını günceller. Hamleyi yapan da buradan çizilir.
function herkeseCiz(c, o)
{
    for (var k = 0; k < 2; k++)
    {
        var p = c.getServer().getPlayer(o.ad[k]), ctx = p ? p.getUIContext() : null;

        if (!ctx || ctx.isClosed() || !ctx.get("k_0")) continue;

        for (var i = 0; i < 9; i++)
        {
            ctx.get("k_" + i).label(["", "§b§lX", "§6§lO"][o.t[i]]).background(o.cizgi && o.cizgi.indexOf(i) >= 0 ? 0x2f8f5b : 0x2b3344);
        }

        ctx.get("skor").label(o.ad[0].substring(0, 10) + " " + o.skor[0] + " - " + o.skor[1] + " " + o.ad[1].substring(0, 10));
        ctx.get("bilgi").label(durumYazisi(o, k));
        ctx.get("yeni").visible(o.bitti);
        ctx.sendToPlayer();                  // öteki oyuncunun ekranı kendiliğinden gitmez
    }
}
```
