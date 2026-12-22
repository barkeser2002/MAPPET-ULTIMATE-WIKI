# cekim_kuyusu.js — tick() (satır 380)

[← cekim_kuyusu.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](tick.md)

```javascript
    if (nowMs() - lastSound > 1000)
    {
        states.setNumber(STATE_LAST_SOUND, nowMs());
        try { world.playSound("minecraft:block.portal.ambient", cx, cy, cz, 0.5, 0.6); } catch (e) {}
    }

    c.scheduleScript(PULL_INTERVAL, function (ctx)
    {
        tick(ctx);
    });
}
```
