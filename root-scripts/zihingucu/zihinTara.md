# zihingucu.js — zihinTara() (satır 1200)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function zihinTara(c, p)
{
    if (focusSync(p) < SCAN_COST) { p.send(CHAT + "\u00a7cTarama i\u00e7in yeterli odak\u0131n yok."); return false; }

    focusAdd(p, -SCAN_COST);

    var arr = readersGet(nm(p), worldTime(p));

    if (arr.length === 0) p.send(CHAT + "\u00a77Zihnin \u015fu an temiz. Kimse seni okumuyor.");
    else
    {
        p.send(CHAT + "\u00a7cZihnin okunuyor! \u00a77(" + arr.length + " okuyucu)");

        for (var i = 0; i < arr.length; i++)
        {
            var known = powerOf(p) >= arr[i].p;

            p.send(CHAT + "\u00a78\u2022 " + (known ? "\u00a7d" + arr[i].n : "\u00a77Bilinmeyen bir zihin") + " \u00a78(g\u00fc\u00e7 " + (known ? arr[i].p : "?") + ", " + Math.ceil((arr[i].u - worldTime(p)) / 20) + " sn kald\u0131)");
        }
    }

    var bn = bondName(p);

    if (bn.length > 0) p.send(CHAT + "\u00a76\u21c4 Zihin ba\u011f\u0131: \u00a7f" + bn);

    return true;
}
```
