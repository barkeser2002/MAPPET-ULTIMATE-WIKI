# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 11/31 · [önceki](Chess-10.md) · [sonraki](Chess-12.md)

```javascript
        return pos.t === 1 ? score : -score;
    }

    function orderMoves(pos, moves)
    {
        var b = pos.b, sc = [], i, j;

        for (i = 0; i < moves.length; i++)
        {
            var m = moves[i], from = m & 63, to = (m >> 6) & 63, promo = (m >> 12) & 7;
            var cap = Math.abs(b[to]), s0 = 0;

            if (cap) s0 = 10 * VAL[cap] - VAL[Math.abs(b[from])] / 10 + 1000;
            else if (to === pos.ep && Math.abs(b[from]) === 1 && (from & 7) !== (to & 7)) s0 = 1000 + 900;

            if (promo) s0 += VAL[promo];

            sc[i] = s0;
        }

        for (i = 1; i < moves.length; i++)
        {
            var mv = moves[i], sv = sc[i];

            j = i - 1;

            while (j >= 0 && sc[j] < sv) { moves[j + 1] = moves[j]; sc[j + 1] = sc[j]; j--; }

            moves[j + 1] = mv;
            sc[j + 1] = sv;
        }
    }

    function quiesce(pos, alpha, beta, qd, S)
    {
        S.nodes++;

        if ((S.nodes & 255) === 0 && new Date().getTime() > S.deadline) S.stop = true;
        if (S.stop) return 0;

        var stand = evaluate(pos);

        if (stand >= beta) return stand;
        if (qd >= 6) return stand;
        if (stand > alpha) alpha = stand;

        var side = pos.t, ks = kingSq(pos.b, side);
        var moves = pseudo(pos, true);

        orderMoves(pos, moves);

        for (var i = 0; i < moves.length; i++)
        {
            var m = moves[i], np = make(pos, m);
            var kk = (Math.abs(pos.b[m & 63]) === 6) ? ((m >> 6) & 63) : ks;

            if (attacked(np.b, kk, -side)) continue;

            var sc = -quiesce(np, -beta, -alpha, qd + 1, S);
```
