# test.js — modalUygula() (satır 4000)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](modalUygula.md) · [sonraki](modalUygula-3.md)

```javascript
            if (f2.tur === "txt" && !/\.txt$/i.test(ad2)) ad2 += ".txt";
            if (f2.tur === "belge" && !/\.belge$/i.test(ad2)) ad2 += ".belge";
            if (f2.tur === "cizim" && !/\.cizim$/i.test(ad2)) ad2 += ".cizim";
            ad2 = dosyaAdBenzersiz(p, f2.parent, ad2, f2.tur === "folder" ? "folder" : f2.tur, f2.id);
            arr2[i2].ad = ad2;
            dosyalarYaz(p, arr2);
            toast(p, "Yeniden adlandirildi.");
        }
    } else if (st.modal === "file_del") {
        var f3 = dosyaBul(p, st.modalId);
        if (f3) {
            var sayi = dosyaSilRecursive(p, f3.id);
            if (st.fileSec === f3.id) {
                ss(p, "pc_file_sec", "");
                ss(p, "pc_file_taslak", "");
                ss(p, "pc_file_taslak_id", "");
            }
            toast(p, String(sayi) + " oge silindi.");
            ses(p, "minecraft:block.wood.break");
        }
    } else if (st.modal === "galeri_rename") {
        var arr4 = galeriAl(p);
        var i4 = galeriIdx(arr4, st.modalId);
        if (i4 >= 0) {
            var ad4 = temizAd(st.modalAd, arr4[i4].ad);
            ad4 = galeriAdBenzersiz(p, ad4, arr4[i4].id);
            arr4[i4].ad = ad4;
            galeriYaz(p, arr4);

            var darr4 = dosyalarAl(p);
            var ddeg = false;
            for (var j4 = 0; j4 < darr4.length; j4++) {
                if (darr4[j4].tur === "cizim" && darr4[j4].galeriId === arr4[i4].id) {
                    darr4[j4].ad = dosyaAdBenzersiz(p, darr4[j4].parent, kisalt(ad4, 20) + ".cizim", "cizim", darr4[j4].id);
                    ddeg = true;
                }
            }
            if (ddeg) dosyalarYaz(p, darr4);

            toast(p, "Cizim adlandirildi.");
        }
    } else if (st.modal === "galeri_del") {
```
