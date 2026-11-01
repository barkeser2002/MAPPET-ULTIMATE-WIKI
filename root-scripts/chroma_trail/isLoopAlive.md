# chroma_trail.js — isLoopAlive() (satır 193)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function isLoopAlive(server, name) {
    var hb = mappet.get(G_HB + name);
    if (hb === null || hb === undefined) return false;
    return worldTick(server) - Number(hb) < HB_TIMEOUT_TICKS;
}
```
