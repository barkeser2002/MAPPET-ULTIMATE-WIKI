# ceo_poster.js — openKasa() (satır 223)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](openKasa.md) · [sonraki](openKasa-3.md)

```javascript
    ui.graphics().rx(0.5, -panelW / 2).ry(0.5, -60).wh(panelW / 2 - PENCERE, 130).rect(0, 0, panelW / 2 - PENCERE, 130, PANEL_RENK);
    ui.graphics().rx(0.5, PENCERE).ry(0.5, -60).wh(panelW / 2 - PENCERE, 130).rect(0, 0, panelW / 2 - PENCERE, 130, PANEL_RENK);
    ui.graphics().rx(0.5, -1).ry(0.5, -KART_H / 2).wh(2, KART_H + 12).rect(0, 0, 2, KART_H + 12, 0xffe4ae39);
    ui.label("§6▼").rx(0.5, -10).ry(0.5, -KART_H / 2 - 12).w(20).labelAnchor(0.5, 0.5).color(0xffffff);
    ui.label("§7Rulet donuyor...").id("durum").rx(0.5, -150).ry(0.5, 62).w(300).labelAnchor(0.5, 0.5).color(0xffffff);

    p.openUI(ui);
    ses(p, "minecraft:block.chest.open", 1.0, 0.8);

    var name = p.getName();
    var t = 0, sonKart = -1;

    function tick(ctx)
    {
        var pl = ctx.getServer().getPlayer(name);
        if (!pl) return;
        var uc = pl.getUIContext();
        if (!uc) return;

        t++;
        var k = Math.min(t / SURE_TICK, 1);
        var e = 1 - Math.pow(1 - k, 4);
        var scroll = s0 + (s1 - s0) * e;

        for (var i = 0; i < KART_SAYISI; i++)
        {
            var comp = uc.get("k" + i);
            if (!comp) continue;
            var x = Math.round(kartX(i, scroll));
            comp.rx(0.5, x);
            comp.visible(kartGorunur(x));
        }

        var altKart = Math.floor((scroll + ARALIK / 2) / stride);
        if (altKart !== sonKart)
        {
            sonKart = altKart;
            ses(pl, "minecraft:ui.button.click", 0.4, 1.0 + 0.6 * e);
        }
```
