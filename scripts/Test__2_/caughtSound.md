# Test (2).js — caughtSound() (satır 578)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function caughtSound(c, x, y, z) {
    var w = c.getWorld();
    w.playSound("block.anvil.land", x, y, z, 0.85, 0.65);
    w.playSound("entity.illusion_illager.cast_spell", x, y, z, 1.1, 0.9);
    fx(w, "largeexplode", x, y, z, 1, 0.2, 0.2, 0.2, 0.01);
    fx(w, "witchMagic", x, y, z, 50, 0.6, 0.7, 0.6, 0.08);
}
```
