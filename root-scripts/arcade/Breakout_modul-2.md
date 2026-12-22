# arcade.js — Breakout (satır 399)

[← arcade.js](index.md) · [← Master](../../wiki.md)

Parça 2/13 · [önceki](Breakout_modul.md) · [sonraki](Breakout_modul-3.md)

```javascript
                if (m === 1) on = ((c + r) % 2 === 0) || r < 2;
                else if (m === 2) on = (c >= 4 - r && c <= 5 + r);
                else if (m === 3) on = (c % 3 !== 2);
                else if (m === 4) on = (Math.abs(c - 4.5) + Math.abs(r - 3) <= 5);
                else if (m === 5) on = (r % 2 === 0);
                else if (m === 6) on = (r === 0 || r === ROWS - 1 || c === 0 || c === COLS - 1 || r === 3);
                else if (m === 7) on = ((c + (r % 2) * 2) % 4 !== 3);

                out += on ? (r < arm ? "2" : "1") : "0";
            }
        }

        return out;
    }

    function baseSpeed(lv) { return Math.min(5.2, 2.8 + 0.28 * (lv - 1)); }

    function newGame(hi, lv, sc, li, phase)
    {
        var s = {
            ph: phase, pp: "ready",
            sc: sc, lv: lv, li: li, hi: hi,
            px: (FW - PADW) / 2, pv: 0,
            bx: 0, by: 0, vx: 0, vy: 0, sp: baseSpeed(lv),
            br: layout(lv),
            pts: [], tr: [], pu: [],
            cb: 0, fr: 0, we: 0, se: 0, fl: 0, dd: 0
        };

        stick(s);

        return s;
    }

    function stick(s)
    {
        s.bx = s.px + pw(s) / 2 - BALL / 2;
        s.by = PADY - BALL;
        s.vx = 0;
        s.vy = 0;
        s.tr = [];
    }

    function launch(s)
    {
        var ang = (Math.random() - 0.5) * 0.7;
        var v = spd(s);

        s.vx = v * Math.sin(ang);
        s.vy = -v * Math.cos(ang);
        s.ph = "play";
    }
```
