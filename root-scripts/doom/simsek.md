# doom.js — simsek() (satır 1678)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kirik cizgili simsek
function simsek(w, a, b, k)
{
    var n = Math.max(2, Math.min(9, Math.round(mesafe(a, b) / 1.6)));
    var once = a;

    for (var i = 1; i <= n; i++)
    {
        var f = i / n;
        var q = nokta(ara(a.x, b.x, f), ara(a.y, b.y, f), ara(a.z, b.z, f));

        if (i < n)
        {
            q.x += rnd(-0.35, 0.35);
            q.y += rnd(-0.35, 0.35);
            q.z += rnd(-0.35, 0.35);
        }

        cizgi(w, k, once, q, 0.3, 8);
        once = q;
    }

    par(w, "fireworksSpark", b.x, b.y, b.z, 6, 0.1, 0.1, 0.1, 0.08);
}
```
