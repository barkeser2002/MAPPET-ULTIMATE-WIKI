# eldrixkorku.js — yap_golge() (satır 1022)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](yap_golge-4.md)

```javascript
    if (statik)
    {
        goster(h, sureTick, 0, 0, 0);
    }
    else
    {
        var adim = 3;
        var adimSayisi = Math.max(1, Math.ceil(sureTick / adim));

        dongu(c, ad, adim, adimSayisi, function (i, e, hh)
        {
            var t = adimSayisi > 1 ? i / (adimSayisi - 1) : 0;

            return goster(hh, adim + 1, t, (i * adim) / 20, i) > 0;
        });
    }

    return "Gölge çağrıldı → " + ad + skinNot;
}
```
