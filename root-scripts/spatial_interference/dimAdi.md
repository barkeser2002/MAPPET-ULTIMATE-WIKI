# spatial_interference.js — dimAdi() (satır 1234)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
function dimAdi(d)
{
    d = Number(d);

    if (d === 0) return "Ana Dünya";
    if (d === -1) return "Nether";
    if (d === 1) return "End";

    return "Boyut " + d;
}
```
