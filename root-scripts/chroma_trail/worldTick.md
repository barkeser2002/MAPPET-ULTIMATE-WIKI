# chroma_trail.js — worldTick() (satır 119)

[← chroma_trail.js](index.md) · [← Master](../../wiki.md)

```javascript
function worldTick(server) {
    try { return Number(server.getWorld(0).getTotalTime()); } catch (e) {}
    return Math.floor(now() / 50);
}
```
