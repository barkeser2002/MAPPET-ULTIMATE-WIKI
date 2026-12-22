# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 6/31 · [önceki](Chess-5.md) · [sonraki](Chess-7.md)

```javascript
                    if (b[to] * side < 0)
                    {
                        if (promoRow) addPromos(out, i, to);
                        else out.push(i | (to << 6));
                    }
                    else if (to === pos.ep && b[to] === 0) out.push(i | (to << 6));
                }
            }
            else if (pc === 2 || pc === 6)
            {
                var tbl = pc === 2 ? KN : KG;

                for (k = 0; k < 8; k++)
                {
                    nr = r + tbl[k][0]; nc = c + tbl[k][1];

                    if (nr < 0 || nr > 7 || nc < 0 || nc > 7) continue;

                    to = nr * 8 + nc;
                    tg = b[to];

                    if (tg * side <= 0 && (!caps || tg !== 0)) out.push(i | (to << 6));
                }
```
