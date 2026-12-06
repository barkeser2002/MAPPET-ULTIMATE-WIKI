# codemanbilgisayar.js — cizHaber() (satır 2743)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](cizHaber-2.md)

```javascript
    A.t((sayfa + 1) + "/" + (maxS + 1), rx + 6, fy + 4, t.soluk, 0);
    A.btn(rx + LW - 38, fy, 16, 14, "haber_sayfa:-", "", t, { ikon: "move_left", kapali: sayfa <= 0 });
    A.btn(rx + LW - 20, fy, 16, 14, "haber_sayfa:+", "", t, { ikon: "move_right", kapali: sayfa >= maxS });
    if (tek) return;
    var ox = rx + LW + 5, ow = rw - LW - 5;
    if (secili) cizHaberOku(A, p, st, L, t, ox, y0, ow, H, secili, false, yetki);
    else {
        A.yr(ox, y0, ow, H, t.pan2);
        A.i("bookmark", ox + ow / 2, y0 + H / 2 - 10, t.cizgi);
        A.t("Bir haber sec", ox + ow / 2, y0 + H / 2 + 4, t.soluk, 0.5);
    }
}
```
