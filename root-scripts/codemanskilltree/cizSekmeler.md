# codemanskilltree.js — cizSekmeler() (satır 1196)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function cizSekmeler(g, L, v, iadeOnay) {
    for (var s = 0; s < SEKMELER.length; s++) {
        var k = SEKMELER[s], aktif = k === v.sekme, col = sekmeRenk(k);
        var y = sekmeY(L, s);
        if (aktif) {
            resim(g, "ui/sekme", L.lx - 3, y, L.LW + 10, L.sekH, renkA(col, 255, 0.95));
            kutu(g, L.lx - 3, y + 2, 2, L.sekH - 4, TEMA.altin2);
        } else {
            resim(g, "ui/sekme", L.lx - 3, y, L.LW + 4, L.sekH, 0xa0402328);
        }
        var is = L.sekH >= 18 ? 11 : 9;
        resim(g, "ikon/" + SEKME_IKON[k], L.lx + 2, y + (L.sekH - is) / 2, is, is,
            aktif ? BEYAZ : renkA(col, 255, 0.7));
        var ilerle = L.sekH >= 16 ? 1 : 0;
        yaz(g, sekmeEtiket(k), L.lx + 4 + is, y + R((L.sekH - 8) / 2) - ilerle, aktif ? TEMA.beyaz : TEMA.soluk);
        if (ilerle) {
            // dal ilerleme cubugu
            var say = 0, top = 0;
            for (var q = 0; q < SKILLS.length; q++) {
                var sn = SKILLS[q];
                if (sn.tur === "root") continue;
                if (k === "harita" || (DALLAR[k] ? sn.dal === k : (k === "kadim" && sn.tier >= 10))) { top++; if (v.acik[sn.id]) say++; }
            }
            var bx = L.lx + 4 + is, bw = L.LW - 8 - is, by = y + L.sekH - 4;
            kutu(g, bx, by, bw, 1, 0x50000000);
            kutu(g, bx, by, bw, 1, 0x30ffffff);
            if (say > 0) kutu(g, bx, by, Math.max(1, R(bw * say / top)), 1, aktif ? TEMA.altin2 : renkA(col, 255, 0.9));
        }
    }
    if (CFG.iadeAcik) {
        var iy = L.ly + L.lh - L.iadeH;
        resim(g, "ui/buton", L.lx, iy, L.LW, L.iadeH, iadeOnay ? 0xffe0303a : 0xff6a585a);
        yaz(g, iadeOnay ? "ONAYLA?" : "IADE", L.lx + L.LW / 2, iy + R((L.iadeH - 8) / 2),
            iadeOnay ? TEMA.beyaz : TEMA.soluk, 0.5);
    }
}
```
