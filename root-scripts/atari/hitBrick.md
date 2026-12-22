# atari.js — hitBrick() (satır 190)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
function hitBrick(s, i, ev)
{
    var r = Math.floor(i / COLS);
    var c = i % COLS;
    var x = BX0 + c * (BW + GAP) + BW / 2;
    var y = BY0 + r * (BH + GAP) + BH / 2;

    ev.bricks = true;
    ev.hud = true;
    s.cb++;

    // zirhli tugla: once zirh kirilir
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

    setBrick(s, i, "0");
    s.sc += ROWPTS[r] * mult;
    s.sp = Math.min(6.0, s.sp + 0.03);
    ev.brick = r;

    for (var k = 0; k < 4 && s.pts.length < 14; k++)
    {
        s.pts.push({
            x: x + (Math.random() - 0.5) * BW * 0.8,
            y: y,
            vx: (Math.random() - 0.5) * 3.2,
            vy: -Math.random() * 2.2 - 0.2,
            life: 10 + Math.floor(Math.random() * 6),
            c: ROWC[r]
        });
    }

    // guc kapsulu dusur
    if (Math.random() < 0.14 && s.pu.length < 3)
    {
        var q = Math.random();

        s.pu.push({ x: x, y: y, t: q < 0.42 ? "G" : (q < 0.8 ? "Y" : "C") });
    }
}
```
