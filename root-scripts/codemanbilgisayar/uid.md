# codemanbilgisayar.js — uid() (satır 168)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function uid(pr) { UID_SAYAC++; return str(pr || "id") + nowMs().toString(36) + UID_SAYAC.toString(36) + Math.floor(Math.random() * 1296).toString(36); }
```
