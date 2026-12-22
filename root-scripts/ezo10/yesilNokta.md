# ezo10.js — yesilNokta() (satır 65)

[← ezo10.js](index.md) · [← Master](../../wiki.md)

```javascript
function yesilNokta(w, x, y, z, j) {
    var t = tipRed();
    if (!t || !w) return;
    var c = YESIL[Math.floor(Math.random() * YESIL.length)];
    try {
        w.spawnParticles(t, true,
            x + (Math.random() - 0.5) * j,
            y + (Math.random() - 0.5) * j,
            z + (Math.random() - 0.5) * j,
            0, c[0], c[1], c[2], 1.0);
    } catch (e) {}
}
```
