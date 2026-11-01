# KlonlanmaLal.js — groundY() (satır 594)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function groundY(world, x, nearY, z) {
    var bx = Math.floor(x);
    var bz = Math.floor(z);
    var base = Math.floor(nearY);

    for (var y = base + 2; y >= base - 10; y--) {
        if (!isAirAt(world, bx, y, bz) && isAirAt(world, bx, y + 1, bz)) {
            return y + 1.0;
        }
    }

    for (var up = base + 3; up <= base + 5; up++) {
        if (!isAirAt(world, bx, up - 1, bz) && isAirAt(world, bx, up, bz)) {
            return up;
        }
    }

    return nearY;
}
```
