# lokianimasyon.js — sihirHalkasi() (satır 1060)

[← lokianimasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
// Ye\u015fil-alt\u0131n sihir halkas\u0131 (yerde, verilen yar\u0131\u00e7apta)
function sihirHalkasi(world, x, y, z, r, n)
{
    for (var i = 0; i < n; i++)
    {
        var a = i * 6.2832 / n;

        par(world, (i % 2 === 0) ? "happyVillager" : "fireworksSpark", x + Math.cos(a) * r, y + 0.1, z + Math.sin(a) * r, 1, 0, 0.05, 0, 0.02);
    }
}
```
