# havalinis.js — toprakBuk() (satır 87)

[← havalinis.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](toprakBuk-2.md)

```javascript
    // Patlama (arazi bozmaz; yarik bizim, boylece tamamen geri yuklenir)
    var hpBefore = -1;
    if (!CFG.HURT_CASTER) { try { hpBefore = p.getHp(); } catch (e) {} }
    try { world.explode(cx + 0.5, cy + 1, cz + 0.5, CFG.TNT_POWER, false, false); }
    catch (e) { try { world.explode(cx + 0.5, cy + 1, cz + 0.5, CFG.TNT_POWER); } catch (e2) {} }
    if (hpBefore > 0) { try { p.setHp(hpBefore); } catch (e) {} }

    // 100 hasar
    var hit = 0;
    try {
        var list = world.getEntities(cx + 0.5, cy + 1, cz + 0.5, R);
        for (var i = 0; i < list.size(); i++) {
            var e = list.get(i);
            if (e === null || !e.isLivingBase()) continue;
            if (!CFG.HURT_CASTER && e.isSame(p)) continue;
            try { e.damage(CFG.DAMAGE); hit++; } catch (er) {}
            try { e.addMotion(0, 0.6, 0); } catch (er2) {}
        }
    } catch (e) {}

    snd(world, "minecraft:entity.generic.explode", cx, cy, cz, 4.0, 0.6);
    snd(world, "minecraft:block.gravel.break", cx, cy, cz, 3.0, 0.5);
    snd(world, "gravitygun:phys.superphys_launch", cx, cy, cz, 2.0, 0.8);
    fx(world, "explosion_huge", cx + 0.5, cy + 1, cz + 0.5, 3, 2, 0.5, 2, 0);
    fx(world, "smoke_large", cx + 0.5, cy + 1, cz + 0.5, 150, R * 0.5, 0.6, R * 0.5, 0.05);
    fx(world, "cloud", cx + 0.5, cy + 1, cz + 0.5, 80, R * 0.6, 0.3, R * 0.6, 0.08);
    try {
        p.sendTitleDurations(5, 30, 10);
        p.sendTitle("\u00a76\u00a7lTOPRAK B\u00dcKME");
        p.sendSubtitle("\u00a77" + hit + " canl\u0131 vuruldu \u2022 " + (saved.length / 5) + " blok yar\u0131ld\u0131");
    } catch (e) {}

    return { world: world, saved: saved, ids: ids, cx: cx, cy: cy, cz: cz, due: 0 };
}
```
