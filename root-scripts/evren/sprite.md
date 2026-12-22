# evren.js — sprite() (satır 1274)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function sprite(pen, key, x, y, a)
{
    var sp = SPR[key];
    var s = sp.s;
    var ox = x + Math.floor((TS - sp.rows[0].length * s) / 2);
    var oy = y + Math.floor((TS - sp.rows.length * s) / 2) + 1;

    for (var r = 0; r < sp.rows.length; r++)
    {
        var row = sp.rows[r];
        var c0 = 0;

        while (c0 < row.length)
        {
            var ch = row.charAt(c0);

            if (ch === ".") { c0++; continue; }

            var run = 1;

            while (c0 + run < row.length && row.charAt(c0 + run) === ch) run++;

            pen.rect(ox + c0 * s, oy + r * s, run * s, s, sp.pal[ch], a);
            c0 += run;
        }
    }
}
```
