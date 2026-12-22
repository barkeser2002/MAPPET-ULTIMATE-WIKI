# ezo_kiskac.js — geriYukle() (satır 147)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- Blok kırma (hepsi geri gelir) ----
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
