# arcade.js — Hub (satır 245)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](Hub.md) · [sonraki](Hub-3.md)

```javascript
    function previewTetris(g, x, y)
    {
        var cells = [
            [0, 4, 0xef5350], [1, 4, 0xef5350], [1, 3, 0xef5350], [2, 3, 0xef5350],
            [3, 4, 0x66bb6a], [4, 4, 0x66bb6a], [4, 3, 0x66bb6a], [5, 4, 0xffd740],
            [5, 3, 0xffd740], [6, 4, 0x5c6bc0], [7, 4, 0x5c6bc0], [8, 4, 0x5c6bc0],
            [2, 4, 0xab47bc], [6, 3, 0x26c6da], [7, 3, 0x26c6da], [8, 3, 0x26c6da],
            [4, 0, 0xffa726], [4, 1, 0xffa726], [4, 2, 0xffa726], [5, 2, 0xffa726]
        ];

        for (var i = 0; i < cells.length; i++)
        {
            var cx = x + cells[i][0] * 10, cy = y + cells[i][1] * 10 + 8;

            GR(g, cx, cy, 9, 9, C(0xff, mix(cells[i][2], 0xffffff, 0.4)), C(0xff, mix(cells[i][2], 0x000000, 0.15)));
        }
    }

    function preview2048(g, x, y)
    {
        var t = [[2, 0xeee4da, 0x776e65], [4, 0xede0c8, 0x776e65], [16, 0xf59563, 0xffffff], [128, 0xedcf72, 0xffffff]];

        for (var i = 0; i < 4; i++)
        {
            var tx = x + (i % 2) * 36 + 10, ty = y + Math.floor(i / 2) * 28 + 2;

            GR(g, tx, ty, 32, 24, C(0xff, mix(t[i][1], 0xffffff, 0.2)), C(0xff, mix(t[i][1], 0x000000, 0.1)));
            TX(g, t[i][0], tx + 16, ty + 8, t[i][2], 0.5, 0);
        }
    }

    function previewChess(g, x, y)
    {
        for (var r = 0; r < 4; r++)
        {
            for (var c = 0; c < 6; c++) R(g, x + 7 + c * 15, y + 4 + r * 15, 15, 15, C(0xff, (r + c) % 2 === 0 ? 0xeadfc8 : 0xa67c52));
        }

        Sprites.draw(g, 2, x + 12, y + 10, 2);
        Sprites.draw(g, -5, x + 56, y + 20, 2);
    }

    function drawBg(g, p)
    {
        drawFrame(g, PW, PH, null, [0xff7043, 0xffd740, 0x66bb6a, 0x26c6da, 0xab47bc], 44);
```
