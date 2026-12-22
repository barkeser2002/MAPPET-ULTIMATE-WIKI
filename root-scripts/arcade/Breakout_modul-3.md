# arcade.js — Breakout (satır 399)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 3/13 · [önceki](Breakout_modul-2.md) · [sonraki](Breakout_modul-4.md)

```javascript
    // ------------------------------------------------------------ fizik
    function brickAt(s, x, y)
    {
        var cw = BW + GAP, rh = BH + GAP;
        var c0 = Math.floor((x - BX0) / cw), c1 = Math.floor((x + BALL - 1 - BX0) / cw);
        var r0 = Math.floor((y - BY0) / rh), r1 = Math.floor((y + BALL - 1 - BY0) / rh);

        for (var r = r0; r <= r1; r++)
        {
            for (var c = c0; c <= c1; c++)
            {
                if (r < 0 || r >= ROWS || c < 0 || c >= COLS) continue;
                if (s.br.charAt(r * COLS + c) === "0") continue;

                var bx = BX0 + c * cw, by = BY0 + r * rh;

                if (x < bx + BW && x + BALL > bx && y < by + BH && y + BALL > by) return r * COLS + c;
            }
        }

        return -1;
    }

    function setBrick(s, i, ch)
    {
        s.br = s.br.substring(0, i) + ch + s.br.substring(i + 1);
    }

    function hitBrick(s, i, ev)
    {
        var r = Math.floor(i / COLS);
        var c = i % COLS;
        var x = BX0 + c * (BW + GAP) + BW / 2;
        var y = BY0 + r * (BH + GAP) + BH / 2;

        ev.bricks = true;
        ev.hud = true;
        s.cb++;

        if (s.br.charAt(i) === "2")
        {
            setBrick(s, i, "1");
            s.sc += 2;
            ev.armor = true;

            for (var a = 0; a < 3 && s.pts.length < 14; a++)
            {
                s.pts.push({ x: x + (Math.random() - 0.5) * BW * 0.8, y: y, vx: (Math.random() - 0.5) * 2.4, vy: -Math.random() * 1.6, life: 8, c: 0xb0bec5 });
            }

            return;
        }

        var mult = 1 + Math.floor(s.cb / 4);
```
