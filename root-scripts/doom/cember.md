# doom.js — cember() (satır 436)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// u ve v birim vektorlerinin gerdigi duzlemde cember
function cember(w, k, c0, u, v, yr, n, a0)
{
    for (var i = 0; i < n; i++)
    {
        var a = a0 + i * 6.2832 / n;
        var ca = Math.cos(a) * yr, sa = Math.sin(a) * yr;

        toz(w, k, c0.x + u.x * ca + v.x * sa, c0.y + u.y * ca + v.y * sa, c0.z + u.z * ca + v.z * sa);
    }
}
```
