# zamantasi.js — doAge() (satır 1307)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](doAge-2.md)

```javascript
function doAge(c, s, st, dir)
{
    var R = Math.min(st.rad, radiusCap(st), 8);
    var cost = 12 + R * 2;

    if (!spend(st, cost)) return noEnergy(cost, st);

    var w = s.getWorld();
    var r = ray(c, s, st);
    var o;

    if (r.blk !== null) o = { x: r.blk.x, y: r.blk.y, z: r.blk.z };
    else
    {
        var p = s.getPosition();

        o = { x: Math.floor(p.x), y: Math.floor(p.y) - 1, z: Math.floor(p.z) };
    }

    var items = [];

    for (var dx = -R; dx <= R; dx++)
    {
        for (var dy = -R; dy <= R; dy++)
        {
            for (var dz = -R; dz <= R; dz++)
            {
                var d2 = dx * dx + dy * dy + dz * dz;

                if (d2 > R * R) continue;

                var b = w.getBlock(o.x + dx, o.y + dy, o.z + dz);

                if (b.isAir()) continue;

                var id = normId(b.getBlockId());
                var meta = b.getMeta();
                var to = ageMap(id, meta, dir);

                if (to === null) continue;

                items.push({ x: o.x + dx, y: o.y + dy, z: o.z + dz, d: Math.sqrt(d2), bid: to.id, mid: to.meta, force: false, onlyAir: false,
                    orig: { id: id, meta: meta } });

                if (items.length >= MAX_USE_BLOCKS) break;
            }
        }
    }

    if (items.length === 0)
    {
        st.energy += st.opts.energy ? cost : 0;

        return dir > 0 ? "Yaşlandırılacak taş bulunamadı (taş, kırık taş, yosunlu taş)." : "Gençleştirilecek yaşlı taş bulunamadı.";
    }

    var n = enqueue(s.getName(), items, clamp(st.dur * 8, 30, 120), st.perm);
    var pos = s.getPosition();
```
