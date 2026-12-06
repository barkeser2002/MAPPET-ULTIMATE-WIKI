# codemanbilgisayar.js — cizGaleri() (satır 2670)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cizGaleri.md)

```javascript
        miniCiz(A, g.px, gx + 3, gy + 3, kw - 6, kh - 19);
        A.tk(g.ad, gx + 4, gy + kh - 12, kw - 8, sec ? t.yazi : t.soluk, 0);
        A.hov(gx, gy, kw, kh, 0x20ffffff);
        A.hit(gx, gy, kw, kh, "galeri_sec:" + g.id);
    }
    var fy = y0 + H - 16;
    A.t((sayfa + 1) + "/" + (maxS + 1), x0 + 6, fy + 4, t.soluk, 0);
    A.btn(x0 + gw - 38, fy, 16, 14, "galeri_sayfa:-", "", t, { ikon: "move_left", kapali: sayfa <= 0 });
    A.btn(x0 + gw - 20, fy, 16, 14, "galeri_sayfa:+", "", t, { ikon: "move_right", kapali: sayfa >= maxS });
    if (DW) cizGaleriDetay(A, p, st, L, t, x0 + gw + 5, y0, DW, H, secili, false);
}
```
