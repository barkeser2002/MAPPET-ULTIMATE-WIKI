# kaosparcalama.js — figur() (satır 1356)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](figur.md)

```javascript
            // yatay: boyutlar yer de\u011fi\u015ftirir
            w = Math.max(P.w, P.h);
            h = Math.min(P.w, P.h);
            py = gy - h - 1;
        }
        else if (kaos > 0)
        {
            px += P.d[0] * 42 * kaos;
            py += P.d[1] * 30 * kaos;
        }

        // ip\u00e7ik: g\u00f6vdeye
        konum.push([px + w / 2, py + h / 2]);

        S.rect(px - 1, py - 1, w + 2, h + 2, TH.red, kaos > 0 || topar ? 0xff : 0x60);
        S.grad(px, py, w, h, mixc(P.col, 0xffffff, 0.18), mixc(P.col, 0x000000, 0.25));

        if (kaos > 0) S.rect(px, py, w, h, TH.red, 0x30);
    }

    if (kaos > 0 && !yer)
    {
        for (i = 0; i < parca.length; i++) if (i !== 1) S.hat(konum[1][0], konum[1][1], konum[i][0], konum[i][1], TH.red, 0xb0, 3);
    }
}
```
