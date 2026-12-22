# atari.js — newGame() (satır 126)

[← atari.js](index.md) · [← Master](../../wiki.md)

```javascript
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
```
