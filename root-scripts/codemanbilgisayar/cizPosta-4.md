# codemanbilgisayar.js — cizPosta() (satır 1935)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](cizPosta-3.md)

```javascript
    A.btn(rx + LW - 38, fy, 16, 14, "posta_sayfa:-", "", t, { ikon: "move_left", kapali: sayfa <= 0 });
    A.btn(rx + LW - 20, fy, 16, 14, "posta_sayfa:+", "", t, { ikon: "move_right", kapali: sayfa >= maxS });

    if (tek) return;
    if (secili) cizPostaOku(A, p, st, L, t, okuX, y0, okuW, H, secili, false);
    else {
        A.yr(okuX, y0, okuW, H, t.pan2);
        A.i("bubble", okuX + okuW / 2, y0 + H / 2 - 14, t.cizgi);
        A.t("Bir posta sec", okuX + okuW / 2, y0 + H / 2, t.soluk, 0.5);
        A.t(klasorSay(kutu, "gelen") + " okunmamis posta", okuX + okuW / 2, y0 + H / 2 + 11, alfa(t.soluk, 0x99), 0.5);
    }
}
```
