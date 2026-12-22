# spatial_interference.js — sablonDoldur() (satır 365)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function sablonDoldur(t)
{
    return String(t)
        .replace(/\{n\}/g, function () { return String(rint(1, 999)); })
        .replace(/\{k\}/g, function () { return String(rint(1, 9)); })
        .replace(/\{p\}/g, function () { return String(rint(5, 95)); })
        .replace(/\{hex\}/g, function () { return hex(8); });
}
```
