# test.js — appPaint() (satır 2059)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](appPaint-2.md)

```javascript
    G.rect(ix + 8, iy + 20, 32, 32, t.cam);
    G.rect(ix + 10, iy + 22, 28, 28, st.paintRenk);
    G.text("#" + ("00000000" + (st.paintRenk >>> 0).toString(16)).slice(-8).toUpperCase(), ix + 8, iy + 58, t.soluk, 0, 0);

    G.text("ALET", ix + 8, iy + 76, t.soluk, 0, 0);
    G.text(st.paintAlet.toUpperCase(), ix + 8, iy + 88, t.yazi, 0, 0);
    G.text("FIRCA", ix + 8, iy + 104, t.soluk, 0, 0);
    G.text(String(st.paintFirca) + "x" + String(st.paintFirca), ix + 8, iy + 116, t.yazi, 0, 0);
    G.text("TUVAL", ix + 8, iy + 132, t.soluk, 0, 0);
    G.text(String(CONFIG.tuvalW) + " x " + String(CONFIG.tuvalH), ix + 8, iy + 144, t.yazi, 0, 0);
    G.text("GALERI", ix + 8, iy + 160, t.soluk, 0, 0);
    G.text(String(galeriAl(p).length) + " / " + String(CONFIG.maxGaleri), ix + 8, iy + 172, t.yazi, 0, 0);

    G.rect(ix + 8, iy + 188, iw - 16, 1, t.cizgi);
    metinCiz(G, "Sol tik boyar. Sag tik siler. Cizgi aleti iki nokta ister.", ix + 8, iy + 196, 18, 5, t.soluk, 9);

    G.btn(ix + 4, iy + ih - 52, iw - 8, 22, "paint_save", t.vurgu, "Kaydet", t.yazi, t.vurgu2);
    G.btn(ix + 4, iy + ih - 26, 57, 18, "paint_gallery", t.cam, "Galeri", t.soluk, t.cizgi);
    G.btn(ix + 65, iy + ih - 26, 57, 18, "paint_new", t.cam, "Yeni", t.soluk, t.cizgi);
}
```
