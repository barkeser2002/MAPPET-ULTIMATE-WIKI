# ezo3.js — snd() (satır 135)

[← ezo3.js](index.md) · [← Master](../../wiki.md)

```javascript
function snd(w, id, x, y, z, v, pitch) {
    if (!CONFIG.ses) return;

    try {
        w.playSound(
            "minecraft:" + id,
            x, y, z,
            v, pitch
        );
    } catch (e) {}
}
```
