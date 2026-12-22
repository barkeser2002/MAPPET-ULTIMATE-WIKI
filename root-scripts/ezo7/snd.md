# ezo7.js — snd() (satır 191)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function snd(w, id, x, y, z, volume, pitch) {
    if (!CONFIG.ses) return;

    try {
        w.playSound(
            "minecraft:" + id,
            x, y, z,
            volume, pitch
        );
    } catch (e) {}
}
```
