# simbiyotkubbe.js — gunesKaplama() (satır 662)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](gunesKaplama.md)

```javascript
    // koyu tozlar + mor halka
    for (i = 0; i < yog; i++)
    {
        var a2 = rnd(0, Math.PI * 2), r2 = R * (0.6 + 0.5 * Math.random());

        toz(p, sx + (Math.cos(a2) * ux + Math.sin(a2) * vx) * r2, sy + Math.sin(a2) * vy * r2, sz + (Math.cos(a2) * uz + Math.sin(a2) * vz) * r2, 0.45, 0.08, 0.9);
    }

    // ufuktan g\u00fcne\u015fe uzanan sal\u0131nt\u0131lar
    var kol = 4 + fx;

    for (var t = 0; t < kol; t++)
    {
        var az = (t / kol) * Math.PI * 2 + 0.4;
        var hx = pos.x + Math.cos(az) * 30, hy = pos.y + 3, hz = pos.z + Math.sin(az) * 30;
        var adim = 9;

        for (var s = 0; s <= adim * ilerleme; s++)
        {
            var f = s / adim;
            var wob = Math.sin(f * 9 + t * 1.7 + w.getTotalTime() * 0.15) * 1.2 * (1 - f);

            toz(p, hx + (sx - hx) * f + wob, hy + (sy - hy) * f + Math.abs(wob) * 0.3, hz + (sz - hz) * f - wob, 0.04, 0.02, 0.07);

            if (s % 2 === 0) toz(p, hx + (sx - hx) * f + wob, hy + (sy - hy) * f + 0.2, hz + (sz - hz) * f - wob, 0.5, 0.1, 0.95);
        }
    }

    if (ilerleme > 0.85 && Math.random() < 0.5) par(p, "witchMagic", sx, sy, sz, 6, R * 0.5, R * 0.5, R * 0.5, 0.1);
}
```
