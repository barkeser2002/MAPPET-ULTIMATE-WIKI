# test.js — fileEditor() (satır 1816)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](fileEditor-2.md)

```javascript
function fileEditor(G, p, st, t) {
    var ex = 428, ey = 116, ew = 264, eh = 286;
    var f = dosyaBul(p, st.fileSec);

    G.rect(ex, ey, ew, eh, t.cam2);
    G.rect(ex, ey, ew, 1, t.cizgi);

    if (!f) {
        ikon(G, "folder", ex + ew / 2 - 20, ey + 64, 40, t.cizgi);
        G.text("Bir dosya sec", ex + ew / 2, ey + 120, t.soluk, 0.5, 0);
        G.text("Soldaki listeden bir belge ac.", ex + ew / 2, ey + 134, t.soluk, 0.5, 0);
        G.text("Yeni belge icin + Yeni.", ex + ew / 2, ey + 154, t.soluk, 0.5, 0);
        return;
    }

    ikon(G, f.tur === "folder" ? "folder" : (f.tur === "cizim" ? "gallery" : "news"), ex + 10, ey + 8, 16, dosyaTurRenk(f.tur));
    G.text(kisalt(f.ad, 28), ex + 32, ey + 8, t.yazi, 0, 0);
    G.text(dosyaTurAd(f.tur) + "  |  " + f.tarih, ex + 32, ey + 20, t.soluk, 0, 0);
    G.rect(ex + 10, ey + 36, ew - 20, 1, t.cizgi);

    if (f.tur === "folder") {
        var cocuk = dosyaCocuklar(p, f.id);
        ikon(G, "folder", ex + 12, ey + 52, 30, t.vurgu2);
        G.text(kisalt(f.ad, 26), ex + 50, ey + 54, t.yazi, 0, 0);
        G.text(String(cocuk.length) + " oge", ex + 50, ey + 68, t.soluk, 0, 0);
        G.text("Klasor yolu:", ex + 12, ey + 96, t.soluk, 0, 0);
        metinCiz(G, dosyaYolStr(p, f.id), ex + 12, ey + 110, 38, 3, t.yazi, 10);
        G.btn(ex + 12, ey + 150, 100, 22, "file_open:" + f.id, t.vurgu, "Klasoru Ac", t.yazi, t.vurgu2);
        G.btn(ex + 120, ey + 150, 74, 22, "file_rename:" + f.id, t.cam, "Yeniden Ad", t.yazi, t.cizgi);
        G.btn(ex + 12, ey + eh - 28, 70, 20, "file_del:" + f.id, t.kotu, "Sil", t.yazi, t.cizgi);
        return;
    }

    if (f.tur === "cizim") {
        var gi = galeriBul(p, f.galeriId);
        if (gi) {
            cizMini(G, gi.grid, ex + 12, ey + 50, 216, 144, 12, 8);
```
