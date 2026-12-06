# test.js — appGallery() (satır 2158)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](appGallery-2.md)

```javascript
// =====================================================================
//  GALERI
// =====================================================================
function appGallery(G, p, st) {
    var t = st.tema;
    var gx = 22, gy = 66, gw = 430, gh = 336;
    var dx = 460, dy = 66, dw = 238, dh = 336;

    G.text("GALERI", gx, gy + 2, t.yazi, 0, 0);
    G.text(String(galeriAl(p).length) + " cizim", gx + 54, gy + 2, t.soluk, 0, 0);
    G.btn(gx + gw - 88, gy, 88, 20, "paint_new", t.vurgu, "+ Yeni Cizim", t.yazi, t.vurgu2);

    var gal = galeriAl(p);
    var per = 6;
    var maxSayfa = Math.max(0, Math.ceil(gal.length / per) - 1);
    var sayfa = Math.min(st.galeriSayfa, maxSayfa);
    var bas = sayfa * per;

    G.rect(gx, gy + 26, gw, gh - 26, t.cam2);
    G.rect(gx, gy + 26, gw, 1, t.cizgi);

    if (!gal.length) {
        ikon(G, "gallery", gx + gw / 2 - 22, gy + 96, 44, t.cizgi);
        G.text("Henuz cizim yok", gx + gw / 2, gy + 154, t.soluk, 0.5, 0);
        G.text("Cizim uygulamasindan ilk resmini yap.", gx + gw / 2, gy + 168, t.soluk, 0.5, 0);
    }

    for (var i = 0; i < per; i++) {
        var idx = bas + i;
        if (idx >= gal.length) break;
        var it = gal[idx];
        var col = i % 3;
        var row = Math.floor(i / 3);
        var x = gx + 4 + col * 143;
        var y = gy + 32 + row * 138;
        var sec = st.galeriSec === it.id;

        G.rect(x, y, 137, 132, sec ? t.secim : t.cam);
        G.rect(x, y, 137, 1, sec ? t.vurgu2 : t.cizgi);
        cizMini(G, it.grid, x + 8, y + 8, 120, 72, 12, 8);
        cerceve(G, x + 8, y + 8, 120, 72, renkAlpha(t.cizgi, 0x66));
        G.text(kisalt(it.ad, 19), x + 8, y + 88, t.yazi, 0, 0);
        G.text(it.tarih + " " + it.saat, x + 8, y + 100, t.soluk, 0, 0);
```
