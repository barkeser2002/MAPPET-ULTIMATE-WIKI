# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 13/31 · [önceki](Chess-12.md) · [sonraki](Chess-14.md)

```javascript
        // acilis: beyazin ilk hamlesi
        if (pos.fm === 1 && pos.t === 1 && pos.cr === 15 && cfg.d >= 2)
        {
            var book = [52 | (36 << 6), 51 | (35 << 6), 62 | (45 << 6), 50 | (34 << 6)];
            var bm = book[Math.floor(Math.random() * book.length)];

            if (moves.indexOf(bm) >= 0) return bm;
        }

        var S = { nodes: 0, stop: false, deadline: new Date().getTime() + cfg.ms };
        var best = moves[0];

        orderMoves(pos, moves);

        for (d = 1; d <= cfg.d; d++)
        {
            var alpha = -INF, curBest = -1, curScore = -INF, list = [];

            for (i = 0; i < moves.length; i++)
            {
                var np = make(pos, moves[i]);
                var sc = -negamax(np, d - 1, -INF, cfg.noise > 0 ? INF : -alpha, 1, S);

                if (S.stop) break;

                if (cfg.noise > 0) sc += Math.floor((Math.random() - 0.5) * 2 * cfg.noise);

                list.push([moves[i], sc]);

                if (sc > curScore) { curScore = sc; curBest = moves[i]; }
                if (sc > alpha) alpha = sc;
            }

            if (S.stop && list.length < moves.length) break;

            best = curBest;

            list.sort(function (a, b) { return b[1] - a[1]; });

            moves = [];

            for (i = 0; i < list.length; i++) moves.push(list[i][0]);

            // ayni puandaki hamleler arasindan rastgele sec (cesitlilik)
            if (cfg.noise === 0)
            {
                var pool = [];

                for (i = 0; i < list.length; i++) if (list[i][1] >= curScore - 3) pool.push(list[i][0]);

                best = pool[Math.floor(Math.random() * pool.length)];
            }
```
