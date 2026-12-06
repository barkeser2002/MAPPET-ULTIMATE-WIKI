# test.js — appNews() (satır 2526)

[← test.js](index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](appNews-2.md) · [sonraki](appNews-4.md)

```javascript
        G.hit(listX + 6, ry, listW - 12, 48, "news_open:" + hb.id);
    }

    G.text(String(sayfa + 1) + "/" + String(maxSayfa + 1), listX + 10, listY + listH - 18, t.soluk, 0, 0);
    G.btn(listX + listW - 52, listY + listH - 22, 20, 16, "news_pg:-", t.cam, "<", t.yazi, t.cizgi);
    G.btn(listX + listW - 28, listY + listH - 22, 20, 16, "news_pg:+", t.cam, ">", t.yazi, t.cizgi);

    G.rect(readX, readY, readW, readH, t.cam2);
    G.rect(readX, readY, readW, 1, t.cizgi);

    var secili = null;
    for (var m = 0; m < hepsi.length; m++) if (hepsi[m].id === st.newsSec) { secili = hepsi[m]; break; }

    if (!secili) {
        ikon(G, "news", readX + readW / 2 - 20, readY + 76, 40, t.cizgi);
        G.text("Bir haber sec", readX + readW / 2, readY + 132, t.soluk, 0.5, 0);
        G.text("Soldaki listeden bir haber ac.", readX + readW / 2, readY + 146, t.soluk, 0.5, 0);
        G.text("Sunucu haberleri burada gorunur.", readX + readW / 2, readY + 166, t.soluk, 0.5, 0);
        return;
    }

    var kr = kategoriRenk(secili.kategori);
    G.rect(readX + 10, readY + 10, 72, 14, kr);
    G.text(secili.kategori.toUpperCase(), readX + 46, readY + 13, 0xff08101c, 0.5, 0);

    var basliklar = sar(secili.baslik, 38, 2);
    for (var b = 0; b < basliklar.length; b++) {
        G.text(basliklar[b], readX + 10, readY + 32 + b * 11, t.yazi, 0, 0);
    }
    G.text(secili.tarih + "  " + secili.saat, readX + 10, readY + 58, t.soluk, 0, 0);
    G.rect(readX + 10, readY + 72, readW - 20, 1, t.cizgi);

    metinCiz(G, secili.detay, readX + 10, readY + 82, 40, 18, t.yazi, 10);

    G.rect(readX + 10, readY + readH - 50, readW - 20, 1, t.cizgi);
    G.text("Kaynak: Sunucu Haberleri", readX + 10, readY + readH - 38, t.soluk, 0, 0);
```
