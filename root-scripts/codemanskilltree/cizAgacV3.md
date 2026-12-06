# codemanskilltree.js — cizAgacV3() (satır 939)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cizAgacV3-2.md)

```javascript
function cizAgacV3(g, L, v) {
    var sekme = v.sekme, G = gorunum(L, sekme), harita = sekme === "harita";
    var tint = DALLAR[sekme] ? DALLAR[sekme].col : (sekme === "kadim" ? TEMA.altin : TEMA.mavi);
    g.gradient(L.tx + 1, L.ty + 1, L.tw - 2, L.th - 2, renkA(tint, 0, 1), renkA(tint, 0x26, 1));

    // baslik
    var baslik = DALLAR[sekme] ? DALLAR[sekme].ad : (sekme === "kadim" ? "KADIM MUHURLER" : "TUM AGAC");
    var say = 0, top = 0;
    for (var i = 0; i < G.liste.length; i++) {
        var gn = BYID[G.liste[i].id];
        if (harita || (DALLAR[sekme] ? gn.dal === sekme : gn.tier >= 10)) { top++; if (v.acik[gn.id]) say++; }
    }
    yaz(g, baslik, L.tx + 6, L.ty + 4, tint);
    yaz(g, say + "/" + top, L.tx + L.tw - 6, L.ty + 4, TEMA.soluk, 1);

    // baglantilar
    for (var e = 0; e < EDGES.length; e++) {
        var A = G.byId[EDGES[e].a], B = G.byId[EDGES[e].b];
        if (!A || !B) continue;
        var nb = BYID[B.id], col = dugumRenk(nb);
        var renk = v.acik[A.id] && v.acik[nb.id] ? renkA(col, 255, 0.95)
            : (v.acik[A.id] ? renkA(col, 255, 0.55) : renkA(col, 255, 0.22));
        noktaliCizgi(g, A, B, renk, harita ? 4 : 4, harita ? 1 : 2);
    }

    // dugumler
    for (var j = 0; j < G.liste.length; j++) {
        var P = G.liste[j], n = BYID[P.id];
        dugumCiz(g, n, P, v);
        if (!harita && P.s >= 18 && n.tier > 0 && n.tier < 10) {
            yaz(g, roma(n.tier), P.x, P.y + P.s / 2 + 3, v.acik[n.id] ? TEMA.soluk : TEMA.silik, 0.5);
        }
        // komsu dal gereksinimi isareti (8. ve 9. seviye)
        if (DALLAR[sekme] && n.tur === "skill" && n.ata.length > 1) {
            var kn = BYID[n.ata[1]], kx = P.x + P.s / 2 - 2, ky = P.y - P.s / 2 - 4;
            kutu(g, kx, ky, 6, 6, v.acik[kn.id] ? TEMA.yesil : TEMA.kan);
```
