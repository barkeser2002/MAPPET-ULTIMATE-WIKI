# Tetris.js — cell() (satır 492)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- cizim
function cell(g, x, y, rgb, size, alpha)
{
    var a = alpha === undefined ? 0xff : alpha;

    g.gradient(x, y, size - 1, size - 1, C(a, mix(rgb, 0xffffff, 0.42)), C(a, mix(rgb, 0x000000, 0.18)));
}
```
