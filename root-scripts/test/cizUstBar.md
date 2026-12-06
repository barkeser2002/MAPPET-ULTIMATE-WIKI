# test.js — cizUstBar() (satır 1411)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizUstBar(G, p, st) {
    var t = st.tema;
    G.rect(0, 0, W, TOP, t.bar);
    G.rect(0, 0, W, 1, 0xff5c6167);
    G.rect(0, TOP - 1, W, 1, 0xff1b1e21);

    G.rect(10, 6, 6, 6, t.vurgu2);
    G.rect(18, 6, 6, 6, 0xff7c8792);
    G.rect(10, 14, 6, 6, 0xff7c8792);
    G.rect(18, 14, 6, 6, t.vurgu2);

    G.text("EZOICBOOK", 32, 7, t.yazi, 0, 0);
    G.text("|", 106, 7, 0xff7c8792, 0, 0);

    var baslik = appAdi(st.app).toUpperCase();
    if (st.modal) baslik = "ONAY";
    else if (st.start) baslik = "UYGULAMALAR";
    else if (st.bildirim) baslik = "BILDIRIMLER";
    else if (st.ctx) baslik = "MASAUSTU";
    G.text(baslik, 116, 7, t.vurgu2, 0, 0);

    G.text(saatStr(st.ayar), W - 118, 6, t.yazi, 1, 0);
    G.text(tarihStr(), W - 118, 16, t.soluk, 1, 0);

    G.btn(W - 54, 3, 22, 20, "bildirim", st.bildirim ? t.vurgu : 0xff3a3f45, "", t.yazi, 0xff2b2f33);
    ikon(G, "bell", W - 50, 7, 14, t.yazi);
    var unread = okunmamisMailSayisi(p) + okunmamisHaberSayisi(p);
    if (unread > 0) G.badge(W - 42, 1, unread > 9 ? "9+" : String(unread), t.kotu, t.yazi);

    G.btn(W - 28, 3, 22, 20, "kapat", 0xff7a2f2f, "", t.yazi, 0xff2b2f33);
    ikon(G, "power", W - 24, 7, 12, t.yazi);
}
```
