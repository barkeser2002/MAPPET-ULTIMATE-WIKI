# codemanskilltree.js — gorunum() (satır 732)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](gorunum-2.md)

```javascript
function gorunum(L, sekme) {
    var key = L.W + "x" + L.H + ":" + sekme;
    if (GOR_ONBELLEK[key]) return GOR_ONBELLEK[key];
    var G = { liste: [], byId: {}, sekme: sekme };
    function koy(id, x, y, s) {
        var o = { id: id, x: R(x), y: R(y), s: R(s) };
        G.liste.push(o);
        G.byId[id] = o;
    }
    var X = L.tx, Y = L.ty + 14, TW = L.tw, TH = L.th - 14;

    if (DALLAR[sekme]) {
        var cw = TW / 3, ch = TH / 3, d = SIRA.indexOf(sekme);
        var ns = sinir(Math.floor(Math.min(cw, ch) * 0.46), 18, 36);
        var yol = [[0, 2], [1, 2], [2, 2], [2, 1], [1, 1], [0, 1], [0, 0], [1, 0], [2, 0]];
        for (var t = 0; t < 9; t++) {
            var j = (t === 0 || t === 8) ? 0 : 1;
            var jx = (rnd(t * 3.1 + d * 7.7) - 0.5) * cw * 0.22 * j;
            var jy = (rnd(t * 5.3 + d * 2.9) - 0.5) * ch * 0.22 * j;
            koy(sekme + (t + 1), X + cw * (yol[t][0] + 0.5) + jx, Y + ch * (yol[t][1] + 0.5) + jy, ns);
        }
    } else if (sekme === "kadim") {
        var ns2 = sinir(Math.floor(Math.min(TW / 4, TH / 4) * 0.6), 18, 34);
        var ms = sinir(Math.floor(ns2 * 0.6), 12, 20), dx = TW / 14;
        koy("zirve", X + TW / 2, Y + TH * 0.13, ns2 + 6);
        koy("u5", X + TW / 3, Y + TH * 0.37, ns2 + 2);
        koy("u4", X + TW * 2 / 3, Y + TH * 0.37, ns2 + 2);
        koy("u2", X + TW / 6, Y + TH * 0.62, ns2);
        koy("u1", X + TW / 2, Y + TH * 0.62, ns2);
        koy("u3", X + TW * 5 / 6, Y + TH * 0.62, ns2);
        var alt = [["kaz9", "kor9", 1 / 6], ["day9", "kuv9", 1 / 2], ["gol9", "rit9", 5 / 6]];
        for (var a = 0; a < alt.length; a++) {
            koy(alt[a][0], X + TW * alt[a][2] - dx, Y + TH * 0.88, ms);
            koy(alt[a][1], X + TW * alt[a][2] + dx, Y + TH * 0.88, ms);
        }
    } else {
```
