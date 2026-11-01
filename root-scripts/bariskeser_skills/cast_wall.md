# bariskeser_skills.js — cast_wall() (satır 1193)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cast_wall-2.md)

```javascript
function cast_wall(c) {
    var p = c.getPlayer(); if (!p) return;
    if (guard(p, "wall")) return;
    var w = c.getWorld(), pos = p.getPosition(), look = p.getLook();
    title(p, "§7§lKAFA DUVARI", "§fsiper");
    var bx = lookBasis(look);

    var glass = mappet.createBlockState("minecraft:stained_glass", 11); // mavi cam
    var saved = [];
    for (var wdt = -2; wdt <= 2; wdt++) {
        for (var hgt = 0; hgt < 4; hgt++) {
            var bxi = Math.round(pos.x + look.x * 2 + bx.rx * wdt);
            var byi = Math.floor(pos.y) + hgt;
            var bzi = Math.round(pos.z + look.z * 2 + bx.rz * wdt);
            try {
                var cur = w.getBlock(bxi, byi, bzi);
                var id = cur.getBlockId();
                if (id === "minecraft:air" || id === "minecraft:tallgrass" || id === "minecraft:snow_layer") {
                    saved.push({ x: bxi, y: byi, z: bzi, s: cur });
                    w.setBlock(glass, bxi, byi, bzi);
                    showHead(w, bxi + 0.5, byi + 0.5, bzi + 0.5, 1.0, 200);
                }
            } catch (e) {}
        }
    }
    w.playSound("minecraft:block.glass.place", pos.x, pos.y, pos.z, 2, 0.8);

    c.scheduleScript(200, function (cc) {
        var ww = cc.getWorld();
        for (var i = 0; i < saved.length; i++) {
            var b = saved[i];
            try {
                if (ww.getBlock(b.x, b.y, b.z).getBlockId() === "minecraft:stained_glass")
                    ww.setBlock(b.s, b.x, b.y, b.z);
            } catch (e) {}
            fx(ww, "cloud", b.x + 0.5, b.y + 0.5, b.z + 0.5, 4, 0.2, 0.2, 0.2, 0.02);
        }
```
