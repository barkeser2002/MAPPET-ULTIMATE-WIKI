# codemanskilltree.js — cizgiEngelli() (satır 1494)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
// A-B dogrusu baska bir dugumun icinden geciyor mu (damga cizgisi dugumlerin ustune binmesin)
function cizgiEngelli(G, A, B) {
    var dx = B.x - A.x, dy = B.y - A.y, uz2 = dx * dx + dy * dy || 1;
    for (var i = 0; i < G.liste.length; i++) {
        var P = G.liste[i];
        if (P === A || P === B) continue;
        var t = ((P.x - A.x) * dx + (P.y - A.y) * dy) / uz2;
        if (t <= 0 || t >= 1) continue;
        var qx = A.x + dx * t - P.x, qy = A.y + dy * t - P.y;
        if (qx * qx + qy * qy < Math.pow(P.s * 0.7, 2)) return true;
    }
    return false;
}
```
