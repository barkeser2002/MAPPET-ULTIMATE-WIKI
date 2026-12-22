# eldrixkorku.js — skinDondur() (satır 3632)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Gölge sekmesindeki skin kutusunu kütüphane sırasıyla değiştirir
function skinDondur(c, d)
{
    var dizi = ["", "@hedef", "@ben"].concat(skinAdlari(c));
    var simdiki = kucuk(kirp(d.skin));
    var idx = -1;

    for (var i = 0; i < dizi.length; i++)
    {
        if (kucuk(dizi[i]) === simdiki) idx = i;
    }

    d.skin = dizi[(idx + 1) % dizi.length];
}
```
