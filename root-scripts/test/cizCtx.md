# test.js — cizCtx() (satır 3007)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  SAG TIK MENUSU
// =====================================================================
function cizCtx(G, p, st) {
    var t = st.tema;
    var w = 184, h = 160;
    var x = clamp(st.ctxX, 4, W - w - 4);
    var y = clamp(st.ctxY, TOP + 4, H - TASKH - h - 4);

    G.rect(x + 4, y + 4, w, h, 0x66000000);
    G.rect(x, y, w, h, t.cam);
    cerceve(G, x, y, w, h, t.cizgi);
    G.rect(x + 1, y + 1, w - 2, 22, t.bar);
    G.text("MASAUSTU", x + 10, y + 7, t.soluk, 0, 0);

    var items = [
        { ad: "Yenile", act: "ctx_refresh", renk: t.iyi },
        { ad: "Yeni Klasor", act: "ctx_new_folder", renk: t.uyari },
        { ad: "Yeni Belge", act: "ctx_new_doc", renk: t.uyari },
        { ad: "Duvar Kagidi", act: "ctx_wallpaper", renk: t.vurgu2 },
        { ad: "Ayarlar", act: "ctx_settings", renk: t.soluk },
        { ad: "Bu Bilgisayar", act: "ctx_about", renk: t.soluk }
    ];

    for (var i = 0; i < items.length; i++) {
        var iy = y + 26 + i * 22;
        if (i === 3) G.rect(x + 8, iy - 2, w - 16, 1, t.cizgi);
        G.rect(x + 10, iy + 7, 4, 4, items[i].renk);
        G.text(items[i].ad, x + 20, iy + 5, t.yazi, 0, 0);
        G.text(">", x + w - 14, iy + 5, t.soluk, 1, 0);
        G.hit(x + 4, iy, w - 8, 22, items[i].act);
    }

    G.hit(x, y, w, h, "overlay_block");
}
```
