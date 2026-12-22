# arcade.js — Tetris (satır 1109)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 2/13 · [önceki](Tetris_modul.md) · [sonraki](Tetris_modul-3.md)

```javascript
            for (var r = 0; r < 4; r++)
            {
                var cells = [];

                for (var y = 0; y < m.length; y++)
                {
                    for (var x = 0; x < m.length; x++)
                    {
                        if (m[y][x]) cells.push([x, y]);
                    }
                }

                rots.push(cells);
                m = rotCW(m);
            }

            SHAPES[t] = rots;
        }
    })();

    // ------------------------------------------------------------ oyun durumu
    function emptyBoard()
    {
        var out = "";

        for (var i = 0; i < NC * NR; i++) out += "0";

        return out;
    }

    function refill(s)
    {
        while (s.nx.length < 7)
        {
            var bag = [1, 2, 3, 4, 5, 6, 7];

            for (var i = bag.length - 1; i > 0; i--)
            {
                var j = Math.floor(Math.random() * (i + 1));
                var tmp = bag[i];

                bag[i] = bag[j];
                bag[j] = tmp;
            }

            s.nx = s.nx.concat(bag);
        }
    }

    function newGame(hi, phase)
    {
        var s = {
            ph: phase, pp: "play",
            sc: 0, lv: 1, ln: 0, hi: hi,
            bd: emptyBoard(),
            pc: null, nx: [], hd: 0, ch: true,
            gc: 0, ld: 0, rs: 0,
            cl: [], ca: 0,
            cmb: 0, b2b: false, fr: 0
        };

        refill(s);

        if (phase !== "menu") spawn(s);

        return s;
    }

    function dropLoops(lv) { return Math.max(1, Math.round(10 * Math.pow(0.82, lv - 1))); }

    function cellAt(s, x, y) { return s.bd.charAt(y * NC + x); }
```
