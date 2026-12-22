# KaranlikKollar.js — vurusOrani() (satır 475)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
// Vuruşun anlık "uzanma" oranı g (0..1): uzan -> tut -> geri çekil
function vurusOrani(yas)
{
    if (yas < VURUS_UZAMA)
    {
        var u = (yas + 1) / VURUS_UZAMA;

        return 1 - (1 - u) * (1 - u);              // yavaşlayarak uzanır (ease-out)
    }

    if (yas < VURUS_UZAMA + VURUS_TUTMA) return 1;

    var r = (yas - VURUS_UZAMA - VURUS_TUTMA + 1) / VURUS_GERI;

    return Math.max(0, 1 - r * r);                  // hızlanarak geri çekilir (ease-in)
}
```
