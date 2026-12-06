# codemanbilgisayar.js — cizHaber() (satır 2743)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](cizHaber.md) · [sonraki](cizHaber-3.md)

```javascript
    if (st.hyaz) { cizHaberYaz(A, p, st, L, t, rx, y0, rw, H); return; }
    var liste = haberListe(st);
    var secili = null;
    for (var s = 0; s < arr.length; s++) if (arr[s].id === st.hsec) secili = arr[s];
    var tek = rw < 330;
    if (tek && secili) { cizHaberOku(A, p, st, L, t, rx, y0, rw, H, secili, true, yetki); return; }
    var LW = tek ? rw : clamp(R(rw * 0.45), 140, 250);
    A.yr(rx, y0, LW, H, t.pan2);
    var S = L.kucuk ? 30 : 36;
    var per = Math.max(1, Math.floor((H - 22) / S));
    var maxS = Math.max(0, Math.ceil(liste.length / per) - 1);
    var sayfa = Math.min(st.hsayfa || 0, maxS);
    if (!liste.length) A.t(st.hk === "Tumu" ? "Henuz haber yok." : "Bu kategoride haber yok.", rx + LW / 2, y0 + 30, t.soluk, 0.5);
    for (var q = 0; q < per; q++) {
        var idx = sayfa * per + q;
        if (idx >= liste.length) break;
        var h = liste[idx], ry = y0 + 3 + q * S;
        var sec = secili && secili.id === h.id, ok = !!om[h.id];
        if (sec) A.yr(rx + 2, ry, LW - 4, S - 2, alfa(t.vurgu, 0x50));
        A.r(rx + 3, ry + 2, 2, S - 6, kategoriRenk(h.kategori));
        var etiket = kategoriVarMi(h.kategori);
        if (etiket) A.tk(etiket.toUpperCase(), rx + 9, ry + 3, LW - 60, kategoriRenk(etiket), 0);
        else A.tk(h.yazar || "Haber", rx + 9, ry + 3, LW - 60, t.soluk, 0);
        A.t(tsKisa(h.ts, true), rx + LW - 5, ry + 3, t.soluk, 1);
        A.tk(h.baslik, rx + 9, ry + 13, LW - 16, ok ? t.soluk : t.yazi, 0);
        if (S > 32) A.tk(h.detay, rx + 9, ry + 23, LW - 16, alfa(t.soluk, 0xaa), 0);
        if (!ok) A.r(rx + LW - 7, ry + 14, 3, 3, t.vurgu2);
        A.hov(rx + 2, ry, LW - 4, S - 2, 0x14ffffff);
        A.hit(rx + 2, ry, LW - 4, S - 2, "haber_ac:" + h.id);
    }
    var fy = y0 + H - 16;
```
