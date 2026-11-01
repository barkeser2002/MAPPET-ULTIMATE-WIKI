# hollow_purple.js — main() (satır 9)

[← hollow_purple.js](index.md) · [← Master](../../wiki.md)

Parça 7/15 · [önceki](main-6.md) · [sonraki](main-8.md)

```javascript
                }
            } catch (e) {}
        }
        if (end < savedBlocks.length) {
            ctx.scheduleScript(2, function(c3) { restoreBatch(c3, end); });
        } else {
            ctx.getWorld().playSound("minecraft:block.beacon.activate", cx, cy, cz, VOL_AMB, 1.4);
        }
    }

    // ---------- DEV TRAIL PATLAMASI (her 20 blokta) ----------
    function trailExplosion(ctx, ex, ey, ez) {
        // Sesler
        world.playSound("minecraft:entity.lightning.thunder",            ex, ey, ez, VOL_BIG, 0.5);
        world.playSound("minecraft:entity.generic.explode",              ex, ey, ez, VOL_BIG, 0.35);
        world.playSound("minecraft:entity.enderdragon_fireball.explode", ex, ey, ez, VOL_BIG, 0.5);
        world.playSound("gojo:hollow_purple",           ex, ey, ez, 5.0, 1.0);
        world.playSound("jujutsucraft:gokujo_murasaki", ex, ey, ez, 5.0, 1.0);

        // Devasa görsel
        drawSphere(ex, ey, ez, 9.0, morphGlow, 6, 0, 0, 0);
        blastDebris(ctx, ex, ey, ez, 110, 2.4, 24);
        shockwaveRing(ctx, ex, ey, ez, morphRing,    20.0, 14);
        shockwaveRing(ctx, ex, ey, ez, morphPurple,  28.0, 18);
        shockwaveRing(ctx, ex, ey, ez, morphDiamond, 14.0, 10);

        // Devasa partikül
        spawnFx("hugeexplosion", ex, ey, ez,  28, 1.5, 1.5, 1.5, 0.1);
        spawnFx("largeexplode",  ex, ey, ez,  55, 5.0, 5.0, 5.0, 0.0);
        spawnFx("largesmoke",    ex, ey, ez, 500, 7.0, 7.0, 7.0, 0.08);
```
