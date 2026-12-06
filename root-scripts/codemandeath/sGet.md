# codemandeath.js — sGet() (satır 69)

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

```javascript
function sGet(p, k) {
    var key = k + "_" + uuid(p);
    try { if (SS && SS.has(key)) return String(SS.getString(key)); } catch (e) {}
    try { var st = p.getStates(); if (st.has(k)) return String(st.getString(k)); } catch (e2) {}
    return "";
}
```
