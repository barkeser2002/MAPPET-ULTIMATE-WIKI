# athenastore.js — urunListesi() (satır 288)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sekmeye göre ürün listesi
function urunListesi(p, kat)
{
    var l = [];
    var fav = favOku(p);

    for (var i = 0; i < URUNLER.length; i++)
    {
        var u = URUNLER[i];

        if (kat === "tum" || (kat === "fav" && fav.indexOf(u.id) >= 0) || u.kat === kat) l.push(u);
    }

    return l;
}
```
