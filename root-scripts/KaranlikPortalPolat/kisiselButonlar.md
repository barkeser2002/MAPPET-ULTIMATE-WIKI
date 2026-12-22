# KaranlikPortalPolat.js — kisiselButonlar() (satır 158)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Oyuncunun kendi kişisel butonları
function kisiselButonlar(p)
{
    try
    {
        var r = String(p.getStates().getString(K_KISISEL));

        if (r === "" || r === "null" || r === "undefined") return [];

        var a = JSON.parse(r);
        var temiz = [];

        if (!Array.isArray(a)) return [];

        for (var i = 0; i < a.length; i++)
        {
            if (a[i] && typeof a[i].ad === "string" && typeof a[i].komut === "string") temiz.push(a[i]);
        }

        return temiz;
    }
    catch (err)
    {
        return [];
    }
}
```
