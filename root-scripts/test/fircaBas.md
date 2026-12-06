# test.js — fircaBas() (satır 1943)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function fircaBas(grid, px, py, renk, boyut) {
    var bas = -Math.floor((boyut - 1) / 2);
    for (var oy = 0; oy < boyut; oy++) {
        for (var ox = 0; ox < boyut; ox++) {
            var x = px + bas + ox;
            var y = py + bas + oy;
            if (x >= 0 && x < CONFIG.tuvalW && y >= 0 && y < CONFIG.tuvalH) grid[y][x] = renk;
        }
    }
}
```
