# ezo2.js — geriYukle() (satır 114)

[← ezo2.js](index.md) · [← Master](../../wiki.md)

```javascript
function geriYukle(c, x, y, z, state) {
    c.scheduleScript(CONFIG.restoreTick, function (cc) {
        try {
            var ww = cc.getWorld();
            if (ww.getBlock(x, y, z).getBlockId() !== "minecraft:air") return;
            ww.setBlock(state, x, y, z);
        } catch (e) {}
    });
}
```
