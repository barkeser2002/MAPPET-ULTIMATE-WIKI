# asdasdasdad.js — parcacik() (satır 228)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function parcacik(c, h, tip, adet, yay, yuk, hiz) {
    try {
        var po = h.getPosition();
        dunya(c, h).spawnParticles(mappet.getParticleType(tip), true, po.x, po.y + yuk, po.z, adet, yay, yay, yay, hiz);
    } catch (err) {}
}
```
