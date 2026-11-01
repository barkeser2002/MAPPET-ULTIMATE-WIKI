# 3NPC.js — getMem() (satır 13)

[← 3NPC.js](index.md) · [← Master](../../wiki.md)

```javascript
function getMem(uuid) {
    if (!_nanoMem[uuid]) _nanoMem[uuid] = { tx: 0, tz: 0, arrived: false, bekle: false };
    return _nanoMem[uuid];
}
```
