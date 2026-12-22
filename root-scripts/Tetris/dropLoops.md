# Tetris.js — dropLoops() (satır 189)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
function dropLoops(lv)
{
    return Math.max(1, Math.round(10 * Math.pow(0.82, lv - 1)));
}
```
