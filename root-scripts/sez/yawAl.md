# sez.js — yawAl() (satır 102)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function yawAl(p) { try { var v = Number(p.getYaw()); if (!isNaN(v)) return v; } catch (e) {} return 0; }
```
