# dovus.js — catlak() (satır 119)

[← dovus.js](index.md) · [← Master](../../wiki.md)

```javascript
function catlak(S, cx, cy, cz, adet, uzun) {
    for (var k = 0; k < adet; k++) {
        var a = rnd(0, 6.2832), L = rnd(uzun * 0.4, uzun), steps = Math.floor(L / 0.5);
        for (var j = 1; j <= steps; j++) toz(S.w, cx + Math.cos(a) * j * 0.5 + rnd(-0.1, 0.1), cy + 0.05, cz + Math.sin(a) * j * 0.5 + rnd(-0.1, 0.1), 0.12, 0.1, 0.1, 1);
    }
}
```
