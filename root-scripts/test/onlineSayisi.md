# test.js — onlineSayisi() (satır 415)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function onlineSayisi(c) {
    try {
        var ps = c.getServer().getAllPlayers();
        if (ps && typeof ps.size === "function") return Number(ps.size());
    } catch (e) {}
    return 1;
}
```
