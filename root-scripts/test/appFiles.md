# test.js — appFiles() (satır 1876)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](appFiles-2.md)

```javascript
function appFiles(G, p, st) {
    var t = st.tema;
    fileSidebar(G, p, st, t);

    var mainX = 166, mainY = 66, mainW = 526, mainH = 336;
    G.rect(mainX, mainY, mainW, mainH, t.cam2);
    G.rect(mainX, mainY, mainW, 1, t.cizgi);

    fileBreadcrumb(G, p, st, mainX + 10, mainY + 6, mainW - 100, t);
    G.text(st.fileAra ? "ARAMA: " + kisalt(st.fileAra, 16) : "", mainX + 10, mainY + 20, st.fileAra ? t.uyari : t.soluk, 0, 0);

    G.rect(mainX + 10, mainY + 26, 148, 16, t.cam);
    G.btn(mainX + 162, mainY + 26, 34, 16, "file_search", t.vurgu, "Ara", t.yazi, t.cizgi);
    G.btn(mainX + 200, mainY + 26, 20, 16, "file_clear_search", t.cam, "x", t.soluk, t.cizgi);
    G.btn(mainX + mainW - 78, mainY + 24, 68, 18, "file_new", t.vurgu, "+ Yeni", t.yazi, t.vurgu2);

    var listX = mainX + 10, listY = mainY + 50, listW = 250, listH = 286;
    G.rect(listX, listY, listW, listH, t.cam);
    G.rect(listX, listY, listW, 1, t.cizgi);
    G.text(st.fileAra ? "ARAMA SONUCLARI" : "DOSYALAR", listX + 10, listY + 5, t.soluk, 0, 0);

    var liste = dosyaListe(p, st);
    var per = 8;
    var maxSayfa = Math.max(0, Math.ceil(liste.length / per) - 1);
    var sayfa = Math.min(st.fileSayfa, maxSayfa);
    var bas = sayfa * per;

    if (!liste.length) {
        G.text(st.fileAra ? "Sonuc bulunamadi." : "Bu klasor bos.", listX + 12, listY + 26, t.soluk, 0, 0);
    }

    for (var i = 0; i < per; i++) {
        var idx = bas + i;
        if (idx >= liste.length) break;
        fileRow(G, p, st, liste[idx], listX + 4, listY + 20 + i * 30, listW - 8, t, !!st.fileAra);
    }

    G.text(String(sayfa + 1) + "/" + String(maxSayfa + 1), listX + 10, listY + listH - 16, t.soluk, 0, 0);
    G.btn(listX + listW - 52, listY + listH - 20, 20, 16, "file_pg:-", t.cam2, "<", t.yazi, t.cizgi);
```
