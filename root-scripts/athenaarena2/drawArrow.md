# athenaarena2.js — drawArrow() (satır 405)

[← athenaarena2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ok isareti: dir -1 sol, +1 sag
function drawArrow(g, x, y, dir, col)
{
    for (var r = 0; r < 9; r++)
    {
        for (var c = 0; c < 5; c++)
        {
            if (TRI[r].charAt(c) === "#") R(g, dir < 0 ? x + c : x + (4 - c), y + r, 1, 1, col);
        }
    }
}
```
