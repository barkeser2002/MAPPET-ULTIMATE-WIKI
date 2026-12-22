# spawnpelerin.js — zcAdim() (satır 911)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](zcAdim.md)

```javascript
    if (rec.c === 2)
    {
        for (var i = 0; i < 6; i++)
        {
            var a = i * Math.PI / 3 + tt * 0.1;

            toz(w, hh.x + Math.cos(a) * 0.5, hh.y + 0.4 + (i % 3) * 0.5, hh.z + Math.sin(a) * 0.5, i % 2 ? CELIK : KIRMIZI);
        }
    }

    return true;
}
```
