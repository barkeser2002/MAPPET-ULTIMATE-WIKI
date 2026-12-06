# codemanbilgisayar.js — haberEkle() (satır 4565)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
// /mp script exec <oyuncu> bilgisayar haberEkle {kategori:"Sehir",baslik:"...",detay:"..."}
function haberEkle(c) {
    try {
        basla(c);
        var kategori = arg(c, "kategori", ""), baslik = arg(c, "baslik", ""), detay = arg(c, "detay", "");
        var veri = arg(c, "veri", "");
        if (veri && !baslik) {
            var par = veri.split("|");
            if (par.length >= 3) { kategori = par[0]; baslik = par[1]; detay = par.slice(2).join("|"); }
            else if (par.length === 2) { baslik = par[0]; detay = par[1]; }
            else baslik = veri;
        }
        var p = null;
        try { p = c.getSubject(); } catch (e0) {}
        if (!trim(baslik)) { if (p) p.send("§cKullanim: haberEkle {kategori:\"Sehir\",baslik:\"...\",detay:\"...\"}"); return; }
        haberYayinla(c, kategori, baslik, detay, arg(c, "yazar", "Sunucu"));
        if (p) p.send("§a[AthenaOS] Haber yayinlandi: §f" + baslik);
    } catch (e) {
        try { mappet.getLogger().error("[AthenaOS] haberEkle: " + e); } catch (e3) {}
    }
}
```
