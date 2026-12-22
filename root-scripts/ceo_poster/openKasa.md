# ceo_poster.js — openKasa() (satır 223)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](openKasa-2.md)

```javascript
function openKasa(c, p, sid)
{
    var kazanan = rastgeleOdul();
    var serit = [];
    for (var n = 0; n < KART_SAYISI; n++) serit.push(n === KAZANAN ? kazanan : rastgeleOdul());
    // "az kalsin" efekti: kazananin yanlarina CEO koy (kazanan CEO degilse)
    if (kazanan.ozel !== "ceo") { serit[KAZANAN - 1] = ODULLER[0]; serit[KAZANAN + 1] = ODULLER[0]; }

    var stride = KART_W + ARALIK;
    var jitter = Math.floor(Math.random() * (KART_W - 16)) - (KART_W - 16) / 2;
    var s0 = -PENCERE + 4;
    var s1 = KAZANAN * stride + KART_W / 2 + jitter;

    var ui = mappet.createUI(sid, "uiHandler").background().closable(true);
    var panelW = (PENCERE + KART_W + 10) * 2;

    ui.graphics().rx(0.5, -panelW / 2).ry(0.5, -80).wh(panelW, 160).rect(0, 0, panelW, 160, PANEL_RENK);
    ui.label("§6§lATHENA RULETI").rx(0.5, -130).ry(0.5, -72).w(260).labelAnchor(0.5, 0.5).color(0xffffff);

    for (var i = 0; i < KART_SAYISI; i++)
    {
        var x = kartX(i, s0);
        var g = ui.graphics().id("k" + i).rx(0.5, x).ry(0.5, -KART_H / 2 + 6).wh(KART_W, KART_H);
        kartCiz(g, serit[i]);
        g.visible(kartGorunur(x));
    }
```
