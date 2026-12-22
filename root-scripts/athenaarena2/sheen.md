# athenaarena2.js — sheen() (satır 818)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
// capraz isik suzmesi: (ax,ay) sol ust, size kare alan
function sheen(g, ax, ay, size, pos, width, alpha)
{
    var seg = 8, sh = size / seg;

    for (var s = 0; s < seg; s++)
    {
        var sx = pos + (seg - s) * (width * 0.45);
        var x0 = Math.max(ax, sx), x1 = Math.min(ax + size, sx + width);

        if (x1 > x0) R(g, x0, ay + s * sh, x1 - x0, sh, C(alpha, 0xffffff));
    }
}
```
