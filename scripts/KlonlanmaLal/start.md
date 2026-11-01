# KlonlanmaLal.js — start() (satır 95)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function start(c) {
    var p = getPlayer(c);
    if (!p) return;

    spawnClones(c, p, DEFAULT_COUNT, true);
}
```
