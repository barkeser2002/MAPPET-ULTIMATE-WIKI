# spawnpelerin.js — kanatGorseli() (satır 798)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](kanatGorseli.md)

```javascript
            for (j = 0; j <= n; j++) toz(w, lerp(b0[0], b1[0], j / n), lerp(b0[1], b1[1], j / n), lerp(b0[2], b1[2], j / n), i === 0 ? KARA : (j % 3 === 0 ? KIRMIZI : KARA));
        }

        // zar: omuz taban\u0131 ile u\u00e7lar aras\u0131ndaki \u00fc\u00e7genler
        var B = dun(taban);

        for (i = 0; i < tp.length - 1; i++)
        {
            for (j = 0; j < yog / 3; j++)
            {
                var r1 = Math.random(), r2 = Math.random();

                if (r1 + r2 > 1) { r1 = 1 - r1; r2 = 1 - r2; }

                var px = B[0] + (tp[i][0] - B[0]) * r1 + (tp[i + 1][0] - B[0]) * r2;
                var py = B[1] + (tp[i][1] - B[1]) * r1 + (tp[i + 1][1] - B[1]) * r2;
                var pz = B[2] + (tp[i][2] - B[2]) * r1 + (tp[i + 1][2] - B[2]) * r2;

                toz(w, px, py, pz, j % 3 === 0 ? KOYU : KIRMIZI);
            }

            // kenar \u00e7izgisi (u\u00e7tan u\u00e7a)
            for (j = 0; j <= 4; j++) toz(w, lerp(tp[i][0], tp[i + 1][0], j / 4), lerp(tp[i][1], tp[i + 1][1], j / 4), lerp(tp[i][2], tp[i + 1][2], j / 4), KARA);
        }
    }
}
```
