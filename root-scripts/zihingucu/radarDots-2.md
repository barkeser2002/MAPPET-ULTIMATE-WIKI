# zihingucu.js — radarDots() (satır 1316)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](radarDots.md)

```javascript
        if (o && !has && o.getDimension() === p.getDimension())
        {
            var op = o.getPosition(), ox = op.x - pos.x, oz = op.z - pos.z, od = Math.sqrt(ox * ox + oz * oz);
            var px = (ox * rx + oz * rz) / od * (RR - 3), py = -(ox * fx + oz * fz) / od * (RR - 3);

            out.push({ x: px, y: py, uuid: String(o.getUniqueId()), name: bn, kind: "bond", dist: od });
        }
    }

    return out;
}
```
