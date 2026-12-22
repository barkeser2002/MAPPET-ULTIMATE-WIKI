# lokipaket.js — animasyonYakala() (satır 357)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kok seviyedeki Animation blogunu AYNEN dondurur (yoksa ""). Ic ice morphlara dokunmaz.
function animasyonYakala(snbt)
{
    var k = kokBol(snbt);

    if (k === null) return "";

    for (var i = 0; i < k.parcalar.length; i++)
    {
        if (animasyonOgesiMi(k.parcalar[i])) return k.parcalar[i].replace(/^\s+|\s+$/g, "");
    }

    return "";
}
```
