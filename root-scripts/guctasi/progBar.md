# guctasi.js — progBar() (satır 1037)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function progBar(g, x, y, w, h, pct, col)
{
    g.rect(x, y, w, h, C(0xc0, 0x000000));
    g.gradient(x, y, Math.max(1, Math.round(w * clamp(pct, 0, 1))), h, C(0xff, lite(col)), C(0xff, dark(col)));
    edge(g, x, y, w, h, 0x4a3466, 0xa0);
}
```
