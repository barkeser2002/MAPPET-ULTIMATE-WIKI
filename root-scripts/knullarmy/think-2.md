# knullarmy.js — think() (satır 829)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](think.md)

```javascript
        if (cur !== null && cur !== undefined)
        {
            var cn = cur.getName();

            if (cn === owner || a.allies[cn])
            {
                try { s.setTarget(null); } catch (err) { }
            }
        }

        // formasyonda komutanı takip et
        if (a.mode === "follow" && me.getDimension() === s.getDimension())
        {
            var row = Math.floor(i / 6);
            var col = (i % 6) - 2.5;
            var tx = mp.x - fwx * (2.5 + row * 1.7) + rtx * col * 1.5;
            var tz = mp.z - fwz * (2.5 + row * 1.7) + rtz * col * 1.5;
            var dx = tx - sp.x, dz = tz - sp.z;

            if (dx * dx + dz * dz > 9)
            {
                s.clearEntityPatrols();
                s.addEntityPatrol(tx, mp.y, tz, 1.15, false, "tp @s ~ ~ ~");
            }
        }
    }
}
```
