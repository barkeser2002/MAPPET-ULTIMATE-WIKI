# zamantasi.js — doFreeze() (satır 559)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](doFreeze.md)

```javascript
        for (var k = 0; k < pl2.length; k++)
        {
            var pr = pl2[k];
            var pp0 = pr.getPosition();
            var m = pr.getMotion();

            entries.push({ kind: "proj", e: pr, x: pp0.x, y: pp0.y, z: pp0.z, mx: m.x, my: m.y, mz: m.z });
            projs++;
        }
    }

    freezes.push({ owner: s.getName(), center: { x: p.x, y: p.y, z: p.z }, R: R, until: gt + dur * 20, entries: entries, t: 0 });

    ps(s, "entity.elder_guardian.curse", p.x, p.y, p.z, 0.6, 1.6);
    ps(s, "block.portal.trigger", p.x, p.y, p.z, 0.8, 1.8);
    clockFx(s, p.x, p.y, p.z, R, 0, true);
    burst(s, p.x, p.y + 0.5, p.z, 1.2, 24);

    return "Zaman durdu (" + dur + " sn): " + living + " varlık, " + projs + " mermi.";
}
```
