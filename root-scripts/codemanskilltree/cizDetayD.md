# codemanskilltree.js — cizDetayD() (satır 1336)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](cizDetayD-2.md)

```javascript
function cizDetayD(g, L, v) {
    var n = BYID[v.sec] || BYID.kok, col = dugumRenk(n), acik = !!v.acik[n.id];
    var X = L.cx, Y = L.cy, W = L.CW, ic = W - 12;
    var altSinir = L.acBtn.y - 18;

    g.gradient(X + 2, Y + 2, W - 4, 14, renkA(col, 0x70, 0.6), renkA(col, 0, 0.6));
    kutu(g, X + 6, Y + 16, ic, 1, renkA(col, 255, 0.8));
    yaz(g, n.dal ? DALLAR[n.dal].kisa : (n.tur === "root" ? "KOK" : "KADIM"), X + 6, Y + 5, TEMA.soluk);
    yaz(g, n.tur === "skill" ? "SEVIYE " + roma(n.tier) : (n.tur === "apex" ? "ZIRVE" : (n.tur === "ult" ? "UST" : "")),
        X + W - 6, Y + 5, TEMA.silik, 1);

    var iy = Y + 22, is = 34, icx = X + 6 + is / 2, icy = iy + is / 2;
    var nx = X + 6 + is + 6, nw = X + W - 6 - nx;
    dugumCizD(g, n, { x: icx, y: icy, s: 26 }, v);
    var adS = sarmala(n.ad, nw, 2);
    for (var i = 0; i < adS.length; i++) yaz(g, adS[i], nx, iy + 2 + i * 10, acik ? TEMA.altin2 : TEMA.beyaz);
    var du = durumBilgi(n, v), dy = iy + 4 + adS.length * 10;
    if (du[0] === "KILITLI") { resim(g, "ui/kilit", nx, dy - 1, 9, 9, renkA(TEMA.parlak, 255, 1)); yaz(g, du[0], nx + 11, dy, du[1]); }
    else yaz(g, kirpMetin(du[0], nw), nx, dy, du[1]);

    var y = iy + is + 6;
    resim(g, "ui/ayrac", X + 6, y - 2, ic, 7);
    y += 7;
    var oz = sarmala(n.oz, ic, 3);
    for (var o = 0; o < oz.length && y + 9 <= altSinir; o++) { yaz(g, oz[o], X + 6, y, TEMA.soluk); y += 10; }
    y += 3;

    var bon = bonusListesi(n);
    for (var b = 0; b < bon.length && y + 9 <= altSinir; b++) {
        resimM(g, "ui/elmas", X + 8, y + 4, 6, bon[b][1]);
        yaz(g, kirpMetin(bon[b][0], ic - 8), X + 14, y, bon[b][1]);
        y += 10;
    }
    if (n.ata.length && y + 12 <= altSinir) {
        y += 2;
        yaz(g, "GEREKSINIM", X + 6, y, TEMA.silik);
```
