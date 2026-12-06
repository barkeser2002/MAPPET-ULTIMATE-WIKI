# codemandeath.js — sSet() (satır 79)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
function sSet(p, k, v) {
    var key = k + "_" + uuid(p);
    try { if (SS && (!SS.has(key) || String(SS.getString(key)) !== String(v))) SS.setString(key, String(v)); } catch (e) {}
}
```
