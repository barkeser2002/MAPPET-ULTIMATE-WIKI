# eldrixkorku.js — digerIsim() (satır 2586)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function digerIsim(c, hedefAd)
{
    var l = tumOyuncular(c);
    var adaylar = [];

    for (var i = 0; i < l.length; i++)
    {
        if (kucuk(l[i].getName()) !== kucuk(hedefAd)) adaylar.push(String(l[i].getName()));
    }

    return adaylar.length > 0 ? rastgeleSec(adaylar) : "Herobrine";
}
```
