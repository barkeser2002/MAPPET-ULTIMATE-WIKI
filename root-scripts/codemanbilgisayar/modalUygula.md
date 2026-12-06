# codemanbilgisayar.js — modalUygula() (satır 3895)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](modalUygula-2.md)

```javascript
// =====================================================================
//  MODAL ONAY
// =====================================================================
function modalUygula(c, p, st, ctx) {
    var m = st.modal;
    if (!m) { st.ovl = ""; kat(ctx, "ovl"); return; }
    var tr = m.tur;
    var arr, gal, kutu, ben = lk(pName(p));
    st.ovl = ""; st.modal = null;
    hepsi(ctx);
    if (tr === "dosya_yeni") {
        arr = dosyalarAl(p);
        if (arr.length >= CONFIG.maxDosya) { bildir(ctx, st, "Dosya limiti dolu.", "hata"); return; }
        var t2 = m.tur2 || "txt";
        var ad = temizAd(m.ad, t2 === "klasor" ? "Yeni Klasor" : "yeni");
        if (t2 === "txt" && !/\.txt$/i.test(ad)) ad += ".txt";
        if (t2 === "belge" && !/\.belge$/i.test(ad)) ad += ".belge";
        ad = dosyaAdBenzersiz(arr, st.dk, ad, null);
        var nf = { id: uid("f"), tur: t2 === "klasor" ? "folder" : t2, ad: ad, parent: st.dk, icerik: "", ts: nowMs() };
        arr.push(nf);
        dosyalarYaz(p, arr);
        st.app = "dosya";
        dosyaSec(p, st, nf);
        bildir(ctx, st, (t2 === "klasor" ? "Klasor" : "Belge") + " olusturuldu: " + ad, "iyi");
    } else if (tr === "dosya_ad") {
        arr = dosyalarAl(p);
        var f = dosyaBul(arr, m.id);
        if (!f) return;
        var yad = temizAd(m.ad, f.ad);
        if (f.tur === "txt" && !/\.txt$/i.test(yad)) yad += ".txt";
        if (f.tur === "belge" && !/\.belge$/i.test(yad)) yad += ".belge";
        if (f.tur === "cizim" && !/\.cizim$/i.test(yad)) yad += ".cizim";
        f.ad = dosyaAdBenzersiz(arr, f.parent, yad, f.id);
        dosyalarYaz(p, arr);
        bildir(ctx, st, "Yeniden adlandirildi.", "iyi");
    } else if (tr === "dosya_sil") {
        arr = dosyalarAl(p);
```
