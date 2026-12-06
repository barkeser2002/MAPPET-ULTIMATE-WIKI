# test.js — aksiyonMail() (satır 3250)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](aksiyonMail.md) · [sonraki](aksiyonMail-3.md)

```javascript
            if (arr0[i0].kutu === "gelen") arr0[i0].okundu = true;
        }
        maillerYaz(p, arr0);
        toast(p, "Tum mailler okundu.");
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act === "mail_empty") {
        modalAc(p, "mail_empty", "", "");
        yenidenAc(c, p);
        return;
    }

    if (act.indexOf("mail_tab:") === 0) {
        var tab = act.substring(9);
        if (tab !== "gelen" && tab !== "giden" && tab !== "cop" && tab !== "yeni") tab = "gelen";
        ss(p, "pc_mail_tab", tab);
        ss(p, "pc_mail_sec", "");
        ss(p, "pc_mail_sayfa", 0);
        yenidenAc(c, p);
        return;
    }

    if (act.indexOf("mail_open:") === 0) {
        var id1 = act.substring(10);
        var arr1 = maillerAl(p);
        var i1 = mailIdx(arr1, id1);
        if (i1 >= 0) {
            if (arr1[i1].kutu === "gelen") arr1[i1].okundu = true;
            maillerYaz(p, arr1);
            ss(p, "pc_mail_sec", id1);
        }
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("mail_star:") === 0) {
        var id2 = act.substring(10);
        var arr2 = maillerAl(p);
        var i2 = mailIdx(arr2, id2);
        if (i2 >= 0) {
            arr2[i2].yildiz = !arr2[i2].yildiz;
            maillerYaz(p, arr2);
        }
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("mail_del:") === 0) {
        var id3 = act.substring(9);
        var arr3 = maillerAl(p);
        var i3 = mailIdx(arr3, id3);
        if (i3 >= 0) {
            arr3[i3].kutu = "cop";
            arr3[i3].okundu = true;
            maillerYaz(p, arr3);
        }
        if (st.mailSec === id3) ss(p, "pc_mail_sec", "");
        toast(p, "Mail cop kutusuna tasindi.");
```
