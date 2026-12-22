# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 9/31 · [önceki](Chess-8.md) · [sonraki](Chess-10.md)

```javascript
    function inCheck(pos) { return attacked(pos.b, kingSq(pos.b, pos.t), -pos.t); }

    function legal(pos)
    {
        var ps = pseudo(pos, false), out = [], side = pos.t, ks = kingSq(pos.b, side);

        for (var i = 0; i < ps.length; i++)
        {
            var m = ps[i];
            var np = make(pos, m);
            var kk = (Math.abs(pos.b[m & 63]) === 6) ? ((m >> 6) & 63) : ks;

            if (!attacked(np.b, kk, -side)) out.push(m);
        }

        return out;
    }

    function perft(pos, depth)
    {
        if (depth === 0) return 1;

        var ms = legal(pos), n = 0;

        for (var i = 0; i < ms.length; i++) n += perft(make(pos, ms[i]), depth - 1);

        return n;
    }

    function sqName(i) { return FILES.charAt(i & 7) + (8 - (i >> 3)); }

    function sanOf(pos, m, list, np)
    {
        var from = m & 63, to = (m >> 6) & 63, promo = (m >> 12) & 7, b = pos.b;
        var pc = Math.abs(b[from]), res = "", i;

        if (pc === 6 && Math.abs((to & 7) - (from & 7)) === 2) res = to > from ? "O-O" : "O-O-O";
        else
        {
            var cap = b[to] !== 0 || (pc === 1 && (from & 7) !== (to & 7));

            if (pc === 1)
            {
                if (cap) res += FILES.charAt(from & 7) + "x";

                res += sqName(to);

                if (promo) res += "=" + LET[promo];
            }
            else
            {
                res += LET[pc];

                var amb = false, sameFile = false, sameRank = false;

                for (i = 0; i < list.length; i++)
                {
                    var o = list[i];
```
