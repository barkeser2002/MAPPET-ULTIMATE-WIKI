# Darklord.js — emergeFromBloodMark() (satır 1914)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function emergeFromBloodMark(c, p)
{
    var mark = loadBloodMark(c);
    if (!mark || !mark.name)
    {
        p.send(TAG + "\u00a78Aktif kan muhru yok.");
        return;
    }

    var target = findMarkedEntity(c, mark);
    if (!target || !sameDimensionSafe(p, target))
    {
        p.send(TAG + "\u00a78Muhur bedeni bu boyutta yakalanamiyor.");
        return;
    }

    var from = p.getPosition();
    var tp = target.getPosition();
    var yaw = 0;
    try { yaw = target.getYaw() * Math.PI / 180; } catch (e1) {}

    var bx = Math.sin(yaw) * 1.2;
    var bz = -Math.cos(yaw) * 1.2;

    spawnTransitBurst(p.getWorld(), from.x, from.y + 0.8, from.z);
    try { p.setPosition(tp.x + bx, tp.y, tp.z + bz); } catch (e2) {}
    try { p.setFallDistance(0); } catch (e3) {}

    var np = p.getPosition();
    spawnTransitBurst(p.getWorld(), np.x, np.y + 0.8, np.z);
    play(p.getWorld(), "minecraft:entity.endermen.teleport", np.x, np.y + 1.0, np.z, 1.0, 0.45);
    p.send(TAG + "\u00a74Muhurden ortaya ciktin: \u00a7f" + mark.name);
}
```
