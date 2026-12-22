# guctasi.js — page_guide() (satır 1458)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function page_guide(X, g, ui)
{
    var sub = flt(X, "guide", "powers");
    var subs = [["powers", "G\u00fc\u00e7ler"], ["safe", "G\u00fcvenlik"], ["keys", "K\u0131sayollar"]];
    var i, k;

    for (i = 0; i < subs.length; i++) dtog(g, ui, "flt.guide." + subs[i][0], 124 + i * 100, 52, 96, 16, subs[i][1], sub === subs[i][0], GOLD);

    dcard(g, 124, 74, 384, 210, ACC, false);

    var y = 84;
    var items = GUIDE[sub];

    for (i = 0; i < items.length; i++)
    {
        T(g, items[i][0], 134, y, GOLD, 0);
        y += 11;

        var lines = wrapText(items[i][1], 64);

        for (k = 0; k < lines.length; k++) { T(g, lines[k], 134, y, 0xcdbfe3, 0); y += 10; }

        y += 7;
    }
}
```
