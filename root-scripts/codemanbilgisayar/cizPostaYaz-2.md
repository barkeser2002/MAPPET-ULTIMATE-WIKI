# codemanbilgisayar.js — cizPostaYaz() (satır 2166)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cizPostaYaz.md)

```javascript
        var ead = ekAd(yz.ekId, p) || "(silinmis)";
        var ew = Math.min(gen(ead) + 26, R(fw * 0.45));
        A.yr(ex, cy, ew, 15, t.pan3);
        A.i("file", ex + 8, cy + 7, 0xff7dd3fc);
        A.tk(ead, ex + 15, cy + 4, ew - 26, t.yazi, 0);
        A.btn(ex + ew - 12, cy + 2, 11, 11, "posta_ekkaldir", "", t, { ikon: "close", tip: "hayalet" });
        ex += ew + 4;
    } else {
        A.btn(ex, cy, 62, 15, "ovl:ek", "Dosya ekle", t, { ikon: "file" });
        ex += 66;
    }
    if (CONFIG.kargo) {
        var esya = eldekiEsya(p);
        var kt = yz.kargo ? (esya ? "Kargo: " + esya : "Kargo: elin bos!") : "Elindekini gonder";
        var kwid = Math.min(gen(kt) + 26, lx + fw - ex - 40);
        A.btn(ex, cy, kwid, 15, "posta_kargo", kt, t, { ikon: "download", aktif: !!yz.kargo, renk: yz.kargo ? koyu(t.uyari, 0.35) : undefined });
        ex += kwid + 4;
    }
    A.btn(lx + fw - 32, cy, 32, 15, "posta_onem", "!", t, { aktif: !!yz.onem, renk: yz.onem ? t.kotu : undefined });
    cy += 19;
    // butonlar
    var uz = str(yz.icerik).length;
    A.t(uz + "/" + CONFIG.maxGovde, lx, cy + 5, uz > CONFIG.maxGovde ? t.kotu : t.soluk, 0);
    A.btn(lx + fw - 72, cy, 72, L.BH, "posta_gonder", "Gonder", t, { tip: "ana", ikon: "upload" });
    A.btn(lx + fw - 136, cy, 60, L.BH, "posta_taslak", "Taslak", t, { ikon: "save" });
    if (fw > 260) A.btn(lx + fw - 196, cy, 56, L.BH, "posta_vazgec", "Vazgec", t, {});
}
```
