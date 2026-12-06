# test.js — cizStartMenu() (satır 2895)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cizStartMenu-2.md)

```javascript
// =====================================================================
//  BASLAT MENUSU
// =====================================================================
function cizStartMenu(G, p, st) {
    var t = st.tema;
    var x = 20, y = 72, w = 448, h = 318;

    G.rect(x + 5, y + 5, w, h, 0x66000000);
    G.rect(x, y, w, h, 0xff23262a);
    G.rect(x + 2, y + 2, w - 4, h - 4, t.cam);

    G.rect(x + 2, y + 2, w - 4, 26, t.bar);
    G.rect(x + 2, y + 2, w - 4, 1, 0xff5c6167);
    G.rect(x + 2, y + 28, w - 4, 1, 0xff1b1e21);
    G.text("UYGULAMALAR", x + 12, y + 10, t.yazi, 0, 0);
    G.text(kisalt(pName(p), 18), x + w - 44, y + 10, t.soluk, 1, 0);
    G.btn(x + w - 30, y + 6, 22, 18, "overlay_close", 0xff7a2f2f, "X", t.yazi, 0xff2b2f33);

    var uyg = [
        { id: "mail", ad: "Posta", ikon: "ender_mail" },
        { id: "files", ad: "Dosyalar", ikon: "file_browser" },
        { id: "paint", ad: "Cizim", ikon: "pixel_painter" },
        { id: "gallery", ad: "Galeri", ikon: "gallery" },
        { id: "news", ad: "Haberler", ikon: "gitweb" },
        { id: "settings", ad: "Ayarlar", ikon: "settings" },
        { id: "about", ad: "Bilgisayar", ikon: "boat_racers" },
        { id: "kapat", ad: "Kapat", ikon: "power" }
    ];

    for (var i = 0; i < uyg.length; i++) {
        var u = uyg[i];
        var col = i % 4;
        var row = Math.floor(i / 4);
        var ix = x + 14 + col * 104;
        var iy = y + 42 + row * 104;
        var tehlike = u.id === "kapat";

        G.rect(ix, iy, 94, 94, tehlike ? 0x33ff5555 : t.cam2);
        G.rect(ix, iy, 94, 1, 0x33ffffff);
        G.rect(ix, iy, 1, 94, 0x22ffffff);
        G.rect(ix, iy + 93, 94, 1, 0x44000000);
        G.rect(ix + 93, iy, 1, 94, 0x44000000);

        if (tehlike) ikon(G, "power", ix + 33, iy + 14, 28, 0xffff8a8a);
```
