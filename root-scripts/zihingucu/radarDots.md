# zihingucu.js — radarDots() (satır 1316)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](radarDots-2.md)

```javascript
// ---------------------------------------------------------------- radar
// yakindaki zihinler: { x, y (radar merkezine gore piksel), uuid, name, kind, dist }
function radarDots(c, p)
{
    var pos = p.getPosition(), yaw = p.getYaw() * Math.PI / 180, world = p.getWorld();
    var fx = -Math.sin(yaw), fz = Math.cos(yaw), rx = -Math.cos(yaw), rz = -Math.sin(yaw);
    var r = Math.min(READ_RANGE, 45), sc = RR / READ_RANGE, out = [];
    var list = world.getEntities(pos.x - r, pos.y - r, pos.z - r, pos.x + r, pos.y + r, pos.z + r);
    var bn = bondName(p), mobs = pcfg(p, "mobs") > 0;

    for (var i = 0; i < list.length; i++)
    {
        var t = list[i];

        if (!t || t.isSame(p) || !t.isLivingBase() || t.getHp() <= 0) continue;

        var isP = t.isPlayer();

        if (!isP && !mobs) continue;

        var tp = t.getPosition(), dx = tp.x - pos.x, dz = tp.z - pos.z;
        var d = Math.sqrt(dx * dx + dz * dz);

        if (d > READ_RANGE) continue;

        var kind = "mob", name = String(t.getName());

        if (isP)
        {
            name = nm(t);
            kind = "player";

            if (bn === name) kind = "bond";
            else if (shieldOn(t) && powerOf(p) > powerOf(t)) kind = "closed";
        }

        out.push({
            x: (dx * rx + dz * rz) * sc, y: -(dx * fx + dz * fz) * sc,
            uuid: String(t.getUniqueId()), name: name, kind: kind, dist: d
        });
    }

    // partner menzil disinda olsa da kenarda gosterilir
    if (bn.length > 0)
    {
        var o = c.getServer().getPlayer(bn), has = false;

        for (var k = 0; k < out.length; k++) if (out[k].name === bn) has = true;
```
