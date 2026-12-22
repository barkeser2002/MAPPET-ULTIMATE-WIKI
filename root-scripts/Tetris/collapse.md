# Tetris.js — collapse() (satır 351)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function collapse(s, ev)
{
    var n = s.cl.length;
    var keep = "";

    for (var y = 0; y < NR; y++)
    {
        if (s.cl.indexOf(y) < 0) keep += s.bd.substring(y * NC, y * NC + NC);
    }

    var add = "";

    for (var i = 0; i < n * NC; i++) add += "0";

    s.bd = add + keep;

    // puan
    var pts = LINEPTS[n] * s.lv;

    if (n === 4 && s.b2b) pts = Math.floor(pts * 1.5);

    s.b2b = (n === 4);
    s.cmb++;

    if (s.cmb >= 2) pts += 50 * (s.cmb - 1) * s.lv;

    s.sc += pts;
    s.ln += n;

    var lv = 1 + Math.floor(s.ln / 10);

    if (lv > s.lv) { s.lv = lv; ev.levelUp = true; }

    s.cl = [];
    s.ca = 0;
    s.ph = "play";
    ev.board = true;
    ev.hud = true;
    ev.side = true;
    ev.lines = n;

    if (!spawn(s)) ev.over = true;
}
```
