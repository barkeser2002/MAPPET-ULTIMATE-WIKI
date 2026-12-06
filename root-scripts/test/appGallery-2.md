# test.js — appGallery() (satır 2158)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](appGallery.md)

```javascript
        G.text(String(it.grid[0].length) + "x" + String(it.grid.length), x + 129, y + 88, t.soluk, 1, 0);
        G.hit(x, y, 137, 132, "galeri_open:" + it.id);
    }

    G.text(String(sayfa + 1) + "/" + String(maxSayfa + 1), gx + 8, gy + gh - 16, t.soluk, 0, 0);
    G.btn(gx + gw - 52, gy + gh - 20, 20, 16, "galeri_pg:-", t.cam, "<", t.yazi, t.cizgi);
    G.btn(gx + gw - 28, gy + gh - 20, 20, 16, "galeri_pg:+", t.cam, ">", t.yazi, t.cizgi);

    G.rect(dx, dy, dw, dh, t.cam2);
    G.rect(dx, dy, dw, 1, t.cizgi);

    var secili = galeriBul(p, st.galeriSec);
    if (!secili) {
        ikon(G, "gallery", dx + dw / 2 - 20, dy + 70, 40, t.cizgi);
        G.text("Bir cizim sec", dx + dw / 2, dy + 126, t.soluk, 0.5, 0);
        G.text("Detay ve duzenleme burada.", dx + dw / 2, dy + 140, t.soluk, 0.5, 0);
        return;
    }

    G.text("ONIZLEME", dx + 10, dy + 8, t.soluk, 0, 0);
    cizGrid(G, secili.grid, dx + 11, dy + 24, 9);
    cerceve(G, dx + 11, dy + 24, 216, 144, renkAlpha(t.cizgi, 0x88));

    G.text(kisalt(secili.ad, 30), dx + 10, dy + 180, t.yazi, 0, 0);
    G.text(secili.tarih + "  " + secili.saat, dx + 10, dy + 194, t.soluk, 0, 0);
    G.text("Boyut: " + String(secili.grid[0].length) + " x " + String(secili.grid.length), dx + 10, dy + 208, t.soluk, 0, 0);

    G.btn(dx + 10, dy + dh - 56, 100, 20, "galeri_edit:" + secili.id, t.vurgu, "Duzenle", t.yazi, t.vurgu2);
    G.btn(dx + 116, dy + dh - 56, 100, 20, "galeri_rename:" + secili.id, t.cam, "Yeniden Ad", t.yazi, t.cizgi);
    G.btn(dx + 10, dy + dh - 30, 100, 20, "galeri_del:" + secili.id, t.kotu, "Sil", t.yazi, t.cizgi);
    G.btn(dx + 116, dy + dh - 30, 100, 20, "paint_new", t.cam, "Yeni Cizim", t.yazi, t.cizgi);
}
```
