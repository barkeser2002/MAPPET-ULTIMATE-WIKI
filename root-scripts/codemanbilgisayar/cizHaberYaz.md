# codemanbilgisayar.js — cizHaberYaz() (satır 2852)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizHaberYaz(A, p, st, L, t, x, y, w, h) {
    var hy = st.hyaz;
    A.yr(x, y, w, h, t.pan2);
    A.i("edit", x + 11, y + 10, t.vurgu2);
    A.t("Haber yayinla", x + 20, y + 6, t.yazi, 0);
    A.btn(x + w - 20, y + 3, 16, 14, "haber_vazgec", "", t, { ikon: "close", tip: "hayalet" });
    var cy = y + 22;
    // kategori secimi (yoneticinin ekledikleri; "Yok" = kategorisiz), satira sigmazsa alta gecer
    var secenek = [""].concat(kategoriler());
    var bx = x + 6, satirN = 0;
    for (var i = 0; i < secenek.length; i++) {
        var ad = secenek[i] || "Yok";
        var bw = gen(ad) + 12;
        if (bx + bw > x + w - 6) { if (satirN >= 1) break; satirN++; bx = x + 6; cy += 18; }
        var sec = lk(hy.kat || "") === lk(secenek[i]);
        A.btn(bx, cy, bw, 15, "haber_yazkat:" + secenek[i], ad, t, { aktif: sec, renk: sec && secenek[i] ? koyu(kategoriRenk(secenek[i]), 0.35) : undefined });
        bx += bw + 3;
    }
    if (secenek.length === 1) A.t("Kategori eklemek icin soldaki + Kategori", bx + 4, cy + 4, t.soluk, 0);
    cy += 20;
    A.t("Baslik", x + 6, cy + 5, t.soluk, 0);
    A.alan(x + 44, cy, w - 50, 16, t);
    A.tb("tb_hb", x + 46, cy, w - 54, 16);
    cy += 20;
    var gh = y + h - cy - 26;
    A.alan(x + 6, cy, w - 12, gh, t);
    A.tb("tb_hd", x + 8, cy + 2, w - 16, gh - 4);
    A.btn(x + w - 86, y + h - 21, 80, L.BH, "haber_yayinla", "Yayinla", t, { tip: "ana", ikon: "upload" });
    A.t("Tum oyunculara bildirim gider.", x + 6, y + h - 16, t.soluk, 0);
}
```
