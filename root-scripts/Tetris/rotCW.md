# Tetris.js — rotCW() (satır 94)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- parca sekilleri
function rotCW(m)
{
    var n = m.length, o = [];

    for (var r = 0; r < n; r++)
    {
        o[r] = [];

        for (var c = 0; c < n; c++) o[r][c] = m[n - 1 - c][r];
    }

    return o;
}
```
