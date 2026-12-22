# ceo_poster.js — openEvet() (satır 402)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](openEvet-2.md)

```javascript
function openEvet(c, p, sid)
{
    var ui = yeniUI(sid);
    var name = p.getName();

    ui.label("").id("yazi").rx(0.5).y(12).w(300).anchorX(0.5).labelAnchor(0.5, 0.5).color(0xffffff);

    var cy = 28 + POSTER_H / 2 + 6;
    for (var i = 0; i < ZOOM.length; i++)
    {
        var w = Math.max(8, Math.round(POSTER_W * ZOOM[i]));
        var h = Math.max(8, Math.round(POSTER_H * ZOOM[i]));
        var g = ui.graphics().id("z" + i).rx(0.5, -Math.round(w / 2) - 3).y(Math.round(cy - h / 2) - 3).wh(w + 6, h + 6);
        g.rect(0, 0, w + 6, h + 6, 0xffe4ae39);
        g.image(POSTER_URL, 3, 3, w, h);
        g.visible(false);
    }

    ui.button("§f§lKapat").id("kapat").rx(0.5).y(40 + POSTER_H + 6).wh(100, 22).anchorX(0.5).background(0x111111).visible(false);

    p.openUI(ui);

    // 1) davul rulosu + daktilo
    var yazilar = ["§6§lC", "§6§lC .", "§6§lC . E", "§6§lC . E .", "§6§lC . E . O", "§6§l★ C . E . O ★"];
    var adim = 0;

    function davul(ctx)
    {
        var pl = ctx.getServer().getPlayer(name);
        if (!pl) return;
        var uc = pl.getUIContext();
        if (!uc) return;

        if (adim < 18)
        {
            ses(pl, adim % 2 ? "minecraft:block.note.snare" : "minecraft:block.note.basedrum", 0.9, 1.0 + adim * 0.03);
            var yi = Math.min(yazilar.length - 1, Math.floor(adim / 3));
            var y = uc.get("yazi"); if (y) y.label(yazilar[yi]);
            uc.sendToPlayer();
            adim++;
            ctx.scheduleScript(2, davul);
            return;
        }
        zoom(ctx, 0);
    }
```
