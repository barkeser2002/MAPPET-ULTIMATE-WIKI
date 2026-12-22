# Tetris.js — üst seviye kod

[← Tetris.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](_ust-seviye.md)

```javascript
    [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]],
    [[1, 1], [1, 1]],
    [[0, 1, 0], [1, 1, 1], [0, 0, 0]],
    [[0, 1, 1], [1, 1, 0], [0, 0, 0]],
    [[1, 1, 0], [0, 1, 1], [0, 0, 0]],
    [[1, 0, 0], [1, 1, 1], [0, 0, 0]],
    [[0, 0, 1], [1, 1, 1], [0, 0, 0]]
];
var LINEPTS = [0, 100, 300, 500, 800];
var KICKS = [[0, 0], [-1, 0], [1, 0], [0, -1], [-2, 0], [2, 0], [0, -2]];
// SHAPES[tip][donus] = [[dx, dy], ...]
var SHAPES = [null];
var SIZE = [0];
(function ()
{
    for (var t = 1; t <= 7; t++)
    {
        var m = BASE[t];
        var rots = [];
        SIZE[t] = m.length;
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
```
