# sonsuzlukeldiveni.js — geriGetirHepsi() (satır 1089)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function geriGetirHepsi(c)
{
    var kayit = tozKayitlari(c);
    var n = 0;

    for (var k in kayit)
    {
        if (kayit.hasOwnProperty(k) && geriGetirKisi(c, k)) n++;
    }

    return n;
}
```
