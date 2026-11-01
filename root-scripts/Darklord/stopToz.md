# Darklord.js — stopToz() (satır 2840)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function stopToz(c, p, announce)
{
    var name = p.getName();

    setTozActive(name, false);
    setServerVanish(c, p, false);
    setInvisibleSafe(p, false);
    removePotionSafe(p, "invisibility");
    removePotionSafe(p, "minecraft:invisibility");
    restoreFlightSnapshot(p);
    restoreTozPacketsToAll(c, p);

    var pos = p.getPosition();
    play(p.getWorld(), "minecraft:block.fire.extinguish", pos.x, pos.y + 1.0, pos.z, 0.9, 0.7);
    if (announce) p.send(TAG + "\u00a77Toz formu kapandi.");
}
```
