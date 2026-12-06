# test.js — fileBreadcrumb() (satır 1745)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function fileBreadcrumb(G, p, st, x, y, maxW, t) {
    var yol = dosyaYol(p, st.fileFolder);
    var bas = 0;
    if (yol.length > 3) bas = yol.length - 3;

    var cx = x;
    if (bas > 0) {
        G.text("...", cx, y, t.soluk, 0, 0);
        cx += 18;
    }
    G.text("Ana Dizin", cx, y, t.vurgu2, 0, 0);
    G.hit(cx, y - 2, 54, 12, "file_go:");
    cx += 58;
    for (var i = bas; i < yol.length; i++) {
        G.text("/", cx, y, t.soluk, 0, 0);
        cx += 8;
        var ad = kisalt(yol[i].ad, 14);
        if (cx + ad.length * 6 > x + maxW) break;
        G.text(ad, cx, y, i === yol.length - 1 ? t.yazi : t.soluk, 0, 0);
        G.hit(cx, y - 2, ad.length * 6 + 4, 12, "file_go:" + yol[i].id);
        cx += ad.length * 6 + 6;
    }
}
```
