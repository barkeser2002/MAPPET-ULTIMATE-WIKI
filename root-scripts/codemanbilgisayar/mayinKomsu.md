# codemanbilgisayar.js — mayinKomsu() (satır 3088)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function mayinKomsu(my, x, y) {
    var n = 0;
    for (var dy = -1; dy <= 1; dy++) for (var dx = -1; dx <= 1; dx++) {
        var nx = x + dx, ny = y + dy;
        if ((dx || dy) && nx >= 0 && ny >= 0 && nx < my.w && ny < my.h && my.may.charAt(ny * my.w + nx) === "1") n++;
    }
    return n;
}
```
