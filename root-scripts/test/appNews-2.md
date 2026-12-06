# test.js — appNews() (satır 2526)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](appNews.md) · [sonraki](appNews-3.md)

```javascript
    G.btn(navX + 8, navY + navH - 34, navW - 16, 24, "news_readall", t.cam, "Tumunu Okundu", t.yazi, t.cizgi);

    var liste = [];
    for (var j = 0; j < hepsi.length; j++) {
        if (st.newsKat === "Tumu" || hepsi[j].kategori === st.newsKat) liste.push(hepsi[j]);
    }

    var per = 5;
    var maxSayfa = Math.max(0, Math.ceil(liste.length / per) - 1);
    var sayfa = Math.min(st.newsSayfa, maxSayfa);
    var bas = sayfa * per;

    G.rect(listX, listY, listW, listH, t.cam2);
    G.rect(listX, listY, listW, 1, t.cizgi);
    G.text(st.newsKat === "Tumu" ? "TUM HABERLER" : st.newsKat.toUpperCase(), listX + 10, listY + 7, t.yazi, 0, 0);
    G.text(String(sayfa + 1) + "/" + String(maxSayfa + 1), listX + listW - 10, listY + 7, t.soluk, 1, 0);
    G.rect(listX + 8, listY + 20, listW - 16, 1, t.cizgi);

    if (!liste.length) {
        G.text("Bu kategoride haber yok.", listX + 12, listY + 40, t.soluk, 0, 0);
    }

    for (var k = 0; k < per; k++) {
        var idx = bas + k;
        if (idx >= liste.length) break;
        var hb = liste[idx];
        var ry = listY + 30 + k * 52;
        var sec = st.newsSec === hb.id;
        var okundu = !!okMap[hb.id];

        G.rect(listX + 6, ry, listW - 12, 48, sec ? t.secim : (k % 2 === 0 ? t.cam : t.cam2));
        G.rect(listX + 6, ry, 3, 48, sec ? t.vurgu : kategoriRenk(hb.kategori));
        G.text(kisalt(hb.kategori.toUpperCase(), 12), listX + 16, ry + 5, kategoriRenk(hb.kategori), 0, 0);
        G.text(kisalt(hb.baslik, 31), listX + 16, ry + 17, okundu ? t.soluk : t.yazi, 0, 0);
        G.text(kisalt(hb.detay, 40), listX + 16, ry + 31, t.soluk, 0, 0);
        G.text(hb.saat, listX + listW - 14, ry + 5, t.soluk, 1, 0);
        if (!okundu) G.rect(listX + listW - 18, ry + 37, 5, 5, t.vurgu2);
```
