# test.js — aksiyonMail() (satır 3250)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](aksiyonMail-2.md)

```javascript
// =====================================================================
//  POSTA AKSIYONLARI
// =====================================================================
function aksiyonMail(c, p, act, st) {
    if (act === "mail_yeni_hizli") {
        setApp(p, "mail");
        ss(p, "pc_mail_tab", "yeni");
        ss(p, "pc_mail_sec", "");
        ss(p, "pc_mail_kime", "");
        ss(p, "pc_mail_konu", "");
        ss(p, "pc_mail_icerik", "");
        yenidenAc(c, p);
        return;
    }

    if (act === "mail_send") {
        var hata = mailGonder(c, p, st.mailKime, st.mailKonu, st.mailIcerik);
        if (hata) {
            toast(p, hata);
            ses(p, "minecraft:block.note.bass");
        } else {
            ss(p, "pc_mail_kime", "");
            ss(p, "pc_mail_konu", "");
            ss(p, "pc_mail_icerik", "");
            ss(p, "pc_mail_tab", "giden");
            ss(p, "pc_mail_sec", "");
            ss(p, "pc_mail_sayfa", 0);
            toast(p, "Mail gonderildi.");
            ses(p, "minecraft:entity.experience_orb.pickup");
        }
        yenidenAc(c, p);
        return;
    }

    if (act === "mail_cancel") {
        ss(p, "pc_mail_kime", "");
        ss(p, "pc_mail_konu", "");
        ss(p, "pc_mail_icerik", "");
        ss(p, "pc_mail_tab", "gelen");
        ss(p, "pc_mail_sec", "");
        ss(p, "pc_mail_sayfa", 0);
        yenidenAc(c, p);
        return;
    }

    if (act === "mail_clear_draft") {
        ss(p, "pc_mail_kime", "");
        ss(p, "pc_mail_konu", "");
        ss(p, "pc_mail_icerik", "");
        yenidenAc(c, p);
        return;
    }

    if (act === "mail_readall") {
        var arr0 = maillerAl(p);
        for (var i0 = 0; i0 < arr0.length; i0++) {
```
