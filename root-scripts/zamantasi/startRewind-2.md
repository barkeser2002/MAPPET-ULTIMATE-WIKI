# zamantasi.js — startRewind() (satır 921)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](startRewind.md)

```javascript
    ps(s, "block.portal.trigger", p.x, p.y, p.z, 0.8, 0.5);
    ps(s, "entity.elder_guardian.curse", p.x, p.y, p.z, 0.5, 2.0);
    clockFx(s, p.x, p.y, p.z, 2.0, 0, true);

    var extra = "";

    if (withBlocks)
    {
        var r2 = repairRegion(s, st);

        extra = " Bölge: " + r2 + " blok onarılıyor.";
    }

    return "Zaman " + secsBack + " saniye geri sarılıyor: " + entries.length + " varlık." + extra;
}
```
