# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 4/31 · [önceki](Chess-3.md) · [sonraki](Chess-5.md)

```javascript
    function kingSq(b, side)
    {
        var k = side * 6;

        for (var i = 0; i < 64; i++) if (b[i] === k) return i;

        return -1;
    }

    // sq karesi 'by' tarafindan (+1 beyaz, -1 siyah) tehdit ediliyor mu
    function attacked(b, sq, by)
    {
        var r = sq >> 3, c = sq & 7, k, nr, nc, v;
        var pr = r + by;

        if (pr >= 0 && pr < 8)
        {
            if (c > 0 && b[pr * 8 + c - 1] === by) return true;
            if (c < 7 && b[pr * 8 + c + 1] === by) return true;
        }

        var n = by * 2, kg = by * 6, bi = by * 3, qu = by * 5, ro = by * 4;

        for (k = 0; k < 8; k++)
        {
            nr = r + KN[k][0]; nc = c + KN[k][1];

            if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && b[nr * 8 + nc] === n) return true;
        }

        for (k = 0; k < 8; k++)
        {
            nr = r + KG[k][0]; nc = c + KG[k][1];

            if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && b[nr * 8 + nc] === kg) return true;
        }

        for (k = 0; k < 4; k++)
        {
            nr = r + DG[k][0]; nc = c + DG[k][1];

            while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8)
            {
                v = b[nr * 8 + nc];

                if (v !== 0) { if (v === bi || v === qu) return true; break; }

                nr += DG[k][0]; nc += DG[k][1];
            }

            nr = r + OR[k][0]; nc = c + OR[k][1];

            while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8)
            {
                v = b[nr * 8 + nc];

                if (v !== 0) { if (v === ro || v === qu) return true; break; }

                nr += OR[k][0]; nc += OR[k][1];
            }
        }

        return false;
    }
```
