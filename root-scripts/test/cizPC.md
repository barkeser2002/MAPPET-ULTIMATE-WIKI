# test.js — cizPC() (satır 3130)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  ANA CIZIM
// =====================================================================
function cizPC(panel, p, st, mx, my) {
    var G = makeG(panel, mx, my);
    var t = st.tema;

    G.hitEnabled = !st.overlay;
    G.rect(0, 0, W, H, t.bg1);
    cizDuvarKagit(G, st, 0, 0, W, H);
    cizUstBar(G, p, st);
    cizPencere(G, p, st);

    if (st.app === "desktop") appDesktop(G, p, st);
    else if (st.app === "mail") appMail(G, p, st);
    else if (st.app === "files") appFiles(G, p, st);
    else if (st.app === "paint") appPaint(G, p, st);
    else if (st.app === "gallery") appGallery(G, p, st);
    else if (st.app === "news") appNews(G, p, st);
    else if (st.app === "settings") appSettings(G, p, st);
    else if (st.app === "about") appAbout(G, p, st);

    cizTaskbar(G, p, st);

    if (st.overlay) {
        G.hitEnabled = true;
        G.rect(0, 0, W, H, 0x99040a12);

        if (st.start) cizStartMenu(G, p, st);
        else if (st.bildirim) cizBildirim(G, p, st);
        else if (st.ctx) cizCtx(G, p, st);
        else if (st.modal) cizModal(G, p, st);

        G.hit(0, 0, W, H, "overlay_close");
    }

    cizToast(G, p, st);
}
```
