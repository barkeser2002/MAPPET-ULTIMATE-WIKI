# test.js — modalUygula() (satır 4000)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](modalUygula-3.md)

```javascript
        if (st.mailSec && !mailBul(p, st.mailSec)) ss(p, "pc_mail_sec", "");
        toast(p, "Cop kutusu bosaltildi.");
    } else if (st.modal === "veri_reset") {
        var me = lk(pName(p));
        setStr("pc_files_" + me, "");
        setStr("pc_mail_" + me, "");
        setStr("pc_gallery_" + me, "");
        setStr("pc_paint_" + me, "");
        setStr("pc_paint_undo_" + me, "");
        setStr("pc_paint_redo_" + me, "");
        setStr("pc_ayar_" + me, "");
        setStr("pc_news_okunan_" + me, "");

        ss(p, "pc_mail_tab", "gelen");
        ss(p, "pc_mail_sec", "");
        ss(p, "pc_mail_sayfa", 0);
        ss(p, "pc_file_folder", "");
        ss(p, "pc_file_sec", "");
        ss(p, "pc_file_sayfa", 0);
        ss(p, "pc_file_ara", "");
        ss(p, "pc_file_taslak", "");
        ss(p, "pc_file_taslak_id", "");
        ss(p, "pc_paint_bas", "");
        ss(p, "pc_paint_baslik", "");
        ss(p, "pc_galeri_sec", "");
        ss(p, "pc_galeri_sayfa", 0);
        ss(p, "pc_news_sec", "");
        ss(p, "pc_news_sayfa", 0);

        oyuncuHazirla(p);
        setApp(p, "desktop");
        toast(p, "Tum veriler sifirlandi.");
    }

    modalKapat(p);
    yenidenAc(c, p);
}
```
