# KaranlikPortalPolat.js — ozelButonlar() (satır 139)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function ozelButonlar(c)
{
    var l = jsonOku(c, K_OZEL);
    var temiz = [];

    for (var i = 0; i < l.length; i++)
    {
        if (l[i] && typeof l[i].ad === "string" && typeof l[i].komut === "string") temiz.push(l[i]);
    }

    return temiz;
}
```
