# test.js — cizPencere() (satır 1482)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizPencere(G, p, st) {
    var t = st.tema;

    G.rect(WIN_X + 6, WIN_Y + 6, WIN_W, WIN_H, 0x44000000);
    G.rect(WIN_X, WIN_Y, WIN_W, WIN_H, 0xff23262a);
    G.rect(WIN_X + 2, WIN_Y + 2, WIN_W - 4, WIN_H - 4, t.cam);

    G.rect(WIN_X + 2, WIN_Y + 2, WIN_W - 4, 24, t.bar);
    G.rect(WIN_X + 2, WIN_Y + 2, WIN_W - 4, 1, 0xff5c6167);
    G.rect(WIN_X + 2, WIN_Y + 26, WIN_W - 4, 1, 0xff1b1e21);

    ikon(G, appIkon(st.app), WIN_X + 10, WIN_Y + 7, 14, t.vurgu2);
    G.text(appAdi(st.app).toUpperCase(), WIN_X + 30, WIN_Y + 9, t.yazi, 0, 0);
    G.text("EzoicBook", WIN_X + WIN_W - 118, WIN_Y + 9, t.soluk, 0, 0);

    G.btn(WIN_X + WIN_W - 30, WIN_Y + 5, 22, 18, "kapat", 0xff7a2f2f, "X", t.yazi, 0xff2b2f33);

    G.rect(APP_X - 2, APP_Y - 2, APP_W + 4, APP_H + 4, 0xff23262a);
    G.rect(APP_X, APP_Y, APP_W, APP_H, t.cam);
}
```
