# test.js — aksiyonMail() (satır 3250)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](aksiyonMail-2.md) · [sonraki](aksiyonMail-4.md)

```javascript
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("mail_restore:") === 0) {
        var id4 = act.substring(13);
        var arr4 = maillerAl(p);
        var i4 = mailIdx(arr4, id4);
        if (i4 >= 0) {
            arr4[i4].kutu = (arr4[i4].kim === pName(p)) ? "giden" : "gelen";
            arr4[i4].okundu = true;
            maillerYaz(p, arr4);
        }
        if (st.mailSec === id4) ss(p, "pc_mail_sec", "");
        toast(p, "Mail geri alindi.");
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("mail_purge:") === 0) {
        var id5 = act.substring(11);
        var arr5 = maillerAl(p);
        var i5 = mailIdx(arr5, id5);
        if (i5 >= 0) {
            arr5.splice(i5, 1);
            maillerYaz(p, arr5);
        }
        if (st.mailSec === id5) ss(p, "pc_mail_sec", "");
        toast(p, "Mail kalici olarak silindi.");
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("mail_tekrar:") === 0) {
        var id6 = act.substring(12);
        var m6 = mailBul(p, id6);
        if (m6) {
            var hata6 = mailGonder(c, p, m6.kime, m6.konu, m6.icerik);
            toast(p, hata6 ? hata6 : "Mail tekrar gonderildi.");
        }
        yerindeCiz(c, p, durumOku(p));
        return;
    }

    if (act.indexOf("mail_reply:") === 0) {
        var id7 = act.substring(11);
        var m7 = mailBul(p, id7);
        if (m7) {
            ss(p, "pc_mail_tab", "yeni");
            ss(p, "pc_mail_kime", m7.kim);
            ss(p, "pc_mail_konu", "Re: " + m7.konu);
            ss(p, "pc_mail_icerik", "\n\n--- " + m7.tarih + " " + m7.saat + " ---\n" + m7.icerik);
            ss(p, "pc_mail_sec", "");
            yenidenAc(c, p);
        }
        return;
    }
```
