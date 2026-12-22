# arcade.js — Chess (satır 2423)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 19/31 · [önceki](Chess-18.md) · [sonraki](Chess-20.md)

```javascript
    function corners(g, x, y, col)
    {
        R(g, x, y, 9, 3, col); R(g, x, y, 3, 9, col);
        R(g, x + CS - 9, y, 9, 3, col); R(g, x + CS - 3, y, 3, 9, col);
        R(g, x, y + CS - 3, 9, 3, col); R(g, x, y + CS - 9, 3, 9, col);
        R(g, x + CS - 9, y + CS - 3, 9, 3, col); R(g, x + CS - 3, y + CS - 9, 3, 9, col);
    }

    function dot(g, cx, cy, col)
    {
        R(g, cx - 2, cy - 5, 4, 10, col);
        R(g, cx - 3, cy - 4, 6, 8, col);
        R(g, cx - 4, cy - 3, 8, 6, col);
        R(g, cx - 5, cy - 2, 10, 4, col);
    }

    function drawBgPanel(g)
    {
        drawFrame(g, PW, PH, "S A T R A N \u00c7", [0xab47bc, 0xedc22e, 0x66bb6a, 0x26c6da, 0xff7043], 24);

        // tahta cercevesi (ahsap)
        var fx = BX - 7, fy = BY - 7, fs = CS * 8 + 14;

        R(g, fx - 1, fy - 1, fs + 2, fs + 2, C(0xff, 0x0c0805));
        GR(g, fx, fy, fs, fs, C(0xff, 0x6b4a2e), C(0xff, 0x3a2716));
        R(g, fx, fy, fs, 1, C(0xff, 0x9c7650));
        R(g, BX - 3, BY - 3, CS * 8 + 6, CS * 8 + 6, C(0xff, 0x1c130b));

        TX(g, "U geri al \u2022 F \u00e7evir \u2022 T tema \u2022 H ipucu \u2022 R yeni \u2022 Tab ayar \u2022 M men\u00fc", PW / 2, PH - 11, 0x607d8b, 0.5, 0);
    }

    function drawSquares(g, s)
    {
        g.removeAll();

        var th = THEMES[s.th], i;

        for (i = 0; i < 64; i++)
        {
            var p = scr(s, i);
            var dark = (((i >> 3) + (i & 7)) % 2) === 1;
            var col = dark ? th.d : th.l;

            GR(g, p[0], p[1], CS, CS, C(0xff, mix(col, 0xffffff, 0.07)), C(0xff, mix(col, 0x000000, 0.07)));
```
