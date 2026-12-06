# test.js — appPaint() (satır 2059)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](appPaint.md) · [sonraki](appPaint-3.md)

```javascript
    }

    G.rect(toolX + 8, toolY + 280, toolW - 16, 1, t.cizgi);
    G.btn(toolX + 8, toolY + 288, 60, 18, "paint_undo", t.cam, "Geri Al", t.yazi, t.cizgi);
    G.btn(toolX + 72, toolY + 288, 60, 18, "paint_redo", t.cam, "Ileri Al", t.yazi, t.cizgi);
    G.btn(toolX + 8, toolY + 310, 60, 18, "paint_clear", t.kotu, "Temizle", t.yazi, t.cizgi);
    G.btn(toolX + 72, toolY + 310, 60, 18, "paint_gallery", t.vurgu, "Galeri", t.yazi, t.cizgi);

    G.text("BASLIK", 180, 70, t.soluk, 0, 0);
    G.rect(230, 66, 170, 18, t.cam);

    G.rect(cx - 2, cy - 2, cw + 4, ch + 4, t.cizgi);
    G.rect(cx - 1, cy - 1, cw + 2, ch + 2, t.cam);
    var grid = tuvalAl(p);
    cizGrid(G, grid, cx, cy, CONFIG.tuvalPx);
    for (var gx = 0; gx <= CONFIG.tuvalW; gx++) G.rect(cx + gx * CONFIG.tuvalPx, cy, 1, ch, 0x22ffffff);
    for (var gy = 0; gy <= CONFIG.tuvalH; gy++) G.rect(cx, cy + gy * CONFIG.tuvalPx, cw, 1, 0x22ffffff);

    if (st.paintBas) {
        var bp = st.paintBas.split(":");
        var bx2 = parseInt(bp[0], 10), by2 = parseInt(bp[1], 10);
        if (!isNaN(bx2) && !isNaN(by2)) {
            G.rect(cx + bx2 * CONFIG.tuvalPx - 1, cy + by2 * CONFIG.tuvalPx - 1, CONFIG.tuvalPx + 2, 2, t.uyari);
            G.rect(cx + bx2 * CONFIG.tuvalPx - 1, cy + by2 * CONFIG.tuvalPx - 1, 2, CONFIG.tuvalPx + 2, t.uyari);
            G.rect(cx + bx2 * CONFIG.tuvalPx + CONFIG.tuvalPx - 1, cy + by2 * CONFIG.tuvalPx - 1, 2, CONFIG.tuvalPx + 2, t.uyari);
            G.rect(cx + bx2 * CONFIG.tuvalPx - 1, cy + by2 * CONFIG.tuvalPx + CONFIG.tuvalPx - 1, CONFIG.tuvalPx + 2, 2, t.uyari);
        }
    }
    G.hit(cx, cy, cw, ch, "paint_px");

    var ix = 572, iy = 94, iw = 126, ih = 256;
    G.rect(ix, iy, iw, ih, t.cam2);
    G.rect(ix, iy, iw, 1, t.cizgi);
    G.text("AKTIF RENK", ix + 8, iy + 8, t.soluk, 0, 0);
```
