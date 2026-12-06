# codemanbilgisayar.js — miniCiz() (satır 2529)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// kucuk onizleme (ornekleme + RLE)
function miniCiz(A, px, x, y, w, h) {
    var W = CONFIG.tuvalW, H = CONFIG.tuvalH;
    var cols = Math.min(W, Math.max(4, Math.floor(w / 2))), rows = Math.max(3, R(cols * H / W));
    var cw = w / cols, chh = h / rows;
    for (var r = 0; r < rows; r++) {
        var sy = Math.min(H - 1, Math.floor((r + 0.5) * H / rows));
        var c = 0;
        while (c < cols) {
            var ch = px.charAt(sy * W + Math.min(W - 1, Math.floor((c + 0.5) * W / cols))), bas = c;
            while (c < cols && px.charAt(sy * W + Math.min(W - 1, Math.floor((c + 0.5) * W / cols))) === ch) c++;
            A.r(x + R(bas * cw), y + R(r * chh), R(c * cw) - R(bas * cw), R((r + 1) * chh) - R(r * chh), PALET[PALET_HARF.indexOf(ch)]);
        }
    }
}
```
