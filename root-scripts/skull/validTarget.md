# skull.js — validTarget() (satır 285)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
function validTarget(p, e, mobs, players)
{
    if (!e || e.isSame(p)) return false;
    if (!e.isLivingBase()) return false;
    if (e.isPlayer()) return players;
    if (e.isNPC() && !HIT_NPCS) return false;

    try
    {
        var cn = String(e.getMinecraftEntity().getClass().getSimpleName());

        if (cn === "EntityArmorStand") return false;
    }
    catch (err) {}

    return mobs;
}
```
