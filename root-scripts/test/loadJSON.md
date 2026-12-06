# test.js — loadJSON() (satır 373)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function loadJSON(k, def) {
    try {
        var s = getStr(k);
        if (!s) return def;
        var v = JSON.parse(s);
        return (v === null || v === undefined) ? def : v;
    } catch (e) { return def; }
}
```
