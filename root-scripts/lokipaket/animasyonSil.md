# lokipaket.js — animasyonSil() (satır 372)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// Karsilastirma icin: kok seviyedeki Animation blogunu cikarir
function animasyonSil(snbt)
{
    var k = kokBol(snbt);

    if (k === null) return String(snbt);

    var kalan = [];

    for (var i = 0; i < k.parcalar.length; i++)
    {
        if (!animasyonOgesiMi(k.parcalar[i])) kalan.push(k.parcalar[i]);
    }

    return "{" + kalan.join(",") + k.son;
}
```
