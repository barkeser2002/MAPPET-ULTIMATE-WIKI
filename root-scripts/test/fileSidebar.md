# test.js — fileSidebar() (satır 1786)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](fileSidebar-2.md)

```javascript
function fileSidebar(G, p, st, t) {
    var x = 22, y = 66, w = 136, h = 336;
    G.rect(x, y, w, h, t.cam2);
    G.rect(x, y, w, 1, t.cizgi);
    G.text("DOSYALAR", x + 10, y + 7, t.yazi, 0, 0);
    G.text("EzoicDrive", x + 10, y + 20, t.soluk, 0, 0);
    G.rect(x + 8, y + 34, w - 16, 1, t.cizgi);

    var belgeler = klasorBulAd(p, "Belgeler");
    var resimler = klasorBulAd(p, "Resimler");
    var sistem = klasorBulAd(p, "Sistem");

    fileQuickItem(G, x + 8, y + 42, w - 16, 26, "Ana Dizin", "folder", dosyaCocuklar(p, "").length, st.fileFolder === "" && !st.fileAra, "file_go:", t);
    fileQuickItem(G, x + 8, y + 72, w - 16, 26, "Belgeler", "news", belgeler ? dosyaCocuklar(p, belgeler.id).length : 0, st.fileFolder === (belgeler ? belgeler.id : ""), "file_go:" + (belgeler ? belgeler.id : ""), t);
    fileQuickItem(G, x + 8, y + 102, w - 16, 26, "Resimler", "gallery", resimler ? dosyaCocuklar(p, resimler.id).length : 0, st.fileFolder === (resimler ? resimler.id : ""), "file_go:" + (resimler ? resimler.id : ""), t);
    fileQuickItem(G, x + 8, y + 132, w - 16, 26, "Sistem", "settings", sistem ? dosyaCocuklar(p, sistem.id).length : 0, st.fileFolder === (sistem ? sistem.id : ""), "file_go:" + (sistem ? sistem.id : ""), t);

    G.btn(x + 8, y + 174, w - 16, 26, "file_new", t.vurgu, "+ Yeni", t.yazi, t.vurgu2);

    var arr = dosyalarAl(p);
    G.rect(x + 8, y + 214, w - 16, 1, t.cizgi);
    G.text("DEPOLAMA", x + 10, y + 224, t.soluk, 0, 0);
    G.text(String(arr.length) + " / " + CONFIG.maxDosya, x + w - 10, y + 224, t.yazi, 1, 0);
    G.rect(x + 10, y + 238, w - 20, 5, t.cam);
    G.rect(x + 10, y + 238, Math.max(1, Math.floor((w - 20) * Math.min(1, arr.length / CONFIG.maxDosya))), 5, t.vurgu);

    G.text("Ipucu:", x + 10, y + 258, t.soluk, 0, 0);
```
