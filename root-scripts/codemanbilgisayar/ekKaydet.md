# codemanbilgisayar.js — ekKaydet() (satır 3538)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

```javascript
function ekKaydet(p, ek) {
    var arr = dosyalarAl(p);
    if (arr.length >= CONFIG.maxDosya) return { hata: "Dosya limiti dolu." };
    if (ek.tur === "cizim") {
        var gal = galeriAl(p);
        if (gal.length >= CONFIG.maxGaleri) return { hata: "Galeri dolu." };
        var gid = uid("img"), ad = galeriAdBenzersiz(gal, ek.ad || "Gelen cizim", null);
        gal.unshift({ id: gid, ad: ad, px: ek.px, ts: nowMs() });
        galeriYaz(p, gal);
        var rid = klasorGarantile(arr, "Resimler");
        arr.push({ id: uid("f"), tur: "cizim", ad: dosyaAdBenzersiz(arr, rid, kes(ad, 90) + ".cizim", null), parent: rid, icerik: "", galeriId: gid, ts: nowMs() });
        dosyalarYaz(p, arr);
        return { mesaj: "Galeriye kaydedildi: " + ad };
    }
    var iid = klasorGarantile(arr, "Indirilenler");
    var dad = dosyaAdBenzersiz(arr, iid, temizAd(ek.ad, "ek.txt"), null);
    arr.push({ id: uid("f"), tur: ek.tur === "belge" ? "belge" : "txt", ad: dad, parent: iid, icerik: str(ek.icerik), ts: nowMs() });
    dosyalarYaz(p, arr);
    return { mesaj: "Indirilenler'e kaydedildi: " + dad };
}
```
