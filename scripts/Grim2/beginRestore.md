# Grim2.js — beginRestore() (satır 413)

[← Grim2.js](index.md) · [← Master](../../wiki.md)

```javascript
function beginRestore(c, world, cx, cy, cz, pulled) {
    mappet.set(PHASE_KEY, "restoring");
    mappet.set(PULL_KEY, "0");

    if (pulled) {
        world.playSound(SOUND_PULL, cx, cy + 1, cz, 2.2, 1.45);
        world.playSound(SOUND_RESTORE, cx, cy + 1, cz, 1.8, 0.75);
    } else {
        world.playSound(SOUND_DONE, cx, cy + 1, cz, 2.2, 0.8);
    }

    c.scheduleScript("restoreStep", 1);
}
```
