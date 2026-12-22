# soldierboy.js — mantar() (satır 1037)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](mantar.md)

```javascript
        for (i = 0; i < n; i++)
        {
            var u = rnd(0, Math.PI * 2), v = rnd(0, Math.PI * 2) + tt * 0.08;
            var rad = Rm + rm * Math.cos(v);
            var sh = Math.sin(v);
            var kol2 = sh > 0.3 ? (i % 3 === 0 ? TURUNCU : KIRMIZI) : (sh < -0.5 ? KOYUGRI : GRI);

            toz(w, cx + Math.cos(u) * rad, base + h + rm * sh * 0.85 + capR * 0.15, cz + Math.sin(u) * rad, kol2);
        }

        // ust kubbe
        for (i = 0; i < Math.round(28 * sk * solma); i++)
        {
            var u2 = rnd(0, Math.PI * 2), rr2 = rnd(0, Rm);

            toz(w, cx + Math.cos(u2) * rr2, base + h + rm * 0.9 + (1 - rr2 / Math.max(Rm, 1)) * capR * 0.3, cz + Math.sin(u2) * rr2, i % 2 ? TURUNCU : GRI);
        }

        if (tt % 3 === 0) par(w, "largesmoke", cx + rnd(-Rm, Rm), base + h + rm, cz + rnd(-Rm, Rm), 2, 0.5, 0.4, 0.5, 0.02);
        if (tt % 5 === 0 && t < 120) par(w, "flame", cx + rnd(-Rm * 0.6, Rm * 0.6), base + h, cz + rnd(-Rm * 0.6, Rm * 0.6), 2, 0.3, 0.3, 0.3, 0.05);
    }
}
```
