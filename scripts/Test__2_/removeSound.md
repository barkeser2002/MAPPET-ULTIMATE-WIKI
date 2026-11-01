# Test (2).js — removeSound() (satır 571)

[← Test (2).js](index.md) · [← Master](../../wiki.md)

```javascript
function removeSound(c, x, y, z) {
    var w = c.getWorld();
    w.playSound("block.note.bell", x, y, z, 0.45, 1.2);
    w.playSound("entity.item.pickup", x, y, z, 0.5, 1.7);
    fx(w, "happyVillager", x, y, z, 12, 0.3, 0.25, 0.3, 0.02);
}
```
