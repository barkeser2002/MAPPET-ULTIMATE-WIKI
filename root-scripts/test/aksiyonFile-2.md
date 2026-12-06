# test.js — aksiyonFile() (satır 3435)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](aksiyonFile.md) · [sonraki](aksiyonFile-3.md)

```javascript
        var f2 = id ? dosyaBul(p, id) : null;
        if (id && (!f2 || f2.tur !== "folder")) id = "";
        ss(p, "pc_file_folder", id);
        ss(p, "pc_file_sec", "");
        ss(p, "pc_file_ara", "");
        ss(p, "pc_file_sayfa", 0);
        ss(p, "pc_file_taslak", "");
        ss(p, "pc_file_taslak_id", "");
        yenidenAc(c, p);
        return;
    }

    if (act.indexOf("file_open:") === 0) {
        var id2 = act.substring(10);
        var f3 = dosyaBul(p, id2);
        if (!f3) return;
        if (f3.tur === "folder") {
            ss(p, "pc_file_folder", id2);
            ss(p, "pc_file_sec", "");
            ss(p, "pc_file_ara", "");
            ss(p, "pc_file_sayfa", 0);
            ss(p, "pc_file_taslak", "");
            ss(p, "pc_file_taslak_id", "");
        } else {
            ss(p, "pc_file_sec", id2);
            if (f3.tur === "txt" || f3.tur === "belge") {
                ss(p, "pc_file_taslak", f3.icerik);
                ss(p, "pc_file_taslak_id", id2);
            } else {
                ss(p, "pc_file_taslak", "");
                ss(p, "pc_file_taslak_id", "");
            }
        }
        yenidenAc(c, p);
        return;
    }

    if (act.indexOf("file_del:") === 0) {
        modalAc(p, "file_del", act.substring(9), "");
        yenidenAc(c, p);
        return;
    }

    if (act.indexOf("file_rename:") === 0) {
        var id4 = act.substring(12);
        var f4 = dosyaBul(p, id4);
        if (f4) {
            modalAc(p, "file_rename", id4, f4.ad);
            yenidenAc(c, p);
        }
        return;
    }

    if (act.indexOf("file_pg:") === 0) {
        var yon = act.substring(8);
        var liste = dosyaListe(p, st);
        var max = Math.max(0, Math.ceil(liste.length / 8) - 1);
```
