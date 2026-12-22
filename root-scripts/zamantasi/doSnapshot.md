# zamantasi.js — doSnapshot() (satır 1095)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  BÖLGE KAYDI VE ONARIMI (bloklar geri sarılır)
// ---------------------------------------------------------------------
function doSnapshot(c, s, st)
{
    var R = clamp(st.snr, 2, 8);
    var cost = 8 + R * 2;

    if (!spend(st, cost)) return noEnergy(cost, st);

    var w = s.getWorld();
    var p = s.getPosition();
    var cx = Math.floor(p.x), cy = Math.floor(p.y), cz = Math.floor(p.z);
    var cells = [];

    for (var dx = -R; dx <= R; dx++)
    {
        for (var dy = -R; dy <= R; dy++)
        {
            for (var dz = -R; dz <= R; dz++)
            {
                var b = w.getBlock(cx + dx, cy + dy, cz + dz);
                var air = b.isAir();
                var id = normId(b.getBlockId());

                if (!air && isProtected(id)) continue;

                cells.push({ x: cx + dx, y: cy + dy, z: cz + dz, air: air, id: id, meta: air ? 0 : b.getMeta() });
            }
        }
    }

    st.snap = { cx: cx, cy: cy, cz: cz, R: R, cells: cells, t: gt };

    clockFx(s, p.x, p.y, p.z, R, 0, true);
    ps(s, "block.note.chime", p.x, p.y, p.z, 0.8, 1.8);
    burst(s, p.x, p.y + 0.5, p.z, 1.0, 16);

    return "Bölge kaydedildi (yarıçap " + R + ", " + cells.length + " blok). Bozulursa 'Bölgeyi Onar'.";
}
```
