# test.js — modalUygula() (satır 4000)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](modalUygula-2.md)

```javascript
// =====================================================================
//  MODAL UYGULAMA
// =====================================================================
function modalUygula(c, p, st) {
    if (st.modal === "file_new") {
        var tur = st.modalTur;
        if (tur !== "klasor" && tur !== "txt" && tur !== "belge") tur = "klasor";
        var def = tur === "klasor" ? "Yeni Klasor" : (tur === "belge" ? "yeni.belge" : "yeni.txt");
        var ad = temizAd(st.modalAd, def);
        if (tur === "txt" && !/\.txt$/i.test(ad)) ad += ".txt";
        if (tur === "belge" && !/\.belge$/i.test(ad)) ad += ".belge";
        ad = dosyaAdBenzersiz(p, st.fileFolder, ad, tur === "klasor" ? "folder" : tur, null);

        var arr = dosyalarAl(p);
        if (arr.length >= CONFIG.maxDosya) {
            toast(p, "Dosya limiti dolu. Once bir dosya sil.");
        } else {
            var nf = {
                id: uid("f"),
                tur: tur === "klasor" ? "folder" : tur,
                ad: ad,
                parent: st.fileFolder,
                icerik: "",
                tarih: tarihStr(),
                ts: nowMs()
            };
            arr.push(nf);
            dosyalarYaz(p, arr);
            ss(p, "pc_file_sec", nf.id);
            if (tur !== "klasor") {
                ss(p, "pc_file_taslak", "");
                ss(p, "pc_file_taslak_id", nf.id);
            }
            toast(p, tur === "klasor" ? "Klasor olusturuldu." : "Belge olusturuldu.");
            ses(p, "minecraft:entity.experience_orb.pickup");
        }
    } else if (st.modal === "file_rename") {
        var arr2 = dosyalarAl(p);
        var i2 = dosyaIdx(arr2, st.modalId);
        if (i2 >= 0) {
            var f2 = arr2[i2];
            var ad2 = temizAd(st.modalAd, f2.ad);
```
