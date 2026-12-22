# amasyalienerjiisini.js — toz() (satır 160)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
// renkli toz: n=0 oldu\u011fu i\u00e7in dx,dy,dz = RGB (0..1)
function toz(w, x, y, z, col)
{
    par(w, "reddust", x, y, z, 0, Math.max(0.001, col[0]), Math.max(0.001, col[1]), Math.max(0.001, col[2]), 1.0);
}
```
