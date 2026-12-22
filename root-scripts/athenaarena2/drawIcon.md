# athenaarena2.js — drawIcon() (satır 378)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
function drawIcon(g, name, x, y, s, col)
{
    var bm = ICONS[name];

    for (var r = 0; r < bm.length; r++)
    {
        var c = 0;

        while (c < 7)
        {
            if (bm[r].charAt(c) === "#")
            {
                var e = c + 1;

                while (e < 7 && bm[r].charAt(e) === "#") e++;

                R(g, x + c * s, y + r * s, (e - c) * s, s, col);
                c = e;
            }
            else c++;
        }
    }
}
```
