# Darklord.js — startBloodSpread() (satır 1151)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](startBloodSpread.md)

```javascript
    play(p.getWorld(), "minecraft:entity.wither.spawn", pos.x, pos.y + 0.1, pos.z, 0.42, 0.58);
    play(p.getWorld(), "minecraft:block.portal.trigger", pos.x, pos.y + 0.1, pos.z, 0.72, 0.34);
    p.send(TAG + "\u00a70Kara kan virus gibi yayiliyor. \u00a78" + pool.blockId + " / r=" + pool.radius + (pool.permanent ? " / kalici" : " / " + cfg.durationSeconds + "sn"));

    c.scheduleScript(BLOOD_POOL_LOOP_TICKS, function(ctx) {
        bloodSpreadLoop(ctx, p.getName(), runId, 1);
    });
}
```
