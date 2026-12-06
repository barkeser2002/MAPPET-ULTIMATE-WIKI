# test.js — dosyaNormalize() (satır 469)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  DOSYALAR
// =====================================================================
function dosyaNormalize(f, i) {
    if (!f || typeof f !== "object") return null;
    if (!f.id) f.id = uid("f");
    if (!f.tur) {
        var ad0 = String(f.ad || "");
        f.tur = ad0.indexOf(".") >= 0 ? "txt" : "folder";
    }
    if (f.tur === "klasor") f.tur = "folder";
    if (f.tur === "text") f.tur = "txt";
    if (f.tur !== "folder" && f.tur !== "txt" && f.tur !== "belge" && f.tur !== "cizim") f.tur = "txt";
    if (!f.ad) f.ad = f.tur === "folder" ? "Yeni Klasor" : "yeni.txt";
    if (f.parent === null || f.parent === undefined) f.parent = "";
    if (f.icerik === null || f.icerik === undefined) f.icerik = "";
    if (!f.tarih) f.tarih = tarihStr();
    if (typeof f.ts !== "number" || isNaN(f.ts)) f.ts = nowMs() - (i || 0) * 1000;
    if (f.tur === "folder") f.icerik = "";
    return f;
}
```
