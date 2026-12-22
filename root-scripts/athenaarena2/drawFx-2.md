# athenaarena2.js — drawFx() (satır 832)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](drawFx.md)

```javascript
        if (item.cat === 2) border(g, 119, 67, 182, 182, 2, C(0xff, hsv(((ph * 0.02) % 1), 0.6, 1)));
        else border(g, 118, 66, 184, 184, 1, C(Math.round(0x40 + 0x80 * (0.5 + 0.5 * Math.sin(ph * 0.5))), col));

        for (k = 0; k < 3; k++)
        {
            var d = (((ph * 0.022) + k / 3) % 1) * 720, sx, sy;

            if (d < 180) { sx = 120 + d; sy = 68; }
            else if (d < 360) { sx = 300; sy = 68 + d - 180; }
            else if (d < 540) { sx = 300 - (d - 360); sy = 248; }
            else { sx = 120; sy = 248 - (d - 540); }

            sparkle(g, sx, sy, 4, mix(col, 0xffffff, 0.5), Math.round(0x70 + 0x8f * Math.abs(Math.sin(ph * 0.5 + k))));
        }
    }

    // gecis / acilis perdesi
    if (L.tr && L.tr > 0)
    {
        var a2 = Math.round(0xff * Math.pow(L.tr / (L.tm || 6), 1.4));

        if (L.kind === "intro") R(g, 0, 0, PW, PH, C(a2, 0x070a13));
        else R(g, 116, 48, 360, 236, C(Math.min(0xd8, a2), 0x070a13));
    }
}
```
