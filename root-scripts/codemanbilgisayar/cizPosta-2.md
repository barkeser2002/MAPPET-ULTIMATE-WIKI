# codemanbilgisayar.js — cizPosta() (satır 1935)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](cizPosta.md) · [sonraki](cizPosta-3.md)

```javascript
    var secili = mailBul(kutu, st.psec);
    if (tek && secili) { cizPostaOku(A, p, st, L, t, rx, y0, rw, H, secili, true); return; }

    // ---- liste ----
    A.yr(rx, y0, LW, H, t.pan2);
    var hy = y0 + 4;
    var bw = 16, araW = LW - 8 - (bw + 2) * 2;
    A.alan(rx + 4, hy, araW, 16, t);
    if (!st.para) A.i("search", rx + 4 + araW - 9, hy + 8, alfa(t.soluk, 0x88));
    A.tb("tb_para", rx + 6, hy, araW - 16, 16);
    A.btn(rx + 6 + araW, hy, bw, 16, "posta_filtre", "", t, { ikon: "filter", aktif: st.pfiltre });
    if (st.pk === "cop") A.btn(rx + 8 + araW + bw, hy, bw, 16, "posta_bosalt", "", t, { ikon: "remove", tip: "tehlike" });
    else A.btn(rx + 8 + araW + bw, hy, bw, 16, "posta_hepsiokundu", "", t, { ikon: "visible" });

    var ly = hy + 20, lh = H - (ly - y0) - 18;
    var S = L.SATIR;
    var per = Math.max(1, Math.floor(lh / S));
    var maxS = Math.max(0, Math.ceil(liste.length / per) - 1);
    var sayfa = Math.min(st.psayfa || 0, maxS);
    if (!liste.length) {
        A.i(st.para ? "search" : "bubble", rx + LW / 2, ly + 30, t.cizgi);
        A.t(st.para ? "Sonuc yok" : (st.pfiltre ? "Okunmamis posta yok" : "Bu klasor bos"), rx + LW / 2, ly + 44, t.soluk, 0.5);
    }
    var ay = ayarlarAl(p);
    for (var j = 0; j < per; j++) {
        var idx = sayfa * per + j;
        if (idx >= liste.length) break;
        var m = liste[idx];
        var yy = ly + j * S;
        var sec = secili && secili.id === m.id;
        if (sec) A.yr(rx + 2, yy, LW - 4, S - 1, alfa(t.vurgu, 0x50));
        else if (j % 2) A.r(rx + 2, yy, LW - 4, S - 1, 0x0affffff);
        var okunmadi = m.kutu === "gelen" && !m.okundu;
        if (okunmadi) A.r(rx + 2, yy + 2, 2, S - 5, t.vurgu2);
```
