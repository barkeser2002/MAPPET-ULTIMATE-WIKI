# codemanskilltree.js — cizDetayD() (satır 1336)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](cizDetayD.md) · [sonraki](cizDetayD-3.md)

```javascript
        y += 10;
        for (var a = 0; a < n.ata.length && y + 9 <= altSinir; a++) {
            var an = BYID[n.ata[a]], ok = !!v.acik[an.id];
            resimM(g, "ui/elmas", X + 8, y + 4, 6, ok ? TEMA.yesil : TEMA.parlak);
            var et = (an.dal && an.dal !== n.dal ? DALLAR[an.dal].kisa + ": " : "") + an.ad;
            yaz(g, kirpMetin(et, ic - 8), X + 14, y, ok ? TEMA.soluk : TEMA.parlak);
            y += 10;
        }
    }

    // ACINCA: toplam degerlerin once -> sonra hali
    var fark = acik ? [] : farkListesi(v, n);
    if (fark.length && y + 24 <= altSinir) {
        y += 3;
        resim(g, "ui/ayrac", X + 6, y - 2, ic, 7);
        y += 7;
        yaz(g, "ACINCA", X + 6, y, TEMA.silik);
        y += 10;
        for (var fi = 0; fi < fark.length && y + 9 <= altSinir; fi++) {
            var fr = fark[fi], sx = X + 6 + R(ic * 0.5);
            yaz(g, fr[0], X + 8, y, TEMA.soluk);
            yaz(g, fr[1], sx, y, TEMA.silik);
            var ox = sx + mGen(fr[1]) + 4;
            yaz(g, ">", ox, y, renkA(fr[3], 255, 0.8));
            yaz(g, fr[2], ox + 9, y, fr[3]);
            y += 10;
        }
    }
    // SONRAKI: bu muhurun yol actigi dugumler
    var sk = sonrakiler(n), ikS = 16;
    if (sk.length && y + 12 + ikS <= altSinir) {
        y += 3;
        yaz(g, "YOL ACAR", X + 6, y, TEMA.silik);
        y += 10;
        var sx2 = X + 6 + ikS / 2, sig = Math.max(1, Math.floor(ic / (ikS + 4)));
        for (var si = 0; si < sk.length && si < sig; si++) {
            var sn = sk[si], scol = dugumRenk(sn), sa = !!v.acik[sn.id];
            var cx2 = sx2 + si * (ikS + 4), cy2 = y + ikS / 2;
            resimM(g, "ui/elmas", cx2, cy2, ikS + 2, renkA(scol, 255, sa ? 1 : 0.55));
```
