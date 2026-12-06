# test.js — aksiyonFile() (satır 3435)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](aksiyonFile-2.md)

```javascript
// =====================================================================
//  DOSYA AKSIYONLARI
// =====================================================================
function aksiyonFile(c, p, act, st) {
    if (act === "file_yeni_hizli") {
        setApp(p, "files");
        ss(p, "pc_modal_tur", "txt");
        modalAc(p, "file_new", "", "yeni.txt");
        yenidenAc(c, p);
        return;
    }

    if (act === "file_new") {
        ss(p, "pc_modal_tur", "klasor");
        modalAc(p, "file_new", "", "Yeni Klasor");
        yenidenAc(c, p);
        return;
    }

    if (act === "file_save") {
        var f = dosyaBul(p, st.fileSec);
        if (f && (f.tur === "txt" || f.tur === "belge")) {
            var arr = dosyalarAl(p);
            var i = dosyaIdx(arr, f.id);
            if (i >= 0) {
                var yeniIcerik = (st.fileTaslakId === f.id) ? st.fileTaslak : f.icerik;
                if (yeniIcerik.length > 20000) yeniIcerik = yeniIcerik.substring(0, 20000);
                arr[i].icerik = yeniIcerik;
                arr[i].tarih = tarihStr();
                arr[i].ts = nowMs();
                dosyalarYaz(p, arr);
                toast(p, "Dosya kaydedildi.");
                ses(p, "minecraft:entity.experience_orb.pickup");
            }
        } else {
            toast(p, "Kaydedilecek bir belge sec.");
        }
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act === "file_search") {
        ss(p, "pc_file_sayfa", 0);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act === "file_clear_search") {
        ss(p, "pc_file_ara", "");
        ss(p, "pc_file_sayfa", 0);
        yenidenAc(c, p);
        return;
    }

    if (act.indexOf("file_go:") === 0) {
        var id = act.substring(8);
```
