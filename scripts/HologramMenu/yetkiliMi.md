# HologramMenu.js — yetkiliMi() (satır 28)

[← HologramMenu.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkiliMi(e)
{
    try {
        var isim = e.getName();
        for (var i = 0; i < CONFIG.yetkili.length; i++)
            if (CONFIG.yetkili[i] === isim) return true;
    } catch(err) {}
    return false;
}
```
