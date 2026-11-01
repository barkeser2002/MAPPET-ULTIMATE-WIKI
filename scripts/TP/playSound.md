# TP.js — playSound() (satır 191)

[← TP.js](index.md) · [← Master](../../wiki.md)

```javascript
function playSound(p, sound) {
    try {
        var pos = p.getPosition();
        p.getWorld().playSound(sound, pos.x, pos.y, pos.z, 1.0, 1.0);
    } catch (e) {}
}
```
