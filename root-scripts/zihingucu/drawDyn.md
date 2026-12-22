# zihingucu.js — drawDyn() (satır 1541)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](drawDyn-2.md)

```javascript
function drawDyn(g, c, p, L)
{
    g.removeAll();

    var name = nm(p);
    var tab = Math.round(Number(mappet.get("mz.tab." + name) || 0));
    var f = focusSync(p), sel = String(mappet.get("mz.sel." + name) || "");

    if (tab === 0)
    {
        var X = 156, W = 128;

        TX(g, "SE\u00c7\u0130L\u0130 Z\u0130H\u0130N", X, 98, 0x8a6ad8);

        var te = selectedEntity(c, p);

        if (te)
        {
            var tn = te.isPlayer() ? nm(te) : String(te.getName());
            var d = Math.round(dist3(p.getPosition(), te.getPosition()));

            TX(g, tn, X, 110, 0xffffff);
            TX(g, d + "m  " + arrowTo(p, te.getPosition()), X, 122, 0xb39ddb);

            var ms = "Basit zihin";

            if (te.isPlayer())
            {
                if (shieldOn(te) && powerOf(p) > powerOf(te)) ms = "\u00a78Kapal\u0131 zihin";
                else if (bondName(p) === tn) ms = "\u00a76Ba\u011fl\u0131 zihin";
                else ms = "\u00a77A\u00e7\u0131k / bilinmiyor";
            }

            TX(g, ms, X, 134, 0xaaaaaa);
        }
        else
        {
            TX(g, "Radardan bir noktaya", X, 110, 0x6a6088);
            TX(g, "t\u0131kla ya da bak\u0131\u015fla", X, 121, 0x6a6088);
            TX(g, "bir zihin se\u00e7", X, 132, 0x6a6088);
        }

        var Y = 148;

        if (L && L.read)
        {
            var left = Math.max(0, L.read.until - (L.age || 0));
            var Z = L.read;

            TX(g, "\u25cf OKUNAN \u2022 " + fmtTime(left), X, Y, 0xb36bff);
            TX(g, "Derinlik " + (Z.depth || 1) + "/3" + (Z.partial ? " (bulan\u0131k)" : ""), X, Y + 11, 0xd7b8ff);
```
