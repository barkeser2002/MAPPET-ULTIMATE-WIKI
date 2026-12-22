# spatial_interference.js — sablonDoldurR() (satır 385)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tohumlu (her karede aynı çıkan) üretim: UI terminali kareden kareye tutarlı kalsın diye
function sablonDoldurR(t, r)
{
    var h = "0123456789ABCDEF";

    return String(t)
        .replace(/\{n\}/g, function () { return String(1 + Math.floor(r() * 999)); })
        .replace(/\{k\}/g, function () { return String(1 + Math.floor(r() * 9)); })
        .replace(/\{p\}/g, function () { return String(5 + Math.floor(r() * 90)); })
        .replace(/\{hex\}/g, function ()
        {
            var o = "";

            for (var i = 0; i < 8; i++) o += h.charAt(Math.floor(r() * 16));

            return o;
        });
}
```
