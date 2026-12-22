# ezo8.js — zeminBul() (satır 661)

[← ezo8.js](index.md) · [← Master](../../wiki.md)

```javascript
function zeminBul(w, x, y, z) {
    var bx = Math.floor(x);
    var bz = Math.floor(z);
    var baslangic = Math.floor(y) - 1;

    for (var by = baslangic; by >= 1; by--) {
        var block = null;

        try {
            block = w.getBlock(bx, by, bz);
        } catch (e) {}

        if (!block) continue;

        var air = true;

        try {
            air = block.isAir();
        } catch (e2) {}

        if (air) continue;

        var collision = true;

        try {
            collision = block.hasCollision(w, bx, by, bz);
        } catch (e3) {}

        if (!collision) continue;

        var a = null;
        var b = null;

        try {
            a = w.getBlock(bx, by + 1, bz);
            b = w.getBlock(bx, by + 2, bz);
        } catch (e4) {}

        if (!a || !b) continue;

        var aAir = false;
        var bAir = false;

        try {
            aAir = a.isAir();
            bAir = b.isAir();
        } catch (e5) {}

        if (!aAir || !bAir) continue;

        return {
            x: bx + 0.5,
            y: by + 1.02,
            z: bz + 0.5
        };
    }

    return null;
}
```
