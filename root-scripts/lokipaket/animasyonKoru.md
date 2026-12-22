# lokipaket.js — animasyonKoru() (satır 389)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kok Animation blogunu, kaydedilen blokla degistirir (kayit bos ise blok kalmaz)
function animasyonKoru(snbt, kayit)
{
    var k = kokBol(snbt);

    if (k === null) return String(snbt);

    var kalan = [];

    for (var i = 0; i < k.parcalar.length; i++)
    {
        if (!animasyonOgesiMi(k.parcalar[i])) kalan.push(k.parcalar[i]);
    }

    if (kayit !== "") kalan.unshift(kayit);

    return "{" + kalan.join(",") + k.son;
}
```
