# codemanskilltree.js — cizDetayV3() (satır 1056)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cizDetayV3-2.md)

```javascript
function cizDetayV3(g, L, v) {
    var n = BYID[v.sec] || BYID.kok, col = dugumRenk(n), acik = !!v.acik[n.id];
    var X = L.cx, Y = L.cy, W = L.CW, ic = W - 12;
    var altSinir = L.acBtn.y - 18;

    kutu(g, X + 1, Y + 1, W - 2, 14, 0xff1b0c0f);
    kutu(g, X + 1, Y + 1, W - 2, 2, col);
    yaz(g, n.dal ? DALLAR[n.dal].kisa : (n.tur === "root" ? "KOK" : "KADIM"), X + 6, Y + 5, TEMA.soluk);
    yaz(g, n.tur === "skill" ? "SEVIYE " + roma(n.tier) : (n.tur === "apex" ? "ZIRVE" : (n.tur === "ult" ? "UST" : "")),
        X + W - 6, Y + 5, TEMA.silik, 1);

    var iy = Y + 20, is = 34, nx = X + 6 + is + 6, nw = X + W - 6 - nx;
    cerceve(g, X + 6, iy, is, is, col, 0xff0a0607);
    glif(g, n.gl, X + 6 + is / 2, iy + is / 2, 3, acik ? col : renkA(col, 255, 0.5));
    var adS = sarmala(n.ad, nw, 2);
    for (var i = 0; i < adS.length; i++) yaz(g, adS[i], nx, iy + 1 + i * 10, acik ? TEMA.altin2 : TEMA.beyaz);
    var du = durumBilgi(n, v);
    yaz(g, kirpMetin(du[0], nw), nx, iy + 3 + adS.length * 10, du[1]);

    var y = iy + is + 5;
    kutu(g, X + 6, y, ic, 1, TEMA.cizgi);
    y += 5;
    var oz = sarmala(n.oz, ic, 3);
    for (var o = 0; o < oz.length && y + 9 <= altSinir; o++) { yaz(g, oz[o], X + 6, y, TEMA.soluk); y += 10; }
    y += 3;

    var bon = bonusListesi(n);
    for (var b = 0; b < bon.length && y + 9 <= altSinir; b++) {
        kutu(g, X + 6, y + 3, 3, 3, bon[b][1]);
        yaz(g, kirpMetin(bon[b][0], ic - 8), X + 13, y, bon[b][1]);
        y += 10;
    }
    if (n.ata.length && y + 12 <= altSinir) {
        y += 2;
        yaz(g, "GEREKSINIM", X + 6, y, TEMA.silik);
        y += 10;
        for (var a = 0; a < n.ata.length && y + 9 <= altSinir; a++) {
            var an = BYID[n.ata[a]], ok = !!v.acik[an.id];
```
