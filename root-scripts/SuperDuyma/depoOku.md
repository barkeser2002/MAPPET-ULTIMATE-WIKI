# SuperDuyma.js — depoOku() (satır 173)

[← SuperDuyma.js](index.md) · [← Master](../../wiki.md)

```javascript
function depoOku(p, key) {
    var v = 0;
    try { v = p.getStates().getNumber(key); } catch (e1) {}
    if (v) return v;
    try {
        var m = mappet.get(key + "_" + p.getName());
        if (m !== null && m !== undefined) return m;
    } catch (e2) {}
    return 0;
}
```
