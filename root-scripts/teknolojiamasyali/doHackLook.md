# teknolojiamasyali.js — doHackLook() (satır 421)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
// bakılan cihazı doğrudan hedef al
function doHackLook(c, s, st)
{
    var eye = eyePos(s);
    var look = unit(s.getLook());

    if (look === null) return "Yön alınamadı.";

    var w = s.getWorld();

    for (var d = 0.6; d <= RANGE; d += 0.25)
    {
        var x = Math.floor(eye.x + look.x * d), y = Math.floor(eye.y + look.y * d), z = Math.floor(eye.z + look.z * d);

        if (solid(w, x, y, z))
        {
            var b = w.getBlock(x, y, z);
            var key = devKey(normId(b.getBlockId()));

            if (key === null) return "Baktığın blok bir cihaz değil.";

            var cx = x, cy = y;

            if (key === "iron_door" && (b.getMeta() & 8) !== 0) cy = y - 1;

            var p = s.getPosition();

            st.found = [{ kind: "device", x: cx, y: cy, z: z, key: key, d: d, bear: bearing(x - p.x, z - p.z) }];
            st.selFound = 0;

            return doHack(c, s, st);
        }
    }

    return "Baktığın yönde cihaz yok.";
}
```
