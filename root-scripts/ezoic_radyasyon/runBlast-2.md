# ezoic_radyasyon.js — runBlast() (satır 237)

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](runBlast.md)

```javascript
        spawnFx(w, "happyVillager", krx, cy + 0.5, krz, 3, 0.5, 1.0, 0.5, 0.03);
    }
    // İkinci halka 22 blokta
    for (var k2 = 0; k2 < 18; k2++) {
        var k2a = (k2 / 18) * Math.PI * 2;
        var k2x = cx + Math.cos(k2a) * 22;
        var k2z = cz + Math.sin(k2a) * 22;
        spawnFx(w, "largeexplode", k2x, cy, k2z, 1, 0.3, 0.3, 0.3, 0.0);
    }

    // 30 blok içindeki tüm canlılara push + event
    var entities = w.getEntities(cx, cy, cz, OUTER_RADIUS);
    for (var ei = 0; ei < entities.size(); ei++) {
        var e = entities.get(ei);
        if (e.isSame(p) || isEzoic(e)) continue;
        var epos = e.getPosition();
        var dx = epos.x - cx;
        var dy = epos.y - cy;
        var dz = epos.z - cz;
        var d  = Math.sqrt(dx*dx + dy*dy + dz*dz);
        if (d < 0.01) d = 0.01;
        var push = 2.5 * (1 - Math.min(d, OUTER_RADIUS) / OUTER_RADIUS) + 1.2;
        e.addMotion((dx/d) * push, 1.1, (dz/d) * push);
        e.setFallDistance(0);
        e.executeCommand("/mp event trigger @s ezodm");
    }

    // Blok yıkımı — 12 blok yarıçapında küre (yıkımı 15 altında tutarak lag kontrolü)
    destroySphere(c, cx, cy, cz, 12, true);

    // Yumuşak ikinci dalga sesleri
    c.scheduleScript(8, function (ctx) {
        var ww = ctx.getWorld();
        ww.playSound("minecraft:entity.generic.explode", cx, cy, cz, 2.5, 0.3);
        spawnFx(ww, "largesmoke", cx, cy + 1, cz, 80, 6, 3, 6, 0.05);
    });
}
```
