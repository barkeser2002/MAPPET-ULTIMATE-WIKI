# codemanbilgisayar.js — undoPush() (satır 3651)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function undoPush(p, px) { var u = undoAl(p); u.u.push(px); while (u.u.length > CONFIG.maxUndo) u.u.shift(); u.r = []; undoYaz(p, u); }
```
