# teknolojiamasyali.js — robotStep() (satır 851)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](robotStep.md)

```javascript
        if (cur !== null && cur !== undefined && (cur.getName() === owner || st.allies[cur.getName()]))
        {
            try { r.e.setTarget(null); } catch (err) { }
        }

        if (r.mode === "follow" && me.getDimension() === r.e.getDimension())
        {
            var row = Math.floor(i / 5);
            var col = (i % 5) - 2;
            var tx = mp.x - fwx * (2.5 + row * 1.8) + rtx * col * 1.6;
            var tz = mp.z - fwz * (2.5 + row * 1.8) + rtz * col * 1.6;
            var dx = tx - sp.x, dz = tz - sp.z;

            if (dx * dx + dz * dz > 9)
            {
                r.e.clearEntityPatrols();
                r.e.addEntityPatrol(tx, mp.y, tz, 1.15, false, "tp @s ~ ~ ~");
            }
        }
    }
}
```
