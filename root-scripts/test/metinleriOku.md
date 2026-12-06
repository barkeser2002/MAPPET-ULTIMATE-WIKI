# test.js — metinleriOku() (satır 2408)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function metinleriOku(p, uc, st) {
    var d = null;
    try { d = uc.getData(); } catch (e) { return; }
    if (!d) return;

    function varMi(id) {
        try { return d.has(id); } catch (e) { return false; }
    }
    function al(id) {
        try { return String(d.getString(id)); } catch (e) { return ""; }
    }

    if (varMi("tb_mail_kime")) ss(p, "pc_mail_kime", al("tb_mail_kime"));
    if (varMi("tb_mail_konu")) ss(p, "pc_mail_konu", al("tb_mail_konu"));
    if (varMi("tb_mail_icerik")) {
        var mi = al("tb_mail_icerik");
        if (mi.length > 4000) mi = mi.substring(0, 4000);
        ss(p, "pc_mail_icerik", mi);
    }
    if (varMi("tb_file_ara")) ss(p, "pc_file_ara", al("tb_file_ara"));
    if (varMi("tb_paint_baslik")) ss(p, "pc_paint_baslik", al("tb_paint_baslik"));
    if (varMi("tb_modal_input")) ss(p, "pc_modal_ad", al("tb_modal_input"));

    if (varMi("tb_file_icerik")) {
        var f = dosyaBul(p, st.fileSec);
        if (f && (f.tur === "txt" || f.tur === "belge")) {
            var fi = al("tb_file_icerik");
            if (fi.length > 20000) fi = fi.substring(0, 20000);
            ss(p, "pc_file_taslak", fi);
            ss(p, "pc_file_taslak_id", f.id);
        }
    }
}
```
