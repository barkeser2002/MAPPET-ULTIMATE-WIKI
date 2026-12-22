# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 12/31 · [önceki](Chess-11.md) · [sonraki](Chess-13.md)

```javascript
            if (S.stop) return 0;
            if (sc >= beta) return sc;
            if (sc > alpha) alpha = sc;
        }

        return alpha;
    }

    function negamax(pos, depth, alpha, beta, ply, S)
    {
        S.nodes++;

        if ((S.nodes & 255) === 0 && new Date().getTime() > S.deadline) S.stop = true;
        if (S.stop) return 0;
        if (pos.hm >= 100) return 0;

        var side = pos.t, ks = kingSq(pos.b, side);
        var chk = attacked(pos.b, ks, -side);

        if (chk && ply < 10) depth++;

        if (depth <= 0) return quiesce(pos, alpha, beta, 0, S);

        var moves = pseudo(pos, false);

        orderMoves(pos, moves);

        var best = -INF, any = false;

        for (var i = 0; i < moves.length; i++)
        {
            var m = moves[i], np = make(pos, m);
            var kk = (Math.abs(pos.b[m & 63]) === 6) ? ((m >> 6) & 63) : ks;

            if (attacked(np.b, kk, -side)) continue;

            any = true;

            var sc = -negamax(np, depth - 1, -beta, -alpha, ply + 1, S);

            if (S.stop) return 0;
            if (sc > best) best = sc;
            if (best > alpha) alpha = best;
            if (alpha >= beta) break;
        }

        if (!any) return chk ? -MATE + ply : 0;

        return best;
    }

    // en iyi hamleyi sec (-1: hamle yok)
    function pickMove(pos, cfg)
    {
        var moves = legal(pos), i, d;

        if (moves.length === 0) return -1;
        if (moves.length === 1) return moves[0];
```
