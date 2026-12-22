# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 5/31 · [önceki](Chess-4.md) · [sonraki](Chess-6.md)

```javascript
    function addPromos(out, from, to)
    {
        out.push(from | (to << 6) | (5 << 12));
        out.push(from | (to << 6) | (4 << 12));
        out.push(from | (to << 6) | (3 << 12));
        out.push(from | (to << 6) | (2 << 12));
    }

    // sahi kontrol etmeyen (pseudo) hamleler. caps=true -> sadece alis / terfi
    function pseudo(pos, caps)
    {
        var b = pos.b, side = pos.t, out = [];

        for (var i = 0; i < 64; i++)
        {
            var pc = b[i] * side;

            if (pc <= 0) continue;

            var r = i >> 3, c = i & 7, k, nr, nc, to, tg, dirs, d, len;

            if (pc === 1)
            {
                nr = r - side;

                if (nr < 0 || nr > 7) continue;

                var promoRow = (nr === 0 || nr === 7);

                to = nr * 8 + c;

                if (b[to] === 0)
                {
                    if (promoRow) addPromos(out, i, to);
                    else if (!caps)
                    {
                        out.push(i | (to << 6));

                        if (r === (side === 1 ? 6 : 1) && b[to - side * 8] === 0) out.push(i | ((to - side * 8) << 6));
                    }
                }

                for (d = -1; d <= 1; d += 2)
                {
                    nc = c + d;

                    if (nc < 0 || nc > 7) continue;

                    to = nr * 8 + nc;
```
