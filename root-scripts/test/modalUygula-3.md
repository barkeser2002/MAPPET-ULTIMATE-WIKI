# test.js — modalUygula() (satır 4000)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](modalUygula-2.md) · [sonraki](modalUygula-4.md)

```javascript
        var arr5 = galeriAl(p);
        var i5 = galeriIdx(arr5, st.modalId);
        if (i5 >= 0) {
            var gid = arr5[i5].id;
            arr5.splice(i5, 1);
            galeriYaz(p, arr5);

            var darr = dosyalarAl(p);
            var kalan = [];
            for (var j = 0; j < darr.length; j++) {
                if (darr[j].tur === "cizim" && darr[j].galeriId === gid) continue;
                kalan.push(darr[j]);
            }
            dosyalarYaz(p, kalan);

            if (st.galeriSec === gid) ss(p, "pc_galeri_sec", "");
            if (st.fileSec && !dosyaBul(p, st.fileSec)) {
                ss(p, "pc_file_sec", "");
                ss(p, "pc_file_taslak", "");
                ss(p, "pc_file_taslak_id", "");
            }
            toast(p, "Cizim silindi.");
            ses(p, "minecraft:block.wood.break");
        }
    } else if (st.modal === "paint_save") {
        if (!tuvalDolu(tuvalAl(p))) {
            toast(p, "Tuval bos. Once bir seyler ciz.");
        } else {
            var ad6 = temizAd(st.modalAd, "Cizim " + tarihStr());
            ad6 = kisalt(ad6, 24);
            ad6 = galeriAdBenzersiz(p, ad6, null);
            var sonuc = resimKaydet(p, st, ad6);
            toast(p, sonuc);
            ses(p, "minecraft:entity.experience_orb.pickup");
        }
    } else if (st.modal === "paint_clear" || st.modal === "paint_new") {
        undoPush(p, tuvalAl(p));
        tuvalYaz(p, bosTuval());
        ss(p, "pc_paint_bas", "");
        toast(p, "Tuval temizlendi.");
    } else if (st.modal === "mail_empty") {
        var arr7 = maillerAl(p);
        var kalan7 = [];
        for (var k = 0; k < arr7.length; k++) {
            if (arr7[k].kutu !== "cop") kalan7.push(arr7[k]);
        }
        maillerYaz(p, kalan7);
```
