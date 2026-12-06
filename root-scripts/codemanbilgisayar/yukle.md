# codemanbilgisayar.js — yukle() (satır 380)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function yukle(k, def) {
    if (ONB.hasOwnProperty(k)) return ONB[k];
    var v = def;
    try {
        var s = getStr(k);
        if (s) { var p = JSON.parse(s); if (p !== null && p !== undefined) v = p; }
    } catch (e) { v = def; }
    ONB[k] = v;
    return v;
}
```
