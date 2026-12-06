# test.js — stStr() (satır 394)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function stStr(p, k, def) {
    try {
        var v = p.getStates().getString(k);
        return (v === null || v === undefined || v === "") ? def : String(v);
    } catch (e) { return def; }
}
```
