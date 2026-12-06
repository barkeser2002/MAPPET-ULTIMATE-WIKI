# codemanbilgisayar.js — modalUygula() (satır 3895)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](modalUygula.md) · [sonraki](modalUygula-3.md)

```javascript
        if (!dosyaBul(arr, m.id)) return;
        var r = dosyaSilRek(arr, m.id);
        dosyalarYaz(p, r.kalan);
        if (st.dsec && !dosyaBul(r.kalan, st.dsec)) { st.dtaslak = null; st.dsec = ""; }
        if (st.dk && !dosyaBul(r.kalan, st.dk)) st.dk = "";
        bildir(ctx, st, r.sayi + " oge silindi.");
    } else if (tr === "galeri_ad") {
        gal = galeriAl(p);
        var g = galeriBul(gal, m.id);
        if (!g) return;
        g.ad = galeriAdBenzersiz(gal, temizAd(m.ad, g.ad), g.id);
        galeriYaz(p, gal);
        bildir(ctx, st, "Cizim adlandirildi.", "iyi");
    } else if (tr === "galeri_sil") {
        gal = galeriAl(p);
        var gi = -1;
        for (var q = 0; q < gal.length; q++) if (gal[q].id === m.id) gi = q;
        if (gi < 0) return;
        gal.splice(gi, 1);
        galeriYaz(p, gal);
        arr = dosyalarAl(p);
        var kalan = [];
        for (var d = 0; d < arr.length; d++) if (!(arr[d].tur === "cizim" && arr[d].galeriId === m.id)) kalan.push(arr[d]);
        dosyalarYaz(p, kalan);
        if (st.gsec === m.id) st.gsec = "";
        bildir(ctx, st, "Cizim silindi.");
    } else if (tr === "cizim_kaydet") {
        gal = galeriAl(p);
        if (gal.length >= CONFIG.maxGaleri) { bildir(ctx, st, "Galeri dolu (" + CONFIG.maxGaleri + ").", "hata"); return; }
        var cad = galeriAdBenzersiz(gal, temizAd(m.ad, "Cizim"), null);
        var gid = uid("img");
        gal.unshift({ id: gid, ad: cad, px: tuvalAl(p).px, ts: nowMs() });
        galeriYaz(p, gal);
        arr = dosyalarAl(p);
        if (arr.length < CONFIG.maxDosya) {
            var rid = klasorGarantile(arr, "Resimler");
```
