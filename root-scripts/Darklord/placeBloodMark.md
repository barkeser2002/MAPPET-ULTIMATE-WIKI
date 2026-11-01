# Darklord.js — placeBloodMark() (satır 1812)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function placeBloodMark(c, p)
{
    var target = getRayEntity(p, BLOOD_MARK_RANGE);
    if (!target || !target.isPlayer || !target.isPlayer() || equalsName(target.getName(), p.getName()))
    {
        p.send(TAG + "\u00a78Muhur icin bir oyuncuya bakmalisin.");
        return;
    }

    var role = roleByPlayer(p.getName());
    var pos = target.getPosition();
    var mark = {
        name: target.getName(),
        uuid: uuidOf(target),
        by: p.getName(),
        byRp: role ? role.rp : p.getName(),
        x: pos.x,
        y: pos.y,
        z: pos.z,
        dim: getDimensionSafe(target),
        time: nowMs()
    };

    saveBloodMark(c, mark);
    spawnMarkBurst(target.getWorld(), pos.x, pos.y + 1.0, pos.z);
    play(target.getWorld(), "minecraft:entity.elder_guardian.curse", pos.x, pos.y + 1.0, pos.z, 0.65, 0.45);
    p.send(TAG + "\u00a74" + target.getName() + " \u00a78uzerine kan muhru birakildi.");
}
```
