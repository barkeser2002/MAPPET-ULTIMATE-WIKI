# guctasi.js — page_stone() (satır 1296)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](page_stone-2.md)

```javascript
function page_stone(X, g, ui, energy, P)
{
    var cf = X.cf;
    var i;

    // halka karti (sol ust)
    var rx = 124, ry = 52, rw = 122, rh = 102;

    dcard(g, rx, ry, rw, rh, ACC, energy >= cf.maxEn * 0.9);
    drawRing(g, rx + 61, ry + 46, 30, cf.enerji ? energy / cf.maxEn : 1, ACC);
    drawIcon(g, "gem", rx + 61 - 12, ry + 46 - 14, 3, ACC);
    T(g, cf.enerji ? String(energy) : "\u221E", rx + 61, ry + 66, 0xffffff, 0.5);
    T(g, "G\u00dc\u00c7 \u00c7EK\u0130RDE\u011e\u0130", rx + 61, ry + 8, GOLD, 0.5);
    dbtn(g, ui, "ps.dur", rx + 6, ry + rh - 18, rw - 12, 14, "T\u00dcM\u00dcN\u00dc DURDUR", 0x7a6a8a, true, "I\u015f\u0131n, a\u015f\u0131r\u0131 y\u00fckleme ve nova'y\u0131 durdurur");

    for (i = 0; i < CARDS.length; i++)
    {
        var cd = CARDS[i];
        var slot = i + 1;
        var x = 124 + (slot % 3) * 131;
        var y = 52 + Math.floor(slot / 3) * 110;
        var w = 122, h = 102;
        var cost = cf.cost[cd.cost];
        var isOn = (cd.kind === "toggle" && P.ov) || (cd.kind === "beam" && P.bm > 0) || (cd.id === "nv" && P.nv);
        var cdl = cd.id === "pn" ? cdLeft(X.uid, "pn") : (cd.id === "sl" ? cdLeft(X.uid, "sl") : (cd.id === "nv" ? cdLeft(X.uid, "nv") : 0));
        var can = !cf.enerji || energy >= cost || isOn;
        var state, scol;

        if (isOn) { state = cd.id === "nv" ? "\u015eARJ" : "AKT\u0130F"; scol = 0x69f0ae; }
        else if (cdl > 0) { state = cdl + " sn"; scol = 0xffb74d; can = false; }
        else if (!can) { state = "ENERJ\u0130 YOK"; scol = 0xff8a80; }
        else { state = "HAZIR"; scol = 0x69f0ae; }

        dcard(g, x, y, w, h, cd.col, isOn);
```
