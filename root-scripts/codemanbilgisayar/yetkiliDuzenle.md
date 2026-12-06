# codemanbilgisayar.js — yetkiliDuzenle() (satır 4640)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkiliDuzenle(c, ekle) {
    try {
        basla(c);
        var p = null;
        try { p = c.getSubject(); } catch (e0) {}
        var ad = trim(arg(c, "ad", ""));
        var liste = yukle("pc_yetkililer", null);
        if (!diziMi(liste)) liste = [];
        if (ad) {
            var yeni = [], vardi = false;
            for (var i = 0; i < liste.length; i++) { if (lk(liste[i]) === lk(ad)) vardi = true; else yeni.push(liste[i]); }
            if (ekle) yeni.push(ad);
            kaydet("pc_yetkililer", yeni);
            liste = yeni;
            if (p) p.send(ekle ? "\u00a7a[AthenaOS] Yonetici eklendi: \u00a7f" + ad : (vardi ? "\u00a7a[AthenaOS] Yonetici silindi: \u00a7f" + ad : "\u00a7cListede yok: " + ad));
        }
        if (p) p.send("\u00a7b[AthenaOS] Yoneticiler: \u00a7f" + (CONFIG.yetkililer.concat(liste).join(", ") || "-"));
    } catch (e) {
        try { mappet.getLogger().error("[AthenaOS] yetkili: " + e); } catch (e3) {}
    }
}
```
