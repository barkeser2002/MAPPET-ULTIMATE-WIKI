# test.js — cizModal() (satır 3043)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cizModal-2.md)

```javascript
// =====================================================================
//  MODAL
// =====================================================================
function cizModal(G, p, st) {
    var t = st.tema;
    var tanim = modalTanimi(st);
    var x = 180, y = 110, w = 360, h = 230;

    G.rect(x + 5, y + 5, w, h, 0x77000000);
    G.rect(x, y, w, h, 0xff23262a);
    G.rect(x + 2, y + 2, w - 4, h - 4, t.cam);
    G.rect(x + 2, y + 2, w - 4, 24, t.bar);
    G.rect(x + 2, y + 2, w - 4, 1, 0xff5c6167);
    G.rect(x + 2, y + 26, w - 4, 1, 0xff1b1e21);

    G.text(tanim.baslik, x + 12, y + 9, t.yazi, 0, 0);
    G.btn(x + w - 28, y + 5, 20, 18, "modal_cancel", 0xff7a2f2f, "X", t.yazi, 0xff23262a);

    var aciklama = sar(tanim.aciklama, 56, 2);
    for (var a = 0; a < aciklama.length; a++) {
        G.text(aciklama[a], x + 14, y + 36 + a * 10, t.soluk, 0, 0);
    }

    if (tanim.tur) {
        G.text("TUR", x + 14, y + 60, t.soluk, 0, 0);
        var turler = [
            { id: "klasor", ad: "Klasor" },
            { id: "txt", ad: "TXT" },
            { id: "belge", ad: "Belge" }
        ];
        for (var i = 0; i < turler.length; i++) {
            var tx = x + 14 + i * 110;
            var sec = st.modalTur === turler[i].id;
            G.btn(tx, y + 72, 106, 20, "modal_type:" + turler[i].id, sec ? t.vurgu : t.cam2, turler[i].ad, sec ? t.yazi : t.soluk, t.cizgi);
        }
    }

    if (tanim.input) {
        G.text("AD", x + 14, y + 102, t.soluk, 0, 0);
        G.rect(x + 14, y + 116, w - 28, 18, t.cam);
        cerceve(G, x + 14, y + 116, w - 28, 18, t.cizgi);
    } else {
        var tehlikeIkon = tanim.tehlike ? "trash" : "settings";
        if (st.modal === "paint_clear" || st.modal === "paint_new") tehlikeIkon = "paint";
        if (st.modal === "mail_empty") tehlikeIkon = "trash";
```
