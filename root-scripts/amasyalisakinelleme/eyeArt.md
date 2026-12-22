# amasyalisakinelleme.js — eyeArt() (satır 140)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
// Piksel göz çizimi (graphics bileşeni için)
function eyeArt(g, ox, oy, s) {
    var rows = [
        "....BBBBB....",
        "..BBWWWWWBB..",
        ".BWWWYYYWWWB.",
        "BWWWYYKYYWWWB",
        ".BWWWYYYWWWB.",
        "..BBWWWWWBB..",
        "....BBBBB...."
    ];
    var pal = { B: 0xFF7A5A00 | 0, W: 0xFFFFF1A8 | 0, Y: 0xFFFFC400 | 0, K: 0xFF000000 | 0 };

    for (var r = 0; r < rows.length; r++) {
        var row = rows[r];
        var x = 0;

        while (x < row.length) {
            var ch = row.charAt(x);

            if (ch === ".") {
                x++;
                continue;
            }

            var x2 = x;

            while (x2 < row.length && row.charAt(x2) === ch) {
                x2++;
            }

            g.rect(ox + x * s, oy + r * s, (x2 - x) * s, s, pal[ch]);
            x = x2;
        }
    }
}
```
