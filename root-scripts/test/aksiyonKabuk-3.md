# test.js — aksiyonKabuk() (satır 3837)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 3/3 · [önceki](aksiyonKabuk-2.md)

```javascript
        if (act === "notif_settings") { setApp(p, "settings"); yenidenAc(c, p); return; }

        if (act === "notif_clear") {
            ss(p, "pc_mesaj", "");
            ss(p, "pc_mesaj_ts", 0);
            yerindeCiz(c, p, durumOku(p));
            return;
        }

        if (act === "notif_readall") {
            var arr = maillerAl(p);
            for (var i = 0; i < arr.length; i++) {
                if (arr[i].kutu === "gelen") arr[i].okundu = true;
            }
            maillerYaz(p, arr);
            haberTumunuOkundu(p);
            toast(p, "Tum bildirimler okundu.");
            yerindeCiz(c, p, durumOku(p));
            return;
        }
    }

    if (act === "modal_cancel") {
        modalKapat(p);
        yenidenAc(c, p);
        return;
    }

    if (act.indexOf("modal_type:") === 0) {
        var tur = act.substring(11);
        if (tur !== "klasor" && tur !== "txt" && tur !== "belge") tur = "klasor";
        ss(p, "pc_modal_tur", tur);
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act === "modal_ok") {
        modalUygula(c, p, st);
        return;
    }
}
```
