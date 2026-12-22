# Tetris.js — collide() (satır 199)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function collide(s, t, rot, x, y)
{
    var cells = SHAPES[t][rot];

    for (var i = 0; i < 4; i++)
    {
        var cx = x + cells[i][0], cy = y + cells[i][1];

        if (cx < 0 || cx >= NC || cy >= NR) return true;
        if (cy >= 0 && cellAt(s, cx, cy) !== "0") return true;
    }

    return false;
}
```
