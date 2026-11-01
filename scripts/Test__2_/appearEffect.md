# Test (2).js — appearEffect() (satır 609)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function appearEffect(c, p) {
    var pos = p.getPosition();
    var x = pos.x, y = pos.y + 0.9, z = pos.z;
    var w = c.getWorld();
    w.playSound("entity.firework.launch", x, y, z, 0.65, 1.55);
    w.playSound("block.note.harp", x, y, z, 0.85, 1.35);
    w.playSound("block.note.pling", x, y, z, 0.9, 1.9);
    fx(w, "fireworksSpark", x, y, z, 75, 0.65, 0.9, 0.65, 0.06);
    fx(w, "witchMagic", x, y, z, 35, 0.45, 0.85, 0.45, 0.12);
    fx(w, "cloud", x, y, z, 12, 0.18, 0.35, 0.18, 0.01);
}
```
