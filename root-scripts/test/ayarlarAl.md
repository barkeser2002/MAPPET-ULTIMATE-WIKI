# test.js — ayarlarAl() (satır 450)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function ayarlarAl(p) {
    var key = "pc_ayar_" + lk(pName(p));
    var a = loadJSON(key, null);
    if (!a || typeof a !== "object") a = varsayilanAyar();
    if (typeof a.tema !== "number" || a.tema < 0 || a.tema >= TEMALAR.length) a.tema = 0;
    if (typeof a.duvar !== "number" || a.duvar < 0 || a.duvar >= DUVARLAR.length) a.duvar = 0;
    if (typeof a.bildirim !== "boolean") a.bildirim = true;
    if (typeof a.saat24 !== "boolean") a.saat24 = true;
    if (typeof a.ticker !== "boolean") a.ticker = true;
    return a;
}
```
