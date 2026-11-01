# Darklord.js — nextBloodSpreadCoord() (satır 1279)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](nextBloodSpreadCoord.md)

```javascript
        addBloodSpreadBranches(pool, x, z, cx, cz, radiusSq);

        var y = findBloodSurfaceY(world, x, z, cy);
        if (y < 0) continue;

        return { x: x, y: y, z: z };
    }

    pool.generatedDone = true;
    return null;
}
```
