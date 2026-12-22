# viltrumalt.js — triggerStructuredExplosion() (satır 70)

[← viltrumalt.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](triggerStructuredExplosion-2.md)

```javascript
/**
 * Ağaç kökü/dalı gibi düzensiz, dallanan bir çukur oluşturur.
 * Merkezde düzensiz kenarlı bir "çekirdek" çukur, ondan dışarı ve
 * aşağıya doğru rastgele yürüyen, zaman zaman alt dallara ayrılan
 * "kök" tünelleri açılır. Sonuç kare/daire değil, şekilsiz ve
 * organik bir patlama izine benzer.
 */
function triggerStructuredExplosion(c, targetX, targetY, targetZ) {
    var world = c.getWorld();
    var tx = Math.floor(targetX);
    var ty = Math.floor(targetY);
    var tz = Math.floor(targetZ);

    var blocks = [];
    var idMap = {}, idList = [];
    var carvedSet = {};
    var minY = 999, maxY = -999;

    // Bir bloğu "yok edilecekler" listesine ekleyen yardımcı fonksiyon
    function carve(bx, by, bz) {
        if (by < 0 || by > 255) return;

        var key = bx + "_" + by + "_" + bz;
        if (carvedSet[key]) return;
        carvedSet[key] = true;

        var state = world.getBlock(bx, by, bz);
        if (state === null || state.isAir()) return;

        var id = state.getBlockId();
        if (id === "minecraft:bedrock") return;

        var idIdx = idMap[id];
        if (idIdx === undefined) {
            idIdx = idList.length;
            idMap[id] = idIdx;
            idList.push(id);
        }

        blocks.push(bx, by, bz, idIdx, state.getMeta());
        if (by < minY) minY = by;
        if (by > maxY) maxY = by;
    }
```
