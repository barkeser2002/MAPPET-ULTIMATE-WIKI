# Titanpoweramasyali.js — toggleTo() (satır 192)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function toggleTo(c, p, on)
{
    var st = S(c);

    setOn(st, on);
    logAdd(st, "toggle", String(p.getName()), "", on ? "A\u00c7ILDI" : "KAPATILDI");

    try
    {
        p.sendTitleDurations(5, 30, 10);
        p.sendTitle(on ? "\u00a76\u00a7lTITAN POWER" : "\u00a77\u00a7lTITAN POWER");
        p.sendSubtitle(on ? "\u00a7aA\u00c7IK  \u2022  yumruklar alevlenir" : "\u00a7cKAPALI  \u2022  yumruk normal");
    }
    catch (e) {}

    sfx(p, on ? "minecraft:entity.wither.spawn" : "minecraft:block.fire.extinguish", on ? 0.35 : 0.6, on ? 1.4 : 1.0);

    if (on)
    {
        try
        {
            var pos = p.getPosition();

            p.getWorld().spawnParticles(mappet.getParticleType("flame"), true, pos.x, pos.y + 1, pos.z, 40, 0.5, 0.8, 0.5, 0.05);
        }
        catch (e2) {}
    }
}
```
