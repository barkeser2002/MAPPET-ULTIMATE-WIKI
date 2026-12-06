# codemanbilgisayar.js — cizCizim() (satır 2557)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cizCizim.md)

```javascript
    var araclar = [["cizim_geri", "Geri", "move_left", ""], ["cizim_ileri", "Ileri", "move_right", ""],
                   ["cizim_temizle", "Temizle", "remove", "tehlike"], ["cizim_kaydet", "Kaydet", "save", "ana"], ["app:galeri", "Galeri", "image", ""]];
    aracCubugu(A, ux + aw + 8, y0 + 2, uw - aw - 12, 16, araclar, t);
    // ---- bilgi ----
    if (G.bilgi) {
        var ix = ux + uw - 92, iy = G.y;
        A.yr(ix, iy, 92, G.h, t.pan2);
        A.t("Renk", ix + 6, iy + 5, t.soluk, 0);
        A.r(ix + 6, iy + 16, 30, 20, 0xff000000);
        A.r(ix + 7, iy + 17, 28, 18, PALET[st.renk]);
        A.t("#" + ("000000" + (PALET[st.renk] & 0xffffff).toString(16)).slice(-6).toUpperCase(), ix + 40, iy + 22, t.yazi, 0);
        var al = "";
        for (var q = 0; q < ALETLER.length; q++) if (ALETLER[q][0] === st.alet) al = ALETLER[q][1];
        A.t("Alet: " + al, ix + 6, iy + 42, t.yazi, 0);
        A.t("Boyut: " + st.firca + "px", ix + 6, iy + 53, t.yazi, 0);
        A.t("Galeri: " + galeriAl(p).length + "/" + CONFIG.maxGaleri, ix + 6, iy + 64, t.soluk, 0);
        var ip = sar("Sol tik: boya. Sag tik: sil. Cizgi ve kutu iki tik ister.", 80, 6);
        for (var k = 0; k < ip.length; k++) if (iy + 80 + k * 10 < iy + G.h - 4) A.t(ip[k], ix + 6, iy + 80 + k * 10, alfa(t.soluk, 0xbb), 0);
    }
}
```
