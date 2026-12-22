# m3rhaba.js — ses() (satır 557)

[← m3rhaba.js](index.md) · [← Master](../../wiki.md)

```javascript
function ses(w, x, y, z) {
    try {
        w.playSound(
            "minecraft:entity.endermen.teleport",
            x,
            y,
            z,
            1.4,
            1.0
        );
    } catch (e) {}
}
```
