# sez.js — pitchAl() (satır 103)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function pitchAl(p) { try { var v = Number(p.getPitch()); if (!isNaN(v)) return v; } catch (e) {} return 0; }
```
