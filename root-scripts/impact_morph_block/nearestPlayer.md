# impact_morph_block.js — nearestPlayer() (satır 44)

[← impact_morph_block.js](index.md) · [← Master](../../wiki.md)

```javascript
function nearestPlayer(world, x, y, z) {
    var list = world.getEntities(x, y, z, RANGE);
    for (var i = 0; i < list.size(); i++) {
        var e = list.get(i);
        if (e.isPlayer()) return e;
    }
    return null;
}
```
