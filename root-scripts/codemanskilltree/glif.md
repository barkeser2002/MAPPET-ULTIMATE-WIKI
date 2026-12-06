# codemanskilltree.js — glif() (satır 858)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function glif(g, key, cx, cy, ps, renk) {
    var arr = GLIF[key];
    if (!arr) return;
    var ox = R(cx - 4.5 * ps), oy = R(cy - 4.5 * ps);
    for (var r = 0; r < 9; r++) {
        var row = arr[r], c0 = -1;
        for (var c = 0; c <= 9; c++) {
            var on = c < 9 && row.charAt(c) === "#";
            if (on && c0 < 0) c0 = c;
            if (!on && c0 >= 0) { g.rect(ox + c0 * ps, oy + r * ps, (c - c0) * ps, ps, renk); c0 = -1; }
        }
    }
}
```
