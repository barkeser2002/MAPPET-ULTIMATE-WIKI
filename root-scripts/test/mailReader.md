# test.js — mailReader() (satır 1595)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](mailReader-2.md)

```javascript
function mailReader(G, p, st) {
    var t = st.tema;
    var rx = 398, ry = 66, rw = 300, rh = 336;
    var m = mailBul(p, st.mailSec);

    G.rect(rx, ry, rw, rh, t.cam2);
    G.rect(rx, ry, rw, 1, t.cizgi);

    if (!m) {
        ikon(G, "mail", rx + rw / 2 - 20, ry + 90, 40, t.cizgi);
        G.text("Bir mail sec", rx + rw / 2, ry + 144, t.soluk, 0.5, 0);
        G.text("Soldaki listeden bir mail ac.", rx + rw / 2, ry + 158, t.soluk, 0.5, 0);
        return;
    }

    var bas = sar(m.konu, 40, 2);
    for (var i = 0; i < bas.length; i++) G.text(bas[i], rx + 12, ry + 10 + i * 11, t.yazi, 0, 0);
    var metaY = ry + 36;
    G.text((m.kutu === "giden" ? "Kime: " : "Kimden: ") + (m.kutu === "giden" ? m.kime : m.kim), rx + 12, metaY, t.soluk, 0, 0);
    G.text(m.tarih + "  " + m.saat, rx + 12, metaY + 12, t.soluk, 0, 0);
    if (m.yildiz) G.text("* Yildizli", rx + rw - 12, metaY, t.uyari, 1, 0);
    G.rect(rx + 12, metaY + 25, rw - 24, 1, t.cizgi);

    var govde = sar(m.icerik, 44, 16);
    for (var g = 0; g < govde.length; g++) G.text(govde[g], rx + 12, metaY + 34 + g * 10, t.yazi, 0, 0);

    var by = ry + rh - 28;
    if (m.kutu === "cop") {
        G.btn(rx + 10, by, 82, 22, "mail_restore:" + m.id, t.iyi, "Geri Al", 0xff06140c, t.cizgi);
        G.btn(rx + 98, by, 86, 22, "mail_purge:" + m.id, t.kotu, "Kalici Sil", t.yazi, t.cizgi);
    } else if (m.kutu === "giden") {
        G.btn(rx + 10, by, 96, 22, "mail_tekrar:" + m.id, t.vurgu, "Tekrar Gonder", t.yazi, t.vurgu2);
        G.btn(rx + 112, by, 58, 22, "mail_star:" + m.id, t.cam, m.yildiz ? "Yildiz*" : "Yildiz", m.yildiz ? t.uyari : t.soluk, t.cizgi);
        G.btn(rx + 176, by, 58, 22, "mail_del:" + m.id, t.kotu, "Sil", t.yazi, t.cizgi);
    } else {
        G.btn(rx + 10, by, 82, 22, "mail_reply:" + m.id, t.vurgu, "Yanitla", t.yazi, t.vurgu2);
```
