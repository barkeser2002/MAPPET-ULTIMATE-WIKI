# codemanskilltree.js — cizAgacD() (satır 1235)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cizAgacD-2.md)

```javascript
function cizAgacD(g, L, v) {
    var sekme = v.sekme, G = gorunum(L, sekme), harita = sekme === "harita";
    var tint = sekmeRenk(sekme);
    g.gradient(L.tx + 1, L.ty + 1, L.tw - 2, L.th - 2, renkA(tint, 0, 1), renkA(tint, 0x22, 1));

    var say = 0, top = 0;
    for (var i = 0; i < G.liste.length; i++) {
        var gn = BYID[G.liste[i].id];
        if (harita || (DALLAR[sekme] ? gn.dal === sekme : gn.tier >= 10)) { top++; if (v.acik[gn.id]) say++; }
    }
    resim(g, "ui/baslik_" + sekme, L.tx + 5, L.ty + 3, 96, 12, renkA(tint, 255, 1));
    yaz(g, say + "/" + top, L.tx + L.tw - 6, L.ty + 5, TEMA.soluk, 1);

    // baglantilar: acik = dolu kan cizgisi, yarim = kesik, kilitli = soluk nokta
    for (var e = 0; e < EDGES.length; e++) {
        var A = G.byId[EDGES[e].a], B = G.byId[EDGES[e].b];
        if (!A || !B) continue;
        var nb = BYID[B.id], col = dugumRenk(nb);
        if (v.acik[A.id] && v.acik[nb.id]) cizgiCiz(g, A, B, renkA(col, 255, 0.95), harita ? 2 : 2, harita ? 1 : 2);
        else if (v.acik[A.id]) cizgiCiz(g, A, B, renkA(col, 230, 0.6), 4, harita ? 1 : 2);
        else cizgiCiz(g, A, B, renkA(col, 200, 0.45), harita ? 5 : 4, harita ? 1 : 2);
    }

    for (var j = 0; j < G.liste.length; j++) {
        var P = G.liste[j], n = BYID[P.id];
        dugumCizD(g, n, P, v);
        if (!harita && P.s >= 18 && n.tier > 0 && n.tier < 10) {
            yaz(g, roma(n.tier), P.x + R(P.s * 0.42), P.y + R(P.s * 0.36), v.acik[n.id] ? TEMA.soluk : TEMA.silik);
        }
        if (DALLAR[sekme] && n.tur === "skill" && n.ata.length > 1) {
            var kn = BYID[n.ata[1]];
            var kx = P.x + R(P.s * 0.55), ky = P.y - R(P.s * 0.55);
            resimM(g, "ui/elmas", kx, ky, 9, v.acik[kn.id] ? TEMA.yesil : TEMA.kan);
```
