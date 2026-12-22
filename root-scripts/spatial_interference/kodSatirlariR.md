# spatial_interference.js — kodSatirlariR() (satır 414)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// UI terminali için satırlar: { t: metin, renk: RGB }
function kodSatirlariR(r, n)
{
    var l = [];

    for (var i = 0; i < n; i++)
    {
        var t = sablonDoldurR(HATA_SABLONLARI[Math.floor(r() * HATA_SABLONLARI.length)], r);
        var renk = 0xFF5555;

        if (t.indexOf("WARN") === 0) renk = 0xFFD34E;
        else if (t.indexOf("INFO") === 0 || t.indexOf("CODE-MAN") === 0) renk = 0x55FF99;

        if (r() < 0.15) t = bozukMetinR(r, 12 + Math.floor(r() * 18));

        l.push({ t: kisalt(t, 58), renk: renk });
    }

    return l;
}
```
