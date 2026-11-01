# Darklord.js — applyTozState() (satır 2876)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function applyTozState(c, p, tick)
{
    setInvisibleSafe(p, true);
    applyPotionSafe(p, "invisibility", 80, 0, false);
    applyPotionSafe(p, "minecraft:invisibility", 80, 0, false);
    setFlightNow(p, true);

    try { p.setFallDistance(0); } catch (e1) {}

    if (tick % TOZ_PACKET_REFRESH === 0) applyTozPacketsToAll(c, p);
    spawnTozOrbs(p.getWorld(), p, tick);
}
```
