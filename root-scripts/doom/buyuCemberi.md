# doom.js — buyuCemberi() (satır 397)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Buyu cemberi: dis halka + ic halka + heksagram
function buyuCemberi(w, c0, u, v, yr, a0, yogun)
{
    var n = Math.round((10 + yr * 9) * yogun);

    cember(w, RENK.yesil, c0, u, v, yr, n, a0);
    cember(w, RENK.turkuaz, c0, u, v, yr * 0.74, Math.round(n * 0.7), -a0);
    yildiz(w, RENK.acik, c0, u, v, yr * 0.74, 6, 2, a0, Math.max(2, Math.round(yr * 3 * yogun)));
}
```
