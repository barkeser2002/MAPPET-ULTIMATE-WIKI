# codemanmorph.js — gs() (satır 74)

[← codemanmorph.js](index.md) · [← Master](../../wiki.md)

```javascript
function gs(st, k) { try { if (st.has(k)) { var v = st.getString(k); return v === null ? "" : String(v); } } catch (e) {} return ""; }
```
