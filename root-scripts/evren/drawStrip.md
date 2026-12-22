# evren.js — drawStrip() (satır 1560)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- katman 5: alt şerit (hazine)
function drawStrip(pen, c, p, nav)
{
    var name = String(p.getName());
    var f = facOf(c, name);
    var y = MY + CFG.MAP_H * TS + 8;

    pen.rect(MX - 3, y - 3, CFG.MAP_W * TS + 6, 28, TH.card, 0xff);
    pen.rect(MX - 3, y - 3, CFG.MAP_W * TS + 6, 1, TH.border);

    if (!f)
    {
        pen.text("Birli\u011fin yok \u2014 Birlik sekmesinden kur ya da kat\u0131l.", MX + 6, y + 5, TH.dim);

        return;
    }

    accrue(c, f);

    var map = mapState(c);

    pen.text(f.em + " " + trunc(f.n, 14), MX + 6, y + 1, f.col);
    pen.text("Hazine: " + SS + "e" + Math.floor(f.gp) + " GP" + SS + "a  (+" + incomeOf(f, map) + "/sa)", MX + 6, y + 12, TH.text);
    pen.text("B\u00f6lge: " + provCount(f, map) + "   Asker: " + troopsOf(f, map), MX + 190, y + 1, TH.dim);

    if (nav.toast && now() - nav.toast.ts < 8000) pen.text(trunc(nav.toast.t, 40), MX + 190, y + 12, nav.toast.c === undefined ? TH.green : nav.toast.c);
}
```
