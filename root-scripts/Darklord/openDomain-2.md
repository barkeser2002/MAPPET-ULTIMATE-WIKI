# Darklord.js — openDomain() (satır 1948)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](openDomain.md)

```javascript
    play(p.getWorld(), "minecraft:entity.enderdragon.flap", pos.x, pos.y + 0.8, pos.z, 0.85, 0.42);
    play(p.getWorld(), "minecraft:block.glass.place", pos.x, pos.y + 0.8, pos.z, 1.0, 0.55);
    p.send(TAG + "\u00a7fAlan genisletme basladi. \u00a78Kapatmak icin \u00a74!alan_kapan");

    c.scheduleScript(DOMAIN_LOOP_TICKS, function(ctx) {
        domainLoop(ctx, runId, 1);
    });
}
```
