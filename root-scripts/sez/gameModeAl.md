# sez.js — gameModeAl() (satır 104)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function gameModeAl(p) { try { var g = Number(p.getGameMode()); if (!isNaN(g)) return g; } catch (e) {} return 0; }
```
