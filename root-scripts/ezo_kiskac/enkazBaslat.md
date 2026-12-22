# ezo_kiskac.js — enkazBaslat() (satır 517)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](enkazBaslat-2.md)

```javascript
// =====================================================================
//  ENKAZ — etraftaki gerçek blokların kopyaları saçılır
// =====================================================================
function enkazBaslat(ctx, B) {
    var ww = ctx.getWorld(), ids = [], seen = {};
    for (var dx = -3; dx <= 3; dx++) {
        for (var dz = -3; dz <= 3; dz++) {
            try {
                var gy = yuzeyY(ww, B.x + dx, B.z + dz, B.y) - 1;
                var id = String(ww.getBlock(Math.floor(B.x + dx), gy, Math.floor(B.z + dz)).getBlockId());
                if (gecirgen(id) || id === "minecraft:bedrock" || id.indexOf("water") >= 0 || id.indexOf("lava") >= 0) continue;
                if (!seen[id]) { seen[id] = 1; ids.push(id); }
            } catch (e) {}
        }
    }
    ids = ids.slice(0, 8);
    ids.push("minecraft:emerald_block");
    ids.push("minecraft:slime");
    var mor = [];
    for (var i = 0; i < ids.length; i++) {
        try { mor.push(mappet.createMorph('{Name:"block",Block:"' + ids[i] + '"}')); } catch (e2) {}
    }
    if (mor.length === 0) return;
    var list = [];
    for (var k = 0; k < CONFIG.enkaz; k++) {
        var a = Math.random() * Math.PI * 2, sp = 0.35 + Math.random() * 0.8;
        list.push({ m: mor[Math.floor(Math.random() * mor.length)],
                    x: B.x + (Math.random() - 0.5) * 0.8, y: B.y + (Math.random() - 0.5) * 0.8, z: B.z + (Math.random() - 0.5) * 0.8,
                    vx: Math.cos(a) * sp, vy: 0.45 + Math.random() * 0.75, vz: Math.sin(a) * sp,
                    yaw: Math.random() * 360, dyaw: (Math.random() - 0.5) * 40,
                    pit: 0, dpit: (Math.random() - 0.5) * 30, hak: 55, bitti: false });
    }
```
