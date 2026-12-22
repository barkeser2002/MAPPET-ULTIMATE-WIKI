# KaranlikPortalPolat.js — yetkiListesi() (satır 237)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Menüden verilen yetkiler: [{ ad, duzenle, tp }]
function yetkiListesi(c)
{
    var l = jsonOku(c, K_YETKI);
    var temiz = [];

    for (var i = 0; i < l.length; i++)
    {
        if (l[i] && typeof l[i].ad === "string") temiz.push(l[i]);
    }

    return temiz;
}
```
