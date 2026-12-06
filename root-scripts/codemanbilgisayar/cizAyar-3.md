# codemanbilgisayar.js — cizAyar() (satır 2887)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](cizAyar-2.md) · [sonraki](cizAyar-4.md)

```javascript
        A.tb("tb_oto", x + 10, cy + 1, w - 20, 28);
        cy += 34;
        A.btn(x + w - 74, cy, 66, 15, "ayar_postakaydet", "Kaydet", t, { tip: "ana", ikon: "save" });
        A.t("Engellenen: " + ay.engel.length, x + 8, cy + 4, t.soluk, 0);
        cy += 19;
        for (var e = 0; e < ay.engel.length && cy + 14 < y0 + H; e++) {
            A.yr(x + 8, cy, w - 16, 14, t.pan3);
            A.tk(rehberAd(ay.engel[e]) || ay.engel[e], x + 12, cy + 3, w - 80, t.yazi, 0);
            A.btn(x + w - 66, cy + 1, 56, 12, "rehber_engel:" + ay.engel[e], "Kaldir", t, {});
            cy += 16;
        }
    } else if (st.ak === "veri") {
        baslik("DEPOLAMA");
        var kutu = benimKutu(p), dsy = dosyalarAl(p), gal = galeriAl(p);
        var ogeler = [["Posta", kutu.length, CONFIG.maxMail, t.vurgu], ["Dosyalar", dsy.length, CONFIG.maxDosya, t.uyari], ["Galeri", gal.length, CONFIG.maxGaleri, 0xffff6f91]];
        for (var g = 0; g < ogeler.length; g++) {
            A.t(ogeler[g][0], x + 10, cy, t.yazi, 0);
            A.t(ogeler[g][1] + " / " + ogeler[g][2], x + w - 10, cy, t.soluk, 1);
            A.bar(x + 10, cy + 10, w - 20, 5, ogeler[g][1] / ogeler[g][2], ogeler[g][3], t);
            cy += 21;
        }
        cy += 4;
        baslik("SIFIRLAMA");
        A.tk("Tum dosya, posta, cizim ve ayarlarini siler.", x + 10, cy, w - 20, t.soluk, 0);
        cy += 12;
        A.btn(x + 10, cy, 120, L.BH, "ayar_sifirla", "Verileri sifirla", t, { tip: "tehlike", ikon: "remove" });
    } else {
        var lx = x + w / 2;
        glifCiz(A, "ekran", lx - 18, cy + 4, 3, t.vurgu2, t.vurgu);
        cy += 44;
        A.t("AthenaOS " + CONFIG.surum, lx, cy, t.yazi, 0.5); cy += 11;
        A.t("Mappet 1.12.2 / Nashorn", lx, cy, t.soluk, 0.5); cy += 16;
```
