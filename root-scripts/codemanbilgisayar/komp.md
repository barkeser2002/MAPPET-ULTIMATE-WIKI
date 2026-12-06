# codemanbilgisayar.js — komp() (satır 4148)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function komp(uc, id) {
    if (KOMP) return KOMP[id];
    try { return uc.get(id); } catch (e) { return null; }
}
```
