# test.js — haberNormalize() (satır 914)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function haberNormalize(n, i) {
    if (!n || typeof n !== "object") return null;
    if (!n.id) n.id = "n_old_" + (i || 0) + "_" + hashStr(n.baslik || n.detay || "");
    if (!n.kategori) n.kategori = "Sistem";
    if (n.kategori === "Şehir" || n.kategori === "Sehir") n.kategori = "Sehir";
    if (n.kategori === "Güvenlik" || n.kategori === "Guvenlik") n.kategori = "Guvenlik";
    if (n.kategori === "Ekonomi") n.kategori = "Ekonomi";
    if (n.kategori === "Etkinlik") n.kategori = "Etkinlik";
    if (n.kategori === "Sistem") n.kategori = "Sistem";
    if (n.kategori === "Genel" || n.kategori === "Sunucu") n.kategori = "Sistem";
    if (!n.baslik) n.baslik = "Sunucu Haberi";
    if (n.detay === null || n.detay === undefined) n.detay = "";
    if (!n.saat) n.saat = "00:00";
    if (!n.tarih) n.tarih = tarihStr();
    if (typeof n.ts !== "number" || isNaN(n.ts)) n.ts = nowMs() - (i || 0) * 60000;
    return n;
}
```
