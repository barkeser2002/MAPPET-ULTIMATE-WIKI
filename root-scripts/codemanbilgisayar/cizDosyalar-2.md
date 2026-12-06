# codemanbilgisayar.js — cizDosyalar() (satır 2366)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](cizDosyalar.md) · [sonraki](cizDosyalar-3.md)

```javascript
    bx += 20;
    if (st.dara) A.tk("Arama: " + st.dara, bx, y0 + 8, rw - aw - 34, t.uyari, 0);
    else {
        var yol = dosyaYol(arr, st.dk), maxX = rx + rw - aw - 10;
        var parca = [{ id: "", ad: "~" }];
        for (var y1 = 0; y1 < yol.length; y1++) parca.push(yol[y1]);
        var bas = 0;
        while (bas < parca.length - 1) {
            var gw = 0;
            for (var q = bas; q < parca.length; q++) gw += gen(kes(parca[q].ad, 70)) + 10;
            if (bx + gw < maxX) break;
            bas++;
        }
        for (var s = bas; s < parca.length; s++) {
            var ad = kes(parca[s].ad, 70), w2 = gen(ad);
            var son = s === parca.length - 1;
            A.t(ad, bx, y0 + 8, son ? t.yazi : t.vurgu2, 0);
            if (!son) { A.hov(bx - 2, y0 + 4, w2 + 4, 14, 0x20ffffff); A.hit(bx - 2, y0 + 4, w2 + 4, 14, "dosya_git:" + parca[s].id); }
            bx += w2 + 3;
            if (!son) { A.t(">", bx, y0 + 8, t.soluk, 0); bx += 8; }
        }
    }
    var ly0 = y0 + 26, lh0 = H - 26;
    var secili = dosyaBul(arr, st.dsec);
    var tek = rw < 330;
    var LW = tek ? rw : clamp(R(rw * 0.42), 130, 230);
    if (tek && secili && secili.tur !== "folder") { cizDosyaDetay(A, p, st, L, t, rx, ly0, rw, lh0, secili, arr, true); return; }
    // ---- liste ----
    A.yr(rx, ly0, LW, lh0, t.pan2);
    var liste = dosyaListe(p, st);
    var S = L.kucuk ? 18 : 20;
    var per = Math.max(1, Math.floor((lh0 - 22) / S));
    var maxS = Math.max(0, Math.ceil(liste.length / per) - 1);
    var sayfa = Math.min(st.dsayfa || 0, maxS);
    if (!liste.length) {
        A.i(st.dara ? "search" : "folder", rx + LW / 2, ly0 + 30, t.cizgi);
        A.t(st.dara ? "Sonuc yok" : "Klasor bos", rx + LW / 2, ly0 + 44, t.soluk, 0.5);
    }
```
