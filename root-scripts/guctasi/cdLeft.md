# guctasi.js — cdLeft() (satır 217)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function cdLeft(uid, id) { return Math.max(0, Math.ceil((gnum(NS + "cd." + uid + "." + id) - nowMs()) / 1000)); }
```
