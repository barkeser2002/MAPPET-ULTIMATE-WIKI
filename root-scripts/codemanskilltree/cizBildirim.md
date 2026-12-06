# codemanskilltree.js — cizBildirim() (satır 1507)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](cizBildirim-2.md)

```javascript
function cizBildirim(g, L, v, b) {
    var tr = BILDIRIM[b.t] || BILDIRIM.bilgi, col = tr[0], dok = !!CFG.dokular;
    // acilan dugumde parlama
    if (b.n) {
        var G = gorunum(L, v.sekme), P = G.byId[b.n], nn = BYID[b.n];
        // damga: acilan dugume gelen yollar parlak kanla dolar, dugumun etrafinda muhur izi
        if (P && dok && b.t === "ok" && nn) {
            var kc = dugumRenk(nn), hb = v.sekme === "harita";
            for (var e = 0; e < EDGES.length; e++) {
                if (EDGES[e].b !== nn.id || !v.acik[EDGES[e].a]) continue;
                var A0 = G.byId[EDGES[e].a];
                if (A0 && !cizgiEngelli(G, A0, P)) cizgiCiz(g, A0, P, renkA(kc, 255, 1.25), 2, hb ? 2 : 3);
            }
            if (P.s >= 12) {
                resimM(g, "ui/dugum_cerceve", P.x, P.y, R(P.s * 2.3), renkA(kc, 0x70, 1.2));
                resimM(g, "ui/dugum_cerceve", P.x, P.y, R(P.s * 1.85), renkA(kc, 0xb0, 1.3));
            } else {
                resimM(g, "ui/elmas", P.x, P.y, R(P.s * 3), renkA(kc, 0x60, 1.2));
            }
        }
        if (P && dok) {
            var d = P.s < 12 ? P.s * 5 : P.s * 3.2;
            resimM(g, "ui/parilti", P.x, P.y, d, renkA(col, 0xb0, 1));
            resimM(g, "ui/parilti", P.x, P.y, d * 0.55, 0xd0ffffff);
        } else if (P) {
            kutu(g, P.x - P.s / 2 - 4, P.y - P.s / 2 - 4, P.s + 8, P.s + 8, renkA(col, 0x70, 1));
        }
    }
    var w = Math.min(L.tw - 16, 250), ic = w - 34;
    var satir = sarmala(b.m, ic, 2), h = 17 + satir.length * 10;
    var x = R(L.tx + (L.tw - w) / 2), y = bildirimY(L, v, x, w, h, b.n);
    if (dok) {
        resim(g, "ui/kart", x, y, w, h);
        g.gradient(x + 1, y + 1, w - 2, h - 2, renkA(col, 0x55, 0.8), renkA(col, 0, 0.8), true);
    } else {
```
