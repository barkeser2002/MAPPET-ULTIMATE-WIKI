# KlonlanmaLal.js — isAirAt() (satır 614)

[← KlonlanmaLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function isAirAt(world, x, y, z) {
    try {
        return world.getBlock(x, y, z).isAir();
    } catch (e) {
        return true;
    }
}
```
