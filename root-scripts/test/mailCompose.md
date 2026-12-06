# test.js — mailCompose() (satır 1573)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function mailCompose(G, p, st) {
    var t = st.tema;
    var rx = 398, ry = 66, rw = 300, rh = 336;

    G.rect(rx, ry, rw, rh, t.cam2);
    G.rect(rx, ry, rw, 1, t.cizgi);
    G.text("YENI MAIL", rx + 12, ry + 8, t.yazi, 0, 0);
    G.text("Alici cevrimdisi olsa bile mail kutusuna birakilir.", rx + 12, ry + 22, t.soluk, 0, 0);

    G.text("Kime", rx + 12, ry + 42, t.soluk, 0, 0);
    G.rect(rx + 10, ry + 54, rw - 20, 18, t.cam);
    G.text("Konu", rx + 12, ry + 80, t.soluk, 0, 0);
    G.rect(rx + 10, ry + 92, rw - 20, 18, t.cam);
    G.text("Mesaj", rx + 12, ry + 118, t.soluk, 0, 0);
    G.rect(rx + 10, ry + 130, rw - 20, 160, t.cam);

    G.text("Karakter: " + String(st.mailIcerik.length), rx + 12, ry + 296, t.soluk, 0, 0);
    G.btn(rx + 10, ry + rh - 28, 90, 22, "mail_send", t.vurgu, "Gonder", t.yazi, t.vurgu2);
    G.btn(rx + 106, ry + rh - 28, 70, 22, "mail_cancel", t.cam, "Vazgec", t.yazi, t.cizgi);
    G.btn(rx + 182, ry + rh - 28, 78, 22, "mail_clear_draft", t.cam, "Temizle", t.soluk, t.cizgi);
}
```
