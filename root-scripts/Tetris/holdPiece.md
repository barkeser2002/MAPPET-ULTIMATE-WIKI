# Tetris.js — holdPiece() (satır 426)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function holdPiece(s, ev)
{
    if (!s.ch || !s.pc) return false;

    var cur = s.pc.t;

    if (s.hd === 0)
    {
        s.hd = cur;
        spawn(s);
    }
    else
    {
        var t = s.hd;

        s.hd = cur;
        s.pc = { t: t, r: 0, x: Math.floor((NC - SIZE[t]) / 2), y: 0 };
        s.gc = 0;
        s.ld = 0;
        s.rs = 0;
    }

    s.ch = false;
    ev.side = true;

    return true;
}
```
