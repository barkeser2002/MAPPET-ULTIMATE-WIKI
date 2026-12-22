# teknolojiamasyali.js — doScan() (satır 305)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](doScan-2.md)

```javascript
function doScan(c, s, st)
{
    var R = clamp(st.scr, 4, SCAN_MAX);
    var cost = 5 + R;

    if (!spend(st, cost)) return noEnergy(cost, st);

    var w = s.getWorld();
    var p = s.getPosition();
    var bx = Math.floor(p.x), by = Math.floor(p.y), bz = Math.floor(p.z);
    var found = [];

    for (var dx = -R; dx <= R; dx++)
    {
        for (var dy = -R; dy <= R; dy++)
        {
            for (var dz = -R; dz <= R; dz++)
            {
                var d2 = dx * dx + dy * dy + dz * dz;

                if (d2 > R * R) continue;

                var b = w.getBlock(bx + dx, by + dy, bz + dz);

                if (b.isAir()) continue;

                var id = normId(b.getBlockId());
                var key = devKey(id);

                if (key === null) continue;
                if (key === "iron_door" && (b.getMeta() & 8) !== 0) continue;

                found.push({ kind: "device", x: bx + dx, y: by + dy, z: bz + dz, key: key, d: Math.sqrt(d2), bear: bearing(dx, dz) });
            }
        }
    }

    var robots = collectRobots(c, p, R, s.getName());

    for (var i = 0; i < robots.length; i++)
    {
        var e = robots[i];
        var ep = e.getPosition();
        var ddx = ep.x - p.x, ddz = ep.z - p.z;

        found.push({ kind: "robot", e: e, uid: String(e.getUniqueId()), name: e.getName(), d: Math.sqrt(ddx * ddx + (ep.y - p.y) * (ep.y - p.y) + ddz * ddz), bear: bearing(ddx, ddz) });
    }

    found.sort(function (a, b) { return a.d - b.d; });
    found = found.slice(0, 30);

    st.found = found;
    st.selFound = -1;

    var nd = 0, nr = 0;
```
