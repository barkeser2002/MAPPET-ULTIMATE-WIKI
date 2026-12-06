# test.js — undoPush() (satır 890)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function undoPush(p, grid) {
    var u = undoAl(p);
    u.push(klonGrid(grid));
    while (u.length > CONFIG.maxUndo) u.shift();
    undoYaz(p, u);
    redoYaz(p, []);
}
```
