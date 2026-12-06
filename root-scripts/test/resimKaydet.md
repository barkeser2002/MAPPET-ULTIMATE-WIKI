# test.js — resimKaydet() (satır 2016)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function resimKaydet(p, st, ad) {
    ad = trim(ad);
    if (!ad) ad = "Cizim " + tarihStr() + " " + saatStr(st.ayar);

    var gal = galeriAl(p);
    if (gal.length >= CONFIG.maxGaleri) {
        return "Galeri dolu (" + CONFIG.maxGaleri + "). Once bir cizim sil.";
    }

    var grid = tuvalAl(p);
    var gid = uid("img");
    var galAd = galeriAdBenzersiz(p, kisalt(ad, 24), null);
    gal.unshift({
        id: gid,
        ad: galAd,
        grid: klonGrid(grid),
        tarih: tarihStr(),
        saat: saatStr(st.ayar),
        ts: nowMs()
    });
    galeriYaz(p, gal);

    var arr = dosyalarAl(p);
    if (arr.length < CONFIG.maxDosya) {
        var rid = resimKlasorId(p);
        arr = dosyalarAl(p);
        var cad = dosyaAdBenzersiz(p, rid, kisalt(galAd, 20) + ".cizim", "cizim", null);
        arr.push({
            id: uid("cizim"),
            tur: "cizim",
            ad: cad,
            parent: rid,
            icerik: "EzoicOS Cizim",
            galeriId: gid,
            tarih: tarihStr(),
            ts: nowMs()
        });
        dosyalarYaz(p, arr);
        return "Cizim galeriye ve Resimler klasorune kaydedildi.";
    }
    return "Cizim galeriye kaydedildi. Dosya limiti dolu.";
}
```
