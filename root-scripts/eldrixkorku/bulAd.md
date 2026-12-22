# eldrixkorku.js — bulAd() (satır 958)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function bulAd(dizi, ad)
{
    for (var i = 0; i < dizi.length; i++)
    {
        if (dizi[i].ad === ad) return dizi[i];
    }

    return dizi[0];
}
```
