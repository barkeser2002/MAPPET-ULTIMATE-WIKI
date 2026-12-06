# test.js — makeG() (satır 1127)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](makeG-2.md)

```javascript
// =====================================================================
//  CIZIM YARDIMCILARI
// =====================================================================
function makeG(panel, hx, hy) {
    var G = { panel: panel, hx: hx, hy: hy, act: null, hitEnabled: true };

    G.rect = function (x, y, w, h, c) {
        if (panel && w > 0 && h > 0) {
            panel.rect(Math.round(x), Math.round(y), Math.round(w), Math.round(h), c);
        }
    };

    G.grad = function (x, y, w, h, a, b, horiz) {
        if (panel && w > 0 && h > 0) {
            panel.gradient(Math.round(x), Math.round(y), Math.round(w), Math.round(h), a, b, !!horiz);
        }
    };

    G.text = function (s, x, y, c, ax, ay) {
        if (panel) {
            panel.text(String(s === null || s === undefined ? "" : s), Math.round(x), Math.round(y), c,
                ax === undefined ? 0 : ax, ay === undefined ? 0 : ay);
        }
    };

    G.hit = function (x, y, w, h, act) {
        if (!G.hitEnabled || G.act !== null) return;
        if (G.hx >= x && G.hx < x + w && G.hy >= y && G.hy < y + h) G.act = act;
    };

    G.btn = function (x, y, w, h, act, bg, label, fg, border) {
        if (border) G.rect(x, y, w, h, border);
        var ix = x + (border ? 1 : 0);
        var iy = y + (border ? 1 : 0);
        var iw = w - (border ? 2 : 0);
        var ih = h - (border ? 2 : 0);
        if (iw < 2 || ih < 2) { ix = x; iy = y; iw = w; ih = h; }

        G.rect(ix, iy, iw, ih, bg);
        G.rect(ix, iy, iw, 1, renkAc(bg, 1.28));
        G.rect(ix, iy, 1, ih, renkAc(bg, 1.28));
        G.rect(ix, iy + ih - 1, iw, 1, renkKarart(bg, 0.62));
        G.rect(ix + iw - 1, iy, 1, ih, renkKarart(bg, 0.62));

        if (label !== null && label !== undefined && label !== "") {
```
