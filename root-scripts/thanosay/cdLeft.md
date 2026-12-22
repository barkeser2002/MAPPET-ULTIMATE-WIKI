# thanosay.js — cdLeft() (satır 186)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function cdLeft(uid) { return Math.max(0, Math.ceil((gnum(NS + "cd." + uid) - nowMs()) / 1000)); }
```
