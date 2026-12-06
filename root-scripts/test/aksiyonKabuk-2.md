# test.js — aksiyonKabuk() (satır 3837)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](aksiyonKabuk.md) · [sonraki](aksiyonKabuk-3.md)

```javascript
        if (act === "ctx_refresh") {
            overlayKapat(p);
            toast(p, "Masaustu yenilendi.");
            yenidenAc(c, p);
            return;
        }
        if (act === "ctx_new_folder") {
            setApp(p, "files");
            ss(p, "pc_modal_tur", "klasor");
            modalAc(p, "file_new", "", "Yeni Klasor");
            yenidenAc(c, p);
            return;
        }
        if (act === "ctx_new_doc") {
            setApp(p, "files");
            ss(p, "pc_modal_tur", "txt");
            modalAc(p, "file_new", "", "yeni.txt");
            yenidenAc(c, p);
            return;
        }
        if (act === "ctx_wallpaper") {
            var a = ayarlarAl(p);
            a.duvar = (a.duvar + 1) % DUVARLAR.length;
            ayarYaz(p, a);
            overlayKapat(p);
            toast(p, "Duvar kagidi: " + DUVARLAR[a.duvar].ad);
            yenidenAc(c, p);
            return;
        }
        if (act === "ctx_settings") {
            setApp(p, "settings");
            yenidenAc(c, p);
            return;
        }
        if (act === "ctx_about") {
            setApp(p, "about");
            yenidenAc(c, p);
            return;
        }
    }

    if (act.indexOf("notif_") === 0) {
        if (act === "notif_mail") {
            setApp(p, "mail");
            ss(p, "pc_mail_tab", "gelen");
            ss(p, "pc_mail_sec", "");
            ss(p, "pc_mail_sayfa", 0);
            yenidenAc(c, p);
            return;
        }
        if (act === "notif_news") { setApp(p, "news"); yenidenAc(c, p); return; }
        if (act === "notif_files") { setApp(p, "files"); yenidenAc(c, p); return; }
        if (act === "notif_gallery") { setApp(p, "gallery"); yenidenAc(c, p); return; }
```
