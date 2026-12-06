# codemanskilltree.js — bildirimY() (satır 1476)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bildirimi dugumlerin en az ortulecegi yatay banda koy (esitlikte en ustteki).
function bildirimY(L, v, x, w, h, odak) {
    var G = gorunum(L, v.sekme), y0 = L.ty + 18, y1 = L.ty + L.th - h - 14;
    var enIyi = y0, enAz = -1;
    for (var y = y0; y <= y1; y += 2) {
        var puan = 0;
        for (var i = 0; i < G.liste.length; i++) {
            var P = G.liste[i], e = P.s < 12 ? P.s * 0.9 + 2 : P.s * 0.85;
            var ax = Math.max(x, P.x - e), bx = Math.min(x + w, P.x + e + (P.s < 12 ? 0 : P.s * 0.6));
            var ay = Math.max(y, P.y - e), by = Math.min(y + h, P.y + e);
            if (ax < bx && ay < by) puan += (bx - ax) * (by - ay) * (P.id === odak ? 4 : 1);
        }
        if (enAz < 0 || puan < enAz) { enAz = puan; enIyi = y; }
        if (puan === 0) break;
    }
    return enIyi;
}
```
