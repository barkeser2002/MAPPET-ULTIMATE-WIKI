# ezo9.js — yesil() (satır 122)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

```javascript
function yesil(w, x, y, z, n, j) {
    var t = tipRed();
    if (!t || !w) return;
    for (var i = 0; i < n; i++) {
        var c = YESIL[Math.floor(Math.random() * YESIL.length)];
        try {
            w.spawnParticles(t, true,
                x + (Math.random() - 0.5) * j,
                y + (Math.random() - 0.5) * j,
                z + (Math.random() - 0.5) * j,
                0, c[0], c[1], c[2], 1.0);
        } catch (e) {}
    }
}
```
