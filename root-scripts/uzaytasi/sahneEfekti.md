# uzaytasi.js — sahneEfekti() (satır 297)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function sahneEfekti(c, w, p, x, y, z, siddet)
{
    var s = efektStili(p);

    for (var i = 0; i < s.p.length; i++) parcacik(w, s.p[i], x, y + 1, z, Math.round(18 * siddet), 0.35, 0.7, 0.35, 0.5);
}
```
