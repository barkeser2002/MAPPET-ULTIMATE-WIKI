# zumrutpazariv2amasyali.js — render() (satır 589)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](render-2.md)

```javascript
// ---------------------------------------------------------------- GUI
function render(c, p)
{
    var name = String(p.getName());
    var me = String(p.getUniqueId());
    var v = getView(name);
    var st = c.getServer().getStates();
    var now = new Date().getTime();
    var all = liveListings(st, now);
    var mk = marketIndex(all);
    var have = countCurrency(p);
    var admin = isAdmin(p);
    var PW = 448, PH = 296;

    var mineCount = 0;

    for (var m = 0; m < all.length; m++)
    {
        if (String(all[m].sid) === me) mineCount++;
    }

    var ui = mappet.createUI(c, "handler").background();

    // --- arka plan
    var g = ui.graphics().rxy(0.5, 0.5).wh(PW, PH).anchor(0.5);

    g.shadow(4, 4, PW - 8, PH - 8, C(0xaa, 0x000000), C(0x00, 0x000000), 12);
    g.rect(0, 0, PW, PH, C(0xf6, 0x0b110e));
    g.gradient(0, 0, PW, 30, C(0xff, 0x0e6b44), C(0xf6, 0x0b110e));
    g.rect(0, 30, PW, 1, C(0xff, 0x00e676));
    g.rect(0, 31, PW, 1, C(0x40, 0x00e676));
    g.rect(0, 0, 3, PH, C(0xff, 0x00e676));
    g.rect(PW - 3, 0, 3, PH, C(0x60, 0x00e676));
    g.rect(12, PH - 26, PW - 24, 1, C(0x30, 0xffffff));
    g.text("Z\u00dcMR\u00dcT PAZARI", 36, 11, 0xffffff);
    g.text(all.length + " aktif ilan", PW / 2 + 40, 11, 0x80cbc4, 0.5, 0);
    g.text("Bakiye: " + have + " " + Z, PW - 12, 11, 0x69f0ae, 1, 0);
    g.text("\u0130lanlar " + (CFG.ttlDays > 0 ? CFG.ttlDays + " g\u00fcn" : "s\u00fcresiz") + " yay\u0131nda kal\u0131r  \u2022  Vitrin: " + CFG.featureCost + " " + Z + " / " + CFG.featureHours + " sa",
           PW / 2, PH - 17, 0x4f6b61, 0.5, 0);
```
