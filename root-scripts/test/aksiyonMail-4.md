# test.js — aksiyonMail() (satır 3250)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](aksiyonMail-3.md)

```javascript
    if (act.indexOf("mail_pg:") === 0) {
        var yon = act.substring(8);
        var liste = mailListe(p, st);
        var max = Math.max(0, Math.ceil(liste.length / 6) - 1);
        var sy = st.mailSayfa + (yon === "+" ? 1 : -1);
        ss(p, "pc_mail_sayfa", clamp(sy, 0, max));
        yerindeCiz(c, p, durumOku(p));
        return;
    }
}
```
