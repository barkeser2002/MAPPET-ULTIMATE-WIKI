# codemanbilgisayar.js — griddenPx() (satır 684)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// v2 grid (ARGB dizileri) -> kompakt
function griddenPx(grid, w, h) {
    var s = "";
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
        var v = (grid && grid[y] && grid[y][x] !== undefined) ? grid[y][x] : 0xffffffff;
        s += PALET_HARF.charAt(enYakinPalet(v));
    }
    return s;
}
```
