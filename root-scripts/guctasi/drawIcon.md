# guctasi.js — drawIcon() (satır 1060)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawIcon(g, name, x, y, s, base)
{
    var art = ICONS[name];

    for (var r = 0; r < art.length; r++)
    {
        var row = art[r];
        var k = 0;

        while (k < row.length)
        {
            var ch = row.charAt(k);

            if (ch === ".") { k++; continue; }

            var e = k;

            while (e < row.length && row.charAt(e) === ch) e++;

            var col = ch === "L" ? lite(base) : (ch === "D" ? dark(base) : (ch === "W" ? 0xffffff : base));

            g.rect(x + k * s, y + r * s, (e - k) * s, s, C(0xff, col));
            k = e;
        }
    }
}
```
