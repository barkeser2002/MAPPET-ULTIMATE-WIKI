# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 8/31 · [önceki](Chess-7.md) · [sonraki](Chess-9.md)

```javascript
                        if (tg === 0)
                        {
                            if (!caps) out.push(i | (to << 6));
                        }
                        else
                        {
                            if (tg * side < 0) out.push(i | (to << 6));

                            break;
                        }

                        nr += KG[k][0]; nc += KG[k][1];
                    }
                }
            }
        }

        return out;
    }

    function make(pos, m)
    {
        var from = m & 63, to = (m >> 6) & 63, promo = (m >> 12) & 7;
        var b = pos.b.slice();
        var pc = b[from], side = pos.t, ap = Math.abs(pc);
        var cap = b[to], ep = -1, cr = pos.cr, hm = pos.hm + 1;

        if (ap === 1 || cap !== 0) hm = 0;

        b[to] = pc;
        b[from] = 0;

        if (ap === 1)
        {
            if (to === pos.ep && cap === 0 && (from & 7) !== (to & 7)) b[to + side * 8] = 0;

            if (Math.abs((to >> 3) - (from >> 3)) === 2) ep = (from + to) >> 1;

            if (promo) b[to] = side * promo;
        }
        else if (ap === 6)
        {
            if (Math.abs((to & 7) - (from & 7)) === 2)
            {
                if (to > from) { b[to - 1] = b[to + 1]; b[to + 1] = 0; }
                else { b[to + 1] = b[to - 2]; b[to - 2] = 0; }
            }

            cr &= (side === 1 ? ~3 : ~12);
        }

        if (from === 63 || to === 63) cr &= ~1;
        if (from === 56 || to === 56) cr &= ~2;
        if (from === 7 || to === 7) cr &= ~4;
        if (from === 0 || to === 0) cr &= ~8;

        return { b: b, t: -side, cr: cr, ep: ep, hm: hm, fm: pos.fm + (side === -1 ? 1 : 0) };
    }
```
