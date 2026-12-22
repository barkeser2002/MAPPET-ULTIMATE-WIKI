# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 7/31 · [önceki](Chess-6.md) · [sonraki](Chess-8.md)

```javascript
                if (pc === 6 && !caps)
                {
                    if (side === 1 && i === 60)
                    {
                        if ((pos.cr & 1) && b[61] === 0 && b[62] === 0 && b[63] === 4 && !attacked(b, 60, -1) && !attacked(b, 61, -1) && !attacked(b, 62, -1)) out.push(60 | (62 << 6));
                        if ((pos.cr & 2) && b[59] === 0 && b[58] === 0 && b[57] === 0 && b[56] === 4 && !attacked(b, 60, -1) && !attacked(b, 59, -1) && !attacked(b, 58, -1)) out.push(60 | (58 << 6));
                    }
                    else if (side === -1 && i === 4)
                    {
                        if ((pos.cr & 4) && b[5] === 0 && b[6] === 0 && b[7] === -4 && !attacked(b, 4, 1) && !attacked(b, 5, 1) && !attacked(b, 6, 1)) out.push(4 | (6 << 6));
                        if ((pos.cr & 8) && b[3] === 0 && b[2] === 0 && b[1] === 0 && b[0] === -4 && !attacked(b, 4, 1) && !attacked(b, 3, 1) && !attacked(b, 2, 1)) out.push(4 | (2 << 6));
                    }
                }
            }
            else
            {
                for (k = 0; k < 8; k++)
                {
                    // 3 fil: yalniz capraz, 4 kale: yalniz duz, 5 vezir: hepsi
                    var isDiag = (KG[k][0] !== 0 && KG[k][1] !== 0);

                    if (pc === 3 && !isDiag) continue;
                    if (pc === 4 && isDiag) continue;

                    nr = r + KG[k][0]; nc = c + KG[k][1];

                    while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8)
                    {
                        to = nr * 8 + nc;
                        tg = b[to];
```
