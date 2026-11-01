# Mayintarlasi.js — checkWin() (satır 144)

[← Mayintarlasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function checkWin(grid) {
    return countOpen(grid) === (ROWS * COLS - MINES);
}
```
