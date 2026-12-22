# eldrixkorku.js — jetonluSonra() (satır 252)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Jeton değişmediyse (DURDUR basılmadıysa) çalıştırır.
function jetonluSonra(c, ad, tick, fn)
{
    var jeton = jetonOku(c, ad);

    sonra(c, tick, function (e)
    {
        if (jetonOku(e, ad) === jeton) fn(e);
    });
}
```
