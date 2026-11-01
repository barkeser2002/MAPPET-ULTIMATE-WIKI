# divide.js — yetkiliMi() (satır 28)

[← divide.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkiliMi(p) {
    if (!CONFIG.YETKILILER || CONFIG.YETKILILER.length === 0) return true;

    var isim = String(p.getName());

    for (var i = 0; i < CONFIG.YETKILILER.length; i++) {
        if (String(CONFIG.YETKILILER[i]).toLowerCase() === isim.toLowerCase()) return true;
    }

    return false;
}
```
