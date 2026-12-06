# doom.js — yildiz() (satır 375)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yildiz cokgeni: kose i, kose i + atla ile birlesir (6/2 = heksagram, 5/2 = pentagram)
function yildiz(w, k, c0, u, v, yr, kose, atla, a0, adet)
{
    for (var i = 0; i < kose; i++)
    {
        var a1 = a0 + i * 6.2832 / kose;
        var a2 = a0 + (i + atla) * 6.2832 / kose;
        var p1 = nokta(c0.x + (u.x * Math.cos(a1) + v.x * Math.sin(a1)) * yr,
                       c0.y + (u.y * Math.cos(a1) + v.y * Math.sin(a1)) * yr,
                       c0.z + (u.z * Math.cos(a1) + v.z * Math.sin(a1)) * yr);
        var p2 = nokta(c0.x + (u.x * Math.cos(a2) + v.x * Math.sin(a2)) * yr,
                       c0.y + (u.y * Math.cos(a2) + v.y * Math.sin(a2)) * yr,
                       c0.z + (u.z * Math.cos(a2) + v.z * Math.sin(a2)) * yr);

        cizgiN(w, k, p1, p2, adet);
    }
}
```
