# codemanskilltree.js — dugumCiz() (satır 981)

[← codemanskilltree.js](index.md) · [← Master](../../wiki.md)

```javascript
function dugumCiz(g, n, P, v) {
    var col = dugumRenk(n), acik = !!v.acik[n.id], hazir = !acik && gerekTamam(n, v);
    var yeter = hazir && v.puan >= n.mal, s = P.s, x = R(P.x - s / 2), y = R(P.y - s / 2);
    var k = acik ? 1 : (hazir ? 0.7 : 0.32);
    if (acik && s < 12) {
        kutu(g, x - 1, y - 1, s + 2, s + 2, renkA(col, 0x50, 1));
    } else if (acik) {
        kutu(g, x - 4, y - 4, s + 8, s + 8, renkA(col, 0x20, 1));
        kutu(g, x - 2, y - 2, s + 4, s + 4, renkA(col, 0x48, 1));
    } else if (yeter && s < 12) {
        kutu(g, x - 1, y - 1, s + 2, s + 2, renkA(TEMA.altin, 0x60, 1));
    } else if (yeter) {
        kutu(g, x - 2, y - 2, s + 4, s + 4, renkA(TEMA.altin, 0x50, 1));
    }
    if (s >= 12) kutu(g, x + 2, y + 2, s, s, 0x99000000);
    kutu(g, x, y, s, s, renkA(col, 255, k));
    if (s >= 7) kutu(g, x + 1, y + 1, s - 2, s - 2, acik ? 0xff1d0f12 : 0xff0b0708);
    if (s >= 16) {
        glif(g, n.gl, P.x, P.y, Math.max(1, Math.floor((s - 6) / 9)), renkA(col, 255, acik ? 1 : (hazir ? 0.6 : 0.3)));
    } else if (s >= 7) {
        kutu(g, P.x - 1, P.y - 1, 3, 3, renkA(col, 255, acik ? 1 : k));
    }
}
```
