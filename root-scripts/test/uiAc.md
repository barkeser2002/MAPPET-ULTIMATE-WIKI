# test.js — uiAc() (satır 3187)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  UI AC
// =====================================================================
function uiAc(c, p) {
    sunucuHazirla(c);
    try { ONLINE_SAYI = onlineSayisi(c); } catch (e0) {}
    oyuncuHazirla(p);
    var st = durumOku(p);

    var ui = mappet.createUI(c, "pcHandler").background();
    var panel = ui.graphics().id("panel");
    panel.rxy(0.5, 0.5).wh(W, H).anchor(0.5);

    var click = ui.click().id("click");
    click.rxy(0.5, 0.5).wh(W, H).anchor(0.5);

    cizPC(panel, p, st, -1, -1);

    if (!st.overlay) {
        if (st.app === "mail" && st.mailTab === "yeni") {
            tbEkle(ui, "tb_mail_kime", 408, 120, 280, 18, st.mailKime, 32, "box");
            tbEkle(ui, "tb_mail_konu", 408, 158, 280, 18, st.mailKonu, 48, "box");
            tbEkle(ui, "tb_mail_icerik", 408, 196, 280, 160, st.mailIcerik, 0, "area");
        } else if (st.app === "files") {
            tbEkle(ui, "tb_file_ara", 176, 92, 148, 16, st.fileAra, 24, "box");
            var f = dosyaBul(p, st.fileSec);
            if (f && (f.tur === "txt" || f.tur === "belge")) {
                var ic = (st.fileTaslakId === f.id) ? st.fileTaslak : f.icerik;
                tbEkle(ui, "tb_file_icerik", 436, 174, 248, 170, ic, 0, "area");
            }
        } else if (st.app === "paint") {
            tbEkle(ui, "tb_paint_baslik", 230, 66, 170, 18, st.paintBaslik, 32, "box");
        }
    } else if (st.modal && modalInputVar(st)) {
        tbEkle(ui, "tb_modal_input", 194, 226, 332, 18, st.modalAd, 40, "box");
    }

    try { p.openUI(ui, true); } catch (e1) {}
}
```
