# gojo_skills.js — toggle_infinity() (satır 1083)

[← gojo_skills.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](toggle_infinity.md)

```javascript
        pl.executeCommand("effect @s resistance 3 5 true");
        var pos = pl.getPosition();
        var ww  = ctx.getWorld();
        spawnFx(ww, "endRod",     pos.x, pos.y + 1, pos.z, 4, 0.5, 0.9, 0.5, 0.01);
        spawnFx(ww, "enchantmenttable", pos.x, pos.y + 1, pos.z, 6, 0.5, 0.9, 0.5, 0.6);
        if ((ctx.getServer() && ctx.getServer().getTotalTime ? ctx.getServer().getTotalTime() : 0) % 40 === 0) {
            ww.playSound("minecraft:block.beacon.ambient", pos.x, pos.y, pos.z, 0.4, 1.6);
        }

        ctx.scheduleScript(20, infLoop); // her 1 saniye
    }
    c.scheduleScript(1, infLoop);
}
```
