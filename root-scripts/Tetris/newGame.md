# Tetris.js — newGame() (satır 170)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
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
```
