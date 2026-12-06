# test.js — fileRow() (satır 1769)

[← test.js](index.md) · [← Master](../../wiki.md)

```javascript
function fileRow(G, p, st, f, x, y, w, t, arama) {
    var sec = st.fileSec === f.id;
    G.rect(x, y, w, 28, sec ? t.secim : t.cam2);
    G.rect(x, y, 2, 28, sec ? t.vurgu : renkAlpha(dosyaTurRenk(f.tur), 0x66));
    ikon(G, f.tur === "folder" ? "folder" : (f.tur === "cizim" ? "gallery" : "news"), x + 7, y + 7, 14, dosyaTurRenk(f.tur));

    G.text(kisalt(f.ad, 25), x + 26, y + 5, t.yazi, 0, 0);
    var alt = dosyaTurAd(f.tur);
    if (f.tur === "folder") alt += "  |  " + String(dosyaCocuklar(p, f.id).length) + " oge";
    else alt += "  |  " + dosyaBoyutStr(dosyaBoyut(f));
    if (arama) alt = dosyaYolStr(p, f.parent) + "  |  " + alt;
    G.text(kisalt(alt, 34), x + 26, y + 16, t.soluk, 0, 0);

    G.btn(x + w - 22, y + 6, 16, 16, "file_del:" + f.id, renkAlpha(t.kotu, 0x44), "x", t.kotu, t.cizgi);
    G.hit(x, y, w - 24, 28, "file_open:" + f.id);
}
```
