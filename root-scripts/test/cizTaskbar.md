# test.js — cizTaskbar() (satır 1443)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizTaskbar(G, p, st) {
    var t = st.tema;
    var y = H - TASKH;
    G.rect(0, y, W, TASKH, 0xff141414);
    G.rect(0, y, W, 1, 0xff000000);
    G.rect(0, y + 1, W, 1, 0xff3c3c3c);

    G.btn(6, y + 3, 34, 32, "start", st.start ? 0xff2f5f8f : 0xff262626, "", t.yazi, 0xff000000);
    ikon(G, "start", 13, y + 10, 20, t.yazi);

    var x = 46;
    for (var i = 0; i < UYGULAMALAR.length; i++) {
        var u = UYGULAMALAR[i];
        var aktif = st.app === u.id;
        G.btn(x, y + 3, 34, 32, "app:" + u.id, aktif ? 0xff2f5f8f : 0xff262626, "", t.yazi, 0xff000000);
        ikon(G, u.ikon, x + 3, y + 5, 28, t.vurgu2);
        if (aktif) G.rect(x + 3, y + 32, 28, 2, t.vurgu2);

        if (u.id === "mail") {
            var um = okunmamisMailSayisi(p);
            if (um > 0) G.badge(x + 24, y + 3, um > 9 ? "9+" : String(um), t.kotu, t.yazi);
        }
        if (u.id === "news") {
            var uh = okunmamisHaberSayisi(p);
            if (uh > 0) G.badge(x + 24, y + 3, uh > 9 ? "9+" : String(uh), t.kotu, t.yazi);
        }
        x += 38;
    }

    G.rect(x + 4, y + 8, 1, 22, 0xff3c3c3c);

    G.text(saatStr(st.ayar), W - 54, y + 8, t.yazi, 1, 0);
    G.text(tarihStr(), W - 54, y + 20, t.soluk, 1, 0);

    G.btn(W - 42, y + 3, 36, 32, "masaustu", 0xff262626, "", t.yazi, 0xff000000);
    G.rect(W - 34, y + 11, 20, 13, t.soluk);
    G.rect(W - 32, y + 13, 16, 9, 0xff262626);
    G.rect(W - 28, y + 26, 8, 2, t.soluk);
}
```
