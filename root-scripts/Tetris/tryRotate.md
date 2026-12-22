# Tetris.js — tryRotate() (satır 264)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function tryRotate(s, dir)
{
    var p = s.pc;

    if (p.t === 2) return false; // O parcasi donmez

    var nr = (p.r + dir + 4) % 4;

    for (var i = 0; i < KICKS.length; i++)
    {
        var kx = KICKS[i][0], ky = KICKS[i][1];

        if (!collide(s, p.t, nr, p.x + kx, p.y + ky))
        {
            p.r = nr;
            p.x += kx;
            p.y += ky;
            touched(s);

            return true;
        }
    }

    return false;
}
```
