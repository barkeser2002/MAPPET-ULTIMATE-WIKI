# amasyalikoordinat.js — pixelArt() (satır 205)

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Piksel çizim (nişan simgesi)
function pixelArt(g, rows, color, ox, oy, s) {
    for (var r = 0; r < rows.length; r++) {
        var row = rows[r];
        var x = 0;

        while (x < row.length) {
            if (row.charAt(x) !== "X") {
                x++;
                continue;
            }

            var x2 = x;

            while (x2 < row.length && row.charAt(x2) === "X") {
                x2++;
            }

            g.rect(ox + x * s, oy + r * s, (x2 - x) * s, s, color);
            x = x2;
        }
    }
}
```
