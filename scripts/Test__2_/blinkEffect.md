# Test (2).js — blinkEffect() (satır 586)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function blinkEffect(c, x, y, z) {
    var w = c.getWorld();
    w.playSound("entity.witch.ambient", x, y, z, 0.75, 1.7);
    w.playSound("block.note.hat", x, y, z, 0.7, 1.9);
    w.playSound("block.note.pling", x, y, z, 0.7, 0.9);
    w.playSound("entity.endermen.teleport", x, y, z, 0.55, 1.45);
    fx(w, "witchMagic", x, y, z, 45, 0.55, 0.95, 0.55, 0.13);
    fx(w, "fireworksSpark", x, y, z, 38, 0.45, 0.85, 0.45, 0.05);
    fx(w, "magicCrit", x, y, z, 26, 0.4, 0.75, 0.4, 0.08);
}
```
