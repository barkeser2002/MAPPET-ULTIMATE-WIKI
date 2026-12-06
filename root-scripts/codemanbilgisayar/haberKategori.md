# codemanbilgisayar.js — haberKategori() (satır 4621)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// /mp script exec <oyuncu> bilgisayar haberKategori {ekle:"Ekonomi"}  |  {sil:"Ekonomi"}  |  {} = liste
function haberKategori(c) {
    try {
        basla(c);
        var p = null;
        try { p = c.getSubject(); } catch (e0) {}
        var ekle = arg(c, "ekle", ""), sil0 = arg(c, "sil", "");
        var mesaj;
        if (ekle) { var r = kategoriEkle(ekle); mesaj = r.hata ? "\u00a7c" + r.hata : "\u00a7a[AthenaOS] Kategori " + (r.vardi ? "zaten var: " : "eklendi: ") + "\u00a7f" + r.ad; }
        else if (sil0) mesaj = kategoriSil(sil0) ? "\u00a7a[AthenaOS] Kategori silindi: \u00a7f" + sil0 : "\u00a7cBoyle bir kategori yok: " + sil0;
        else { var a = kategoriler(); mesaj = "\u00a7b[AthenaOS] Kategoriler (" + a.length + "): \u00a7f" + (a.length ? a.join(", ") : "-"); }
        if (p) p.send(mesaj);
    } catch (e) {
        try { mappet.getLogger().error("[AthenaOS] haberKategori: " + e); } catch (e3) {}
    }
}
```
