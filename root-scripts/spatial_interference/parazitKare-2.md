# spatial_interference.js — parazitKare() (satır 874)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](parazitKare.md) · [sonraki](parazitKare-3.md)

```javascript
        g = ui.graphics();
        g.rx(0.03).ry(0.06).wh(pw, ph);
        g.rect(argb(0xDC * a, 0x02060A));
        g.rect(0, 0, pw, 1, argb(0xFF, 0x00F5FF));
        g.rect(0, ph - 1, pw, 1, argb(0xFF, 0x00F5FF));
        g.rect(0, 0, 1, ph, argb(0xFF, 0x00F5FF));
        g.rect(pw - 1, 0, 1, ph, argb(0xFF, 0x00F5FF));

        l = ui.label("SPATIAL_INTERFERENCE.exe  -  stderr");
        l.rx(0.03, 5).ry(0.06, 3).wh(pw - 8, 10);
        l.color(0x00F5FF);

        for (k = 0; k < satirlar.length; k++)
        {
            l = ui.label(satirlar[k].t);
            l.rx(0.03, 5).ry(0.06, 15 + k * 11).wh(pw - 8, 10);
            l.color(satirlar[k].renk);
        }
    }
    else if (tur === "sinyal")
    {
        var kirmizi = (i % 2 === 0) ? 0xFF3B3B : 0x7A1A1A;

        g = ui.graphics();
        g.rx(0.5).ry(0.5).wh(220, 52).anchor(0.5);
        g.rect(argb(0xE6 * a, 0x000000));
        g.rect(0, 0, 220, 1, argb(0xFF, kirmizi));
        g.rect(0, 51, 220, 1, argb(0xFF, kirmizi));
        g.rect(0, 0, 1, 52, argb(0xFF, kirmizi));
        g.rect(219, 0, 1, 52, argb(0xFF, kirmizi));

        l = ui.label(i % 2 === 0 ? "SİNYAL KAYBI" : "NO SIGNAL");
        l.rx(0.5).ry(0.5, -10).wh(220, 12).anchor(0.5);
        l.labelAnchor(0.5);
        l.color(0xFF4444);

        l = ui.label("ERR_0x" + sablonDoldurR("{hex}", r));
        l.rx(0.5).ry(0.5, 8).wh(220, 10).anchor(0.5);
        l.labelAnchor(0.5);
        l.color(0x8A8A8A);
```
