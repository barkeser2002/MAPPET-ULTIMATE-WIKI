# teknolojiamasyali.js — ring() (satır 176)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function ring(ex, x, y, z, r, n, col, rot)
{
    for (var i = 0; i < n; i++)
    {
        var a = rot + i * 6.2832 / n;

        pc(ex, x + Math.cos(a) * r, y, z + Math.sin(a) * r, col);
    }
}
```
