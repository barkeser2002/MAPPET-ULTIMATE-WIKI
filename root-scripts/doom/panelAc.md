# doom.js — panelAc() (satır 5654)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function panelAc(c, p)
{
    var r = rtAl(p);
    var W = PANEL.W, H = PANEL.H;
    var ui = mappet.createUI(c, "panelHandler").background();

    ui.paused(false);

    panelZemin(panelKatman(ui, "zemin"));
    panelDurum(panelKatman(ui, "durum"), p, r);
    panelKartlar(panelKatman(ui, "kartlar"), r);
    panelDetay(panelKatman(ui, "detay"), r);

    if (r.cubukAcik) r.secili = r.cubukSec;

    for (var i = 0; i < CUBUK.length; i++)
    {
        ui.click().id("k" + i)
            .rx(0.5, -W / 2 + PANEL.kartX + (i % 2) * (PANEL.kartW + 4))
            .ry(0.5, -H / 2 + PANEL.kartY + Math.floor(i / 2) * PANEL.kartAra)
            .wh(PANEL.kartW, PANEL.kartH);
    }

    var dy = -H / 2 + PANEL.dugmeY;

    ui.button(modAcik(p) && donguCanli(r) ? "Modu kapat" : "Modu ac").id("mod").rx(0.5, -W / 2 + 10).ry(0.5, dy).wh(82, 20);
    ui.button(hudIstek(p) ? "HUD: acik" : "HUD: kapali").id("hud").rx(0.5, -W / 2 + 96).ry(0.5, dy).wh(82, 20);
    ui.button("Kapat").id("kapat").rx(0.5, -W / 2 + 182).ry(0.5, dy).wh(60, 20);

    r.panel = true;
    p.openUI(ui, true);
}
```
