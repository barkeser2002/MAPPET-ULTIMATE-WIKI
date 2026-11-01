# Grim2.js — restoreStep() (satır 359)

[← Grim2.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](restoreStep.md)

```javascript
        world.playSound(SOUND_RESTORE, cx, cy + 1, cz, 1.1, 0.8 + (1 - t) * 0.6);
        spawnRestoreParticles(world, cx, cy, cz, Math.max(1, t * RADIUS));
    }

    c.setValue("acil_restore_step", step - 1);
    c.scheduleScript("restoreStep", RESTORE_INTERVAL);
}
```
